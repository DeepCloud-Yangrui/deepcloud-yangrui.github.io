const $=q=>document.querySelector(q)
const all=q=>Array.from(document.querySelectorAll(q))
const root=document.documentElement
const dialog=$('dialog')
const videoData=$('#media').content.querySelectorAll('video')
const hub='https://github.com/DeepCloud-Yangrui'
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const T=pair=>pair[Number(english)]
const tr=(zh,en)=>T([zh,en])
let english=false,slide=0,filter='all'
try{
  english=localStorage.getItem('rui-language')==='en'
  root.classList.toggle('light',localStorage.getItem('rui-sky-light')!=='no')
}catch{}
function save(){
  try{
    localStorage.setItem('rui-language',tr('zh','en'))
    localStorage.setItem('rui-sky-light',root.classList.contains('light')?'yes':'no')
  }catch{}
}
const films=[
  {name:['武家坡 · 彩楼抛球','Wujiapo · The Embroidered Ball'],duration:'00:05',summary:['一颗红绣球从彩楼落下，牵起楼上楼下的两道目光。','A red embroidered ball falls from a balcony. Two glances meet.']},
  {name:['花阶遇火','Blossoms to Embers'],duration:'00:06',summary:['从落英铺满的长阶到火光中的城门，试着用一抹红衔接两个场景。','A flash of red connects a blossom-lined staircase to a city gate in flames.']},
  {name:['焚图与合门','The Burning Map'],duration:'00:07',summary:['一卷图、一扇门。用人物回头的瞬间，接住上一场的火光。','A scroll, a gate and one backward glance pick up the firelight from the previous scene.']}
]
const sequence=['p0','v1','p2','v0','p1','v2']
const labels={p:['开发项目','Project'],v:['AI 影像','AI film'],n:['技术笔记','Note']}
const activities=[
  ['2026.12.29','v2','《焚图与合门》第二场试剪','A second scene for The Burning Map'],
  ['2026.12.29','v0','《武家坡》彩楼抛球镜头试拍','Wujiapo balcony screen test'],
  ['2026.11.21','p0','DockMate 的文档检索与引用核对','Document search and citations in DockMate'],
  ['2026.07.02','p1','RemindME 的 Android 本地提醒','Local Android reminders in RemindME']
]
function button(text,data,cls='btn'){
  return '<button class="'+cls+'" data-show="'+data+'">'+text+'</button>'
}
function link(repo=''){
  return '<a class="'+(repo?'link':'btn outline')+'" href="'+hub+(repo?'/'+repo:'')+'" target="_blank" rel="noopener">'+icon('github')+'GitHub'+(repo?' · '+repo:'')+'</a>'
}
function setSlide(index){
  slide=(index+3)%3
  $('#home').dataset.slide=slide
  const slides=[
    ['DEVELOPER  /  CREATOR',tr('你好，我是<em>杨睿</em>','Hi, I’m <em>Rui Yang</em>'),tr('用代码做工具，用 AI 讲故事。','I build tools with code and tell stories with AI.'),tr('这里是我的作品集和开发笔记。','Browse my work and my notes.'),'<a class="btn" href="#works" data-type="all">'+icon('squares')+tr('探索作品','Explore work')+'</a>'+link()],
    ['FEATURED PROJECT','DockMate',tr('容器在运行，为什么网页打不开？','Your container is running. Why is the page offline?'),tr('从 Docker 文档中找答案，顺着引用回看原文。','Search Docker docs and trace answers to the source.'),button(icon('code')+tr('项目详情','Project details'),'p0')+button(icon('book')+tr('阅读笔记','Read notes'),'n0','btn outline')],
    ['AI SHORT FILM',T(films[1].name),tr('桃花、红绸、火光。','Petals, silk and fire.'),tr('一段关于色彩转场的 AI 影像试拍。','An AI screen test exploring cuts through color.'),button(icon('play')+tr('播放片段','Play clip'),'v1')+'<a href="#works" class="btn outline" data-type="v">'+tr('进入影像馆','Browse films')+'</a>']
  ]
  const [tag,title,line1,line2,links]=slides[slide]
  $('#lead').innerHTML='<div class="overline">'+tag+'</div><h1>'+title+'</h1><p>'+line1+'<br>'+line2+'</p><div class="buttons">'+links+'</div>'
  all('#marks button').forEach((el,i)=>{
    el.setAttribute('aria-pressed',i===slide)
    el.ariaLabel=[tr('个人首页','Introduction'),'DockMate',T(films[1].name)][i]
  })
}
function pic(id,badges=true){
  const isFilm=id[0]==='v', i=Number(id[1])
  return '<span class="pic"><span class="photo '+(isFilm?'':'project')+'" style="--pos:'+i*50+'%"></span>'+
    (badges?'<span class="category">'+icon(isFilm?'film':'code')+T(labels[id[0]])+'</span>'+(isFilm?'<span class="length">'+icon('play')+films[i].duration+'</span>':''):'')+'</span>'
}
function cards(){
  $('#works h2').textContent=filter==='all'?tr('精选作品','Selected work'):filter==='v'?tr('影像馆','Films'):tr('项目作品','Projects')
  all('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===filter))
  $('#grid').innerHTML=sequence.filter(id=>filter==='all'||id[0]===filter).map(id=>{
    const item=(id[0]==='v'?films:work)[id[1]]
    return button(pic(id)+'<span class="cardBody"><strong>'+T(item.name)+'</strong><span>'+T(item.summary)+'</span></span>',id,'card')
  }).join('')
  all('.card[data-show^="v"]').forEach(el=>{
    el.querySelector('.photo').style.backgroundImage='url("'+videoData[el.dataset.show[1]].poster+'")'
  })
  navState()
}
function open(content){
  $('article').innerHTML=content
  if(!dialog.open)dialog.showModal()
  $('#close').focus({preventScroll:true})
  dialog.scrollTop=0
}
function detail(id){
  const i=Number(id[1]),type=id[0],p=work[i]
  if(type==='v'){
    const v=films[i],player=videoData[i].cloneNode()
    open('<div class="detail"><h2 id="title">'+T(v.name)+'</h2><small>'+tr('AI 试拍 · 静音预览','AI screen test · Silent preview')+' · '+v.duration+'</small><p>'+T(v.summary)+'</p>'+button(tr('下一段 · ','Next clip · ')+T(films[(i+1)%3].name),'v'+((i+1)%3))+'</div>')
    $('article').prepend(player)
    player.play().catch(()=>{})
    return
  }
  const note=type==='n'
  const content=note?p.notes.map(([h,text])=>'<h3>'+T(h)+'</h3><p>'+T(text)+'</p>').join(''):'<small>'+p.tech.join(' · ')+'</small>'+p.detail.map(text=>'<p>'+T(text)+'</p>').join('')
  open((note?'':pic(id,false))+'<div class="detail"><h2 id="title">'+T(note?p.title:p.name)+'</h2>'+content+button(note?T(p.name):tr('阅读技术笔记','Read notes'),(note?'p':'n')+i)+(!note&&p.repo?link(p.repo):'')+'</div>')
}
function search(){
  const label=tr('搜索全站','Search this site')
  open('<div class="detail"><h2 id="title">'+label+'</h2><input id="query" type="search" autocomplete="off" aria-label="'+label+'" placeholder="'+tr('搜索项目、影像、笔记…','Find projects, films and notes…')+'"><div id="results" aria-live="polite"></div></div>')
  const input=$('#query')
  function matches(){
    const words=input.value.toLowerCase().trim().split(/\s+/)
    $('#results').innerHTML=[...sequence,'n0','n1','n2'].map(id=>{
      const item=(id[0]==='v'?films:work)[id[1]],note=id[0]==='n'
      const entry=[labels[id[0]],item.name,item.tech,note?[item.title,item.notes]:[item.summary,item.detail]].flat(Infinity).join(' ').toLowerCase()
      return words.every(word=>entry.includes(word))?button('<small>'+T(labels[id[0]])+'</small>'+T(note?item.title:item.name),id,'result'):''
    }).join('')||'<p>'+tr('没有匹配内容，试试 Docker 或花阶。','No matches. Try Docker or Blossoms.')+'</p>'
  }
  input.oninput=matches
  input.onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing)$('#results button')?.click()
    if(e.key==='ArrowDown')$('#results button')?.focus()
  }
  matches()
  input.focus()
}
function label(selector,text){
  const el=$(selector)
  el.ariaLabel=text
  el.title=text
}
function theme(){
  const light=root.classList.contains('light')
  $('#theme').innerHTML=icon(light?'moon':'sun')
  label('#theme',light?tr('深色模式','Dark theme'):tr('浅色模式','Light theme'))
}
function render(){
  root.lang=tr('zh-CN','en')
  document.title=tr('杨睿 · Rui Yang | AI 应用与影像创作','Rui Yang | AI apps and films')
  all('[data-en]').forEach(el=>{el.dataset.zh??=el.textContent;el.textContent=tr(el.dataset.zh,el.dataset.en)})
  $('#language').textContent=tr('EN','中')
  label('#language',tr('English','中文'))
  label('#menu',tr('菜单','Menu'))
  label('#find',tr('搜索','Search')+' (Ctrl K)')
  label('#close',tr('关闭','Close'))
  label('#prev',tr('上一张','Previous slide'))
  label('#next',tr('下一张','Next slide'))
  $('#stories').innerHTML=work.map((p,i)=>button('<small>'+p.name[1]+'</small>'+T(p.title),'n'+i,'row')).join('')
  $('#updates').innerHTML=activities.map(([date,id,zh,en])=>button('<time>'+date+'</time>'+tr(zh,en),id,'entry')).join('')
  theme()
  setSlide(slide)
  cards()
}
function menu(open){
  $('nav').classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',open)
}
function navState(){
  const atBottom=window.scrollY+window.innerHeight>=root.scrollHeight-2
  let current='#home'
  if($('#works').getBoundingClientRect().top<innerHeight*.35)current=filter==='v'?'v':'p'
  if($('#notes').getBoundingClientRect().top<innerHeight*.35)current='#notes'
  if(atBottom)current=location.hash==='#notes'&&$('#notes').getBoundingClientRect().top>=0?'#notes':'#about'
  all('nav a').forEach(a=>{
    const active=(a.dataset.type||a.hash)===current
    a.classList.toggle('active',active)
    if(active)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'))
$('#theme').onclick=()=>{root.classList.toggle('light');theme();save()}
$('#language').onclick=()=>{english=!english;save();render()}
$('#find').onclick=search
$('#marks').innerHTML='<button></button>'.repeat(3)
all('#marks button').forEach((b,i)=>b.onclick=()=>setSlide(i))
$('#prev').onclick=()=>setSlide(slide-1)
$('#next').onclick=()=>setSlide(slide+1)
let start=null
$('#home').addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
$('#home').addEventListener('touchend',e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)setSlide(slide+(dx<0?1:-1))
  start=null
},{passive:true})
document.addEventListener('click',e=>{
  if(!e.target.closest('#menu'))menu(false)
  const target=e.target.closest('[data-show],[data-type],a')
  if(!target)return
  if(target.dataset.show)detail(target.dataset.show)
  if(target.dataset.type){filter=target.dataset.type;cards()}
  if(target.hash==='#home')setSlide(0)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu(false)
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
})
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>{$('article').replaceChildren()}
window.addEventListener('scroll',navState,{passive:true})
window.addEventListener('resize',navState)
window.addEventListener('hashchange',navState)
$('#copyright').textContent='© '+new Date().getFullYear()+' Rui Yang'
render()

