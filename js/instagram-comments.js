(() => {
  const cleanName=value=>String(value??'').trim().replace(/^(?:@\s*)+/, '');
  const name=(comment,accounts)=>cleanName(comment?.displayName??(comment?.account?accounts[comment.account]?.username:comment?.name));
  function isAuthor(comment,post,accounts,displayedOwner){
    const owner=cleanName(displayedOwner??accounts[post.owner]?.username);
    return !!owner&&name(comment,accounts)===owner;
  }
  function mention(reply,parent,post,accounts){
    const all=(post.comments||[]).flatMap(c=>[c,...(c.replies||[])]);
    const target=reply.replyToId&&all.find(c=>c.id===reply.replyToId);
    if(target)return name(target,accounts);
    const saved=cleanName(reply.replyTo);
    if(saved){const matches=all.filter(c=>name(c,accounts)===saved);if(matches.length===1)return name(matches[0],accounts);}
    return name(parent,accounts);
  }
  function body(text,target){
    const value=String(text??''),match=value.match(/^\s*(@+[^\s]+)\s*/);
    return match&&cleanName(match[1])===cleanName(target)?value.slice(match[0].length):value;
  }
  window.InstagramComments={cleanName,name,isAuthor,mention,body};
})();
