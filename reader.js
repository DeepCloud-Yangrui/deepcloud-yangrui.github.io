const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const root=document.documentElement
const mode=$('.mode')
function setAppearance(dark){
  root.dataset.theme=dark?'dark':'light'
  mode.title=dark?'切换至浅色模式':'切换至深色模式'
  mode.setAttribute('aria-label',mode.title)
}
setAppearance(root.dataset.theme==='dark')
mode.onclick=()=>{
  setAppearance(root.dataset.theme!=='dark')
  try{localStorage.setItem('rui-theme',root.dataset.theme)}catch{}
}
const buttons=all('.switch button')
for(const btn of buttons)btn.onclick=()=>{
  for(const item of buttons){
    item.setAttribute('aria-pressed',String(btn===item))
    document.getElementById(item.getAttribute('aria-controls')).hidden=btn!==item
  }
  updateSection()
}
const links=all('[data-section]')
function updateSection(){
  root.classList.toggle('compact',scrollY>48)
  if(!$('#home'))return
  const bottom=scrollY>0&&window.innerHeight+scrollY>=document.documentElement.scrollHeight-2
  const selected=links.findIndex(a=>a.hash===location.hash&&$(a.hash).getBoundingClientRect().top>=-1)
  const idx=bottom?(selected>=0?selected:links.length-1):links.findLastIndex(a=>$(a.hash).getBoundingClientRect().top<=Math.min(180,Math.max(115,window.innerHeight*.25)))
  $('.tray').style.setProperty('--slot',Math.max(idx,0))
  links.forEach((link,i)=>{
    if(i===Math.max(idx,0))link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  })
}
let frame=0
addEventListener('scroll',()=>{
  if(!frame)frame=requestAnimationFrame(()=>{frame=0;updateSection()})
},{passive:true})
addEventListener('resize',updateSection)
addEventListener('pageshow',updateSection)
addEventListener('hashchange',updateSection)
const dialog=$('dialog'),input=$('input'),results=$('.results')
const catalog=JSON.parse($('#catalog').textContent)
function filter(){
  results.replaceChildren()
  const query=input.value.toLowerCase().trim()
  for(const [title,type,url,tag] of catalog){
    if(![title,type,tag,url].join(' ').toLowerCase().includes(query))continue
    const row=document.createElement('a')
    row.href=url
    row.textContent=title
    const label=document.createElement('small')
    label.textContent=type
    row.append(label)
    results.append(row)
  }
  if(!results.childElementCount){
    const message=document.createElement('p')
    message.textContent='没有找到相关内容，试试其他关键词。'
    results.append(message)
  }
  results.scrollTop=0
}
function search(){
  input.value=''
  filter()
  dialog.showModal()
  input.focus()
}
$('.search').onclick=search
dialog.onclick=e=>{
  if(e.target.closest('a'))dialog.close()
  if(e.target===dialog){
    const {left,right,top,bottom}=dialog.getBoundingClientRect()
    if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)dialog.close()
  }
}
input.oninput=filter
input.onkeydown=e=>{
  if(e.isComposing)return
  const first=results.querySelector('a')
  if(e.key==='Enter'){e.preventDefault();first?.click()}
  if(e.key==='ArrowDown'){e.preventDefault();first?.focus()}
}
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault()
    if(dialog.open)dialog.close()
    else search()
  }
})


const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
const finePointer=matchMedia('(any-hover: hover)')
for(const card of all('.film')){
  const movie=card.querySelector('video')
  let pending
  const stop=()=>{
    clearTimeout(pending)
    card.classList.remove('playing')
    movie.pause()
    if(movie.readyState)movie.currentTime=0
  }
  card.addEventListener('pointerenter',event=>{
    if(!finePointer.matches||event.pointerType==='touch'||reduceMotion.matches||navigator.connection?.saveData)return
    pending=setTimeout(()=>{
      movie.muted=true
      if(!movie.hasAttribute('src'))movie.src=movie.dataset.url
      movie.play().catch(stop)
    },180)
  })
  movie.addEventListener('playing',()=>card.classList.add('playing'))
  movie.addEventListener('ended',stop)
  card.addEventListener('pointerleave',stop)
  card.addEventListener('pointercancel',stop)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  reduceMotion.addEventListener('change',stop)
}
