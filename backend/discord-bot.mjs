import {Client,GatewayIntentBits,SlashCommandBuilder,PermissionFlagsBits,MessageFlags} from 'discord.js';
import {appendFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {loadBackendCredentials} from './bootstrap.mjs';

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
  try{const channel=await client.channels.fetch(logId);if(!channel?.isTextBased())throw Error('Invalid log channel');await channel.send({content:'License audit\n'+JSON.stringify(record),allowedMentions:{parse:[]}});}
  catch{console.error('Discord audit delivery failed. Event saved in discord-audit.jsonl.');}
 };
 client.once('clientReady',async()=>{
  try{const guild=await client.guilds.fetch(guildId);await guild.commands.set(commands);console.log('License bot ready');}
  catch{console.error('Could not register license bot commands');client.destroy();}
 });
 client.on('interactionCreate',async i=>{
  if(!i.isChatInputCommand())return;
  if(i.guildId!==guildId||!i.member?.roles?.cache?.has(roleId)){
   await i.reply({content:'You need the configured license administrator role.',flags:MessageFlags.Ephemeral});return;
  }
  await i.deferReply({flags:MessageFlags.Ephemeral});
  try{
   if(i.commandName==='key-create'){
    const result=await api('licenses',{keyType:i.options.getString('type',true),durationDays:i.options.getInteger('days',true)});
    await audit('created',i.user.id,result.license);
    await i.editReply({content:result.key+'\nLicense ID '+result.license.id,allowedMentions:{parse:[]}});
   }else if(i.commandName==='key-lookup'){
    const query=i.options.getString('query',true).trim().toLowerCase();
    const {licenses}=await api('licenses');
    const matches=licenses.filter(l=>[l.id,l.userId,l.keyHint].some(v=>String(v||'').toLowerCase().includes(query)));
    const lines=matches.slice(0,6).map(l=>JSON.stringify({id:l.id,account:l.userId,platform:l.platform,status:l.status,expires:l.expiresAt}));
    await i.editReply({content:lines.length?matches.length+' results\n'+lines.join('\n'):'No licenses found.',allowedMentions:{parse:[]}});
   }else if(i.commandName==='key-revoke'){
    if(!i.options.getBoolean('confirm',true)){await i.editReply('Revocation cancelled.');return;}
    const id=i.options.getString('id',true);
    if(!/^[a-f0-9-]{36}$/.test(id))throw Error('Use a license UUID from key-lookup.');
    const {license}=await api('licenses/'+id+'/revoke',{});
    await audit('revoked',i.user.id,license);
    await i.editReply('Revoked '+license.id);
   }
  }catch(error){console.error('License command failed:',error.name);await i.editReply('Command failed. Check the backend logs before retrying.');}
 });
 await client.login(token);
 return client;
}
