(()=>{
 const benchmarkMedia=[{"title": "底层逻辑解构鸡肉，理解胸、腿、翅、杂的区别和做法，不用死记硬背", "name": "杨光_建厨师", "url": "https://www.bilibili.com/video/BV1MNNj6kEtT/", "account": "https://space.bilibili.com/21950148", "cover": "assets/benchmark-media/yang-cover.jpg", "avatar": "assets/benchmark-media/yang-avatar.jpg"}, {"title": "老抽越浓稠，上色就越好吗？从发酵原理到炒牛河实测", "name": "硬核料理男子Tiger", "url": "https://www.bilibili.com/video/BV1gt896UEUh/", "account": "https://space.bilibili.com/12383027", "cover": "assets/benchmark-media/tiger-cover.jpg", "avatar": "assets/benchmark-media/tiger-avatar.jpg"}, {"title": "🔥我把大黄鱼做成了米其林！", "name": "主厨Will", "url": "https://www.bilibili.com/video/BV1tUVe6yE7f/", "account": "https://space.bilibili.com/286124890", "cover": "assets/benchmark-media/will-cover.jpg", "avatar": "assets/benchmark-media/will-avatar.jpg"}, {"title": "Is Basting Secretly B*llshit?", "name": "Chris Young", "url": "https://www.youtube.com/watch?v=3FHxYig9o1Y", "account": "https://www.youtube.com/@ChrisYoungCooks", "cover": "assets/benchmark-media/chris-cover.jpg"}];
 const previous=window.portfolioCaseBlocks;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const art=[
 '<circle cx="120" cy="72" r="36"/><circle cx="120" cy="72" r="19"/><path d="M120 18v18m0 72v18M66 72H48m126 0h18"/><path d="m120 72 52-38"/><path d="m157 33 16 0-1 16"/>',
 '<rect x="42" y="40" width="60" height="75" rx="8"/><rect x="90" y="25" width="60" height="90" rx="8"/><rect x="138" y="40" width="60" height="75" rx="8"/><path d="m106 72 12 12 20-27"/>',
 '<rect x="20" y="40" width="54" height="65" rx="8"/><rect x="94" y="40" width="54" height="65" rx="8"/><rect x="168" y="40" width="54" height="65" rx="8"/><path d="m39 60 17 12-17 12zm74 0 17 12-17 12zm74 0 17 12-17 12zM75 73h18m56 0h18"/>',
 '<path d="M46 25v88h156M65 93l35-24 35 10 40-40"/><circle cx="178" cy="40" r="20"/><path d="m168 40 7 7 13-16"/>'
 ];
 const diagram=(i)=>`<svg viewBox="0 0 240 145" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${art[i%4]}</svg>`;
 const more=(body)=>`<details class="visual-notes"><summary>查看说明</summary>${body}</details>`;
 window.portfolioCaseBlocks=account=>{
 const blocks=previous(account),d=window.PORTFOLIO_CASE_NOTES?.[account];if(!d)return blocks;
 return blocks.map(block=>{
 if(block.t==='从素材到交付'){
 const labels=account==='gaohan'?['明确问题','筛选参考','安排画面','核对复盘']:d.steps.map(x=>x[0]);
 const tags=account==='gaohan'?['一个问题','保留 / 舍弃','问题 → 操作 → 结果','检查 → 调整']:d.steps.map(x=>x[2].replace('交付：',''));
 return {...block,l:account==='gaohan'?'':'初剪流程示意',b:`<div class="visual-flow">${d.steps.map((s,i)=>`<article><span class="visual-step">0${i+1}</span>${diagram(i)}<h4>${esc(labels[i])}</h4><p>${esc(tags[i])}</p></article>`).join('')}</div>${more(`<div class="visual-explanations">${d.steps.map(s=>`<p><b>${esc(s[0])}</b> · ${esc(s[1])}</p>`).join('')}</div><div class="visual-tools">${d.tools.map(t=>`<p><b>${esc(t[0])}</b> · ${esc(t[1])}</p>`).join('')}</div>`)}`};
 }
 const doc=document.createElement('div');doc.innerHTML=block.b;
 if(block.t==='选题为什么保留，哪里要取舍'){
 const rows=[...doc.querySelectorAll('tbody tr')];
 const all=[...d.cards,...(window.PORTFOLIO_REVIEW_DATA?.[account]||[])];
 block={...block,t:'作品复盘',l:'对应原作品与本次分析',b:`<div class="visual-choice-grid">${rows.map((row,i)=>{const cells=[...row.children].map(x=>x.textContent);const w=all.find(w=>(w.workTitle||w.title||'').includes(cells[1])||cells[1].includes((w.workTitle||w.title||'').split('#')[0]));const fallback=all[i];const item=(account==='bin'&&i===0)?(window.PORTFOLIO_REVIEW_DATA.bin[0]):w;return `<article>${item?.cover?`<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer"><img src="${esc(item.cover)}" alt="${esc(item.workTitle||item.title)}" loading="lazy"></a>`:diagram(i)}<h4>${esc(cells[0])}</h4><p class="choice-source">对应作品：${esc(item?.workTitle||item?.title||cells[1])}</p><p>${esc(account==='gaohan'?['动作对应解释','一份食材，多种用途','条件与结果一起看'][i]:['保留完整回应','让任务推动旅程','保留结论前提'][i])}</p>${account==='bin'&&i===0?`<a class="choice-secondary" href="${esc(window.PORTFOLIO_REVIEW_DATA.bin[1].url)}" target="_blank" rel="noopener noreferrer">另一个案例：你喜欢重庆女生的火辣嘛？ ↗</a>`:''}${more(`<p>${esc(cells[2])}</p><p>${esc(cells[3])}</p>`)}</article>`}).join('')}</div>`};return block;
 }
 if(block.t==='对标如何变成方案'){
 const cards=[...doc.querySelectorAll('.process-bench-grid article')];cards.forEach((card,i)=>{const link=card.querySelector('a');const contents=[...card.children].filter(x=>x!==link).map(x=>x.outerHTML).join('');const m=benchmarkMedia[i];card.innerHTML=`<a class="benchmark-cover" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer"><img src="${esc(m.cover)}" alt="${esc(m.title)}" loading="lazy"><span>查看视频 ↗</span></a><a class="benchmark-account" href="${esc(m.account)}" target="_blank" rel="noopener noreferrer">${m.avatar?`<img src="${esc(m.avatar)}" alt="">`:''}<h4>${esc(m.name)} ↗</h4></a><p class="benchmark-title">${esc(m.title)}</p>`+more(contents)});
 return {...block,b:doc.innerHTML};
 }
 if(block.t==='调整前后，看具体画面'){
 doc.querySelector('.process-wrap>p')?.remove();return {...block,b:doc.innerHTML};
 }
 return block;
 });
 };
})();
