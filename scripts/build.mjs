import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
const styleVersion=createHash('sha256').update(await fs.readFile('public/typography.css')).digest('hex').slice(0,12);
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const paragraphs = text => String(text ?? '').split(/\n\s*\n/).map(part => '<p>'+escape(part).replace(/\n/g,'<br>')+'</p>').join('');
function articleBody(body) {
  return String(body ?? '').split(/\n\s*\n/).map(part => {
    const image = part.trim().match(/^!\[([^\]]*)\]\((\/uploads\/articles\/[\w.-]+)\)$/);
    if (!image) return paragraphs(part);
    return '<figure style="margin:1.5em 0"><img loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:auto" src="'+escape(image[2])+'" alt="'+escape(image[1])+'"></figure>';
  }).join('');
}
async function entries(kind) {
  const names = await fs.readdir('content/'+kind);
  const values = await Promise.all(names.filter(name=>name.endsWith('.json')).map(async name=>{
    const value=JSON.parse(await fs.readFile('content/'+kind+'/'+name,'utf8'));
    value.slug=name.slice(0,-5);
    return value;
  }));
  return values.filter(value=>value.published===true);
}
const template=await fs.readFile('src/index.html','utf8');
const projects=(await entries('projects')).sort((a,b)=>a.order-b.order);
const articles=(await entries('articles')).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
await fs.rm('dist',{recursive:true,force:true});
await fs.mkdir('dist/articles',{recursive:true});
await fs.cp('public','dist',{recursive:true});
const projectCard=item=>'<article id="'+escape(item.slug)+'">'+(item.cover?'<img style="width:100%;height:auto" src="'+escape(item.cover)+'" alt="">':'')+'<div class="project-heading"><div class="meta">'+escape(item.company)+'</div><h3>'+escape(item.title)+'</h3></div><div class="project-copy"><p>'+escape(item.summary)+'</p>'+(item.body?.trim()?'<details><summary><span class="project-show">查看项目详情</span><span class="project-hide">收起项目详情</span></summary><div class="project-detail-scroll" tabindex="0" role="region" aria-label="'+escape(item.title)+'项目详情">'+paragraphs(item.body)+'</div></details>':'')+'</div></article>';
const projectHTML=['工作项目','Vibe Coding 项目'].map(category=>{
  const cards=projects.filter(item=>(item.category || 'Vibe Coding 项目')===category);
  if (!cards.length) return '';
  return '<div class="project-group"><h3 class="group-title">'+category+'</h3><div class="workgrid">'+cards.map(projectCard).join('')+'</div></div>';
}).join('');
const footerProjects=projects.map(item=>{
  const label=item.footerTitle?.trim() || String(item.title ?? '').split(' · ')[0];
  return '<a href="#'+encodeURIComponent(item.slug)+'">'+escape(label)+'</a>';
}).join('');
const topics = [...new Set([...["AI 产品设计","模型选型与评测","AI 工作流与应用部署","Vibe Coding 实践"], ...articles.map(item => item.category || '其他文章')])];
function topicSection(topic) {
  const items = articles.filter(item => (item.category || '其他文章') === topic);
  if (!items.length) return '';
  const rows = items.map(item => '<a class="article-row" href="articles/'+encodeURIComponent(item.slug)+'.html"><h3>'+escape(item.title)+'</h3><time datetime="'+escape(item.date)+'">'+escape(item.date)+'</time><span aria-hidden="true">↗</span></a>');
  const extra = rows.length > 1 ? '<details class="older"><summary><span class="closed">展开其余 '+(rows.length-1)+' 篇</span><span class="opened">收起</span></summary><div class="topic-scroll" tabindex="0" role="region" aria-label="'+escape(topic)+'文章列表">'+rows.join('')+'</div></details>' : '';
  return '<section class="writing-topic"><h3>'+escape(topic)+' <small>'+items.length+' 篇</small></h3>'+rows[0]+extra+'</section>';
}
const articleHTML='<section class="writing" id="writing"><div class="kicker">WRITING</div><h2>边做，边写。</h2><div class="topic-grid">'+topics.map(topicSection).join('')+(articles.length?'':'<p>文章整理中。</p>')+'</div></section>';
const css='<style>.older summary{list-style:none;cursor:pointer;color:#2378cd;text-align:center;padding:20px;border-block:1px solid #e0e3e7;font-size:14px}.older summary::-webkit-details-marker{display:none}.older .opened{display:none}.older[open] .closed{display:none}.older[open] .opened{display:inline}.older summary:focus-visible{outline:2px solid #2b8bf2;outline-offset:4px}.writing{padding:70px 7%;border-top:1px solid #e6e7ea}.writing h2{font-size:44px;margin:12px 0 30px}.article-row{display:grid;grid-template-columns:1fr 110px 24px;gap:24px;align-items:center;border-top:1px solid #e0e3e7;padding:24px 0}.article-row h3{font:400 24px/1.5 Georgia,SimSun,serif;margin:0}.article-row>span,.article-row time,.empty-writing{color:#707581;font-size:13px}.article-row:hover h3{color:#2b8bf2}@media(max-width:700px){.article-row{grid-template-columns:1fr auto;gap:6px}.article-row h3{grid-column:1;grid-row:2;font-size:21px}.article-row time{grid-column:1;grid-row:3}.article-row>span:last-child{grid-column:2;grid-row:2}}.writing-topic{margin:28px 0;border:1px solid #bdc8d5;border-radius:14px;padding:clamp(16px,3vw,36px)}.writing-topic>h3{font-size:23px;margin:0 0 18px}.writing-topic small{font:normal 14px sans-serif;color:#606571} .topic-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:start; gap:18px; } .topic-grid:not(:has(details[open])) { grid-auto-rows:1fr; align-items:stretch; } .topic-grid .writing-topic { display:flex; flex-direction:column; } .topic-grid .writing-topic > .article-row { flex:1; display:flex; flex-direction:column; align-items:stretch; } .topic-grid .writing-topic > .article-row time { margin-top:auto; } .topic-grid .writing-topic > .article-row > span { position:absolute; right:0; bottom:12px; } .topic-grid .writing-topic { margin:0; padding:20px 24px 10px; min-width:0; } .topic-grid .writing-topic>h3 { display:flex; justify-content:space-between; align-items:baseline; gap:12px; font-size:20px; margin:0 0 12px; } .topic-grid .article-row { display:block; position:relative; padding:12px 0; } .topic-grid .article-row h3 { display:block; width:auto; max-width:none; margin:0 0 7px; font-size:clamp(18px,1.5vw,22px); line-height:1.45; } .topic-grid .article-row time { font-size:13px; } .topic-grid .article-row>span { float:right; } .topic-grid .writing-topic:has(details[open]) > .article-row { display:none; } .topic-scroll { --row-height:7.25rem; height:calc(2 * var(--row-height)); overflow-y:auto; overscroll-behavior-y:contain; scroll-snap-type:y mandatory; scrollbar-gutter:stable; } .topic-scroll .article-row { box-sizing:border-box; height:var(--row-height); scroll-snap-align:start; } .topic-scroll .article-row h3 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; } .topic-scroll:focus-visible {outline:2px solid #2378cd;outline-offset:2px} .topic-grid .older summary { padding:9px 0; border-bottom:0; text-align:left; } @media(max-width:760px){ .topic-grid{grid-template-columns:minmax(0,1fr);gap:12px}.topic-grid .writing-topic{padding:16px 18px 8px} } </style><link rel="stylesheet" href="typography.css?v='+styleVersion+'">';
await fs.writeFile('dist/index.html',template.replace('{{PROJECTS}}',projectHTML).replace('{{ARTICLES}}',articleHTML).replace('{{FOOTER_PROJECTS}}',footerProjects).replace('</head>',css+'</head>').replace('</style><main', '</style>'+css+'<main'));
for(const article of articles){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(article.date))throw Error('文章日期格式应为 YYYY-MM-DD');
  const page='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(article.title)+' · 卜文旭</title><link rel="stylesheet" href="../typography.css?v='+styleVersion+'"><style>body{margin:0;color:#20242c}</style><main class="reading"><a href="../index.html#writing">← 返回文章列表</a><h1>'+escape(article.title)+'</h1><time datetime="'+escape(article.date)+'">'+escape(article.date)+'</time>'+articleBody(article.body)+'</main></html>';
  await fs.writeFile('dist/articles/'+article.slug+'.html',page);
}
console.log('Built '+projects.length+' projects and '+articles.length+' articles');
