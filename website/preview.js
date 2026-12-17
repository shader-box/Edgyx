const all=s=>document.querySelectorAll(s)
for(const button of all('.tab-button'))button.onclick=()=>{
 for(const tab of all('.tab-content')){tab.hidden=false;tab.style.display=tab.id===button.dataset.tab?'block':'none'}
 for(const b of all('.tab-button'))b.classList.toggle('active',b===button)
 menuContent.scrollTop=0
}
for(const el of all('.feature')){
 el.tabIndex=0
 el.onclick=()=>{const active=el.classList.toggle('on');renderEdgyxToast(document.querySelector('.nexustoast'),el.querySelector('.feature-content').textContent.trim()+(active?' enabled':' disabled'),2000,active?'success':'default')}
 el.onkeydown=e=>{if(e.target===el&&['Enter',' '].includes(e.key)){e.preventDefault();el.click()}}
}
for(const b of all('.delay-accordion-header'))b.onclick=()=>b.parentElement.classList.toggle('open')
document.querySelector('.theme-toggle').onclick=()=>document.body.classList.toggle('dark-mode')
menuTheme.onchange=()=>{document.body.className=(document.body.classList.contains('dark-mode')?'dark-mode ':'')+menuTheme.value.toLowerCase()+'-theme'}
collapseButton.onclick=()=>nexusmenu.classList.toggle('collapsed')
for(const input of all('input[type=password],input[placeholder*="webhook" i],input[placeholder*="token" i]')){input.disabled=true;input.placeholder='Unavailable in preview'}document.querySelector('[data-tab=features]').click()

mountEdgyx(nexusmenu,()=>{},window.frameElement)
