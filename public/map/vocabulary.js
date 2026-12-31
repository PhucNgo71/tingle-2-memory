// Use the same topic order, card IDs, illustrations and recordings as /cards.
// City words retain their original keys so that both routes count them only once.
function vocabularyIndex({topics,groups,more,illustrations,cityOf,translations,expansion=[]}) {
  const names = new Map(topics.map(([id,,name,list])=>[id,{id,name,list}]))
  const drawn = new Map()
  for(const {id,en,vi,ko,ja,words} of illustrations){
    if(!names.has(id)) names.set(id,{id,name:{en,vi,ko,ja},list:''})
    drawn.set(id,words)
  }
  const expanded=new Map(expansion.map(t=>[t.id,t.words]))
  const book=new Map(), sections=[], languages=['vi','ko','ja']
  for(const [group,[,groupName,keys]] of groups.entries()){
    for(const key of keys.split(' ')){
      const topic=names.get(key)
      if(!topic)continue
      const cards=[]
      function add(id,word,file,meanings,url,clip,example='',exampleVi='',examples={},pending=false){
        const c={id,word,file,meanings,url,clip,example,exampleVi,examples,pending,topic,ai:file.startsWith('ai/')}
        if(book.has(id))throw Error("Duplicate card ID: "+id)
        book.set(id,c)
        cards.push(c)
      }
      for(const w of topic.list.split(' ').filter(Boolean)){
        const city=cityOf(w)
        const meanings=Object.fromEntries(languages.map(l=>[l,translations[l].word[w][0]]))
        add(w,w,w,meanings,`/map/voice/${city.no}.json`,w,city.why[w],translations.vi.word[w][1].replace(/[[\]]/g,''),Object.fromEntries(languages.map(l=>[l,translations[l].word[w][1].replace(/[[\]]/g,'')])))
      }
      for(const [file,w,vi,ko,ja] of more[key]||[]){
        add(key+'/'+file,w,file,{vi,ko,ja},`/cards/more-voice/${key}.json`,file)
      }
      for(const w of drawn.get(key)||[]){
        add(key+'/ai/'+w.id,w.en,'ai/'+w.id,{vi:w.vi,ko:w.ko,ja:w.ja},
          `/cards/more-voice/illustrated-${key}.json`,w.id,w.example,w.example_vi)
      }
      for(const w of expanded.get(key)||[]){
        add(key+'/'+w.picture,w.word,w.picture,w.meaning,...w.voice,w.sentence.en,w.sentence.vi,w.sentence,true)
      }
      if(!cards.length)continue
      // Short words first. Balance the last two lessons to avoid a one-card quiz.
      cards.sort((a,b)=>a.word.length-b.word.length)
      const lessons=[], parts=Math.ceil(cards.length/5)
      let at=0
      for(let index=0;index<parts;index++){
        const length=Math.ceil((cards.length-at)/(parts-index))
        const items=cards.slice(at,at+length)
        lessons.push({topic,index,items,key:items[0].id})
        at+=length
      }
      Object.assign(topic,{cards,lessons,group,groupName})
      sections.push(topic)
    }
  }
  // Alternate topics. The first short lesson of every topic precedes its longer ones.
  const path=[]
  for(let i=0;sections.some(s=>s.lessons[i]);i++){
    for(const section of sections)if(section.lessons[i])path.push(section.lessons[i])
  }
  return {book,sections,path,ids:[...book.keys()],groups:groups.map(g=>g[1])}
}

function topicWords({index,state,language,known,save,learn,drawPts,play,cityName,cityOf,esc}) {
  const {ids,book,sections,path}=index
  const record=state.vocabulary??={review:[]}
  const word=c=>esc(c.word)
  const meaning=c=>esc(c.meanings[language()]||'')
  const knownCount=cards=>cards.filter(c=>known(c.id)).length
  const complete=unit=>unit.items.every(c=>known(c.id))
  const current=()=>path.find(u=>u.key===record.current&&!complete(u))||path.find(u=>!complete(u))||path[0]
  const after=unit=>{
    const i=path.indexOf(unit)
    return [...path.slice(i+1),...path.slice(0,i+1)].find(u=>!complete(u))
  }
  const review=()=>[...new Set([...state.again,...record.review])].filter(id=>book.has(id))
  function mark(c,clean){
    const id=c.id
    learn(id,clean)
    state.got[id]=1
    const list=c.url.startsWith('/map/')?state.again:record.review
    const at=list.indexOf(id)
    if(!clean&&at<0)list.push(id)
    if(clean&&at>=0)list.splice(at,1)
    // Topic scores count toward the child’s total without creating city stamps.
    state.pts.vocabulary=(state.pts.vocabulary||0)+(clean?15:10)
    save()
    drawPts()
  }
  // Draft cards have no reviewed illustration/recording yet. Use a legible text card;
  // never request nonexistent media or imply that it is present.
  const art=(c,lazy=false,kind='word')=>c.pending
    ? `<span class="vw-image vw-text-card"><span>${kind==='cue'?(meaning(c)||esc(c.example.replace(new RegExp(c.word.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&'),'gi'),'___'))):word(c)}</span></span>`
    :`<span class="vw-image${c.ai?' vw-ai':''}"><img ${lazy?'loading="lazy" ':''}src="/archive-images/v1/cards/${c.file}.webp" alt=""></span>`
  const summary=id=>{
    const c=book.get(id)
    return `${art(c,true)}${word(c)}<span class="mean">${meaning(c)}</span>`
  }
  function shelf(id){
    const c=book.get(id),place=cityOf(id)
    return `<button data-w="${id}">${summary(id)}<small>${place?cityName(place):esc(c.topic.name[language()])}</small></button>`
  }
  return {...index,record,knownCount,complete,current,after,review,mark,art,summary,shelf,word,meaning,
    count:()=>ids.filter(known).length, known, speak:c=>play(c)}
}
