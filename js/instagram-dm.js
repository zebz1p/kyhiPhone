(() => {
  const groups={miss:[['ㅋㅋ 보러가까?','나올 수 있나'],['나도','오늘 칼퇴?','빨리 보고싶다'],['간만에','드라이브 함 하까'],['얼마나?','얼마나 보고 싶은데 강영영~'],['통했는갑다','내 방송국 밑에 카펜데','내려올래?']],love:[['내가 더'],['나도 사랑해'],['뭐고 부끄럽게','내도'],['그럼 애교도 함 부려봐']],meal:[['대충 먹었다','형은?','밥 거르지 마']]};
  function reply(text,state,random=Math.random){
    const compact=text.replace(/\s+/g,'');
    let key=compact.includes('보고싶다')||compact.includes('보고싶어')?'miss':compact.includes('사랑해')?'love':compact.includes('밥은')?'meal':null;
    if(key==='meal')return [...groups.meal[0]];
    if(key){const pool=groups[key];state.bags ||= {};let bag=state.bags[key];if(!bag?.length){bag=pool.map((_,i)=>i);for(let i=bag.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}state.bags[key]=bag;}return [...pool[bag.shift()]];}
    for(const [word,result] of [['헤어지자','하지마라고 그거'],['그만하자','뭘 그만해'],['미워','왜 또 앙탈이고'],['밉다','왜 또 앙탈이고'],['싫어','난 좋아'],['어디야','나 학원'],['어디','인제 출발한다 10분 이따 내려온나'],['뭐해','일하지…']])if(compact.includes(word))return [result];
    const name=text.match(/(?:^|\s)(도운아|도운이|도우니|윤도운|야)(?=$|\s|[!?.,~])/u)?.[1];
    return name?[{도운아:'엉',도운이:'왜 우리 영혀니',도우니:'왜 우리 영혀니',윤도운:'왜용',야:'정색하지마라 무섭게'}[name]]:[];
  }
  window.InstagramDM={reply,groups};
})();
