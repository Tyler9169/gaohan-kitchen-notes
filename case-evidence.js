(() => {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const p = text => `<p>${esc(text)}</p>`;
  const chevron = '<span class="t-acc-chevron" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 6.5L8 10.5L12 6.5"/></svg></span>';
  const accordion = (id, title, body) => `<div class="t-acc" data-open="false"><button type="button" class="t-acc-head" aria-expanded="false" aria-controls="${id}">${esc(title)}${chevron}</button><div id="${id}" class="t-acc-panel" inert><div class="t-acc-panel-inner"><div class="process-detail">${body}</div></div></div></div>`;
  window.portfolioCaseBlocks = account => {
    const d = window.PORTFOLIO_CASE_NOTES?.[account];
    if (!d) return [];
    const cases = `<div class="process-wrap"><div class="process-intro case-summary-intro"><span class="process-tag">${esc(d.label)}</span>${p(d.intro)}<p class="process-note">${esc(d.scope)}</p>${d.scopeDetail?`<p class="process-note">${esc(d.scopeDetail)}</p>`:''}</div><div class="process-cases">${d.cards.map(c=>`<article class="process-case"><a class="process-cover" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${c.cover?`<img src="${esc(c.cover)}" alt="${esc(c.workTitle)} 原作品封面" loading="lazy">`:'<span>原作品</span>'}<span>查看原作品 ↗</span></a><div class="process-case-copy"><span class="process-tag">${account==='bin'?'作品发布：':''}${esc(c.date)}${account==='bin'?' · 标题与选材分析':''}</span><h4>${esc(c.title)}</h4><p class="process-work-title">${esc(c.workTitle)}</p><p class="process-metric">${esc(c.metric)}</p></div></article>`).join('')}</div></div>`;
    const workflow=`<div class="process-wrap"><ol class="process-steps">${d.steps.map((s,i)=>`<li><span>0${i+1}</span><div><h4>${esc(s[0])}</h4>${p(s[1])}<small>${esc(s[2])}</small></div></li>`).join('')}</ol>${accordion(`${account}-tools-use`,'工具放在哪一步使用',`<div class="process-review">${d.tools.map(t=>`<article><h5>${esc(t[0])}</h5>${p(t[1])}</article>`).join('')}</div>`)}</div>`;
    const blocks=[{t:'代表案例',l:'',b:cases},{t:'从素材到交付',l:'把工作过程讲清楚',b:workflow}];
    if(d.benchmarks){
      const b=`<div class="process-wrap"><div class="process-bench-grid">${d.benchmarks.map(a=>`<article><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer"><h4>${esc(a.name)} ↗</h4></a><h5>参考什么</h5>${p(a.learn)}<h5>如何用进方案</h5>${p(a.application)}<p class="process-note">取舍：${esc(a.difference)}</p></article>`).join('')}</div></div>`;
      blocks.push({t:'对标如何变成方案',l:'参考、取舍与具体应用',b});
    }
    return blocks;
  };
  document.addEventListener('click',event=>{
    const head=event.target.closest('.t-acc-head');
    if(!head) return;
    const acc=head.closest('.t-acc');
    const open=acc.dataset.open==='true';
    acc.dataset.open=String(!open);
    head.setAttribute('aria-expanded',String(!open));
    acc.querySelector('.t-acc-panel').inert=open;
  });
})();
