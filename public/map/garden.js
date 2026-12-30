// The garden: every city that a child has been to is a plant. It grows with the words of that city and flowers at all five.
// The plants were first drawn for the Free Play page; words learned there are still in tingle-garden-v1 and count here.
const Garden=(()=>{
  const svg=(c,box='0 0 100 100',more='')=>`<svg aria-hidden="true" viewBox="${box}" ${more}>${c}</svg>`;
  const face='<g fill="#163b55"><circle cx="40" cy="24" r="2.8"/><circle cx="59" cy="24" r="2.8"/><path d="M46 26q4 6 8 0" fill="none" stroke="#163b55" stroke-width="2.2" stroke-linecap="round"/></g><g fill="#ffaf9b"><ellipse cx="33" cy="29" rx="4" ry="2.4"/><ellipse cx="66" cy="29" rx="4" ry="2.4"/></g>';
  const cloud='<path fill="#fff" d="M17 40a14 14 0 1 1 0-28q3 0 6 2C32-6 61-4 68 14Q91 8 96 27q3 13-13 13Z"/>';
  const sun='<g transform="translate(50 50)"><g stroke="#ffb51b" stroke-width="6" stroke-linecap="round">'+Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M0-39V-46"/>`).join('')+`</g><circle r="32" fill="#ffd237"/><g transform="translate(-49 -24)">${face}</g></g>`;
  const flower=c=>'<g transform="translate(49 29)">'+[0,60,120,180,240,300].map(a=>`<ellipse cy="-12" rx="9" ry="13" fill="${c}" transform="rotate(${a})"/>`).join('')+'<circle r="10" fill="#ffbe25"/><circle r="7" fill="#ffda44"/></g>';
  const stem=(s,c)=>'<path d="M50 88Q55 64 49 35" stroke="#318455" stroke-width="5" fill="none" stroke-linecap="round"/><path fill="#58c361" d="M51 70Q24 74 17 44Q49 43 51 70"/><path fill="#2ba873" d="M51 62Q52 34 84 38Q76 65 51 62"/>'+(s>1?'<path fill="#8fd348" d="M51 83Q61 61 82 66Q72 87 51 83"/>':'')+(s===3?flower(c):'<path fill="#85d749" d="M50 44Q32 40 32 16Q53 19 50 44"/><path fill="#40bd6a" d="M50 44Q51 21 74 20Q70 43 50 44"/>');
  const soil='<path d="M25 88Q46 71 75 88Z" fill="#b47646"/>',shade='<ellipse cx="50" cy="87" rx="32" ry="7" fill="#69a548" opacity=".28"/>';
  // s: 1 a sprout, 2 more leaves, 3 a flower. k only picks the color.
  const plant=(s,k=0)=>svg(shade+(s?stem(s,['#fc8390','#fff','#c39bff','#ff9251'][k%4]):'')+soil);
  const meadow=plots=>svg(sun,'0 0 100 100','class="gsun"')+svg(cloud+face,'0 0 100 42','class="gcloud"')+svg('<path fill="#c1ed8a" d="M0 125Q40 66 169 116Q258 78 360 107V190H0Z"/><path fill="#99da76" d="M0 102Q121 152 212 117T360 123V190H0Z"/><path fill="#79cf90" d="M0 167Q103 129 181 162Q300 122 360 151V190H0Z"/>','0 0 360 190','class="ghills" preserveAspectRatio="none"')+`<div>${plots}</div>`;
  const TEXT={
    en:{title:'My garden: {n} of {m} in flower',how:'Learn all five words of a city and its plant flowers. Tap a plant to play there again.',of:'{n}/5 words',next:'Plant next',open:'My garden',leaf:'The {c} plant grew! {n}/5 words',bloom:'The {c} plant is in flower!'},
    vi:{title:'Vườn của bạn: {n}\u00a0/\u00a0{m} cây nở hoa',how:'Học đủ năm từ của một thành phố thì cây nở hoa. Chạm vào cây để chơi lại ở đó.',of:'{n}/5 từ',next:'Cây tiếp theo',open:'Vườn của bạn',leaf:'Cây ở {c} lớn thêm rồi! {n}/5 từ',bloom:'Cây ở {c} nở hoa rồi!'},
    ko:{title:'내 정원: 꽃 {n}\u00a0/\u00a0{m}',how:'도시의 단어 다섯 개를 모두 배우면 꽃이 피어요. 식물을 누르면 그 도시에서 다시 놀 수 있어요.',of:'단어 {n}/5',next:'다음 식물',open:'내 정원',leaf:'{c}의 식물이 자랐어요! 단어 {n}/5',bloom:'{c}에 꽃이 피었어요!'},
    ja:{title:'わたしの にわ：はな {n}\u00a0/\u00a0{m}',how:'まちの ことばを 5つ ぜんぶ おぼえると、はなが さくよ。タッチすると、その まちで また あそべるよ。',of:'ことば {n}/5',next:'つぎの きのめ',open:'わたしの にわ',leaf:'{c}の きのめが そだったよ！ ことば {n}/5',bloom:'{c}に はなが さいたよ！'}};
  const say=(lang,k,o={})=>TEXT[lang][k].replace(/\{(\w)\}/g,(_,x)=>o[x]);
  return{plant,meadow,say};
})();
