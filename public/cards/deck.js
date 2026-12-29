// The window over the word cards. Learn: one card after another, by hand or by itself. Play: hear a word and choose its picture.
// Review: the same game with the words that went wrong. Uses window.Cards from the page.
window.Deck=(()=>{
const T={
 en:{of:'{a} of {b}',hear:'Hear it',prev:'Previous card',next:'Next card',auto:'Play by itself',stop:'Pause',mix:'Shuffle',close:'Close',end:'You have seen all {n} cards!',playn:'Play with these words',once:'See them again',ask:'Listen, then tap the right picture',pic:'Picture {n}',good:'{a} of {b} right the first time!',keepat:'These words will wait for you in Review:',more:'Play again',rev:'Review them now',done:'Done',empty:'Nothing to review here yet',emptyp:'When you tap a wrong picture in Play, that word comes here.',clear:'Every word is right. Well done!'},
 vi:{of:'{a} / {b}',hear:'Nghe',prev:'Thẻ trước',next:'Thẻ sau',auto:'Tự động chạy',stop:'Tạm dừng',mix:'Xáo trộn',close:'Đóng',end:'Bạn đã xem hết {n} thẻ!',playn:'Chơi với các từ này',once:'Xem lại từ đầu',ask:'Nghe rồi chạm vào hình đúng',pic:'Hình {n}',good:'Đúng ngay lần đầu {a} / {b} từ!',keepat:'Các từ này chờ bạn ở mục Ôn lại:',more:'Chơi tiếp',rev:'Ôn lại ngay',done:'Xong',empty:'Chưa có từ nào cần ôn',emptyp:'Khi bạn chạm nhầm hình ở phần Chơi, từ đó sẽ nằm ở đây.',clear:'Từ nào cũng đúng. Giỏi quá!'},
 ko:{of:'{a} / {b}',hear:'듣기',prev:'이전 카드',next:'다음 카드',auto:'자동으로 넘기기',stop:'잠깐 멈춤',mix:'섞기',close:'닫기',end:'카드 {n}장을 모두 봤어요!',playn:'이 단어로 놀기',once:'처음부터 다시 보기',ask:'잘 듣고 알맞은 그림을 누르세요',pic:'그림 {n}',good:'{b}개 중 {a}개를 한 번에 맞혔어요!',keepat:'이 단어들은 복습에서 기다려요.',more:'한 번 더 놀기',rev:'지금 복습하기',done:'끝내기',empty:'아직 복습할 단어가 없어요',emptyp:'놀기에서 틀린 그림을 누르면 그 단어가 여기로 와요.',clear:'모두 맞혔어요. 참 잘했어요!'},
 ja:{of:'{a} / {b}',hear:'きく',prev:'まえの カード',next:'つぎの カード',auto:'じどうで すすむ',stop:'とめる',mix:'まぜる',close:'とじる',end:'{n}まい ぜんぶ みたよ！',playn:'この ことばで あそぶ',once:'さいしょから みる',ask:'よく きいて、あう えを タッチしてね',pic:'え {n}',good:'{b}こ のうち {a}こ、いっかいで せいかい！',keepat:'この ことばは「ふくしゅう」で まっているよ。',more:'もういちど あそぶ',rev:'いま ふくしゅうする',done:'おわる',empty:'ふくしゅうする ことばは まだ ないよ',emptyp:'「あそぶ」で まちがえた ことばが、ここに はいります。',clear:'ぜんぶ せいかい。すごい！'}};
const C=window.Cards,ROUNDS=8;
// The same wooden friend as in the map, with its paint and its clothes. /map/friend.js draws it.
let face='/tingle-adventure-friend.webp';
const dress=async()=>{if(!window.Friend)await new Promise((ok,no)=>document.head.append(Object.assign(document.createElement('script'),{src:'/map/friend.js',onload:ok,onerror:no})));const{c,wear}=C.friend;face=await Friend.face(c,wear);const p=box.querySelector('.pal2');if(p)p.innerHTML=Friend.look(face);for(const e of box.querySelectorAll('.mine'))e.setAttribute(e.tagName==='IMG'?'src':'href',face)};
const pal=()=>`<span class="pal2" aria-hidden="true">${window.Friend?Friend.look(face):`<img class="mine" src="${face}" alt="">`}</span>`,bye=(x='')=>`<img class="bye mine ${x}" src="${face}" alt="" width="560" height="570">${C.friend.name?`<p class="fname">${C.friend.name.replace(/[&<>"]/g,q=>`&#${q.charCodeAt(0)};`)}</p>`:''}`;
const t=(k,o={})=>T[C.lang()][k].replace(/\{(\w)\}/g,(_,x)=>o[x]);
const src=id=>`/archive-images/v1/cards/${C.book.get(id).file}.webp`,wait=ms=>new Promise(r=>setTimeout(r,ms));
let box,run=0,topic,auto=false,calm;
const $=q=>box.querySelector(q);
function ready(){
 if(box)return;
 document.head.append(Object.assign(document.createElement('style'),{textContent:`
#deck{border:0;border-radius:28px;padding:14px 18px 20px;width:min(520px,calc(100vw - 20px));max-height:calc(100dvh - 16px);color:var(--ink);background:#fff;text-align:center;overflow-x:hidden}#deck::backdrop{background:#0b3a5599}
#deck .dtop{display:flex;align-items:center;gap:10px;min-height:44px}#deck .dtop b{font:600 20px/1.2 var(--disp);text-align:left;margin-right:auto}#deck .dtop span{font-weight:800;color:#4a6472;white-space:nowrap}#deck .x{width:44px;padding:0;border-radius:50%;background:#dcf2fc;display:grid;place-items:center}
#deck .bigp{position:relative;display:block;width:min(100%,46dvh);aspect-ratio:1;margin:8px auto 10px;border-radius:24px;overflow:hidden;background:#eef8fc;padding:0}#deck .bigp img{width:100%;height:100%;object-fit:cover;display:block}#deck .bigp .by-ai{position:absolute;right:3%;bottom:3%;width:34px;aspect-ratio:2;background:url(/cards/ai.svg) center/contain no-repeat}#deck .st{position:static;visibility:visible;flex:none}
#deck h2{font:600 clamp(30px,8vw,42px)/1.08 Fredoka,Nunito,sans-serif;text-wrap:balance;outline:0}#deck h2.h{font-family:var(--disp);font-size:30px;margin:4px 0 8px}#deck .mean{font-size:20px;color:#0f6da0;line-height:1.3}#deck .lines{min-height:52px;margin:6px 0 12px;font-size:16px;line-height:1.4}#deck .lines p+p{color:#4d3422}
#deck .nav{display:grid;grid-template-columns:58px 1fr 58px;gap:12px}#deck .nav button{min-height:58px;border-radius:99px;background:#dcf2fc;display:flex;align-items:center;justify-content:center;gap:9px;font-size:19px;padding:0}#deck .nav .yes{background:var(--sunny);box-shadow:0 5px 0 #c79a00}#deck button:disabled{opacity:.45;cursor:default}
#deck .opt{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:16px}#deck .opt button{display:inline-flex;align-items:center;gap:8px;background:none;box-shadow:inset 0 0 0 2px #8cc6e2;border-radius:99px;padding:0 18px 0 13px}#deck .opt [aria-pressed=true]{background:var(--navy);color:#fff;box-shadow:none}
#deck .dots{display:flex;gap:6px;flex:1;justify-content:center}#deck .dots i{width:100%;max-width:26px;height:9px;border-radius:99px;background:#dcf2fc}#deck .dots .ok{background:#17935c}#deck .dots .no{background:#f2a33a}#deck .dots .now{background:#1c9ad6}
#deck .askr{display:flex;align-items:center;justify-content:center;gap:14px;margin:6px 0 4px}#deck .pal2{display:block;width:96px;height:98px}#deck .pal2 :is(svg,img){display:block;width:100%;height:100%;overflow:visible}#deck .lid ellipse,#deck .cover2{fill:var(--skin)}#deck :is(.lid,.glad,.puzzled){opacity:0}#deck .joy :is(.lid,.glad),#deck .oops .puzzled{opacity:1}#deck .glad path{fill:none;stroke:#2b1608;stroke-width:15;stroke-linecap:round}#deck .puzzled path{fill:none;stroke:#5b2a18;stroke-width:12;stroke-linecap:round}#deck .puzzled path:last-child{fill:#7fd0ee;stroke:none}#deck .fname{font:600 18px/1.2 var(--disp);margin-bottom:6px}#deck .hear{width:78px;height:78px;border-radius:50%;background:var(--sunny);box-shadow:0 5px 0 #c79a00;display:grid;place-items:center;padding:0}#deck .hear .ic{width:38px;height:38px}
#deck .q{font-size:17px;margin:0 0 4px}#deck .told{font:600 27px/1.2 Fredoka,Nunito,sans-serif;min-height:33px;margin-bottom:8px}#deck .told small{font:800 17px Nunito,sans-serif;color:#0f6da0;margin-left:9px}
#deck .four{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:min(100%,50dvh);margin:auto}#deck .four button{padding:0;aspect-ratio:1;border-radius:22px;overflow:hidden;background:#eef8fc;box-shadow:0 0 0 3px #cbe7f4}#deck .four img{width:100%;height:100%;object-fit:cover;display:block}#deck .four .ok{box-shadow:0 0 0 6px #17935c}#deck .four .no{box-shadow:0 0 0 5px #f2a33a}#deck .four .no img{opacity:.4}
#deck .bye{height:120px;width:auto;margin:6px auto 4px;display:block}#deck .left{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:12px 0 18px}#deck .left span{width:78px;font:600 14px/1.15 Fredoka,Nunito,sans-serif}#deck .left img{width:78px;height:78px;border-radius:18px;display:block;margin-bottom:4px}
#deck .end{display:grid;gap:12px;justify-items:center;margin-top:16px}#deck .end .yes{min-height:58px;width:100%;border-radius:99px;font-size:19px;background:var(--sunny);box-shadow:0 5px 0 #c79a00}#deck .end .pill2{border-radius:99px;background:#dcf2fc;padding:0 24px;min-height:48px;font-size:16px}
#deck :is(button,h2):focus-visible{outline:3px solid var(--ink);outline-offset:3px}
html[data-motion=on] #deck .hop{animation:dhop .5s 2}html[data-motion=on] #deck .huh{animation:dhuh .5s}html[data-motion=on] #deck .bigp,html[data-motion=on] #deck .four button{animation:dpop .35s cubic-bezier(.3,1.4,.5,1)}html[data-motion=on] #deck .four .no{animation:dno .4s}
@keyframes dhop{50%{transform:translateY(-14px) rotate(4deg)}}@keyframes dhuh{30%{transform:rotate(-12deg)}70%{transform:rotate(10deg)}}@keyframes dpop{from{transform:scale(.9)}}@keyframes dno{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}
@media(max-height:640px){#deck .bigp{width:min(100%,38dvh)}#deck h2{font-size:28px}#deck .mean{font-size:18px}#deck .pal2{width:66px;height:68px}#deck .hear{width:62px;height:62px}#deck .lines{min-height:0}#deck .opt{margin-top:12px}}`}));
 box=document.createElement('dialog');box.id='deck';box.style.setProperty('--skin',C.friend.c[0]||'#ecc195');dress().catch(()=>{});box.setAttribute('aria-labelledby','deckh');document.body.append(box);
 box.addEventListener('close',()=>{run++;auto=false;C.hush();C.refresh()});
 // A swipe turns the card.
 let x0=null;box.addEventListener('pointerdown',e=>{x0=e.pointerType==='touch'?e.clientX:null});box.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>60)$(d<0?'[data-a=next]':'[data-a=prev]')?.click()});
 box.addEventListener('keydown',e=>{const b=e.key==='ArrowRight'?'next':e.key==='ArrowLeft'?'prev':'';if(b)$(`[data-a=${b}]`)?.click()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&auto)$('[data-a=auto]')?.click()});
}
const cross=()=>`<button class="x" data-a="close" aria-label="${t('close')}">${C.icon('close')}</button>`;
function put(html,does){box.innerHTML=html;box.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a==='close')return box.close();does[b.dataset.a]?.(b)}}
const cheer=ok=>{try{const a=cheer.a??=new AudioContext(),o=a.createOscillator(),g=a.createGain(),n=a.currentTime;o.type='sine';ok?[523,659,784].forEach((f,i)=>o.frequency.setValueAtTime(f,n+i*.09)):o.frequency.setValueAtTime(210,n);g.gain.setValueAtTime(.16,n);g.gain.exponentialRampToValueAtTime(.001,n+(ok?.4:.2));o.connect(g).connect(a.destination);o.start(n);o.stop(n+.42)}catch{}};

