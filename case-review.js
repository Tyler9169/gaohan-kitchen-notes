(()=>{
 const previous=window.portfolioCaseBlocks,esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const moneyless=v=>v==null?'':esc(v);
 const table=(heads,rows)=>`<div class="process-table-wrap"><table><thead><tr>${heads.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 const choices={
 bin:[['地域与互动','上海 / 重庆两条作品','保留具体问题和完整回应，让观众理解人物差异。','地域只是入口，不能替代具体行为。'],['任务与旅程','2W去云南寻找一份爱情','预算、地点和目标组成清楚的任务。','需要事件推进；只堆风景不能支撑任务。'],['问题与建议','一个女生被你亲到可能就变了','把抽象关系问题变成一个具体情境。','保留前提和适用范围，不用花字扩大结论。']],
 gaohan:[['单项技法','满级煎鱼技能12个不为人知的细节','一次解决一个操作问题，段落各有判断依据。','适合作为优先展示案例：动作和解释可以一一对应。'],['食材利用','减少钱包压力的食材改造大法','番茄酱、气泡饮、番茄渣果酱沿同一食材展开。','保留食材流向；转到下一个用途前先交代承接关系。'],['对照解释','进阶牛扒技能要搞懂的奇怪理论','由常见疑问进入，比较不同处理条件。','保留条件与结果，避免把单个现象推广成通用结论。']]
 };
 window.portfolioCaseBlocks=account=>{
  const blocks=previous?previous(account):[];if(!choices[account])return blocks;
  const rows=window.PORTFOLIO_REVIEW_DATA?.[account]||[];
  const cards=`<div class="review-metric-cards">${rows.map(w=>`<article><a href="${esc(w.url)}" target="_blank" rel="noopener noreferrer"><img src="${esc(w.cover)}" alt="${esc(w.title)} 原视频封面" loading="lazy"><h4>${esc(w.title.split('#')[0])}</h4></a><p>${account==='bin'?'作品发布：':''}${esc(w.date)} · ${esc(w.duration)}</p><strong>${account==='gaohan'?moneyless(w.plays_display)+' 播放':moneyless(w.metrics?.likes)+' 点赞'}</strong></article>`).join('')}</div>`;
  const review={t:"代表案例",l:"",b:`<div class="process-wrap"><h4>同平台作品对比</h4>${cards}</div>`};
  blocks.splice(0,1,review,{t:'选题为什么保留，哪里要取舍',l:'结合任职期间作品做的本次复盘',b:`<div class="process-wrap">${table(['方向','对应作品','保留什么','取舍依据'],choices[account])}<p>${account==='bin'?'共同重点是让具体问题、人物回应与情境连在一起。素材整理与初剪优先保证这条线，再决定是否添加配乐或动效。':'优先用“单项技法”展示讲解能力，再用“食材利用”展示结构组织；“对照解释”必须同时呈现条件和结果，不能只给一个结论。'}</p></div>`});
  return blocks;
 };
})();
