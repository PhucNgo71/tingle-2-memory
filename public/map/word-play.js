// Free Play and Growth share the same card catalog and the active Map profile.
function createWordPlay({root,v,lang,show,mix,save,esc,arrow,link,text,countGame}) {
  const labels={
    cities:['Cities','Thành phố','도시','まち'],
    topics:['Topics','Chủ đề','주제','テーマ'],
    words:['words','từ','단어','ことば'],
    choose:['Choose a topic','Bé thích chủ đề nào?','주제를 골라요','テーマを えらぼう'],
    search:['Find a word or topic','Tìm từ hoặc chủ đề','단어나 주제 검색','ことば・テーマを さがす'],
    all:['All topics','Tất cả chủ đề','모든 주제','すべての テーマ'],
    lesson:['Lesson','Bài','학습','レッスン'],
    next:['Next lesson','Bài tiếp theo','다음 학습','つぎの レッスン'],
    pick:['Choose a lesson','Chọn bài khác','다른 학습 고르기','ほかの レッスン'],
    again:['Play again','Chơi lại','다시 하기','もういちど'],
    practice:['Review','Ôn lại','복습','おさらい'],
    known:['Words learned','Từ đã học','배운 단어','まなんだ ことば'],
    discover:['Explore cards','Khám phá thẻ','카드 탐험','カードを みよう'],
    hear:['Listen and choose','Nghe và chọn','듣고 고르기','きいて えらぼう'],
    spell:['Build the word','Ghép chữ','철자 맞추기','つづりを つくろう'],
    pair:['Match pairs','Ghép đôi','짝 맞추기','ペアさがし'],
    listen:['Listen again','Nghe lại','다시 듣기','もういちど きく'],
    correct:['That’s right!','Đúng rồi!','정답이에요!','せいかい！'],
    try:['Try again!','Bé thử lại nhé!','다시 해 봐요!','もういちど！'],
    done:['Well done!','Bé làm được rồi!','잘했어요!','よくできたね！'],
    finish:['Finish','Hoàn thành','완료','おわり'],
    forward:['Next','Tiếp theo','다음','つぎへ'],
    back:['Back','Quay lại','뒤로','もどる'],
    card:['Card','Thẻ','카드','カード'],
    draft:['New word · picture and recorded audio pending','Từ mới · đang bổ sung hình và bản thu âm','새 단어 · 그림과 녹음 준비 중','あたらしいことば・絵と録音は準備中'],
    complete:['All words learned!','Bé đã học hết kho từ!','모든 단어를 배웠어요!','ぜんぶ まなんだよ！']
  }
  const tr=k=>labels[k][['en','vi','ko','ja'].indexOf(lang())]
  const num=n=>n.toLocaleString(lang())
  const title=t=>esc(t.name[lang()])
  const total=()=>num(v.ids.length)+' '+tr('words')
  const tabs=(growth,active=false)=>`<div class="vw-tabs">
    <button aria-pressed="${!active}" data-open="${growth?'growth':'cities'}">${tr('cities')} · 33</button>
    <button aria-pressed="${active}" data-v="${growth?'guide':'free'}">${tr('topics')} · ${total()}</button></div>`
  const btn=(action,label,cls='vw-link')=>`<button class="${cls}" data-v="${action}">${label}</button>`
  const primary=(action,label)=>btn(action,label+' '+arrow,'mp-start')
  const nav=()=>`<div class="mp-nav">${link('menu',text('change'))}${link('map',text('map'))}</div>`
  const head=h=>`<h2 tabindex="-1">${h}</h2>`
  const progress=()=>`<p class="vw-progress">${tr('known')} <b>${num(v.count())} / ${total()}</b></p>`
  const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').normalize('NFC')
  const mode=()=>guided?'Growth':'Free Play'
  const tag=()=>`<div class="mp-tag">${mode()} · ${tr('topics')}</div>`
  const label=u=>tr('lesson')+' '+(u.index+1)+'/'+u.topic.lessons.length
  const sound=(c,i)=>btn('hear:'+i,`${v.art(c)}<strong>${v.word(c)}</strong><small>${v.meaning(c)}</small>`,'vw-word')
  const strip=cards=>`<div class="vw-cards">${cards.map(sound).join('')}</div>`
  const status=(cards)=>`<small>${v.knownCount(cards)}/${cards.length} ${tr('words')}</small>`
  const showView=html=>show('words',html)
  let guided=false, group=-1, query='', topic=null, unit=null, scene='', reviewing=false
  let game='', queue=[], step=0, slips=false, solved=false, timeout
  let deck=[], matched=[], first=-1, busy=false, chars=[], typed=[], pool=[], options=[]
  const beginView=name=>{clearTimeout(timeout);scene=name}
  const reviewButton=()=>v.review().length?btn('review',tr('practice')+' · '+v.review().length,'vw-review'):''
  function library(){
    beginView('library')
    showView(`${tag()}${head(tr('choose'))}${tabs(guided,true)}
      <div class="vw-controls"><input type="search" autocomplete="off" placeholder="${tr('search')}" aria-label="${tr('search')}">
      <select aria-label="${tr('topics')}"><option value="-1">${tr('all')} · ${v.sections.length}</option>
      ${v.groups.map((g,i)=>`<option value="${i}">${esc(g[lang()])}</option>`).join('')}</select></div>
      <div class="vw-info">${link('menu',text('change'))}${progress()}${reviewButton()}</div>
      <div class="vw-library"></div>${nav()}`)
    const input=root.querySelector('input'), select=root.querySelector('select')
    input.value=query;select.value=group
    input.oninput=()=>{query=input.value;filter()}
    select.onchange=()=>{group=+select.value;filter()}
    filter()
  }
  function filter(){
    const q=normal(query.trim())
    const output=v.sections.map((s,i)=>{
      if(group!==-1&&s.group!==group)return ''
      if(!q||normal(s.name.en+' '+s.name[lang()]).includes(q)){
        return btn('topic:'+i,`${v.art(s.cards[0],true)}<b>${title(s)}</b>${status(s.cards)}`,'vw-topic')
      }
      return s.cards.filter(c=>normal(c.word+' '+(c.meanings[lang()]||'')).includes(q))
        .map(c=>btn('jump:'+v.ids.indexOf(c.id),`${v.art(c,true)}<b>${v.word(c)}</b><small>${v.meaning(c)}</small>`,'vw-topic')).join('')
    }).join('')
    root.querySelector('.vw-library').innerHTML=output||`<p>${text('empty')}</p>`
  }
  function lessons(){
    beginView('lessons')
    showView(`${tag()}${head(title(topic))}
      <div class="vw-info">${btn('library',tr('all'))}${status(topic.cards)}</div>
      <div class="vw-lessons">${topic.lessons.map((u,i)=>btn('unit:'+i,
        `<span><b>${tr('lesson')} ${i+1}</b>${status(u.items)}</span>
         <span class="vw-mini">${u.items.map(c=>v.art(c,true)).join('')}</span>
         <i>${v.complete(u)?'✓':arrow}</i>`,'vw-unit')).join('')}</div>${nav()}`)
  }
  function lesson(u){
    beginView('lesson')
    reviewing=false;unit=u;topic=u.topic
    const next=v.after(u)
    const activity=(name,img)=>btn(name,`<img src="/home/${img}.webp" alt=""><b>${tr(name)}</b>`,'vw-activity')
    const heading=guided?`${tag()}${head(title(topic))}${tabs(true,true)}${progress()}`:
      `${tag()}${head(title(topic))}${btn('lessons',tr('pick'))}`
    showView(`${heading}
      <section class="mp-plan vw-plan">
        <div class="vw-info"><b>${label(u)}</b>${status(u.items)}</div>
        ${strip(u.items)}
        ${guided?`<div class="mp-steps"><span class="mp-now"><i>1</i>${tr('discover')}</span><span><i>2</i>${tr('hear')}</span></div>
          ${primary('begin',v.complete(u)?tr('practice'):v.knownCount(u.items)?text('resume'):text('play'))}`:
          `<div class="vw-actions">${activity('discover','peek')}${activity('hear','find')}${activity('pair','memory')}${activity('spell','jigsaw')}</div>`}
      </section>
      ${guided?`<div class="vw-info">${btn('library',tr('pick'))}${reviewButton()}</div>
        <p class="vw-hint">${next?tr('next')+' · '+title(next.topic)+' · '+label(next):tr('complete')}</p>`:
        btn('library',tr('all'))}
      ${nav()}`)
  }
  function start(name,items=unit.items){
    beginView('game')
    game=name;step=0
    queue=name==='discover'?[...items]:mix(items)
    if(guided&&!reviewing){v.record.current=unit.key;save()}
    if(game==='pair'){
      deck=mix(queue.flatMap(c=>[{c,image:true},{c,image:false}]))
      matched=[];first=-1;busy=false;slips=false
      pairs()
    }else round()
  }
  const current=()=>queue[step]
  function header(){
    return `<div class="vw-info vw-top">${btn('exit','‹ '+tr('back'))}<span>${reviewing?tr('practice'):title(topic)}</span><b>${game==='pair'?matched.length/2:step+1}/${queue.length}</b></div>`
  }
  const repeat=()=>btn('sound','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l5 4V5L7 9ZM16 9q3 3 0 6M19 5q6 7 0 14"/></svg>'+tr('listen'),'vw-audio')
  const foot=()=>'<div class="vw-result" role="status"></div><div class="vw-next"></div>'
  function round(){
    const c=current()
    slips=false;solved=false
    if(game==='hear'){
      // A review may contain just one word. Fill the other choices from its topic.
      const others=mix(c.topic.cards.filter(x=>x.id!==c.id)).slice(0,2)
      options=mix([c,...others])
    }
    if(game==='spell'){
      chars=Array.from(c.word)
      pool=mix(chars.filter(ch=>/[a-z]/i.test(ch)))
      typed=[]
    }
    renderRound()
    v.speak(c)
  }
  function renderRound(){
    const c=current()
    let body=''
    if(game==='discover'){
      body=`${btn('sound',v.art(c),'vw-bigpic')}${head(v.word(c))}<p class="vw-meaning">${v.meaning(c)}</p>${c.pending?`<p class="vw-hint">${tr('draft')}</p>`: ''}
      ${c.example?`<div class="vw-example" lang="en">${esc(c.example)}${lang()!=='en'&&(c.examples?.[lang()]||(lang()==='vi'&&c.exampleVi))?`<small lang="${lang()}">${esc(c.examples?.[lang()]||c.exampleVi)}</small>`:''}</div>`:''}
      <div class="vw-info">${repeat()}${primary('next',step<queue.length-1?tr('forward'):guided?tr('hear'):tr('finish'))}</div>`
    }else if(game==='hear'){
      body=`${head(tr('hear'))}${repeat()}
        <div class="vw-options">${options.map((x,i)=>btn('guess:'+i,v.art(x)+'<span class="vw-sr">'+tr('card')+' '+(i+1)+'</span>','vw-option')).join('')}</div>${foot()}`
    }else{
      body=`${head(tr('spell'))}${btn('sound',v.art(c,false,'cue'),'vw-smallpic')}
        <p>${v.meaning(c)}</p><div class="vw-slots" lang="en"></div><div class="vw-keys"></div>${foot()}`
    }
    showView(`${header()}<section class="mp-plan vw-round">${body}</section>`)
    if(game==='spell')letters()
  }
  function letters(){
    let n=0
    root.querySelector('.vw-slots').innerHTML=chars.map(ch=>/[a-z]/i.test(ch)?
      `<b>${n++<typed.length?ch:'·'}</b>`:`<span>${ch===' '?'&nbsp;':esc(ch)}</span>`).join('')
    root.querySelector('.vw-keys').innerHTML=pool.map((ch,i)=>`<button data-v="letter:${i}" ${typed.includes(i)?'disabled':''}>${ch}</button>`).join('')
  }
  function wrong(b){
    slips=true;b.classList.add('vw-wrong')
    root.querySelector('.vw-result').textContent=tr('try')
    v.speak(current())
  }
  function correct(){
    if(solved)return
    solved=true
    const c=current()
    v.mark(c,!slips)
    v.speak(c)
    root.querySelector('.vw-result').textContent=[tr('correct'),c.word,c.meanings[lang()]].filter(Boolean).join(' · ')
    root.querySelector('.vw-next').innerHTML=primary('next',step<queue.length-1?tr('forward'):tr('finish'))
    root.querySelector('.vw-next button').focus({preventScroll:true})
  }
  function next(){
    if(game!=='discover'&&!solved)return
    if(++step<queue.length)return round()
    if(game==='discover'&&guided)return start('hear',queue)
    finish()
  }
  function pairs(){
    showView(`${header()}${head(tr('pair'))}
      <div class="vw-pairs">${deck.map(({c,image},i)=>{
        const up=first===i||matched.includes(i)
        return btn('flip:'+i,up?(image?v.art(c):v.word(c)):'?','vw-tile'+(up?' vw-up':'')+(matched.includes(i)?' vw-matched':''))
      }).join('')}</div>`)
  }
  function flip(i){
    if(busy||first===i||matched.includes(i))return
    const c=deck[i].c
    if(first<0){first=i;pairs();v.speak(c);return}
    const a=first
    if(deck[a].c.id===c.id){
      first=-1;matched.push(i,a)
      v.mark(c,!slips);slips=false
      pairs();v.speak(c)
      if(matched.length===deck.length){busy=true;timeout=setTimeout(finish,950)}
    }else{
      busy=true;slips=true
      const tile=root.querySelector('[data-v="flip:'+i+'"]')
      tile.classList.add('vw-up');tile.innerHTML=deck[i].image?v.art(c):v.word(c)
      v.speak(c)
      timeout=setTimeout(()=>{first=-1;busy=false;pairs()},1050)
    }
  }
  function finish(){
    beginView('finish')
    if(game!=='discover')countGame()
    if(guided&&!reviewing&&v.complete(unit)){
      v.record.current=v.after(unit)?.key
      save()
    }
    result()
  }
  function result(){
    const nextUnit=reviewing?v.current():v.after(unit)
    const line=game==='discover'?tr('discover'):tr('done')
    const more=guided&&nextUnit?primary('advance',tr('next')):primary('exit',tr('pick'))
    showView(`<section class="mp-plan vw-round">
      <img class="vw-friend" alt="" src="/tingle-adventure-friend.webp">
      ${head(line)}${progress()}${strip(queue)}
      ${reviewButton()}<div>${more}</div>${btn('again',tr('again'))}</section>${nav()}`)
  }
  function exit(){
    if(reviewing){reviewing=false;guided?lesson(v.current()):library()}
    else lesson(unit)
  }
  function open(growth){
    guided=growth;group=-1;query='';reviewing=false
    if(growth)lesson(v.current());else library()
  }
  function redraw(){
    if(scene==='game'){
      if(game==='pair'){busy=false;first=-1;clearTimeout(timeout);if(matched.length===deck.length)finish();else pairs()}
      else if(solved)next()
      else renderRound()
    }else if(scene==='lesson')lesson(unit)
    else if(scene==='finish')result()
    else if(scene==='lessons')lessons()
    else library()
  }
  root.addEventListener('click',e=>{
    const b=e.target.closest('[data-v]')
    if(!b)return
    const [a,n]=b.dataset.v.split(':'),i=Number(n)
    if(a==='free'||a==='guide')open(a==='guide')
    else if(a==='library')library()
    else if(a==='topic'){topic=v.sections[i];lessons()}
    else if(a==='lessons')lessons()
    else if(a==='unit')lesson(topic.lessons[i])
    else if(a==='jump'){
      const c=v.book.get(v.ids[i])
      lesson(c.topic.lessons.find(u=>u.items.includes(c)))
      v.speak(c)
    }else if(a==='hear'&&n!==undefined)v.speak((scene==='finish'?queue:unit.items)[i])
    else if(a==='review'){
      const due=v.review().slice(0,5).map(id=>v.book.get(id))
      if(due.length){reviewing=true;start('hear',due)}
    }else if(a==='begin'){
      const left=unit.items.filter(c=>!v.known(c.id))
      start('discover',left.length?left:unit.items)
    }else if(['discover','hear','spell','pair'].includes(a))start(a)
    else if(a==='sound')v.speak(current())
    else if(a==='guess'&&!solved){
      if(options[i]===current()){b.classList.add('vw-right');correct()}else wrong(b)
    }else if(a==='letter'&&!solved&&!typed.includes(i)){
      if(pool[i]!==chars.filter(ch=>/[a-z]/i.test(ch))[typed.length])return wrong(b)
      typed.push(i);letters()
      root.querySelector('.vw-result').textContent=''
      if(typed.length===pool.length)correct()
    }else if(a==='next')next()
    else if(a==='advance'){
      const next=reviewing?v.current():v.after(unit)||v.current()
      v.record.current=next.key
      save()
      lesson(next)
    }
    else if(a==='exit')exit()
    else if(a==='flip')flip(i)
    else if(a==='again')start(game,queue)
  })
  return {tabs,redraw,total}
}
