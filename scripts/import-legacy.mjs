import fs from 'node:fs/promises';import path from 'node:path';import crypto from 'node:crypto';import {ROOT,validDate} from './build.mjs';
const legacy=path.resolve(ROOT,'../个人网站维护/壁纸连续撕纸预览');const older=path.resolve(ROOT,'../个人网站维护/sky-tear');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');const report={source:legacy,articles:[],vibes:[],images:[],skipped:[],datePolicy:'保留旧站设置，不使用导入时间、文件时间或 Git 时间补造日期；旧草稿保持草稿'};
const summary=body=>body.replace(/!\[[^\]]*\]\([^)]*\)/g,'').split(/\n\s*\n/).map(s=>s.replace(/^[#\s　]+/,'').trim()).find(s=>s.length>35)?.replace(/\s+/g,' ').slice(0,150)||'';
const bodyPaths=body=>body.replaceAll('/uploads/','/assets/uploads/');
const articleBody=body=>bodyPaths(body).replace(/^([一二三四五六七八九十]+、[^\n]+)$/gm,'## $1');
async function writeEntry(kind,slug,data){const dest=path.join(ROOT,'content',kind,slug+'.json');try{await fs.access(dest);report.skipped.push(kind+'/'+slug);return false;}catch{}await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,JSON.stringify(data,null,2)+'\n');return true;}
for(const file of (await fs.readdir(path.join(legacy,'content/articles'))).filter(n=>n.endsWith('.json')).sort()){
 const raw=await fs.readFile(path.join(legacy,'content/articles',file),'utf8');const d=JSON.parse(raw);const slug=file.slice(0,-5);let source=d.source||'';if(!source)try{source=JSON.parse(await fs.readFile(path.join(older,'content/articles',file),'utf8')).source||'';}catch{}
 const data={title:d.title,slug,type:slug.startsWith('xhs-')?'thought':'article',category:d.category||'个人思考',description:d.description||summary(d.body),body:articleBody(d.body||''),cover:d.cover?bodyPaths(d.cover):'',createdDate:d.createdDate||'',publishDate:d.date||'',updatedDate:d.updatedDate||'',tags:d.tags||[],series:d.series||'',featured:!!d.featured,draft:d.published!==true,sortOrder:d.order||0,source,legacyImport:{filename:file,originalCategory:d.category,originalDate:d.date||'',originalPublished:!!d.published,sourceSHA256:hash(raw)}};
 // Preserve existing state; a missing date on a legacy draft is not permission to publish it.
 if(!data.draft&&!validDate(data.publishDate))throw Error('旧站公开文章缺少合法日期：'+file);
 const written=await writeEntry('thoughts',slug,data);report.articles.push({file,slug,title:d.title,draft:data.draft,publishDate:data.publishDate,sourceSHA256:hash(raw),written});
}
const vibeSpec={
 'yingji':{category:'Android 应用',status:'in_progress',techStack:['Kotlin','Jetpack Compose','MVVM','Room','Coroutines / Flow','DeepSeek API'],map:{idea:['产品出发点'],implementation:['实现与技术','推荐链路'],result:['公开交付']}},
 'linkmind':{category:'AI 应用',status:'planned',techStack:[],map:{idea:['产品问题与定位'],productDesign:['核心体验设计','可靠性与控制'],result:['方案交付']}},
 'eames-book':{category:'Web 应用',status:'archived',techStack:['Astro','TypeScript','Markdown / MDX'],map:{idea:['探索目标'],implementation:['实现与验证'],result:['已完成的体验','阶段记录']}},
 'video-workflow':{category:'开发实验',status:'planned',techStack:[],map:{productDesign:['选片','剪辑与看片','发布与复盘']}}
};
for(const [slug,spec] of Object.entries(vibeSpec)){
 const file=slug+'.json';const raw=await fs.readFile(path.join(legacy,'content/projects',file),'utf8');const d=JSON.parse(raw);const blocks=(d.body||'').split(/\n\s*\n/).map(block=>{const [title,...lines]=block.split('\n');return {title,text:lines.join('\n')};});const stages={};const used=new Set();
 for(const [stage,headings] of Object.entries(spec.map)){const matched=blocks.filter(b=>headings.includes(b.title));if(matched.length){stages[stage]=matched.map(b=>'### '+b.title+'\n\n'+b.text).join('\n\n');matched.forEach(b=>used.add(b.title));}}
 const extra=blocks.filter(b=>!used.has(b.title)).map(b=>'## '+b.title+'\n\n'+b.text).join('\n\n');
 const data={title:d.title,slug,description:d.summary||'',category:spec.category,status:spec.status,cover:d.cover||'',gallery:d.gallery||[],features:d.visual?d.visual.split('\n').filter(Boolean):[],aiTools:d.aiTools||[],techStack:d.techStack||spec.techStack,demoUrl:d.demoUrl||'',sourceUrl:d.sourceUrl||'',startDate:d.startDate||'',endDate:d.endDate||'',isOngoing:spec.status==='in_progress',createdDate:d.createdDate||'',publishDate:d.date||d.publishDate||'',updatedDate:d.updatedDate||'',featured:d.published===true,sortOrder:d.order||0,developmentProcess:stages,body:extra,tags:d.tags||[],draft:d.published!==true,legacyImport:{filename:file,company:d.company,category:d.category,originalPublished:!!d.published,originalOrder:d.order,originalBody:d.body,visual:d.visual,detailTitle:d.detailTitle,detailNote:d.detailNote,sourceSHA256:hash(raw)}};
 const written=await writeEntry('vibe-projects',slug,data);report.vibes.push({file,slug,title:d.title,status:data.status,publishDate:data.publishDate,written});
}
// Copy already captured local media byte-for-byte; no new remote download is needed.
const sourceMedia=path.join(legacy,'public/uploads/articles');const destMedia=path.join(ROOT,'assets/uploads/articles');await fs.mkdir(destMedia,{recursive:true});
for(const file of await fs.readdir(sourceMedia)){const bytes=await fs.readFile(path.join(sourceMedia,file));const dest=path.join(destMedia,file);try{const current=await fs.readFile(dest);if(hash(current)!==hash(bytes))throw Error('目标图片已存在且内容不同：'+file);}catch(e){if(e.code==='ENOENT')await fs.writeFile(dest,bytes);else throw e;}report.images.push({file,bytes:bytes.length,sha256:hash(bytes)});}
await fs.mkdir(path.join(ROOT,'docs/import'),{recursive:true});await fs.writeFile(path.join(ROOT,'docs/import/legacy-import-manifest.json'),JSON.stringify(report,null,2)+'\n');console.log({articles:report.articles.length,publishedArticles:report.articles.filter(d=>!d.draft).length,draftArticles:report.articles.filter(d=>d.draft).length,vibes:report.vibes.length,images:report.images.length,skipped:report.skipped.length});
