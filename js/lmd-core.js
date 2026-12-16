(() => {
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rich=value=>escape(value).replace(/\*\*(.+?)\*\*/gs,'<strong>$1</strong>').replace(/\*\*/g,'');
  function create(state){
    return {questions:state.answers,current:()=>state.answers[0],find:id=>state.answers.find(q=>String(q.id)===String(id)),archive:()=>state.answers.filter(q=>q.mine!==null),
      answer(text){const question=state.answers[0],value=String(text||'').trim();if(question.mine!==null||!value||value.length>1500)return false;question.mine=value;return true;}
    };
  }
  window.LmdQuestions={create,escape,rich};
})();
