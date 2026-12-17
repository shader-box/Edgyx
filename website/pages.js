const q=s=>document.querySelector(s),buttons=document.querySelectorAll('.filters button'),search=q('input[type=search]')
let group='All'
function filter(){
 let count=0
 for(const card of document.querySelectorAll('[data-group]')){
 card.hidden=(group!=='All'&&card.dataset.group!==group)||!card.textContent.toLowerCase().includes(search.value.trim().toLowerCase())
 if(!card.hidden)count++
 }
 q('#empty').hidden=!!count
}
if(search)search.oninput=filter
for(const b of buttons)b.onclick=()=>{
 for(const other of buttons)other.setAttribute('aria-pressed',other===b)
 group=b.textContent
 if(search)return filter()
 q('#browser').textContent=group
 q('#permission').textContent=group==='Firefox'?'Open Add-ons and themes, select Extensions and confirm Tampermonkey is enabled. Review its permissions for your course site.':'Open '+(group==='Chrome'?'chrome':'edge')+'://extensions, select Tampermonkey details and turn on Allow User Scripts if shown. Check that site access includes your course site.'
}
buttons[0]?.click()
if(q('#colors'))for(const [name,color] of Object.entries({Blue:'#147bea',Purple:'#884cec',Green:'#0b996a',Orange:'#db6121',Pink:'#da4485',Teal:'#008d9c'})){
 const b=document.createElement('button')
 b.title=name;b.setAttribute('aria-label',name);b.style.background=color
 b.onclick=()=>{
 q('.sample').style.setProperty('--accent',color)
 const w=q('iframe').contentWindow,select=w.document.querySelector('#menuTheme')
 if(select){select.value=name;select.dispatchEvent(new w.Event('change'))}
 for(const btn of q('#colors').children)btn.setAttribute('aria-pressed',btn===b)
 }
 q('#colors').append(b)
}

q('#resetDemo')?.addEventListener('click',()=>q('iframe').contentDocument.querySelector('.ex-grip')?.ondblclick())
