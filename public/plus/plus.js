// Tingle Plus: the question for a grown-up, the offer, the payment window of Paddle, and the code.
// Loaded by the map and the cards only while Plus is on sale, and by the page /plus.
// Use: TinglePlus.open() resolves to true when Plus is open on this device. TinglePlus.open('code') goes straight to the code.
window.TinglePlus??=(()=>{
const T={
 en:{ask:'Ask a grown-up',askp:'This part belongs to Tingle Plus. A grown-up can open it.',sum:'For grown-ups: how much is {q}?',go:'Continue',no:'That is not right. Try this one.',back:'Not now',close:'Close',
  got:['The Hard level in all 33 cities','{n} more word cards, with pictures and voices','One code for the devices of your family, up to 10'],once:'Paid once, yours for good. Not a subscription. Tax may be added in your country.',buy:'Buy Tingle Plus',by:'Paddle.com sells Tingle Plus for us and takes the payment.',terms:'Terms',refunds:'30-day refunds',priv:'Privacy',
  have:'I have a code',codeh:'Type your code',codep:'You got it right after the payment. It has 10 letters and numbers.',open:'Open Tingle Plus',
  bad:{404:'We do not know this code. Check each letter and number.',409:'This code has opened 10 devices already. Write to us and we will help.',410:'This purchase was refunded, so the code no longer works.',0:'We could not check the code. Please try again in a moment.'},
  soon:'Tingle Plus is not on sale yet.',wait:'Payment received. Making your code…',late:'Your code is taking longer than usual. Leave this page open, or come back later on this device and the code will be here.',
  done:'Tingle Plus is open',keep:'Keep this code. Type it on your other devices to open Tingle Plus there too.',copy:'Copy the code',copied:'Copied',mine:'Tingle Plus is open on this device.',play:'Continue',trial:'Trial copy: no money is taken.'},
 vi:{ask:'Nhờ người lớn nhé',askp:'Phần này thuộc Tingle Plus. Người lớn có thể mở giúp bạn.',sum:'Dành cho người lớn: {q} bằng bao nhiêu?',go:'Tiếp tục',no:'Chưa đúng rồi. Thử phép tính này nhé.',back:'Để sau',close:'Đóng',
  got:['Cấp Khó ở cả 33 thành phố','Thêm {n} thẻ từ vựng có hình và giọng đọc','Một mã dùng cho các thiết bị trong nhà, tối đa 10'],once:'Trả một lần, dùng mãi. Không phải gói thuê bao. Có thể cộng thêm thuế ở nước của bạn.',buy:'Mua Tingle Plus',by:'Paddle.com bán Tingle Plus thay chúng tôi và nhận thanh toán.',terms:'Điều khoản',refunds:'Hoàn tiền trong 30 ngày',priv:'Quyền riêng tư',
  have:'Tôi đã có mã',codeh:'Nhập mã của bạn',codep:'Mã hiện ra ngay sau khi thanh toán, gồm 10 chữ cái và số.',open:'Mở Tingle Plus',
  bad:{404:'Không tìm thấy mã này. Bạn xem lại từng chữ và số nhé.',409:'Mã này đã mở 10 thiết bị. Hãy viết cho chúng tôi để được giúp.',410:'Lần mua này đã được hoàn tiền nên mã không còn dùng được.',0:'Chưa kiểm tra được mã. Bạn thử lại sau ít phút nhé.'},
  soon:'Tingle Plus chưa mở bán.',wait:'Đã nhận thanh toán. Đang tạo mã…',late:'Mã đến chậm hơn thường lệ. Bạn giữ trang này mở, hoặc quay lại sau trên chính thiết bị này, mã sẽ hiện ở đây.',
  done:'Tingle Plus đã mở',keep:'Hãy giữ lại mã này. Nhập mã trên thiết bị khác để mở Tingle Plus ở đó.',copy:'Chép mã',copied:'Đã chép',mine:'Tingle Plus đã mở trên thiết bị này.',play:'Tiếp tục',trial:'Bản dùng thử: không trừ tiền thật.'},
 ko:{ask:'어른에게 부탁해요',askp:'이 부분은 Tingle Plus예요. 어른이 열어 줄 수 있어요.',sum:'보호자 확인: {q}은 얼마일까요?',go:'계속',no:'답이 달라요. 이 문제를 풀어 보세요.',back:'다음에',close:'닫기',
  got:['33개 도시의 어려움 레벨','그림과 음성이 있는 단어 카드 {n}개 추가','코드 하나로 가족 기기 최대 10대까지'],once:'한 번만 결제하면 계속 쓸 수 있어요. 구독이 아니에요. 나라에 따라 세금이 더해질 수 있어요.',buy:'Tingle Plus 구매',by:'Paddle.com이 Tingle Plus를 대신 판매하고 결제를 처리해요.',terms:'이용약관',refunds:'30일 이내 환불',priv:'개인정보',
  have:'코드가 있어요',codeh:'코드를 입력하세요',codep:'결제 직후에 받은 영문자와 숫자 10자리예요.',open:'Tingle Plus 열기',
  bad:{404:'없는 코드예요. 글자와 숫자를 다시 확인해 주세요.',409:'이 코드로 이미 기기 10대를 열었어요. 저희에게 메일을 보내 주시면 도와드릴게요.',410:'환불된 구매라서 이 코드는 더 이상 쓸 수 없어요.',0:'코드를 확인하지 못했어요. 잠시 후 다시 해 주세요.'},
  soon:'Tingle Plus는 아직 판매하지 않아요.',wait:'결제가 완료됐어요. 코드를 만들고 있어요…',late:'코드가 평소보다 늦어지고 있어요. 이 페이지를 열어 두거나, 나중에 이 기기에서 다시 오시면 코드가 나와요.',
  done:'Tingle Plus가 열렸어요',keep:'이 코드를 보관하세요. 다른 기기에 입력하면 거기서도 Tingle Plus가 열려요.',copy:'코드 복사',copied:'복사했어요',mine:'이 기기에서 Tingle Plus가 열려 있어요.',play:'계속',trial:'체험용 사본: 실제로 결제되지 않아요.'},
 ja:{ask:'おとなの ひとに きいてね',askp:'ここは Tingle Plus です。おとなの ひとが あけられます。',sum:'保護者の方へ：{q} はいくつですか？',go:'つづける',no:'答えがちがいます。こちらをどうぞ。',back:'また こんど',close:'とじる',
  got:['33の街すべての「むずかしい」レベル','絵と音声つきの単語カードをさらに{n}枚','1つのコードでご家族の端末10台まで'],once:'お支払いは1回だけで、ずっと使えます。定期購入ではありません。国によっては税金が加わります。',buy:'Tingle Plusを購入',by:'Tingle Plusの販売と決済はPaddle.comが行います。',terms:'利用規約',refunds:'30日以内の返金',priv:'プライバシー',
  have:'コードを持っています',codeh:'コードを入力してください',codep:'お支払いの直後に表示された、英数字10文字です。',open:'Tingle Plusをひらく',
  bad:{404:'このコードは見つかりません。文字と数字をもう一度ご確認ください。',409:'このコードはすでに10台の端末で使われています。メールをいただければお手伝いします。',410:'返金済みのため、このコードは使えません。',0:'コードを確認できませんでした。少したってからもう一度お試しください。'},
  soon:'Tingle Plusはまだ販売していません。',wait:'お支払いが完了しました。コードを作っています…',late:'コードの表示に時間がかかっています。このページを開いたままにするか、あとでこの端末からもう一度お越しください。',
  done:'Tingle Plusがひらきました',keep:'このコードを保管してください。ほかの端末で入力すると、そちらでもTingle Plusがひらきます。',copy:'コードをコピー',copied:'コピーしました',mine:'この端末でTingle Plusがひらいています。',play:'つづける',trial:'お試し版：実際の請求はありません。'}};
const MORE=666,PICS=['toucan','rocket','trex'];
const mem={get(k){try{return localStorage.getItem(k)}catch{return this[k]??null}},set(k,v){this[k]=v;try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}};
const CODE='tingle-plus',KEY='tingle-plus-key',SEEN='tingle-plus-seen';
const code=()=>mem.get(CODE),show=c=>c.slice(0,5)+'-'+c.slice(5);
const send=async o=>{try{const r=await fetch('/api/plus',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});return[r.status,r.status===200?await r.json():null]}catch{return[0,null]}};
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
const lang=()=>{const l=document.querySelector('main[lang]')?.lang||document.documentElement.lang;return T[l]?l:'en'};
let box,answer,t,cfg,win=0;

function ready(){
 if(box)return;
 document.head.append(el('style',{textContent:`
#plus{border:0;border-radius:28px;padding:26px 24px 22px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);color:#2b1608;background:#fff;text-align:center;font:700 16px/1.45 var(--font-nunito),Nunito,system-ui,sans-serif}#plus::backdrop{background:#0b3a5599}
#plus *{box-sizing:border-box}#plus:is(:lang(ko),:lang(ja)){word-break:keep-all;overflow-wrap:anywhere}
#plus h2{font:600 30px/1.12 Fredoka,Nunito,sans-serif;margin:0 0 8px;text-wrap:balance;outline:0}#plus:lang(vi) h2{font-family:"Baloo 2",Nunito,sans-serif}#plus p{margin:0 0 14px;text-wrap:pretty}
#plus .art{display:flex;justify-content:center;height:112px;margin:0 0 14px}#plus .art img{height:112px;width:auto;border-radius:20px}#plus .art img+img{margin-left:-20px}#plus .art.fan img{border:5px solid #fff;box-shadow:0 5px 0 #8cc6e2}#plus .fan img:first-child{transform:rotate(-7deg)}#plus .fan img:nth-child(2){z-index:1}#plus .fan img:last-child{transform:rotate(7deg)}
#plus ul{list-style:none;margin:0 0 16px;padding:0;text-align:left;display:grid;gap:9px}#plus li{display:grid;grid-template-columns:22px 1fr;gap:10px}#plus li::before{content:"";width:22px;height:22px;margin-top:1px;border-radius:50%;background:#17935c url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 13l4 4l8-10'/%3E%3C/svg%3E") center/15px no-repeat}
#plus .price{font:600 40px/1 Fredoka,Nunito,sans-serif;margin:0 0 6px}#plus small{display:block;font-size:14px;line-height:1.4;color:#4a6472;margin:0 0 14px}
#plus button{font:800 17px/1.2 var(--font-nunito),Nunito,sans-serif;color:inherit;border:0;border-radius:99px;min-height:48px;padding:0 24px;cursor:pointer;background:#dcf2fc;touch-action:manipulation}#plus button.yes{display:block;width:100%;min-height:58px;font-size:19px;background:#ffd23e;box-shadow:0 5px 0 #c79a00;margin:0 0 16px}#plus button.yes:active{transform:translateY(3px);box-shadow:0 2px 0 #c79a00}#plus button:disabled{opacity:.6;cursor:default}
#plus :is(button,a,input):focus-visible{outline:3px solid #2b1608;outline-offset:3px}
#plus input{display:block;width:100%;height:58px;border:3px solid #8cc6e2;border-radius:18px;background:#fff;color:inherit;text-align:center;font:600 25px/1 Fredoka,Nunito,sans-serif;margin:0 0 14px}#plus input.c{letter-spacing:.06em;text-transform:uppercase}
#plus label{display:block;font-weight:800;margin:0 0 8px}#plus .bad{color:#b3261e;font-weight:800;min-height:0}#plus .bad:empty{display:none}
#plus nav{display:flex;flex-wrap:wrap;justify-content:center;gap:0 18px;font-size:14px}#plus nav a{color:inherit;display:inline-flex;align-items:center;min-height:44px;text-underline-offset:3px}
#plus .code{display:block;font:600 clamp(27px,8.6vw,38px)/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.03em;background:#dcf2fc;border:3px dashed #1c9ad6;border-radius:20px;padding:20px 6px;margin:0 0 14px;user-select:all}
#plus .row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}#plus .try{background:#fff3c4;border-radius:14px;padding:8px 12px;margin:0 0 14px;font-size:14px}`}));
 box=el('dialog',{id:'plus'});box.setAttribute('aria-labelledby','plush');document.body.append(box);
 // Closed by Escape or by a button. While Paddle's window is open, the box is closed but the question is not over.
 box.addEventListener('close',()=>{if(!win)end()});
}
function end(){const f=answer;answer=null;f?.(!!code())}
const back=()=>el('button',{type:'button',textContent:t.back,onclick:()=>box.close()});
function put(title,...kids){
 const h=el('h2',{id:'plush',tabIndex:-1,textContent:title}),art=kids[0]?.className?.startsWith('art')?[kids.shift()]:[];
 box.lang=lang();box.replaceChildren(...art,h,...kids.filter(Boolean));if(!box.open)box.showModal();box.scrollTop=0;(box.querySelector('input')??h).focus({preventScroll:true});
}
const friend=()=>el('div',{className:'art'},el('img',{src:'/home/friend-blue.webp',alt:''}));
const saved=c=>{mem.set(CODE,c);mem.set(KEY,null);mem.set(SEEN,String(Date.now()));dispatchEvent(new Event('tingle-plus'))};

function gate(wrong){
 const n=()=>6+Math.floor(Math.random()*4),a=n(),b=n(),i=el('input',{inputMode:'numeric',maxLength:3,autocomplete:'off',id:'plusq'});
 const f=el('form',{onsubmit:e=>{e.preventDefault();+i.value===a*b?offer():gate(true)}},el('label',{htmlFor:'plusq',textContent:t.sum.replace('{q}',`${a} × ${b}`)}),i,el('p',{className:'bad',textContent:wrong?t.no:''}),el('button',{className:'yes',textContent:t.go}));
 put(t.ask,friend(),el('p',{textContent:t.askp}),f,back());
}
async function offer(){
 const L=lang(),q=L==='en'?'':'/'+L;
 cfg??=await fetch('/api/plus').then(r=>r.ok?r.json():null).catch(()=>null);
 const sale=cfg&&(cfg.token&&cfg.item||cfg.trial),buy=el('button',{type:'button',className:'yes',textContent:t.buy,disabled:!sale,onclick:()=>pay(buy)}),say=el('p',{className:'bad',textContent:sale?'':cfg?t.soon:t.bad[0]});say.setAttribute('role','status');
 put('Tingle Plus',el('div',{className:'art fan'},...PICS.map(p=>el('img',{src:`/archive-images/v1/cards/ai/${p}.webp`,alt:''}))),
  el('ul',{},...t.got.map(x=>el('li',{textContent:x.replace('{n}',MORE)}))),cfg&&el('p',{className:'price',textContent:L==='vi'?cfg.price.replace('.',','):cfg.price}),el('small',{textContent:t.once}),
  cfg?.trial&&!cfg.token&&el('p',{className:'try',textContent:t.trial}),buy,say,el('small',{textContent:t.by}),
  el('div',{className:'row'},el('button',{type:'button',textContent:t.have,onclick:()=>typed()}),back()),
  el('nav',{},...[['/terms',t.terms],['/refunds',t.refunds],[q+'/privacy',t.priv]].map(([href,x])=>el('a',{href,textContent:x,target:'_blank',rel:'noopener'}))));
}
function typed(){
 const i=el('input',{className:'c',id:'plusc',maxLength:14,autocomplete:'off',spellcheck:false,autocapitalize:'characters',placeholder:'XXXXX-XXXXX'}),say=el('p',{className:'bad'}),go=el('button',{className:'yes',textContent:t.open});say.setAttribute('role','alert');i.setAttribute('aria-describedby','plusd');
 const f=el('form',{onsubmit:async e=>{e.preventDefault();if(!i.value.trim())return i.focus();go.disabled=true;say.textContent='';const[s,a]=await send({a:'open',code:i.value});go.disabled=false;if(s===200){saved(a.code);return over()}say.textContent=t.bad[s]??t.bad[0];i.focus()}},i,say,go);
 i.ariaLabel=t.codeh;
 put(t.codeh,friend(),el('p',{id:'plusd',textContent:t.codep}),f,back());
}
function over(){
 const c=code(),copy=el('button',{type:'button',textContent:t.copy,onclick:()=>navigator.clipboard?.writeText(show(c)).then(()=>copy.textContent=t.copied).catch(()=>{})});
 put(t.done,friend(),el('p',{textContent:t.keep}),el('b',{className:'code',textContent:show(c)}),el('button',{type:'button',className:'yes',textContent:t.play,onclick:()=>box.close()}),copy);
}
// The key stays on this device; Paddle only gets its hash. Whoever has the key can fetch the code of this payment, also after closing the page.
async function pay(button){
 button.disabled=true;
 let key=mem.get(KEY);if(!key){key=[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join('');mem.set(KEY,key)}
 if(cfg.trial&&!cfg.token){const[s]=await send({a:'try',key});button.disabled=false;return s===204?wait(key):void(box.querySelector('.bad').textContent=t.bad[0])}
 const claim=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key)))].map(x=>x.toString(16).padStart(2,'0')).join('');
 try{await paddle()}catch{button.disabled=false;box.querySelector('.bad').textContent=t.bad[0];return}
 // Paddle's window cannot be reached while our own box is open above the page.
 win=1;box.close();
 Paddle.Checkout.open({items:[{priceId:cfg.item,quantity:1}],customData:{claim},settings:{displayMode:'overlay',theme:'light',locale:lang(),showAddDiscounts:false}});
}
let paid=false,loaded;
const paddle=()=>loaded??=new Promise((ok,no)=>{const s=el('script',{src:'https://cdn.paddle.com/paddle/v2/paddle.js',onerror:()=>{loaded=null;no()},onload:()=>{
 if(cfg.token.startsWith('test_'))Paddle.Environment.set('sandbox');
 Paddle.Initialize({token:cfg.token,eventCallback:e=>{
  if(e.name==='checkout.completed'){paid=true;setTimeout(()=>Paddle.Checkout.close(),1200)}
  if(e.name==='checkout.closed'&&win){win=0;if(paid){paid=false;wait(mem.get(KEY))}else offer()}}});ok()}});document.head.append(s)});
async function wait(key){
 put('Tingle Plus',friend(),el('p',{textContent:t.wait}));
 for(let i=0;i<40;i++){const[s,a]=await send({a:'claim',key});if(s===200){saved(a.code);return box.open?over():end()}if(!box.open)return;await new Promise(r=>setTimeout(r,1500))}
 put('Tingle Plus',friend(),el('p',{textContent:t.late}),back());
}
// A payment whose code never reached the screen, and once a week a look whether the purchase was refunded.
(async()=>{
 const key=mem.get(KEY),c=code();
 if(c&&Date.now()-(+mem.get(SEEN)||0)>6048e5){const[s]=await send({a:'check',code:c});if(s===200)mem.set(SEEN,String(Date.now()));else if(s===404||s===410){mem.set(CODE,null);dispatchEvent(new Event('tingle-plus'))}}
 else if(!c&&key){const[s,a]=await send({a:'claim',key});if(s===200&&!code())saved(a.code)}
})();
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-plus]');if(b){e.preventDefault();TinglePlus.open(b.dataset.plus)}});
return{code,show,open(what){ready();t=T[lang()];if(box.open)box.close();const p=new Promise(r=>answer=r);code()?over():what==='code'?typed():gate();return p}};
})();
