import {Client,GatewayIntentBits,SlashCommandBuilder,PermissionFlagsBits,MessageFlags} from 'discord.js';
import {appendFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {loadBackendCredentials} from './bootstrap.mjs';


const clip=(value,max=1000)=>String(value??'Not linked').slice(0,max);
export const botEmbed=(title,description,color=0x2585ec,fields=[])=>({
 embeds:[{author:{name:'Edgyx',icon_url:'https://edgyx.net/logo.png'},title,description,color,fields,
 footer:{text:'Edgyx • Made by Skyme'},timestamp:new Date().toISOString()}],
 allowedMentions:{parse:[]}
});
const licenseFields=l=>[
 {name:'License ID',value:clip(l.id),inline:false},
 {name:'Type',value:clip(l.keyType),inline:true},
 {name:'Status',value:clip(l.status),inline:true},
 {name:'Expires',value:clip(l.expiresAt??'Lifetime'),inline:true},
 {name:'Linked accounts',value:clip((l.accounts??[]).map(a=>a.userId+' ('+a.platform+')').join('\n')||l.userId||'Not activated'),inline:false},
 {name:'Platform',value:clip(l.platform??'Assigned on activation'),inline:true}
];
export async function startLicenseBot(){
 const {DISCORD_BOT_TOKEN:token,DISCORD_GUILD_ID:guildId,DISCORD_ADMIN_ROLE_ID:roleId,DISCORD_LOG_CHANNEL_ID:logId}=process.env;
 if(!token)return null;
 if(!guildId||!roleId||!logId)throw Error('Configure DISCORD_GUILD_ID, DISCORD_ADMIN_ROLE_ID and DISCORD_LOG_CHANNEL_ID.');
 const directory=path.resolve(process.env.CUSTOM_BACKEND_DATA_DIR||'backend/data');
 const {adminKey}=await loadBackendCredentials(directory);
 const origin='http://127.0.0.1:'+Number(process.env.CUSTOM_BACKEND_PORT||4181);
 const api=async(route,body)=>{
  const response=await fetch(origin+'/api/admin/'+route,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+adminKey,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(12000)});
  const result=await response.json();
  if(!response.ok)throw Error(result.message||'Backend request failed');
  return result;
 };
 const commands=[
  new SlashCommandBuilder().setName('key-create').setDescription('Create a license, shown privately')
   .addStringOption(o=>o.setName('type').setDescription('License type').setRequired(true).addChoices({name:'Normal',value:'normal'},{name:'Service',value:'service'}))
   .addIntegerOption(o=>o.setName('days').setDescription('Days of access').setRequired(true).setMinValue(1).setMaxValue(3650)),
  new SlashCommandBuilder().setName('key-lifetime').setDescription('Create a lifetime license')
   .addStringOption(o=>o.setName('type').setDescription('License type').setRequired(true).addChoices({name:'Normal',value:'normal'},{name:'Service',value:'service'})),
  new SlashCommandBuilder().setName('key-lookup').setDescription('Find licenses by linked account, ID or key suffix')
   .addStringOption(o=>o.setName('query').setDescription('Account ID, license UUID or final four key characters').setRequired(true)),
  new SlashCommandBuilder().setName('key-revoke').setDescription('Revoke a license and its sessions')
   .addStringOption(o=>o.setName('id').setDescription('License UUID from key-lookup').setRequired(true))
   .addBooleanOption(o=>o.setName('confirm').setDescription('Confirm revocation').setRequired(true))
 ].map(c=>c.setDefaultMemberPermissions(PermissionFlagsBits.Administrator).setDMPermission(false).toJSON());
 const client=new Client({intents:[GatewayIntentBits.Guilds]});
 const audit=async(event,actor,license)=>{
  const record={at:new Date().toISOString(),event,actor,licenseId:license.id,userId:license.userId,platform:license.platform,status:license.status};
  await api('audit',record);
  await mkdir(directory,{recursive:true});
  await appendFile(path.join(directory,'discord-audit.jsonl'),JSON.stringify(record)+'\n');
  try{const channel=await client.channels.fetch(logId);if(!channel?.isTextBased())throw Error('Invalid log channel');await channel.send(botEmbed(event==='created'?'License created':'License revoked','Action performed by <@'+actor+'>',event==='created'?0x35b777:0xe35858,licenseFields(license)));}
  catch{console.error('Discord audit delivery failed. Event saved in discord-audit.jsonl.');}
 };
 client.once('clientReady',async()=>{
  try{const guild=await client.guilds.fetch(guildId);await guild.commands.set(commands);console.log('License bot ready');}
  catch{console.error('Could not register license bot commands');client.destroy();}
 });
 client.on('interactionCreate',async i=>{
  if(!i.isChatInputCommand())return;
  if(i.guildId!==guildId||!i.member?.roles?.cache?.has(roleId)){
   await i.reply({...botEmbed('Access restricted','You need the configured license administrator role.',0xe35858),flags:MessageFlags.Ephemeral});return;
  }
  await i.deferReply({flags:MessageFlags.Ephemeral});
  try{
   if(i.commandName==='key-create'||i.commandName==='key-lifetime'){
    const result=await api('licenses',{keyType:i.options.getString('type',true),durationDays:i.commandName==='key-lifetime'?0:i.options.getInteger('days',true)});
    await audit('created',i.user.id,result.license);
    await i.editReply(botEmbed('Your license is ready','Keep this key private. Account limit depends on the license type.',0x35b777,[{name:'Activation key',value:'\`'+result.key+'\`'},...licenseFields(result.license)]));
   }else if(i.commandName==='key-lookup'){
    const query=i.options.getString('query',true).trim().toLowerCase();
    const {licenses}=await api('licenses');
    const matches=licenses.filter(l=>[l.id,l.userId,l.keyHint,...(l.accounts??[]).map(a=>a.userId)].some(v=>String(v||'').toLowerCase().includes(query)));
    const fields=matches.slice(0,6).map(l=>({name:clip(l.id,256),value:clip('Account '+((l.accounts??[]).map(a=>a.userId).join(', ')||l.userId||'Not activated')+'\nPlatform '+(l.platform??'Unassigned')+'\nStatus '+l.status+'\nExpires '+(l.expiresAt??'Lifetime'))}));
    await i.editReply(botEmbed('License lookup',matches.length?matches.length+' matches. Showing up to six. Use the license ID to revoke access.':'No matching licenses found.',0x2585ec,fields));
   }else if(i.commandName==='key-revoke'){
    if(!i.options.getBoolean('confirm',true)){await i.editReply(botEmbed('Revocation cancelled','The license remains unchanged.'));return;}
    const id=i.options.getString('id',true);
    if(!/^[a-f0-9-]{36}$/.test(id))throw Error('Use a license UUID from key-lookup.');
    const {license}=await api('licenses/'+id+'/revoke',{});
    await audit('revoked',i.user.id,license);
    await i.editReply(botEmbed('License revoked','Access and existing sessions have been revoked.',0xe35858,licenseFields(license)));
   }
  }catch(error){console.error('License command failed:',error.name);await i.editReply(botEmbed('Command failed','Check the backend logs before retrying.',0xe35858));}
 });
 await client.login(token);
 return client;
}
