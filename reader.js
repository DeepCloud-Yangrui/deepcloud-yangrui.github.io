const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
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
  if(!$('#home'))return
  const bottom=scrollY>0&&window.innerHeight+scrollY>=document.documentElement.scrollHeight-2
  const selected=links.findIndex(a=>a.hash===location.hash&&$(a.hash).getBoundingClientRect().top>=-1)
  const idx=bottom?(selected>=0?selected:links.length-1):links.findLastIndex(a=>$(a.hash).getBoundingClientRect().top<=Math.min(180,window.innerHeight*.25))
  links.forEach((link,i)=>{
    if(i===Math.max(idx,0))link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  })
}
addEventListener('scroll',updateSection,{passive:true})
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
