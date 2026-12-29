'use strict';
const $ = s => document.querySelector(s);
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
const dialog = $('dialog');
let english = new URLSearchParams(location.search).get('lang') === 'en';
const t = (cn,en) => english ? en : cn;
const tr = pair => t(...pair);
const external = (url,text) => '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+text+icon('out')+'</a>';
const ids = ['home','stories','projects','publications','about'];
const labels = [['首页','Home'],['科普解读','Research stories'],['科研项目','Projects'],['论文著作','Publications'],['个人简介','About']];
let pubTab = 0, expanded = false;
const heading = (i,sub) => '<h2>'+tr(labels[i])+(english?'':'<small>'+sub+'</small>')+'</h2>';
const linkToPaper = p => p.url||(p.doi?'https://doi.org/'+p.doi:lookup(p));
const sourceFor = s => papers.find(p=>p.id===s.id)||books.find(b=>b.id===s.id);
function citation(p){
  if(!books.includes(p))return '<strong>'+t('研究原文','Original research')+'</strong><p>'+p.title+'</p><p>'+p.authors+'</p>'+sourceLink(p,p.doi?'DOI '+p.doi:t('检索论文','Find paper'))+metrics(p);
  const detail=p.isbn?' · ISBN '+p.isbn:'';
  const info=sourceLink(p);
  return '<strong>'+t('解读专著','About the book')+'</strong><p>《'+p.title+'》</p><p>'+p.authors+' · '+p.journal+' · '+p.year+detail+'</p>'+
    metrics(p)+'<div class="book-links">'+info+(p.reviews||[]).map(r=>external(r.url,tr(r.label))).join('')+'</div>';
}
function render(){
  document.documentElement.lang=t('zh-CN','en');
  document.title=t('彭甲超 Jiachao Peng · 能源与环境经济学','Jiachao Peng · Energy and Environmental Economics');
  $('#nav').innerHTML=ids.map((id,i)=>'<a href="#'+id+'">'+tr(labels[i])+'</a>').join('');
  $('#nav').setAttribute('aria-label',t('主导航','Main navigation'));
  $('#lang span').textContent=t('EN','中文');
  $('#lang').setAttribute('aria-label',t('Switch to English','切换为中文'));
  $('#find').setAttribute('aria-label',t('站内搜索','Search'));
  $('#dismiss').setAttribute('aria-label',t('关闭','Close'));
  $('#menu').setAttribute('aria-label',t('导航菜单','Menu'));
  $('.intro').innerHTML=
    '<div class="eyebrow">'+t('武汉工程大学 · 法商学院','Wuhan Institute of Technology · School of Law and Business')+'</div>'+
    '<h1>'+t('彭甲超 <span>Jiachao Peng</span>','Jiachao Peng <span>彭甲超</span>')+'</h1>'+
    '<div class="position">'+t('副教授<i></i>硕士生导师<i></i>应用经济学博士','<span>Associate Professor</span><i></i><span>PhD in Applied Economics</span>')+'</div>'+
    '<p>'+t('研究能源与环境经济学，关注绿色创新与低碳转型。<br>用经济学视角，解读可持续发展中的现实问题。','I study energy and environmental economics, exploring how green innovation shapes the transition to a low-carbon economy.')+'</p>'+
    '<div class="actions"><a class="primary" href="#stories">'+t('探索研究成果','Explore research')+icon('arrow')+'</a>'+
    '<button class="contact">'+icon('mail')+t('联系我','Contact')+'</button></div>';
  $('#stories').innerHTML='<div class="section-head">'+heading(1,'Research Stories')+
    '<button class="more" data-all>'+t('查看全部成果','All research')+icon('arrow')+'</button></div>'+
    '<div class="stories">'+ stories.map((s,i)=>'<button class="story '+s.art+'" data-story="'+i+'">'+
    '<span class="cover"><img width="960" height="540" src="'+s.art+'.webp" alt="">'+
    '<span class="tag">'+icon(s.icon)+tr(s.topic)+'</span></span>'+
    '<span class="story-text"><strong>'+tr(s.title)+'</strong><span>'+tr(s.lead)+'</span>'+storyStats(s)+'<b>'+t('阅读解读','Read story')+icon('arrow')+'</b></span></button>').join('')+'</div>';
  $('#projects .wrap').innerHTML=heading(2,'Research Projects')+'<div class="project-list">'+projects.map((p,i)=>
    '<article><div class="project-meta"><span>0'+(i+1)+'</span>'+tr(p.label)+'</div><h3>'+tr(p.title)+'</h3><p>'+tr(p.note)+'</p>'+external(p.link,tr(p.linkText))+'</article>').join('')+'</div>';
  $('#publications').innerHTML='<div class="section-head">'+heading(3,'Selected Publications')+
    '<div class="tabs"><button data-tab="0">'+t('论文','Papers')+'</button><button data-tab="1">'+t('著作','Books')+'</button></div></div><div id="scholar-panel"></div><div id="publications-list"></div>';
  renderScholar();renderPubs();
  $('#about .wrap').innerHTML='<div>'+heading(4,'About')+
    '<p>'+t('彭甲超，武汉工程大学法商学院副教授、硕士生导师。获中国地质大学（武汉）应用经济学博士学位，曾赴澳大利亚麦考瑞大学科学与工程学院访学。研究能源技术创新、能源供应链和绿色发展，关注碳市场政策如何影响企业决策，以及气候风险怎样沿着产业链传递。','Jiachao Peng is an associate professor and master’s supervisor at Wuhan Institute of Technology. He earned his PhD in applied economics from China University of Geosciences (Wuhan) and was a visiting scholar at Macquarie University in Australia. He studies energy innovation, supply chains and green development, with a focus on how carbon markets affect firms and how climate risks spread across industries.')+'</p>'+
    '<div class="profiles">'+external(scholar,'Google Scholar')+external(profile,t('学院主页','Faculty profile'))+external('https://orcid.org/0000-0002-6628-4830','ORCID')+external('https://communities.springernature.com/users/jiachao-peng','Springer Nature')+'</div></div>'+
    '<aside><h3>'+t('学术交流与合作','Get in touch')+'</h3><a href="mailto:'+email+'">'+icon('mail')+email+'</a>'+
    '<button class="contact">'+t('联系方式','Contact details')+icon('arrow')+'</button></aside>';
  $('footer .wrap').innerHTML='<span>© '+new Date().getFullYear()+' 彭甲超 · Jiachao Peng</span><a href="#home">'+t('返回顶部','Back to top')+icon('up')+'</a>';
  highlightNav();
}
const scholar='https://scholar.google.com/citations?user=d6wGZHMAAAAJ';
const lookup=p=>p.gsid?scholar+'&view_op=view_citation&citation_for_view=d6wGZHMAAAAJ:'+p.gsid:'https://scholar.google.com/scholar?q='+encodeURIComponent('"'+p.title+'"');
let role='all',sortBy='year';
const memory=new Map();
function count(key){
  try{return Number(localStorage.getItem('jp:'+key))||memory.get(key)||0}catch{return memory.get(key)||0}
}
function record(key){
  const value=count(key)+1;
  memory.set(key,value);
  try{localStorage.setItem('jp:'+key,value)}catch{}
  document.querySelectorAll('[data-count]').forEach(node=>{if(node.dataset.count===key)node.textContent=value});
}
function localStat(key,story=false){
  return '<span class="local">'+(story?t('本机阅读','Local reads'):t('本机点击','Local clicks'))+' <span data-count="'+key+'">'+count(key)+'</span></span>';
}
function sourceLink(p,label){
  const caption=label||(p.doi?t('原文','Source'):p.url?t('专著摘要','Book abstract'):t('学术检索','Look up'));
  return external(linkToPaper(p),caption).replace('<a ','<a data-open="'+p.id+'" ');
}
function metrics(p){
  const cite=p.cites?external('https://scholar.google.com/scholar?cites='+p.cites,t('被引 ','Cited by ')+p.citations):
    p.oa?external('https://openalex.org/'+p.oa,'OpenAlex · '+t('被引 ','Cited by ')+p.oaCitations):external(lookup(p),t('查引用','Check citations'));
  return '<div class="metrics">'+cite+(p.views?'<span>'+t('出版社访问 ','Publisher views ')+p.views.toLocaleString('en-US')+'</span>':'')+localStat('source-'+p.id)+'</div>';
}
function storyStats(s){
  const p=sourceFor(s);
  return '<small class="story-stats">'+localStat('story-'+s.id,true)+(p.citations?' · '+t('原论文被引 ','Paper citations ')+p.citations:'')+'</small>';
}
function renderScholar(){
  const stat=(value,label)=>'<div><b>'+value+'</b><span>'+label+'</span></div>';
  $('#scholar-panel').innerHTML='<div class="scholar-card"><div>'+external(scholar,'Google Scholar')+'<p>'+t('个人主页全部成果','Entire author profile')+' · 2026-12-29</p></div><div class="stats">'+
  stat('1,554',t('总被引','Citations'))+stat(22,t('h 指数','h-index'))+stat(31,t('i10 指数','i10-index'))+'</div></div>'+
  '<details class="notes"><summary>'+t('引用与阅读量如何统计？','How are citations and views counted?')+'</summary><p>'+
  t('以上为 Google 学术主页全部成果的快照。下方只列第一作者或通讯作者论文，兼任两者的按第一作者归类。逐篇引用来自 Google 学术或标明的 OpenAlex。没有核实数字时提供检索入口。出版社访问量来自原文页面，各平台统计口径不同。数据采集于 2026-12-29。科普卡片展示原论文的引用量。','The profile totals include all works. Papers below list first or corresponding authorship, with dual roles counted under first author. Figures were collected on 29 Dec 2026 from Google Scholar, OpenAlex where marked, and publisher pages. Publishers measure views differently. Unverified counts link to a search. Story citations refer to the source paper.')+
  '</p><p>'+t('本机阅读记录打开解读的次数，本机点击记录从本站打开原文、书目或题名检索的次数。只保存在当前浏览器，清除网站数据后重置。','Local reads count story opens. Local clicks count visits to a publication, book record or title search from this site. These counts stay in this browser and reset when site data is cleared.')+'</p></details>';
}
function renderPubs(){
  const list=pubTab?books:papers.filter(p=>role==='all'||role===p.role);
  if(!pubTab&&sortBy==='citations')list.sort((a,b)=>(b.citations??-1)-(a.citations??-1));
  document.querySelectorAll('[data-tab]').forEach((btn,i)=>btn.setAttribute('aria-pressed',pubTab===i));
  const roleName=r=>r==='first'?t('第一作者','First author'):t('通讯作者','Corresponding author');
  const controls=pubTab?'<div class="pub-tools">'+t('著作','Books')+' · '+books.length+'</div>':'<div class="pub-tools"><div class="roles">'+['all','first','corresponding'].map(r=>'<button data-role="'+r+'" aria-pressed="'+(role===r)+'">'+(r==='all'?t('全部','All'):roleName(r))+' '+papers.filter(p=>r==='all'||r===p.role).length+'</button>').join('')+'</div><select aria-label="'+t('论文排序','Sort papers')+'" id="sort"><option value="year">'+t('最新发表','Newest first')+'</option><option value="citations">'+t('被引优先','Most cited')+'</option></select></div>';
  $('#publications-list').innerHTML=controls+list.slice(0,expanded?list.length:5).map(p=>
    '<div class="publication"><time>'+p.year+'</time><div><h3>'+p.title+'</h3><p>'+p.authors.replace(/Jiachao Peng|彭甲超/g,'<strong>$&</strong>')+' · <em>'+p.journal+'</em></p>'+
    '<div class="pub-info">'+(pubTab?'':'<span class="author-role">'+roleName(p.role)+'</span>')+metrics(p)+'</div></div><div class="pub-links">'+sourceLink(p)+
    (stories.some(s=>s.id===p.id)?'<a href="#story/'+p.id+'">'+t('科普解读','Read story')+icon('arrow')+'</a>':'')+'</div></div>').join('')+
    (list.length>5?'<button id="expand">'+(expanded?t('收起','Show less'):t('展开其余 '+(list.length-5)+' 项','Show '+(list.length-5)+' more'))+icon('up')+'</button>':'');
  if(!expanded) $('#expand')?.classList.add('down');
  if($('#sort')){
    $('#sort').value=sortBy;
    $('#sort').onchange=e=>{sortBy=e.target.value;renderPubs();$('#sort').focus({preventScroll:true})};
  }
}

