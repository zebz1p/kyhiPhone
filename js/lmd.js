(() => {
  const content=parent.LMD_CONTENT,esc=LmdQuestions.escape,rich=LmdQuestions.rich;
  const state=parent.PhoneRuntime.get('lmd-questions',{answers:content.questions});
  const core=LmdQuestions.create(state),main=document.getElementById('lmd-content'),header=document.getElementById('lmd-header');
  let view='question',selected=null,draft='';
  const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
  const answers=q=>`<section class="answer"><div class="answer-head me"><i></i>${esc(content.couple.me)}</div><p>${esc(q.mine)}</p></section><section class="answer"><div class="answer-head"><i></i>${esc(content.couple.partner)}</div><p>${esc(q.partner)}</p></section>`;
  function render(){
    const q=view==='past'?core.find(selected):core.current();
    header.innerHTML=view==='question'?`<span class="brand">LMD</span><img class="paper-star" src="${content.starImage}" alt="">`:`<button class="back" data-back aria-label="뒤로"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button><span class="top-title">${view==='history'?'지난 질문과 답변':'우리의 답변'}</span>`;
    if(view==='history')main.innerHTML=core.archive().map(q=>`<button class="list-row" data-question="${q.id}"><span class="number">${q.id}</span><span class="grow"><p>${esc(q.date)}</p><h3>${rich(q.question)}</h3></span>${arrow}</button>`).join('')||'<p class="empty">아직 남긴 답변이 없어요.</p>';
    else main.innerHTML=`<h1 class="page-title">오늘의 질문 #${q.id}</h1><hr class="rule"><h2 class="question">${rich(q.question)}</h2>${q.mine!==null?answers(q):`<form id="answer-form"><label class="field"><span>나의 답변</span><textarea name="answer" aria-label="나의 답변" maxlength="1500" required placeholder="오늘의 답변은 한 번만 남길 수 있어요!">${esc(draft)}</textarea></label><button class="primary" type="submit">답변 열기</button></form>`}${view==='question'&&q.mine!==null?'<button class="secondary" data-history>지난 질문과 답변</button>':''}`;
    const form=main.querySelector('form');if(form){form.oninput=()=>draft=form.elements.answer.value;form.onsubmit=e=>{e.preventDefault();if(core.answer(form.elements.answer.value)){parent.PhoneRuntime.flush();draft='';render();main.scrollTop=0;}};}
  }
  document.addEventListener('click',e=>{if(e.target.closest('[data-back]'))back();else if(e.target.closest('[data-history]')){view='history';render();main.scrollTop=0;}else{const row=e.target.closest('[data-question]');if(row){view='past';selected=row.dataset.question;render();main.scrollTop=0;}}});
  function back(){if(view==='past')view='history';else if(view==='history')view='question';else{parent.nativeExit();return;}render();main.scrollTop=0;}
  window.gameBack=()=>{back();return true;};render();
})();
