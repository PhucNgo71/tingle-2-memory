// One set of cities, games and player progress. This view only chooses what to play.
function createPlayMenu({vocab,save,esc,mix,countGame,root, state, stops, games, levels, language, cityName, country, gameName,
  gameHint, levelName, sight, picture, listen, recommended, enter, world, playFree, playRoute}) {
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
    path:['Your next stops','Các chặng tiếp theo','다음 여행지','つぎの まち'],
    hear:['Tap a card to listen','Chạm vào thẻ để nghe','카드를 눌러 들어요','タップして きこう'],
    level:['Level','Cấp độ','단계','レベル'],
    stop:['Stop','Chặng','여행지','まち'],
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
    const upcoming=review?[]:route.slice(i+1,i+4)
    show('growth',`<div class="mp-tag">Growth · ${text('growth')}</div>
      <h2 tabindex="-1">${cityName(c)}</h2>
      ${vocabularyView.tabs(true)}
      <p>${country(c)} · ${text('stop')} ${i+1}/${route.length} · ${levelName(lv)}</p>
      <section class="mp-plan">
        <p>${text('hear')}</p>${cards(words)}
        <div class="mp-steps">${activities.map((id,n)=>`<span class="${n===(run?.step||0)?'mp-now':''}"><i>${n<(run?.step||0)?'✓':n+1}</i>${gameName(id)}</span>`).join('')}</div>
        <button class="mp-start" data-open="start">${text(run?'resume':review?'review':'play')} ${arrow}</button>
      </section>
      ${upcoming.length?`<h3>${text('path')}</h3><div class="mp-route">${upcoming.map(s=>`<span>${cityIcon(s)}${cityName(s)}</span>`).join(arrow)}</div>`:''}
      ${row('menu','change')}`)
  }
  const actions={menu,cities,growth,map:world,start:()=>playRoute(plan.i,plan.lv)}
  root.addEventListener('click',event=>{
    const b=event.target.closest('button')
    if(!b)return
    const d=b.dataset
    if(d.open)actions[d.open]()
    else if(d.city!==undefined)pickGame(+d.city)
    else if(d.level){level=+d.level;pickGame();root.querySelector('[aria-pressed=true]').focus({preventScroll:true})}
    else if(d.hear)listen(d.hear)
    else if(d.game)playFree(selected,level,d.game)
  })
  return {menu,growth,pickGame,redraw(){({menu,cities,games:pickGame,growth,words:vocabularyView.redraw})[screen]()},label:()=>text('change'),gamesLabel:()=>text('another')}
}
