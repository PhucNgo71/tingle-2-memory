// A room: the teacher picks the words, the children join with a code, and everybody plays the same words at the same time.
// Runs on top of the game at the address /room, /vi/room and so on. /room?new is the teacher's side, /room?c=123456 joins a room.
// What is sent: the nickname and colors a child enters for this room, and how many words that child has got right. The room is deleted when the teacher closes it, at the latest after three hours.
{
const T=window.TINGLE,{$,el,esc}=T,MIN=3,MAX=8,KEEP='tingle-room-v1';
const TEXT={
en:{h1:'Join a room',code:'Room code',go:'Next',nocode:'There is no room with this code. Check the six numbers.',teach:'I am a teacher: open a room',name:'My nickname',ph:'Nickname',join:'Join the room',note:'Everybody in the room sees your nickname. It is deleted when the room closes. Please do not use a full name.',paint:'Color of my friend',full:'This room is full.',
 pick:'Pick the words',pick2:'Choose {a} to {b} words. Everybody in the room plays the same ones.',all:'All',find:'Find a word',city:'Take the words of a city',open:'Open the room',chosen:'{n} of {m} words',none:'Tap a picture to add it.',l1:'Easy',l2:'Medium',l3:'Hard',lv:'Level',off:'Rooms are not open yet. Please come back soon.',busy:'That did not work. Please try again.',
 at:'Open {u} and type the code',scan:'or scan',here:'In the room: {n}',nobody:'Waiting for the first player',start:'Start the race',shut:'Close the room',sure:'Close the room for everybody?',yes:'Close it',no:'Keep it open',drop:'Remove {k}',
 hi:'You are in, {k}!',wait:'The race starts when your teacher says go.',ready:'Get ready!',stop:'Stop the race',again:'Race again',other:'Other words',won:'Well done, everybody!',place:['1st place!','2nd place!','3rd place!'],did:'You did it!',got:'{n} of {m} right',others:'The others are still flying.',next:'Your teacher can start the next race.',closed:'The room is closed',closed2:'Thank you for playing!',map:'Play on the map',lost:'No connection. Trying again…',words:'Words of this race',finish:'Finish'},
vi:{h1:'Vào phòng chơi',code:'Mã phòng',go:'Tiếp theo',nocode:'Không có phòng nào với mã này. Bạn xem lại sáu số nhé.',teach:'Tôi là giáo viên: mở phòng',name:'Biệt danh của mình',ph:'Tên ở nhà',join:'Vào phòng',note:'Cả phòng nhìn thấy biệt danh của bạn. Biệt danh sẽ bị xóa khi phòng đóng. Đừng dùng họ tên thật nhé.',paint:'Màu bạn gỗ của mình',full:'Phòng này đã đầy.',
 pick:'Chọn từ cho cả lớp',pick2:'Chọn từ {a} đến {b} từ. Cả phòng cùng chơi những từ này.',all:'Tất cả',find:'Tìm từ',city:'Lấy từ của một thành phố',open:'Mở phòng',chosen:'{n} trên {m} từ',none:'Chạm vào hình để thêm từ.',l1:'Dễ',l2:'Vừa',l3:'Khó',lv:'Cấp độ',off:'Phòng chơi chưa mở. Bạn quay lại sau nhé.',busy:'Chưa được. Bạn thử lại nhé.',
 at:'Mở {u} rồi nhập mã',scan:'hoặc quét mã',here:'Đã vào phòng: {n}',nobody:'Đang chờ bạn đầu tiên',start:'Xuất phát',shut:'Đóng phòng',sure:'Đóng phòng với tất cả mọi người?',yes:'Đóng phòng',no:'Giữ lại',drop:'Mời {k} ra khỏi phòng',
 hi:'{k} đã vào phòng!',wait:'Cuộc đua bắt đầu khi thầy cô bấm xuất phát.',ready:'Chuẩn bị nhé!',stop:'Dừng cuộc đua',again:'Đua lại',other:'Đổi từ khác',won:'Cả lớp giỏi quá!',place:['Về nhất!','Về nhì!','Về ba!'],did:'Bạn làm được rồi!',got:'Đúng {n} trên {m}',others:'Các bạn khác vẫn đang bay.',next:'Thầy cô có thể mở lượt đua tiếp theo.',closed:'Phòng đã đóng',closed2:'Cảm ơn bạn đã chơi!',map:'Chơi trên bản đồ',lost:'Mất kết nối. Đang thử lại…',words:'Các từ của lượt đua',finish:'Đích'},
ko:{h1:'방에 들어가기',code:'방 번호',go:'다음',nocode:'이 번호의 방이 없어요. 숫자 여섯 개를 확인해 주세요.',teach:'선생님이에요: 방 만들기',name:'내 별명',ph:'별명',join:'방에 들어가기',note:'방에 있는 모두에게 별명이 보여요. 방이 닫히면 지워져요. 진짜 이름은 쓰지 마세요.',paint:'내 친구의 색깔',full:'방이 가득 찼어요.',
 pick:'단어 고르기',pick2:'단어를 {a}개에서 {b}개까지 고르세요. 모두 같은 단어로 놀아요.',all:'전체',find:'단어 찾기',city:'도시의 단어 가져오기',open:'방 만들기',chosen:'{m}개 중 {n}개',none:'그림을 눌러 단어를 추가하세요.',l1:'쉬움',l2:'보통',l3:'어려움',lv:'난이도',off:'아직 방을 열 수 없어요. 곧 다시 와 주세요.',busy:'잘 안 됐어요. 다시 해 보세요.',
 at:'{u} 을 열고 번호를 입력하세요',scan:'또는 스캔하기',here:'들어온 친구: {n}명',nobody:'첫 친구를 기다려요',start:'출발',shut:'방 닫기',sure:'모두에게 방을 닫을까요?',yes:'닫기',no:'그대로 두기',drop:'{k} 내보내기',
 hi:'{k}, 들어왔어요!',wait:'선생님이 출발을 누르면 시작해요.',ready:'준비!',stop:'경주 멈추기',again:'다시 경주하기',other:'다른 단어',won:'모두 정말 잘했어요!',place:['1등!','2등!','3등!'],did:'해냈어요!',got:'{m}개 중 {n}개 정답',others:'다른 친구들은 아직 날고 있어요.',next:'선생님이 다음 경주를 시작할 수 있어요.',closed:'방이 닫혔어요',closed2:'함께 놀아 줘서 고마워요!',map:'지도에서 놀기',lost:'연결이 끊겼어요. 다시 시도하고 있어요…',words:'이번 경주의 단어',finish:'도착'},
ja:{h1:'へやに はいる',code:'へやの ばんごう',go:'つぎへ',nocode:'この ばんごうの へやは ありません。6つの すうじを たしかめてね。',teach:'先生の方：部屋を作る',name:'ニックネーム',ph:'ニックネーム',join:'へやに はいる',note:'ニックネームは へやの みんなに みえます。へやが とじると きえます。ほんとうの なまえは かかないでね。',paint:'ともだちの いろ',full:'この へやは いっぱいです。',
 pick:'単語を選ぶ',pick2:'{a}〜{b}個の単語を選んでください。全員が同じ単語で遊びます。',all:'すべて',find:'単語をさがす',city:'街の単語を使う',open:'部屋を作る',chosen:'{m}個中{n}個',none:'絵を押すと単語が入ります。',l1:'やさしい',l2:'ふつう',l3:'むずかしい',lv:'レベル',off:'部屋はまだ使えません。もう少しお待ちください。',busy:'うまくいきませんでした。もう一度お試しください。',
 at:'{u} を開いて番号を入力',scan:'またはスキャン',here:'入った人：{n}人',nobody:'最初の人を待っています',start:'スタート',shut:'部屋を閉じる',sure:'全員の部屋を閉じますか？',yes:'閉じる',no:'閉じない',drop:'{k}を部屋から出す',
 hi:'{k}、はいれたよ！',wait:'せんせいが スタートを おすと はじまるよ。',ready:'よーい！',stop:'レースを止める',again:'もう一度レース',other:'別の単語',won:'みんな よく できました！',place:['1ばん！','2ばん！','3ばん！'],did:'できたね！',got:'{m}この うち {n}こ せいかい',others:'ほかの みんなは まだ とんでいるよ。',next:'せんせいが つぎの レースを はじめられるよ。',closed:'へやが とじました',closed2:'あそんでくれて ありがとう！',map:'ちずで あそぶ',lost:'つながりません。もういちど ためしています…',words:'このレースの単語',finish:'ゴール'}};
const t=(k,v={})=>String(TEXT[T.lang()][k]).replace(/\{(\w)\}/g,(_,a)=>v[a]);

document.head.append(Object.assign(document.createElement('style'),{textContent:`
#home,#me,#count,#pts,header h1{display:none!important}#logo{margin-right:auto}
#room{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:22px 16px 28px;text-align:center}#room.top{justify-content:flex-start}
#room h2{font-size:clamp(30px,5.4vw,50px);line-height:1.08;text-wrap:balance}#room p{max-width:34em;text-wrap:balance}#room .note{font-size:14px;line-height:1.4;max-width:30em}
#room .yes{background:var(--sunny);box-shadow:0 6px 0 #c79a00;border-radius:99px;min-height:60px;padding:0 38px;font-size:21px}#room .yes:disabled{background:#d9e6ec;box-shadow:0 6px 0 #b9cbd4;cursor:default}
#room .oh{min-height:1.4em;color:#b3261e;font-weight:800}#room .oh:empty{display:none}#room .rowb{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center}
.rbox{background:#fff;border-radius:30px;padding:22px;width:min(100%,460px);display:grid;gap:14px;justify-items:center;box-shadow:0 8px 0 #a3cfe4}.rbox label{width:100%;text-align:left;display:grid;gap:6px}
.rbox input{width:100%;min-height:60px;border:0;border-radius:18px;background:#dcf2fc;color:inherit;font:600 24px var(--disp);padding:0 18px}.rbox input.code{font:600 40px Fredoka,sans-serif;letter-spacing:.16em;text-align:center;min-height:76px;font-variant-numeric:tabular-nums}.rbox input::placeholder{color:#5d7787;font-weight:500}#room input:focus-visible,#room select:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.rbox .face{width:min(38vw,150px);height:auto}.rpots{display:grid;grid-template-columns:repeat(5,44px);gap:9px 11px;justify-content:center}.rpots button{width:44px;height:44px;border-radius:14px;background:var(--c);box-shadow:inset 0 -5px 0 #0002}.rpots [aria-checked=true]{outline:3px solid var(--ink);outline-offset:3px}
/* Picking words */
#room.pick{display:block;text-align:left;padding:26px max(16px,calc(50vw - 620px)) 190px}#room.pick>p{margin:6px 0 18px}.tools2{display:grid;gap:12px;grid-template-columns:1fr 1fr;max-width:640px}.tools2 :is(input,select){width:100%;min-height:52px;border:0;border-radius:16px;background:#fff;color:inherit;font:800 17px Nunito,sans-serif;padding:0 16px}@media(max-width:520px){.tools2{grid-template-columns:1fr}}
.tops{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 18px}.tops button{background:#fff;border-radius:99px;padding:0 18px}.tops [aria-pressed=true]{background:var(--navy);color:#fff}
.wgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:12px}.wgrid button{background:#fff;border-radius:20px;padding:7px 7px 10px;font:600 18px/1.2 var(--disp);text-align:center;position:relative}.wgrid img{display:block;width:100%;height:auto;aspect-ratio:1;border-radius:14px;margin-bottom:5px}.wgrid [aria-pressed=true]{background:var(--sunny);box-shadow:0 0 0 4px var(--navy)}.wgrid [aria-pressed=true]::after{content:"";position:absolute;right:13px;top:13px;width:30px;height:30px;border-radius:50%;background:var(--navy) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.500l4 4l8-9'/%3E%3C/svg%3E") center/80%}
.tray2{position:fixed;left:0;right:0;bottom:0;z-index:3;background:#fff;box-shadow:0 -4px 24px #0b3a5533;padding:12px max(16px,calc(50vw - 620px)) max(14px,env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between}.tray2 .got{flex:1 1 300px;display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center}.tray2 .got button{min-height:44px;border-radius:99px;background:#ffe08a;padding:0 14px;font:600 17px var(--disp)}.tray2 .got button::after{content:"×";margin-left:8px;font-size:19px}.tray2 .n{white-space:nowrap}
.lvs2{display:flex;background:#dcf2fc;border-radius:99px;padding:4px}.lvs2 button{border-radius:99px;background:none;padding:0 16px}.lvs2 [aria-checked=true]{background:var(--navy);color:#fff}
/* The teacher's screen before the race */
.desk2{display:grid;gap:22px;width:min(100%,1180px);align-items:stretch}.ticket2{background:#fff;border-radius:34px;padding:24px;display:grid;gap:8px;justify-items:center;align-content:center;box-shadow:0 8px 0 #a3cfe4}.ticket2 p{font-size:19px}.ticket2 b.num{font:600 clamp(58px,8.4vw,112px)/1 Fredoka,sans-serif;letter-spacing:.03em;font-variant-numeric:tabular-nums}.ticket2 svg{width:min(66vw,250px);height:auto;display:block}
.crowd{background:var(--sea);border-radius:34px;padding:22px;display:flex;flex-direction:column;gap:14px;min-height:300px}.crowd h3{margin:0;color:#fff;font:600 26px/1.2 var(--disp)}.crowd ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-content:center;flex:1}.crowd li{background:#fff;border-radius:22px;padding:8px 12px 10px;min-width:104px;max-width:170px;font:600 18px/1.2 var(--disp);position:relative;overflow-wrap:anywhere;animation:in .4s cubic-bezier(.3,1.5,.6,1)}.crowd li img{display:block;width:72px;height:auto;margin:0 auto 2px}
.crowd li button{position:absolute;right:-9px;top:-9px;width:44px;height:44px;border-radius:50%;background:none;display:grid;place-items:center;padding:0}.crowd li button span{width:26px;height:26px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font:800 18px/1 Nunito,sans-serif}.crowd.many ul{gap:8px}.crowd.many li{min-width:0;max-width:112px;padding:4px 9px 6px;border-radius:15px;font-size:14px}.crowd.many li img{width:38px}.crowd.many li button{right:-14px;top:-14px}.crowd.many li button span{width:20px;height:20px;font-size:14px}.crowd .mewait{outline:4px solid var(--sunny)}
.set2{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.set2 span{background:#fff;border-radius:16px;padding:5px 12px 5px 5px;display:flex;align-items:center;gap:8px;font:600 18px var(--disp)}.set2 img{width:42px;height:42px;border-radius:11px}.set2 .mean{display:none}
@media(min-width:900px){.desk2{grid-template-columns:minmax(380px,.85fr) 1.15fr}}
/* The race */
.sky2{position:relative;width:min(100%,1240px);display:grid;gap:6px 26px;background:linear-gradient(#7fd0ee,#bfe8f8);border-radius:34px;padding:16px 18px 16px;overflow:hidden}
.track{position:relative;height:var(--h);border-bottom:3px dashed #ffffffb0;text-align:left}.track:last-child{border-bottom-color:#0000}.track::after{content:"";position:absolute;right:0;top:12%;bottom:4%;width:calc(var(--h)*.42);background:repeating-conic-gradient(var(--navy) 0 25%,#fff 0 50%) 0 0/calc(var(--h)*.21) calc(var(--h)*.21);border-radius:5px;opacity:.9}
.racer{--n:clamp(96px,17%,190px);position:absolute;bottom:3px;height:92%;display:flex;align-items:flex-end;gap:8px;z-index:1;transition:left .8s cubic-bezier(.3,.9,.4,1);left:calc(var(--n) + var(--at)*(100% - var(--n) - var(--h)*1.9))}.racer .pl{position:relative;height:100%;width:calc(var(--h)*1.35);flex:none}.racer .pl svg{position:absolute;left:0;bottom:0;width:100%}.racer .pl img{position:absolute;left:31%;bottom:28%;height:70%;width:auto}.racer b{position:absolute;left:0;bottom:100%;white-space:nowrap}
.track .who{position:absolute;left:6px;font:600 clamp(14px,calc(var(--h)*.27),24px)/1.1 var(--disp);color:var(--navy);z-index:2;width:clamp(88px,16%,182px);top:50%;translate:0 -50%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.track .who i{font-style:normal;display:inline-block;background:#fff;border-radius:99px;padding:1px 9px;margin-right:7px;font-size:.82em}.track.in .who i{background:var(--sunny);color:var(--ink)}
/* On a child's screen a thin line shows how far everybody is */
#lane{position:relative;height:46px;background:linear-gradient(#7fd0ee,#bfe8f8);flex:none;overflow:hidden}#lane::before{content:"";position:absolute;left:22px;right:44px;top:31px;border-top:3px dashed #fff}#lane::after{content:"";position:absolute;right:14px;top:9px;bottom:7px;width:18px;border-radius:4px;background:repeating-conic-gradient(var(--navy) 0 25%,#fff 0 50%) 0 0/9px 9px}
#lane img{position:absolute;bottom:4px;width:30px;height:auto;left:calc(8px + var(--at)*(100% - 74px));transition:left .8s cubic-bezier(.3,.9,.4,1);opacity:.75}#lane img.me{width:38px;opacity:1;z-index:2;filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 2px #fff)}
.cdown{font:600 clamp(150px,42vh,330px)/1 Fredoka,sans-serif;color:var(--navy);animation:cd .9s cubic-bezier(.3,1.6,.5,1)}@keyframes cd{from{transform:scale(.3);opacity:0}}
/* The end */
.podium{display:flex;align-items:flex-end;justify-content:center;gap:10px;width:min(100%,620px)}.podium div{flex:1;max-width:190px;display:grid;justify-items:center;font:600 clamp(16px,2.6vw,24px)/1.15 var(--disp);overflow-wrap:anywhere}.podium img{width:min(24vw,130px);height:auto}.podium i{display:grid;place-items:center;width:100%;height:var(--up);border-radius:18px 18px 0 0;background:var(--c);font:600 clamp(34px,6vw,58px)/1 Fredoka,sans-serif;margin-top:6px}
.rest{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:980px}.rest li{background:#fff;border-radius:99px;padding:5px 18px 5px 8px;display:flex;align-items:center;gap:9px;font:600 18px var(--disp)}.rest img{width:40px;height:auto}.rest small{font:800 14px Nunito,sans-serif}.rest .mewait,.podium .mewait{outline:4px solid var(--navy);outline-offset:3px;border-radius:24px}
#lost{position:fixed;left:50%;bottom:18px;translate:-50% 0;z-index:9;background:var(--ink);color:#fff;border-radius:99px;padding:8px 20px}#lost[hidden]{display:none}
@media(max-height:640px) and (min-aspect-ratio:5/4){#room{gap:10px;padding:12px 16px 14px}#room h2{font-size:28px}.ticket2 svg{width:150px}}
`}));

const main=el('main','');main.id='room';main.hidden=true;document.getElementById('play').before(main);
const lane=el('div','');lane.id='lane';lane.hidden=true;lane.ariaHidden='true';document.querySelector('header').after(lane);
const lost=el('p','');lost.id='lost';lost.setAttribute('role','status');lost.hidden=true;document.body.append(lost);

let mem={};try{mem=JSON.parse(localStorage.getItem(KEEP))||{}}catch{}
const keep=()=>{try{localStorage.setItem(KEEP,JSON.stringify(mem))}catch{}};
const randomKey=()=>btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24)))).replace(/\+/g,'-').replace(/\//g,'_');
const Q=new URLSearchParams(location.search),teach=Q.has('new');
let now=null,screen='',code=(Q.get('c')||'').replace(/\D/g,'').slice(0,6),key='',me='',mine=0,racing=0,timer,seen='',calmSince=Date.now(),counting=false,shown=false,last='';

/** Sends something to the room. Gives [status, answer]. */
async function ask(path,data){try{const r=await fetch('/api/room'+path,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{});return[r.status,r.headers.get('content-type')?.includes('json')?await r.json():null]}catch{return[0,null]}}
const send=data=>ask('/'+code,{...data,key});
const put=(name,cls='')=>{screen=name;main.className=cls;main.replaceChildren();T.view('room');return main};
const add=(...x)=>main.append(...x);
const btn=(cls,text,fn)=>{const b=el('button',cls);b.type='button';b.textContent=text;b.onclick=fn;return b};
const face=(c,cls='')=>{const i=el('img',cls);i.src=T.WOOD;i.alt='';i.width=560;i.height=570;T.faceOf(c).then(u=>i.src=u);return i};
const home=()=>(T.lang()==='en'?'':'/'+T.lang());
const PLANE='<svg viewBox="-52 -36 104 46" aria-hidden="true"><path d="M-46-22Q-50-32-42-32L-32-24H26Q46-22 46-14Q46-6 26-5H-30Q-44-7-46-22Z" fill="#fff" stroke="#0f4f73" stroke-width="2.500"/><path d="M-8-13L10-13L-6 6H-18Z" fill="#ffd23e" stroke="#0f4f73" stroke-width="2"/><circle cx="28" cy="-15" r="3.500" fill="#1c9ad6"/></svg>';
const order=()=>[...now.players].sort((a,b)=>b.d-a.d||a.ms-b.ms||a.n.localeCompare(b.n));

// ---- A child joins ----
function join(msg=''){
  clearTimeout(timer);now=null;lane.hidden=true;put('join');const box=el('form','rbox'),oh=el('p','oh');oh.setAttribute('role','alert');oh.textContent=msg;
  add(Object.assign(el('h2'),{textContent:t('h1')}),box);
  if(code.length!==6){
    const l=el('label'),i=el('input','code');l.append(t('code'),i);i.inputMode='numeric';i.autocomplete='off';i.maxLength=7;i.placeholder='123456';i.pattern='[0-9 ]*';
    const b=btn('yes',t('go'));b.type='submit';box.append(l,oh,b);
    box.onsubmit=async e=>{e.preventDefault();const c=i.value.replace(/\D/g,'');if(c.length!==6)return oh.textContent=t('nocode');b.disabled=true;const[s]=await ask('/'+c);b.disabled=false;if(s===200){code=c;history.replaceState(null,'',location.pathname+'?c='+c);return join()}oh.textContent=t(s===404?'nocode':s===503?'off':'busy')};
    add(btn('pill',t('teach'),()=>location.assign(home()+'/room?new')));i.focus();return}
  const kid=T.kidNow(),c=[...(mem.c||kid?.c||['','',''])];while(c.length<4)c.push('');
  const f=face(c,'face'),pots=el('div','rpots'),l=el('label'),i=el('input');l.append(t('name'),i);i.maxLength=14;i.autocomplete='off';i.spellcheck=false;i.placeholder=t('ph');i.value=mem.n||kid?.name||'';i.required=true;
  pots.setAttribute('role','radiogroup');pots.ariaLabel=t('paint');
  T.PAINT.forEach((p,k)=>{const b=btn('','',()=>{c[0]=p;c[3]=T.shade(k);T.click(420+k*22);T.faceOf(c).then(u=>f.src=u);for(const x of pots.children)x.ariaChecked=x===b});b.setAttribute('role','radio');b.ariaChecked=p===c[0];b.ariaLabel=T.HUE[T.lang()][k];b.style.setProperty('--c',T.shade(k));pots.append(b)});
  const b=btn('yes',t('join'));b.type='submit';const n=el('p','note');n.textContent=t('note');box.append(f,pots,l,oh,b,n);
  box.onsubmit=async e=>{e.preventDefault();const name=i.value.trim();if(!name)return;b.disabled=true;key=mem.play?.code===code?mem.play.key:randomKey();const[s,a]=await send({a:'join',name,c});b.disabled=false;
    if(s!==200){if(s===404){code='';return join(t('nocode'))}return oh.textContent=t(s===409?'full':s===503?'off':s===400?'ph':'busy')}
    mem={...mem,n:name,c,play:{code,key}};keep();T.click(620);take(a);loop()};
}

// ---- The teacher picks the words ----
let picked=[],level=1,topic='',word='';
function pick(){
  put('pick','pick');lane.hidden=true;if(!picked.length&&mem.words)picked=mem.words.filter(w=>T.WORDS.includes(w)).slice(0,MAX);level=mem.lv||level;
  const h=el('h2');h.textContent=t('pick');const p=el('p');p.textContent=t('pick2',{a:MIN,b:MAX});
  const tools=el('div','tools2'),find=el('input'),city=el('select');find.type='search';find.placeholder=t('find');find.ariaLabel=t('find');find.value=word;city.ariaLabel=t('city');
  city.innerHTML=`<option value="">${t('city')}</option>`+T.ALL.map(s=>`<option value="${s.city}">${esc(T.cityN(s))}</option>`).join('');tools.append(find,city);
  const tops=el('div','tops'),grid=el('div','wgrid'),tray=el('div','tray2');
  const topB=['',...T.TOPICS.filter(x=>x[3].split(' ').some(w=>T.WORDS.includes(w))).map(x=>x[0])].map(k=>{const b=btn('',k?T.topicN(k):t('all'),()=>{topic=k;word=find.value='';for(const x of topB)x.ariaPressed=x===b;list()});b.ariaPressed=k===topic;return b});tops.append(...topB);
  const cards=T.WORDS.map(w=>{const b=el('button','',`${T.img(w).replace('<img','<img loading="lazy" width="200" height="200"')}${w}${T.mean(w)}`);b.type='button';b.w=w;b.find=(w+' '+(b.querySelector('.mean')?.textContent||'')).toLowerCase();b.onclick=()=>toggle(w);return b});grid.append(...cards);
  const topicOf=Object.fromEntries(T.TOPICS.flatMap(([k,,,ws])=>ws.split(' ').map(w=>[w,k])));
  const list=()=>{const q=word.trim().toLowerCase();for(const b of cards)b.hidden=q?!b.find.includes(q):!!topic&&topicOf[b.w]!==topic};
  const got=el('div','got'),lv=el('div','lvs2'),open=btn('yes',t('open'));got.setAttribute('role','status');lv.setAttribute('role','radiogroup');lv.ariaLabel=t('lv');
  [1,2,3].forEach(n=>{const b=btn('',t('l'+n),()=>{level=n;for(const x of lv.children)x.ariaChecked=x===b});b.setAttribute('role','radio');b.ariaChecked=n===level;lv.append(b)});
  const oh=el('p','oh');oh.setAttribute('role','alert');
  const paint=()=>{for(const b of cards)b.ariaPressed=picked.includes(b.w);open.disabled=picked.length<MIN;const n=el('span','n');n.textContent=picked.length?t('chosen',{n:picked.length,m:MAX}):t('none');got.replaceChildren(n,...picked.map(w=>btn('',w,()=>toggle(w))))};
  const toggle=w=>{oh.textContent='';if(picked.includes(w))picked=picked.filter(x=>x!==w);else if(picked.length<MAX){picked.push(w);T.say(w,0)}else return T.click(150);T.click(picked.includes(w)?620:380);paint()};
  find.oninput=()=>{word=find.value;list()};city.onchange=()=>{const s=T.ALL.find(x=>x.city===city.value);if(s){picked=[...s.words];paint()}city.value=''};
  open.onclick=async()=>{open.disabled=true;mem={...mem,words:picked,lv:level};keep();
    const again=now&&key&&code,[s,a]=again?await send({a:'again',words:picked,lv:level}):await ask('',{words:picked,lv:level});
    if(s!==200){open.disabled=false;oh.textContent=t(s===503?'off':'busy');return}
    screen='';if(again){take(a);return loop()}code=a.code;key=a.key;mem.host={code,key};keep();T.click(620);await poll();loop()};
  tray.append(got,lv,open,oh);add(h,p,tools,tops,grid,tray);list();paint();
}

// ---- Before the race ----
let qr;
const loadQr=()=>qr??=new Promise((ok,no)=>{document.head.append(Object.assign(document.createElement('script'),{src:'/map/qr.js',onload:ok,onerror:no}))});
const setOf=()=>{const d=el('div','set2');d.ariaLabel=t('words');d.innerHTML=now.words.map(w=>`<span>${T.img(w)}${w}</span>`).join('');return d};
function people(ul,host){ // Keeps the friends who are already there, so that only new ones pop in.
  const ids=now.players.map(p=>p.id);for(const li of[...ul.children])if(!ids.includes(li.dataset.id))li.remove();
  for(const p of now.players){if([...ul.children].some(x=>x.dataset.id===p.id))continue;const li=el('li',p.id===me?'mewait':'');li.dataset.id=p.id;li.append(face(p.c),p.n);if(host){const b=btn('','',async()=>{const[s,a]=await send({a:'drop',id:p.id});if(s===200)take(a)});b.innerHTML='<span>×</span>';b.ariaLabel=t('drop',{k:p.n});li.append(b)}ul.append(li);T.click(520)}
}
function lobby(){
  if(screen!=='lobby'){
    put('lobby');lane.hidden=true;
    if(teach){
      const site=location.host+home()+'/room',link=location.origin+home()+'/room?c='+code,d=el('div','desk2'),k=el('div','ticket2'),c=el('div','crowd','<h3 role="status"></h3><ul></ul>');
      k.innerHTML=`<p>${t('at',{u:`<b>${site}</b>`})}</p><b class="num">${code.slice(0,3)} ${code.slice(3)}</b><p>${t('scan')}</p><div class="qr"></div>`;
      loadQr().then(()=>{const q=qrcode(0,'M');q.addData(link);q.make();const n=q.getModuleCount();let path='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))path+=`M${x} ${y}h1v1h-1z`;k.querySelector('.qr').innerHTML=`<svg viewBox="-2 -2 ${n+4} ${n+4}" role="img" aria-label="${link}" shape-rendering="crispEdges"><path d="${path}"/></svg>`}).catch(()=>{});
      d.append(k,c);const go=btn('yes',t('start'),async()=>{go.disabled=true;const[s,a]=await send({a:'go'});if(s===200)take(a);else go.disabled=false});go.id='rgo';
      const row=el('div','rowb');row.append(go,btn('pill',t('other'),()=>{clearTimeout(timer);picked=[...now.words];pick()}),btn('pill',t('shut'),shut));add(d,setOf(),row);
    }else{T.wear(mem.c||['','','']);const h=el('h2'),p=el('p'),c=el('div','crowd','<h3 role="status"></h3><ul></ul>');h.textContent=t('hi',{k:now.players.find(x=>x.id===me)?.n||''});p.textContent=t('wait');c.style.width='min(100%,860px)';add(h,p,c)}
  }
  const n=now.players.length;main.querySelector('h3').textContent=n?t('here',{n}):t('nobody');main.querySelector('.crowd').classList.toggle('many',n>15);people(main.querySelector('ul'),teach);if(teach)$('rgo').disabled=!n;
}
function shut(){
  const back=main.className,old=[...main.childNodes];main.className='';const h=el('h2'),row=el('div','rowb');h.textContent=t('sure');row.append(btn('yes',t('yes'),async()=>{clearTimeout(timer);await send({a:'close'});delete mem.host;keep();now=null;code=key='';picked=[];pick()}),btn('pill',t('no'),()=>{main.className=back;main.replaceChildren(...old);screen=was;take(now)}));const was=screen;screen='sure';main.replaceChildren(h,row);
}

// ---- The countdown and the race ----
function countdown(then){
  if(counting)return;counting=true;put('count');const until=performance.now()+now.startsIn,p=el('p'),d=el('div','cdown');p.textContent=t('ready');p.style.fontSize='26px';d.setAttribute('role','timer');add(p,d);let was=0;
  const tick=()=>{if(!counting||screen!=='count')return counting=false;const n=Math.ceil((until-performance.now())/1000);if(n<=0){counting=false;T.click(880);return then()}if(n!==was){was=n;d.remove();if(n<=3){d.textContent=n;main.append(d);T.click(440)}}setTimeout(tick,60)};tick();
}
function strip(){ // The line on a child's screen
  lane.hidden=screen!=='play';for(const i of[...lane.children])if(!now.players.some(p=>p.id===i.dataset.id))i.remove();
  for(const p of now.players){let i=[...lane.children].find(x=>x.dataset.id===p.id);if(!i){i=face(p.c,p.id===me?'me':'');i.dataset.id=p.id;lane.append(i)}i.style.setProperty('--at',(p.id===me?Math.max(mine,p.d):p.d)/now.total)}
}
function begin(){ // Starts where this child stopped, for example after the page was loaded again.
  screen='play';T.wear(mem.c||['','','']);const n=now.words.length,left=now.words.slice(mine%n);if(mine>=now.total)return ended();strip();
  if(mine<n)T.race(now.words,now.lv,now.games,0,mine);else T.race(left,now.lv,now.games,1);strip();
}
function sky(){ // The big screen of the teacher
  const n=now.players.length;
  if(screen!=='sky'){put('sky');const s=el('div','sky2'),row=el('div','rowb');row.append(btn('pill',t('stop'),async()=>{const[c,a]=await send({a:'end'});if(c===200)take(a)}));add(s,setOf(),row)}
  const s=main.querySelector('.sky2'),cols=n>24?3:n>9?2:1,rows=Math.ceil(n/cols);s.style.gridTemplateColumns=`repeat(${cols},minmax(0,1fr))`;s.style.setProperty('--h',`clamp(27px,calc(${(60/Math.max(rows,3)).toFixed(1)}dvh - 9px),96px)`);
  for(const p of now.players){let r=[...s.children].find(x=>x.dataset.id===p.id);
    if(!r){r=el('div','track',`<span class="who"><i></i>${esc(p.n)}</span><div class="racer"><div class="pl">${PLANE}</div></div>`);r.dataset.id=p.id;r.querySelector('.pl').prepend(face(p.c));s.append(r)}
    const full=p.d>=now.total;if(full&&!r.classList.contains('in')){r.classList.add('in');T.click(880)}r.querySelector('i').textContent=`${p.d}/${now.total}`;r.querySelector('.racer').style.setProperty('--at',p.d/now.total)}
  for(const r of[...s.children])if(!now.players.some(p=>p.id===r.dataset.id))r.remove();
}

// ---- The end of a round ----
function ended(){
  const all=now.state==='end',list=order(),sig=JSON.stringify([all,now.round,list.map(p=>[p.id,p.d])]);if(screen==='ended'&&last===sig)return;const fresh=screen!=='ended';last=sig;
  T.leave();lane.hidden=true;put('ended');const i=list.findIndex(p=>p.id===me),my=list[i],h=el('h2'),p=el('p'),full=my&&my.d>=now.total,top=list.filter(p=>p.d>0).slice(0,3);
  h.textContent=teach||!my?t('won'):full&&i<3?TEXT[T.lang()].place[i]:full?t('did'):t('won');
  p.textContent=teach?'':!my?'':all?`${t('got',{n:my.d,m:now.total})}. ${t('next')}`:t('others');
  const pod=el('div','podium');[1,0,2].forEach(k=>{const x=top[k];if(!x)return;const d=el('div',x.id===me?'mewait':'');d.append(face(x.c),x.n,Object.assign(el('i'),{textContent:k+1}));d.style.cssText=`--up:${[120,84,58][k]}px;--c:${['#ffd23e','#d5dde2','#e9b98a'][k]}`;pod.append(d)});
  const rest=el('ul','rest');for(const x of list.filter(x=>!top.includes(x))){const li=el('li',x.id===me?'mewait':'');li.append(face(x.c),x.n,Object.assign(el('small'),{textContent:`${x.d}/${now.total}`}));rest.append(li)}
  add(h);if(p.textContent)add(p);if(top.length)add(pod);add(rest,setOf());
  if(teach){const row=el('div','rowb');row.append(btn('yes',t('again'),async()=>{const[s,a]=await send({a:'again'});if(s===200)take(a)}),btn('pill',t('other'),()=>{clearTimeout(timer);picked=[...now.words];pick()}),btn('pill',t('shut'),shut));add(row)}
  if(fresh&&!T.calm&&(teach||full))party();
}
function party(){for(let i=0;i<34;i++){const b=el('i','bit');b.style.cssText=`background:${T.COLORS[i%7]};position:fixed;top:30%;z-index:8`;document.body.append(b);const x=(Math.random()-.5)*innerWidth*.95,h=-120-Math.random()*200;b.animate([{transform:'none',opacity:1},{transform:`translate(${x*.7}px,${h}px) rotate(${x}deg)`,offset:.35,easing:'ease-in'},{transform:`translate(${x}px,${innerHeight*.7}px) rotate(${x*3}deg)`,opacity:0}],{duration:1600+Math.random()*900,easing:'ease-out',fill:'both'}).onfinish=()=>b.remove()}}
function over(){clearTimeout(timer);T.leave();now=null;lane.hidden=true;delete mem.play;delete mem.host;keep();put('over');add(Object.assign(el('h2'),{textContent:t('closed')}),Object.assign(el('p'),{textContent:t('closed2')}));if(teach){code=key='';return pick()}add(face(mem.c||['','','']),btn('yes',t('map'),()=>location.assign(home()+'/map')));main.querySelector('img').style.cssText='width:min(44vw,190px);height:auto'}

// ---- What the room says ----
function take(a){
  if(!a?.players||now&&a.code===now.code&&a.t<now.t)return; // The host may still hand out an answer from a second ago.
  const before=now;now=a;if(a.me)me=a.me;lost.hidden=true;
  const sig=JSON.stringify([a.round,a.state,a.players.map(p=>[p.id,p.d])]);if(sig!==seen){seen=sig;calmSince=Date.now()}
  if(screen==='pick'||screen==='sure')return;
  if(teach){
    if(a.state==='wait')return lobby();if(a.state==='end')return ended();
    if(a.players.length&&a.players.every(p=>p.d>=a.total)){sky();if(!shown){shown=true;setTimeout(async()=>{shown=false;if(now?.state==='go'){const[s,x]=await send({a:'end'});if(s===200)take(x)}},1800)}return}
    if(a.startsIn>250&&!counting&&screen!=='sky')return countdown(()=>sky());if(!counting)sky();return}
  const my=a.players.find(p=>p.id===me);
  if(!my){T.leave();delete mem.play;keep();mine=racing=0;return join()}
  if(before?.round!==a.round||racing!==a.round&&a.state==='go'){mine=my.d}mine=Math.max(mine,my.d);
  if(a.state==='wait'){if(screen==='play'||screen==='count'){counting=false;T.leave()}racing=0;return lobby()}
  if(a.state==='end'){counting=false;racing=0;return ended()}
  if(racing!==a.round){racing=a.round;if(a.startsIn>250)return countdown(begin);return begin()}
  if(mine>my.d)tell(); // Words that did not get through, for example without a connection.
  if(mine>=a.total)return screen==='play'?undefined:ended();
  if(screen==='play')strip();
}
let telling=false;
async function tell(){if(telling)return;telling=true;const d=mine,[s,a]=await send({a:'right',round:racing,done:d});telling=false;if(s===200)take(a);else if(s===410||s===404)poll();if(s===200&&mine>d)tell()}
async function poll(){const[s,a]=await ask('/'+code);if(s===200)take({...a,me});else if(s===404)over();else if(now){lost.textContent=t('lost');lost.hidden=false}}
// Asks again and again: quickly while something happens, slowly when nothing has changed for ten minutes.
function loop(){clearTimeout(timer);timer=setTimeout(async()=>{if(!document.hidden||screen==='play')await poll();if(now&&screen!=='pick')loop()},Date.now()-calmSince>600000?6000:now?.state==='go'?1300:1700)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&now&&screen!=='pick'){poll();loop()}});

T.use({
  view(v){main.hidden=v!=='room';lane.hidden=v==='room'||screen!=='play';$('lang').hidden=v!=='room';queueMicrotask(()=>$('lang').hidden=v!=='room')},
  right(){if(!now||screen!=='play')return;mine=Math.min(now.total,mine+1);strip();tell()},
  done(){screen='wait';if(now)ended()},
  draw(){document.title=t(teach?'pick':'h1')+' | Tingle';if(screen==='play')return;const s=screen;screen='';if(s==='pick')pick();else if(s==='over'||!now)teach?pick():s==='over'?(code='',join()):join();else take(now)}
});
document.title=t(teach?'pick':'h1')+' | Tingle';
(async()=>{ // The page was loaded again: go back into the same room.
  if(teach){if(mem.host){({code,key}=mem.host);const[s,a]=await ask('/'+code);if(s===200){take(a);return loop()}if(s===404){delete mem.host;keep()}code=key=''}return pick()}
  if(!code&&mem.play&&!Q.has('c'))code=mem.play.code;
  if(code&&mem.play?.code===code){key=mem.play.key;const[s,a]=await send({a:'join',name:mem.n,c:mem.c||['','','']});if(s===200){take(a);return loop()}if(s===404){delete mem.play;keep();if(!Q.has('c'))code=''}}
  join();
})();
}