// ---- Learn ----
function learn(k,ids=C.idsOf(k),i=0){
 topic=k;
 const next=()=>{if(i<ids.length-1){i++;show()}else end()},prev=()=>{if(i>0){i--;show()}};
 const step=async()=>{const me=++run,from=Date.now(),id=ids[i];const ok=await C.speak(id,2);if(me!==run||!auto||!ok)return;await wait(Math.max(1300,3200-(Date.now()-from)));if(me===run&&auto)next()};
 const show=()=>{
  const c=C.book.get(ids[i]),on=C.my.star.includes(c.id);
  put(`<div class="dtop"><b>${C.topic(k)}</b><span>${t('of',{a:i+1,b:ids.length})}</span><button class="star st" data-a="star" aria-pressed="${on}" aria-label="${C.word(on?'unstar':'star',{w:c.word})}">${C.icon('star')}</button>${cross()}</div>
   <button class="bigp" data-a="hear" aria-label="${C.word('again',{w:c.word})}"><img src="${src(c.id)}" alt="" width="400" height="400">${c.ai?'<span class="by-ai" aria-hidden="true"></span>':''}</button>
   <h2 id="deckh" lang="en" tabindex="-1">${c.word}</h2><p class="mean">${c.mean||''}</p><div class="lines">${c.lines.map((x,n)=>`<p${n?'':' lang="en"'}>${x}</p>`).join('')}</div>
   <div class="nav"><button data-a="prev" aria-label="${t('prev')}"${i?'':' disabled'}><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5L8 12L15 19"/></svg></button><button class="yes" data-a="hear">${C.icon('again')}${t('hear')}</button><button data-a="next" aria-label="${t('next')}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5L16 12L9 19"/></svg></button></div>
   <div class="opt"><button data-a="auto" aria-pressed="${auto}">${auto?PAUSE:C.icon('play')}${t(auto?'stop':'auto')}</button><button data-a="mix">${C.icon('mix')}${t('mix')}</button></div>`,
   {hear:step,next,prev,star(b){const v=C.star(c.id);b.ariaPressed=v;b.ariaLabel=C.word(v?'unstar':'star',{w:c.word})},auto(b){auto=!auto;b.ariaPressed=auto;b.innerHTML=(auto?PAUSE:C.icon('play'))+t(auto?'stop':'auto');if(auto)step();else{run++;C.hush()}},mix(){ids=C.mix(ids);i=0;show()}});
  $('#deckh').focus({preventScroll:true});box.scrollTop=0;if(ids[i+1])new Image().src=src(ids[i+1]);step();
 };
 const end=()=>{auto=false;run++;C.hush();put(`<div class="dtop"><b>${C.topic(k)}</b>${cross()}</div>${bye('hop')}<h2 class="h" id="deckh" tabindex="-1">${t('end',{n:ids.length})}</h2><div class="end"><button class="yes" data-a="play">${t('playn')}</button><button class="pill2" data-a="once">${t('once')}</button></div>`,{play:()=>play(k),once(){i=0;show()}});$('#deckh').focus()};
 show();
}
const PAUSE='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5V19M16 5V19"/></svg>';

