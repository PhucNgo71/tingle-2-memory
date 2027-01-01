// One set of cities, games and player progress. This view only chooses what to play.
function createPlayMenu({vocab,save,esc,mix,countGame,root, state, stops, games, levels, language, cityName, country, gameName,
  gameHint, levelName, sight, picture, listen, recommended, knows, friend, enter, world, playFree, playRoute}) {
  const labels = {
    question:['How do you want to play today?', 'Hôm nay bé muốn chơi gì?', '오늘은 어떻게 놀까요?', 'きょうは どうやって あそぶ？'],
    free:['Choose any city and game', 'Chơi tự do · Tự chọn nơi và trò chơi', '도시와 놀이를 직접 골라요', 'まちと ゲームを えらぼう'],
    growth:['Suggested learning path', 'Lộ trình học đề xuất', '추천 학습 코스', 'おすすめの まなびかた'],
    map:['Open the map','Xem bản đồ','지도 보기','マップを みる'],
    choose:['Pick a city','Bé muốn đi đâu?', '도시를 골라요', 'まちを えらぼう'],
    chooseGame:['Pick a game','Bé chọn trò chơi nhé!', '놀이를 골라요', 'ゲームを えらぼう'],
    change:['Switch mode','Đổi chế độ','모드 선택','モードを えらぶ'],
    place:['Change city','Đổi thành phố','도시 바꾸기','まちを かえる'],
    play:['Start','Bắt đầu','시작','はじめる'],
    resume:['Continue','Chơi tiếp','이어서 하기','つづける'],
    review:['Review','Ôn lại','복습','おさらい'],
    search:['City, country or word','Tìm thành phố, quốc gia hoặc từ','도시, 나라, 단어 찾기','まち・くに・ことばを さがす'],
    empty:['Try a different word.','Bé thử tìm từ khác nhé.','다른 단어로 찾아봐요.','ほかの ことばで さがそう。'],
    hear:['Tap a card to listen','Chạm vào thẻ để nghe','카드를 눌러 들어요','タップして きこう'],
    level:['Level','Cấp độ','단계','レベル'],
    stop:['Stop','Chặng','여행지','まち'],
    mine:['My journey','Hành trình của bạn','내 여행','わたしの たび'],
    mineHow:['A city lights up when you have played there. Tap one to see what you did.','Thành phố nào bạn đã chơi sẽ sáng lên. Chạm vào để xem bạn đã làm được gì ở đó.','놀고 온 도시는 환하게 켜져요. 눌러서 무엇을 했는지 봐요.','あそんだ まちは あかるく なるよ。タッチして、できたことを みてみよう。'],
    cities:['cities','thành phố','도시','まち'],
    words:['words','từ đã học','단어','ことば'],
    played:['city games done','trò ở thành phố','도시 놀이','まちの ゲーム'],
    here:['You are here','Bạn đang ở đây','지금 여기','いま ここ'],
    know:['Words you know','Từ bạn đã biết','아는 단어','おぼえた ことば'],
    willLearn:['Words waiting here','Các từ đang chờ bạn','기다리는 단어','まっている ことば'],
    did:['Games you finished','Trò bạn đã chơi xong','끝낸 놀이','おわった ゲーム'],
    again:['Play here again','Chơi lại ở đây','여기서 또 놀기','ここで また あそぶ'],
    now:['Play here now','Chơi ở đây ngay','여기서 놀기','ここで あそぶ'],
    close:['Close','Đóng','닫기','とじる'],
    another:['Pick another game','Chọn trò khác','다른 놀이 고르기','ほかの ゲームへ']
  }
  const text = key => labels[key][['en','vi','ko','ja'].indexOf(language())]
  const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12H20M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  const cityIcon = s => `<svg aria-hidden="true" viewBox="-36 -58 72 66">${sight(s)}</svg>`
  const cards = words => `<div class="mp-cards">${words.map(w=>`<button data-hear="${w}" aria-label="${w}"><img src="${picture(w)}" alt="">${w}</button>`).join('')}</div>`
  const link = (id,name)=>`<button class="mp-link" data-open="${id}">${name}</button>`
  const row = (id,label)=>`<div class="mp-nav">${link(id,text(label))}${link('map',text('map'))}</div>`
  let screen='menu', selected=0, level=1, plan=null
  function show(name,html) {
    enter()
    screen=name
    root.innerHTML=`<div class="mp-wrap">${html}</div>`
    root.querySelector('h2')?.focus({preventScroll:true})
  }
  const vocabularyView=createWordPlay({root,v:vocab,lang:language,show,mix,save,esc,arrow,link,text,countGame})
  function menu() {
    const c=stops()[Math.min(state.done,stops().length-1)]
    const art=(isPath)=>`<span class="mp-art">
      <span class="mp-cloud"></span><span class="mp-cloud"></span>
      <img class="mp-friend" alt="" src="/${isPath?'tingle-adventure-friend':'home/friend-red'}.webp">
      ${isPath?`<span class="mp-pin">${cityIcon(c)}</span><span class="mp-number">${Math.min(state.done+1,stops().length)}</span>`:
        ['turtle','apple','panda'].map(w=>`<img alt="" class="mp-float" src="${picture(w)}">`).join('')}
      </span>`
    const choice=(id,title,sub)=>`<button class="mp-choice" data-open="${id}">${art(id==='growth')}
      <span class="mp-caption"><span><b>${title}</b><span>${text(sub)}</span></span><i>${arrow}</i></span></button>`
    show('menu',`<h2 tabindex="-1">${text('question')}</h2>
      <div class="mp-duo">${choice('cities','Free Play','free') }${choice('growth','Growth','growth')}</div>
      <div class="mp-nav">${link('map',text('map'))}<button data-v="free" class="mp-link">${vocabularyView.total()}</button></div>`)
  }
  function cities() {
    show('cities',`<div class="mp-tag">Free Play</div><h2 tabindex="-1">${text('choose')}</h2>
      ${vocabularyView.tabs(false)}
      ${row('menu','change')}
      <input type="search" autocomplete="off" placeholder="${text('search')}" aria-label="${text('search')}">
      <div class="mp-grid"></div>`)
    const clean = s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
    const input=root.querySelector('input')
    function filter(){
      const q=clean(input.value.trim())
      root.querySelector('.mp-grid').innerHTML=stops().map((c,i)=>
        clean([cityName(c),country(c),c.city,c.country,...c.words].join(' ')).includes(q)?
          `<button data-city="${i}">${cityIcon(c)}<b>${cityName(c)}</b><small>${country(c)}</small></button>`:''
      ).join('')||`<p>${text('empty')}</p>`
    }
    input.oninput=filter
    filter()
  }
  function pickGame(i=selected) {
    selected=i
    const c=stops()[i]
    show('games',`<div class="mp-tag">Free Play · ${country(c)}</div><h2 tabindex="-1">${cityName(c)}</h2>
      ${row('cities','place')}
      <div class="mp-levels" role="group" aria-label="${text('level')}">${[1,2,3].map(l=>
        `<button data-level="${l}" aria-pressed="${level===l}">${levelName(l)}</button>`).join('')}</div>
      ${cards(c.words.slice(0,levels[level].words))}
      <h3>${text('chooseGame')}</h3>
      <div class="mp-games">${games.map(g=>`<button data-game="${g.id}">
        <img loading="lazy" src="/home/${g.id}.webp" alt=""><span><b>${gameName(g.id)}</b><small>${gameHint(g)}</small></span>
        </button>`).join('')}</div>${link('menu',text('change'))}`)
  }
  // What the child has done, counted from the progress that every game shares.
  const stamps = c => state.st?.[c.city] || []
  const been = i => i<state.done || stamps(stops()[i]).length>0
  const stars = i => state.lv[i] || (i<state.done?1:0)
  const learned = c => c.words.filter(knows)
  const star = on => `<svg aria-hidden="true" class="mp-star${on?' mp-on':''}" viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>`
  // One word too wide for a small screen gets smaller letters, so that no letter falls to the next line.
  const long = name => name.split(' ').some(w=>[...w].reduce((n,ch)=>n+(ch>'\u2fff'?2:1),0)>9)?' class="mp-long"':''
  const tally = (n,of,key) => `<span><b>${n}${of?`<small>/${of}</small>`:''}</b>${text(key)}</span>`
  function summary() {
    const route=stops(), cities=route.filter((_,i)=>been(i)).length
    return `<button class="mp-sum" data-open="journey" aria-label="${text('mine')}">
      <span class="mp-track"><span style="width:${cities/route.length*100}%"></span><img class="mine" alt="" src="${friend()}" style="left:${cities/route.length*100}%"></span>
      <span class="mp-tally">${tally(cities,route.length,'cities')}${tally(vocab.count().toLocaleString(language()),vocab.ids.length.toLocaleString(language()),'words')}${tally(route.flatMap(stamps).length,0,'played')}</span></button>`
  }
  // All cities in the order of the trip, as a trail that turns at the end of each row: six in a row, four on a phone.
  function trail(current) {
    const place = (n,per) => { const r=n/per|0, k=n%per; return `--c${per}:${r%2?per-k:k+1};--r${per}:${r+1};--w${per}:${k===per-1?0:r%2?-1:1};--h${per}:${k===per-1?1:0};` }
    return `<h3 id="mp-journey" tabindex="-1">${text('mine')}</h3><p class="mp-how">${text('mineHow')}</p>
      <ol class="mp-trail">${stops().map((c,i,all)=>{
        const on=been(i), now=i===current
        return `<li class="${on?'mp-been':''}${now?' mp-here':''}${i+1<all.length?'':' mp-end'}${i<state.done?' mp-passed':''}" style="${place(i,6)}${place(i,4)}">
          <button data-stop="${i}"><span class="mp-dot">${cityIcon(c)}${now?`<img class="mine" alt="" src="${friend()}">`:''}</span><b${long(cityName(c))}>${cityName(c)}</b>
          <small>${now?text('here'):on?`${learned(c).length}/${c.words.length} ${text('words')}`:i+1}</small>${on&&stars(i)?`<span class="mp-stars">${[1,2,3].map(l=>star(l<=stars(i))).join('')}</span>`:''}</button></li>`}).join('')}</ol><dialog class="mp-city" aria-labelledby="mp-city"></dialog>`
  }
  function openStop(i) {
    const c=stops()[i], d=root.querySelector('.mp-city'), know=learned(c), done=stamps(c), on=been(i)
    d.innerHTML=`<button class="mp-x" data-open="shut" aria-label="${text('close')}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>
      ${cityIcon(c)}<h3 id="mp-city">${cityName(c)}</h3><p>${country(c)} · ${text('stop')} ${i+1}/${stops().length}</p>
      ${on?`<p class="mp-stars">${[1,2,3].map(l=>star(l<=stars(i))).join('')}</p>`:''}
      <h4>${text(know.length?'know':'willLearn')}${know.length?` · ${know.length}/${c.words.length}`:''}</h4>
      <div class="mp-cards">${c.words.map(w=>`<button data-hear="${w}" class="${know.length&&!knows(w)?'mp-not':''}" aria-label="${w}"><img src="${picture(w)}" alt="">${w}</button>`).join('')}</div>
      ${done.length?`<h4>${text('did')} · ${done.length}/${games.length}</h4><div class="mp-steps">${done.map(id=>`<span class="mp-now"><i>✓</i>${gameName(id)}</span>`).join('')}</div>`:''}
      <button class="mp-start" data-${i===plan.i?'open="start"':`city="${i}"`}>${text(i===plan.i?(state.run&&!state.run.solo?'resume':'play'):on?'again':'now')} ${arrow}</button>`
    d.onclick=event=>{ if(event.target===d) d.close() }
    d.showModal()
    d.scrollTop=0
  }
  function journey() {
    const h=root.querySelector('#mp-journey')
    h.scrollIntoView({behavior:document.documentElement.dataset.motion==='on'?'smooth':'auto'})
    h.focus({preventScroll:true})
  }
  function growth() {
    const route=stops()
    const run=state.run && !state.run.solo && route[state.run.stop] ? state.run : null
    const review=state.done>=route.length
    const next=review?Math.max(0,route.findIndex((_,i)=>(state.lv[i]||1)<3)):state.done
    const i=run?run.stop:next
    const lv=run?run.lv:review?Math.min(3,(state.lv[i]||1)+1):1
    plan={i,lv}
    const c=route[i], words=run?run.words:c.words.slice(0,levels[lv].words)
    const activities=run?run.games:recommended(i,lv)
    show('growth',`<div class="mp-tag">Growth · ${text('growth')}</div>${summary()}
      <h2 tabindex="-1">${cityName(c)}</h2>
      ${vocabularyView.tabs(true)}
      <p>${country(c)} · ${text('stop')} ${i+1}/${route.length} · ${levelName(lv)}</p>
      <section class="mp-plan">
        <p>${text('hear')}</p>${cards(words)}
        <div class="mp-steps">${activities.map((id,n)=>`<span class="${n===(run?.step||0)?'mp-now':''}"><i>${n<(run?.step||0)?'✓':n+1}</i>${gameName(id)}</span>`).join('')}</div>
        <button class="mp-start" data-open="start">${text(run?'resume':review?'review':'play')} ${arrow}</button>
      </section>
      ${row('menu','change')}
      ${trail(i)}`)
  }
  const actions={menu,cities,growth,journey,map:world,shut:()=>root.querySelector('.mp-city').close(),start:()=>playRoute(plan.i,plan.lv)}
  root.addEventListener('click',event=>{
    const b=event.target.closest('button')
    if(!b)return
    const d=b.dataset
    if(d.open)actions[d.open]()
    else if(d.stop!==undefined)openStop(+d.stop)
    else if(d.city!==undefined)pickGame(+d.city)
    else if(d.level){level=+d.level;pickGame();root.querySelector('[aria-pressed=true]').focus({preventScroll:true})}
    else if(d.hear)listen(d.hear)
    else if(d.game)playFree(selected,level,d.game)
  })
  return {menu,growth,pickGame,redraw(){({menu,cities,games:pickGame,growth,words:vocabularyView.redraw})[screen]()},label:()=>text('change'),gamesLabel:()=>text('another')}
}
