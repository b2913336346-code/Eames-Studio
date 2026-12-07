(() => {
 const button=document.getElementById('content-menu-button');const menu=document.getElementById('content-mobile-menu');
 const close=()=>{if(menu&&button){menu.hidden=true;button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','打开菜单');}};
 button?.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'关闭菜单':'打开菜单');menu.hidden=!open;});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();button?.focus();}});
 document.addEventListener('click',e=>{if(menu&&!menu.hidden&&!menu.contains(e.target)&&!button.contains(e.target))close();});
 window.addEventListener('resize',()=>{if(innerWidth>=1024)close();});
 const type=document.getElementById('filter-type'),category=document.getElementById('filter-category');const cards=[...document.querySelectorAll('#content-results .content-card')];
 function filter(){let count=0;for(const card of cards){card.hidden=!!((type?.value&&card.dataset.kind!==type.value)||(category?.value&&card.dataset.category!==category.value));if(!card.hidden)count++;}const label=document.getElementById('filter-count');if(label)label.textContent='显示 '+count+' 条';const empty=document.getElementById('filter-empty');if(empty)empty.hidden=count!==0;}
 type?.addEventListener('change',filter);category?.addEventListener('change',filter);
})();