function openPanel(html,cls){
  dialog.className=cls;
  $('#panel').innerHTML=html;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  ($('#query')||$('#dismiss')).focus({preventScroll:true});
}
function readStory(i,back=false){
  const s=stories[i],p=sourceFor(s);
  record('story-'+s.id);
  openPanel('<article class="reader '+s.art+'">'+
    '<div class="reader-top">'+(back?'<button id="back">'+icon('arrow')+t('返回结果','Back to results')+'</button>':tr(s.topic))+'</div>'+
    '<h2 id="dialog-title">'+tr(s.title)+'</h2><p class="byline">'+p.journal+' · '+p.year+' · '+localStat('story-'+s.id,true)+'</p>'+
    '<img src="'+s.art+'.webp" alt="">'+s.paras.map(para=>'<p>'+tr(para)+'</p>').join('')+
    '<div class="citation">'+citation(p)+'</div></article>','reading');
  document.title=tr(s.title)+' · Jiachao Peng';
}
const storyIndex=()=>stories.findIndex(s=>location.hash==='#story/'+s.id);
function syncStory(){
  const n=storyIndex();
  if(n>=0) readStory(n);
  else if(dialog.open && dialog.classList.contains('reading'))dialog.close();
}
function leaveStory(){
  if(storyIndex()>=0){
    if(history.state?.previous) history.back();
    else {
      history.replaceState(null,'','#stories');
      $('#stories').scrollIntoView();
    }
  }
  document.title=t('彭甲超 Jiachao Peng · 能源与环境经济学','Jiachao Peng · Energy and Environmental Economics');
}
dialog.addEventListener('close',()=>{
  if(!dialog.open && dialog.classList.contains('reading')) leaveStory();
});
window.addEventListener('hashchange',syncStory);
function contact(){
  openPanel('<h2 id="dialog-title">'+t('联系我','Contact')+'</h2><p>'+t('学术交流、课题合作与科普分享，欢迎通过邮件联系。','For research, collaboration and science communication, please email me.')+'</p>'+
    '<div class="mailbox"><a href="mailto:'+email+'">'+email+'</a><button id="copy" aria-label="'+t('复制邮箱','Copy email')+'">'+icon('copy-icon')+'</button></div>'+
    '<small role="status" id="feedback"></small><a class="primary" href="mailto:'+email+'">'+icon('mail')+t('撰写邮件','Write an email')+'</a>','contact-panel');
}
let query='', category=0, catalog=false;
function search(all=false,restore=false){
  catalog=all;
  if(!restore){query='';category=0;}
  const cats=[t('全部','All'),tr(labels[1]),tr(labels[2]),t('论文','Papers'),t('著作','Books')];
  openPanel('<h2 id="dialog-title">'+(all?t('全部成果','Research index'):t('站内搜索','Search'))+'</h2>'+
    '<label class="searchbox">'+icon('search')+'<input type="text" enterkeyhint="search" id="query" aria-label="'+t('搜索','Search')+'" placeholder="'+t('搜索主题、题名、作者或年份…','Search by topic, title, author or year…')+'"></label>'+
    '<div class="filters">'+cats.map((c,i)=>'<button data-category="'+i+'">'+c+'</button>').join('')+'</div><div id="matches"></div>','search-panel');
  $('#query').value=query;
  function results(){
    query=$('#query').value;
    const terms=query.toLowerCase().trim().split(/\s+/);
    document.querySelectorAll('[data-category]').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===category));
    const rows=[stories,projects,papers,books].flatMap((group,i)=>group.flatMap((item,n)=>{
      if(category && category!==i+1) return [];
      const s=i===0?sourceFor(item):item;
      const source=JSON.stringify([item,s,cats[i+1],'彭甲超 Jiachao Peng']).toLowerCase();
      if(!terms.every(q=>source.includes(q))) return [];
      const text='<small>'+cats[i+1]+(s.year?' · '+s.year:'')+'</small><span>'+(i<2?tr(item.title):item.title)+'</span>';
      return i===0?'<button data-story="'+n+'">'+text+icon('arrow')+'</button>':i===1?external(item.link,text):sourceLink(s,text);
    }));
    if(!catalog && !category && terms.every(q=>(email+' 联系方式 副教授 武汉工程大学 彭甲超 jiachao peng contact about 个人简介').includes(q)))rows.push('<a href="#about"><small>'+tr(labels[4])+'</small><span>彭甲超 · Jiachao Peng</span>'+icon('arrow')+'</a>');
    $('#matches').innerHTML='<p role="status">'+(rows.length?t('共 '+rows.length+' 条',rows.length+' results'):t('没有匹配的内容，试试“光伏”或“创新”。','No matches. Try “solar” or “innovation”.'))+'</p>'+rows.join('');
    $('#matches').scrollTop=0;
  }
  $('#query').oninput=results;
  $('.filters').onclick=e=>{if(e.target.matches('button')){category=+e.target.dataset.category;results();}};
  results();
}
function toggleMenu(on){
  $('header').classList.toggle('open',on);
  $('#menu').setAttribute('aria-expanded',on);
  $('#menu').innerHTML=icon(on?'close':'bars');
}
function highlightNav(){
  const current=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3?4:
    ids.findLastIndex(id=>$('#'+id).getBoundingClientRect().top<=Math.max(100,innerHeight*.23));
  document.querySelectorAll('nav a').forEach((link,i)=>{
    if(i===current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('button,a');
  if(b?.id==='menu')return toggleMenu(!$('header').classList.contains('open'));
  if($('header').classList.contains('open')) toggleMenu(false);
  if(!b) return;
  if(b.dataset.open)record('source-'+b.dataset.open);
  if(b.matches('dialog a[href^="#"]'))dialog.close();
  if(b.matches('.contact')) contact();
  if(b.hasAttribute('data-story')){
    const n=+b.dataset.story;
    history.pushState({previous:location.hash||'#home'},'','#story/'+stories[n].id);
    readStory(n,dialog.open);
  }
  if(b.hasAttribute('data-all'))search(true);
  if(b.hasAttribute('data-role')){role=b.dataset.role;expanded=false;renderPubs();document.querySelector('[data-role="'+role+'"]').focus({preventScroll:true})}
  if(b.hasAttribute('data-tab')){pubTab=+b.dataset.tab;expanded=false;renderPubs();}
  switch(b.id){
    case 'dismiss':dialog.close();break;
    case 'back':leaveStory();search(catalog,true);break;
    case 'find':search();break;
    case 'lang':{
      english=!english;
      const url=new URL(location.href);
      if(english)url.searchParams.set('lang','en');else url.searchParams.delete('lang');
      if(location.protocol!=='file:')history.replaceState(null,'',url);
      render();break;
    }
    case 'expand':
      expanded=!expanded;renderPubs();
      if(!expanded)$('#publications').scrollIntoView();
      $('#expand').focus({preventScroll:true});break;
    case 'copy':
      try{await navigator.clipboard.writeText(email);$('#feedback').textContent=t('邮箱已复制','Email copied');}
      catch{
        const selection=window.getSelection();
        selection.selectAllChildren($('.mailbox a'));
        $('#feedback').textContent=t('已选中邮箱，请手动复制','Email selected. Copy the selected text.');
      }
  }
});
dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('header').classList.contains('open')){toggleMenu(false);$('#menu').focus();}
  if(e.key==='/' && !dialog.open && !e.ctrlKey && !e.altKey && !e.metaKey){e.preventDefault();search();}
});
window.addEventListener('scroll',highlightNav,{passive:true});
window.addEventListener('resize',highlightNav);
render();
syncStory();