// ---- Play and review ----
// Two totals for the whole site, as in the map: this device started its first game, and a game was finished. The letter is all that is sent.
const count=x=>fetch('/api/count',{method:'POST',body:x,keepalive:true}).then(r=>r.status===204).catch(()=>false);
async function countMe(){try{if(localStorage.getItem('tingle-counted'))return;if(await count('p'))localStorage.setItem('tingle-counted','1')}catch{}}
// Three other pictures of the same topic. A small collection borrows from the topic of the word.
function others(id,ids){const c=C.book.get(id),fits=x=>{const o=C.book.get(x);return x!==id&&o.word!==c.word&&(!c.mean||o.mean!==c.mean)},near=C.mix(C.idsOf(c.k).filter(fits)),far=C.mix(ids.filter(fits));return[...new Set([...near,...far])].slice(0,3)}
function play(k,review=false){
 topic=k;auto=false;const all=C.idsOf(k),due=C.due(k),pool=review?C.mix(due):[...C.mix(due).slice(0,3),...C.mix(all.filter(x=>!due.includes(x)))];
 const ids=C.mix(pool.slice(0,ROUNDS)),marks=[];let i=0;
 if(!ids.length)return empty(k);
 countMe();
 const round=()=>{
  const id=ids[i],c=C.book.get(id),four=C.mix([id,...others(id,all)]);let slips=0,over=false;const me=++run;
  put(`<div class="dtop"><div class="dots" role="img" aria-label="${t('of',{a:i+1,b:ids.length})}">${ids.map((_,n)=>`<i class="${n<i?marks[n]:n===i?'now':''}"></i>`).join('')}</div>${cross()}</div>
   <div class="askr">${pal()}<button class="hear" data-a="hear" aria-label="${t('hear')}">${C.icon('again')}</button></div><p class="q" id="deckh">${t('ask')}</p><p class="told" lang="en" role="status"></p>
   <div class="four">${four.map((x,n)=>`<button data-a="pick" data-w="${x}" aria-label="${t('pic',{n:n+1})}"><img src="${src(x)}" alt="" width="400" height="400"></button>`).join('')}</div>`,
   {hear(){C.speak(id)},async pick(b){
    if(over||b.classList.contains('no'))return;const pal=$('.pal2'),told=$('.told'),act=n=>{clearTimeout(calm);pal.className='pal2';void pal.offsetWidth;pal.className='pal2 '+n;if(n[0]==='o')calm=setTimeout(()=>pal.className='pal2',1600)};
    if(b.dataset.w!==id){slips++;b.classList.add('no');act('oops huh');cheer(false);told.textContent=c.word;if(!C.my.again.includes(id)){C.my.again.push(id);C.keep()}C.speak(id);return}
    over=true;b.classList.add('ok');b.ariaLabel=c.word;act('joy hop');cheer(true);marks[i]=slips?'no':'ok';told.innerHTML=c.word+(c.mean?`<small lang="${C.lang()}">${c.mean}</small>`:'');
    if(!slips&&C.my.again.includes(id)){C.my.again=C.my.again.filter(x=>x!==id);C.keep()}
    await wait(450);if(me!==run)return;await Promise.race([C.speak(id),wait(3500)]);await wait(900);if(me!==run)return;i++;i<ids.length?round():done()}});
  for(const x of ids.slice(i+1,i+2))new Image().src=src(x);
  $('.hear').focus({preventScroll:true});box.scrollTop=0;C.speak(id);
 };
 const done=()=>{
  run++;count('g');const good=marks.filter(m=>m==='ok').length,miss=ids.filter((_,n)=>marks[n]==='no');
  put(`<div class="dtop"><b>${C.topic(k)}</b>${cross()}</div>${bye('hop')}<h2 class="h" id="deckh" tabindex="-1">${t('good',{a:good,b:ids.length})}</h2><p>${t(miss.length?'keepat':'clear')}</p>${miss.length?`<div class="left">${miss.map(x=>`<span lang="en"><img src="${src(x)}" alt="" width="78" height="78">${C.book.get(x).word}</span>`).join('')}</div>`:''}
   <div class="end">${miss.length?`<button class="yes" data-a="rev">${t('rev')}</button><button class="pill2" data-a="more">${t('more')}</button>`:`<button class="yes" data-a="more">${t('more')}</button><button class="pill2" data-a="close">${t('done')}</button>`}</div>`,{rev:()=>play(k,true),more:()=>play(k)});$('#deckh').focus();
 };
 round();
}
function empty(k){put(`<div class="dtop"><b>${C.topic(k)}</b>${cross()}</div>${bye()}<h2 class="h" id="deckh" tabindex="-1">${t('empty')}</h2><p>${t('emptyp')}</p><div class="end"><button class="yes" data-a="play">${C.word('play')}</button></div>`,{play:()=>play(k)});$('#deckh').focus()}
return{open(what,k){ready();box.lang=C.lang();if(!box.open)box.showModal();what==='learn'?learn(k):play(k,what==='review')}};
})();
