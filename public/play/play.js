// Reuse the route, translations, artwork and voice packs maintained by Tingle Map.
const prefix = location.pathname.match(/^\/(vi|ko|ja)\//)?.[1];
const lang = prefix || window.TINGLE_LANG || 'en'; // The iPhone app has no language in its addresses, so it says which one it is.
const base = prefix ? '/' + prefix : '';
document.documentElement.lang = lang;
const t = Object.fromEntries(Object.entries(PLAY_TEXT).map(([key, values]) => [key, values[['vi', 'en', 'ko', 'ja'].indexOf(lang)]]));
const art = ['/tingle-logo.png', '/home/friend-red.webp', '/tingle-adventure-friend.webp', '/home/friend-blue.webp'];
const all = {};
let voice = 0;
const route = LANDS.flatMap(region => region[2]).map(([id, countryName, hello, words, file]) => {
    const [city, country] = LANG[lang]?.city[id] || [id, countryName];
    const pack = file ?? ++voice;
    for (const [w] of words) {
        all[w] = { meaning: LANG[lang]?.word[w]?.[0] || '', pic: '/archive-images/v1/cards/' + w + '.webp', pack };
    }
    const [first, sentence] = words[0];
    const translation = (LANG[lang]?.word[first]?.[1] || '').replace(/[\[\]]/g, '');
    return { id, city, country, sight: SIGHTS[id][2], words: words.map(([w]) => w), lesson: [sentence, translation] };
});
// A separate garden for each Map profile. Reuse earned words without modifying the trip or awarding stamps.
let saved = true;
function readStorage(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || {};
    }
    catch {
        saved = false;
        return {};
    }
}
const profiles = readStorage('tingle-kids-v1');
const kid = Array.isArray(profiles.kids) ? profiles.kids.find(k => k?.id === profiles.now) : null;
const suffix = kid?.id ? '-' + kid.id : '';
const key = 'tingle-garden-v1' + suffix;
const tripKey = 'tingle-daily-v1' + suffix;
const trip = readStorage(tripKey);
const initial = readStorage(key);
const startCity = route.findIndex(c => c.id === (initial.city || trip.path?.[trip.done || 0]));
const state = { seen: {}, correct: {}, last: Math.max(startCity, 0) };
function mergeGarden(data) {
    for (const w of Object.keys(all)) {
        if (data.correct?.[w] || trip.got?.[w])
            state.correct[w] = 1;
        if (data.seen?.[w] || state.correct[w])
            state.seen[w] = 1;
    }
}
mergeGarden(initial);
function save() {
    if (!saved)
        return;
    try {
        mergeGarden(readStorage(key));
        localStorage.setItem(key, JSON.stringify({ seen: state.seen, correct: state.correct, city: route[state.last].id }));
    }
    catch {
        saved = false;
    }
}
window.addEventListener('storage', e => {
    if (e.key === key && e.newValue)
        mergeGarden(readStorage(key));
    else if (!e.key || e.key === key || e.key === 'tingle-kids-v1' || e.key === tripKey)
        location.reload();
});
window.addEventListener('pageshow', e => { if (e.persisted)
    location.reload(); });
const $ = q => document.querySelector(q), main = $('main'), nav = $('header');
const paths = { arrow: 'M4 12H20M13 5l7 7-7 7', back: 'M20 12H4M11 5l-7 7 7 7', play: 'M7 4L20 12 7 20Z', check: 'M4 12l5 5L20 6', home: 'M3 11l9-8 9 8M6 9v12h12V9M10 21v-7h4v7', search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6', sound: 'M3 9v6h4l5 4V5L7 9ZM16 9q3 3 0 6M19 5q6 7 0 14', card: 'M7 5h12q2 0 2 2v12q0 2-2 2H9q-2 0-2-2ZM16 2H5Q3 2 3 4V17M11 15l3-4 4 5', pair: 'M2 5h8v14H2ZM14 5h8v14h-8Z', next: 'M9 5l7 7-7 7' };
function icon(n) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + paths[n] + '" stroke="currentColor" fill="' + (n === 'play' ? 'currentColor' : 'none') + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
function svg(content, box = '0 0 100 100', extra = '') { return '<svg aria-hidden="true" viewBox="' + box + '" ' + extra + '>' + content + '</svg>'; }
const cloud = '<path fill="#fff" d="M17 40a14 14 0 1 1 0-28q3 0 6 2C32-6 61-4 68 14Q91 8 96 27q3 13-13 13Z"/>';
const face = '<g fill="#163b55"><circle cx="40" cy="24" r="2.8"/><circle cx="59" cy="24" r="2.8"/><path d="M46 26q4 6 8 0" fill="none" stroke="#163b55" stroke-width="2.2" stroke-linecap="round"/></g><g fill="#ffaf9b"><ellipse cx="33" cy="29" rx="4" ry="2.4"/><ellipse cx="66" cy="29" rx="4" ry="2.4"/></g>';
const sun = '<g transform="translate(50 50)"><g stroke="#ffb51b" stroke-width="6" stroke-linecap="round">' + Array.from({ length: 12 }, (_, i) => '<path transform="rotate(' + i * 30 + ')" d="M0-39V-46"/>').join('') + '</g><circle r="32" fill="#ffd237"/><g transform="translate(-49 -24)">' + face + '</g></g>';
function flower(x, y, size, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + size + ')">' + [0, 60, 120, 180, 240, 300].map(a => '<ellipse cy="-12" rx="9" ry="13" fill="' + c + '" transform="rotate(' + a + ')"/>').join('') + '<circle r="10" fill="#ffbe25"/><circle r="7" fill="#ffda44"/></g>'; }
function stem(stage = 1, color = '#ff889b') { return '<path d="M50 88Q55 64 49 35" stroke="#318455" stroke-width="5" fill="none" stroke-linecap="round"/><path fill="#58c361" d="M51 70Q24 74 17 44Q49 43 51 70"/><path fill="#2ba873" d="M51 62Q52 34 84 38Q76 65 51 62"/>' + (stage > 1 ? '<path fill="#8fd348" d="M51 83Q61 61 82 66Q72 87 51 83"/>' : '') + (stage === 3 ? flower(49, 29, 1, color) : '<path fill="#85d749" d="M50 44Q32 40 32 16Q53 19 50 44"/><path fill="#40bd6a" d="M50 44Q51 21 74 20Q70 43 50 44"/>'); }
function plant(s = 1, i = 0) { return svg('<ellipse cx="50" cy="87" rx="32" ry="7" fill="#69a548" opacity=".28"/>' + stem(s, ['#fc8390', '#fff', '#c39bff', '#ff9251'][i % 4]) + '<path d="M25 88Q46 71 75 88Z" fill="#b47646"/>'); }
const sprout = svg(stem(1), '10 8 80 84');
$('#world').innerHTML = [1, 2, 3].map((_, i) => '<i>' + svg(cloud + (i === 0 ? face : ''), '0 0 100 42') + '</i>').join('') + svg('<path d="M0 22Q210 16 485 164Q1080 151 1440 0V240H0" fill="#bdeba2"/><path d="M0 122Q520 16 1130 197L1440 220V240H0" fill="#9cde86"/><path d="M420 240Q920 122 1440 93V240" fill="#83d396"/><g fill="#efffa9">' + [62, 197, 218, 1210, 1322, 1377].map((x, i) => '<ellipse cx="' + x + '" cy="' + (151 + i % 3 * 24) + '" rx="7" ry="4"/>').join('') + '</g>', '0 0 1440 240', 'preserveAspectRatio="none"');
function scene(g) {
    const sky = '<g transform="translate(' + (g ? '33 31) scale(.81)' : '22 48) scale(.83)') + '">' + (g ? '' : cloud + face) + '</g><g transform="translate(285 43) scale(.76)">' + cloud + '</g>';
    const hills = '<path d="M0 178Q108 123 268 205Q352 161 400 155V260H0Z" fill="' + (g ? '#bbe269' : '#83d8bd') + '"/><path d="M0 232Q226 143 400 201V260H0Z" fill="' + (g ? '#91d358' : '#abdf73') + '"/><path d="M0 198Q101 180 260 240Q331 197 400 217V260H0" fill="' + (g ? '#61c679' : '#70cc89') + '"/><ellipse cx="200" cy="229" rx="83" ry="8" fill="#448855" opacity=".31"/>';
    let fg = g ? '<g transform="translate(19 117) scale(1.42)">' + stem(3, '#ff778b') + '</g><g transform="translate(260 124) scale(1.3)">' + stem(3, '#fff') + '</g><g transform="translate(323 160) scale(1.1)">' + stem(2) + '</g>' + flower(41, 229, .48, '#fff') + flower(363, 213, .53, '#ff7885') : flower(37, 221, .44, '#fff');
    const star = '<path d="M0-13Q2-2 11 0Q2 2 0 13Q-2 2-11 0Q-2-2 0-13" fill="white"/>';
    return '<span class="art ' + (g ? 'grow' : '') + '">' + svg(sky + hills + '<g transform="translate(119 43)">' + star + '</g><g transform="translate(287 99) scale(.7)">' + star + '</g>', '0 0 400 258', 'preserveAspectRatio="none" style="height:100%"') + (g ? svg(sun, '0 0 100 100', 'style="top:10%;left:7%;width:17%;height:27%;bottom:auto"') : '') + '<img alt="" class="pal" src="' + art[g ? 2 : 1] + '">' + svg(fg, '0 0 400 258', 'preserveAspectRatio="none" style="height:100%"') + (g ? '' : ['turtle', 'apple', 'panda'].map((w, i) => '<img class="float" alt="" src="' + all[w].pic + '" style="left:' + ([7, 72, 78][i]) + '%;top:' + ([38, 10, 54][i]) + '%;transform:rotate(' + ([-14, 12, -8][i]) + 'deg)">').join('')) + '</span>';
}
const count = (c, kind = 'correct') => c.words.filter(w => state[kind][w]).length;
const stage = c => count(c) === 5 ? 3 : count(c) ? 2 : count(c, 'seen') ? 1 : 0;
const planted = () => route.filter(stage);
const nextCity = (start = 0) => { for (let j = 0; j < route.length; j++) {
    let i = (start + j) % route.length;
    if (stage(route[i]) !== 3)
        return i;
} return start % route.length; };
let mode = 'free', cid = 0, city = route[0], game = '', part = 0, items = [], timer, alertTimer, audio, locked = false, source = 'list';
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
} return a; };
const btn = (label, event, cls = 'btn') => '<button class="' + cls + '" onclick="' + event + '">' + label + '</button>';
function say(msg) { clearTimeout(alertTimer); $('#note').textContent = msg; alertTimer = setTimeout(() => $('#note').textContent = '', 2400); }
// Start the audio element on the tap, even when the first clip still needs downloading.
const packs = {};
let turn = 0;
function stopVoice() {
    turn++;
    audio?.pause();
}
function packFor(w) {
    const id = all[w].pack;
    return packs[id] ??= fetch('/map/voice/' + id + '.json').then(r => {
        if (!r.ok)
            throw Error('Voice pack ' + id);
        return r.json();
    }).catch(e => { delete packs[id]; throw e; });
}
async function hear(w, clip = 0) {
    stopVoice();
    const current = turn;
    audio ??= new Audio();
    audio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA';
    audio.play().catch(() => { });
    try {
        const recordings = await packFor(w);
        if (current !== turn)
            return;
        audio.src = 'data:audio/mpeg;base64,' + recordings[w][clip];
        await audio.play();
    }
    catch {
        if (current === turn)
            say(t.audio);
    }
}
window.addEventListener('pagehide', stopVoice);
function mark(w, ok = false) {
    const before = stage(city);
    state.seen[w] = 1;
    if (ok)
        state.correct[w] = 1;
    if (stage(city) !== 3 || before !== 3)
        state.last = cid;
    save();
    if (before !== stage(city)) {
        gardenButton();
        say(['', t.sprout, t.leaf, t.flower][stage(city)] + ' · ' + city.city);
    }
}
function links() {
    return '<nav class="more"><a href="' + base + '/map">Tingle Map</a><a href="' + base + '/cards">' + t.allCards + '</a><a href="' + base + '/map#profiles" id="profile">' + t.profiles + '</a></nav>';
}
function gardenButton() { const el = $('.garden'); if (el)
    el.innerHTML = sprout + t.garden + (planted().length ? '<span>' + planted().length + '</span>' : ''); }
function page(body, back = '', cls = '', garden = false, scroll = true) {
    stopVoice();
    clearTimeout(timer);
    locked = false;
    $('#note').textContent = '';
    nav.innerHTML = '<div class="row">' + (back ? '<button class="icon" aria-label="' + t.back + '" onclick="' + back + '">' + icon('back') + '</button>' : '') + (cls === 'home' ? '<a class="logo" href="' + (base || '/') + '"><img alt="Tingle" src="' + art[0] + '"></a>' : btn('<img alt="Tingle" src="' + art[0] + '">', 'home()', 'logo')) + '</div>' + (garden ? btn(icon('home') + t.home, 'home()') : btn('', 'garden()', 'garden'));
    gardenButton();
    main.className = cls;
    main.innerHTML = body;
    if (scroll)
        window.scrollTo(0, 0);
    if (!saved)
        say(t.temporary);
}
function home() {
    const choice = (g, label, subtitle, action) => btn(scene(g) + '<span class="cap"><span><strong>' + label + '</strong><small>' + subtitle + '</small></span><b class="yellow">' + icon('arrow') + '</b></span>', action, 'choice');
    page('<h1>' + t.choose + '</h1><div class="duo">' + choice(false, 'Free Play', t.free, 'freePlay()') + choice(true, 'Growth', t.guided, 'growth()') + '</div><p class="caption">' + sprout + t.motto + '</p>' + links(), '', 'home');
    if (kid?.name)
        $('#profile').textContent = t.profiles + ' · ' + kid.name;
}
function title(head, sub = '') { return '<div class="heading"><div class="tag ' + (mode === 'growth' ? 'g' : '') + '">' + (mode === 'growth' ? 'Growth' : 'Free Play') + '</div><h1>' + head + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>'; }
function landmark(c) { return svg(c.sight, '-36 -58 72 66'); }
function places(c) { return '<div class="places">' + landmark(c) + '<div><p class="tag">' + c.country + '</p><h1>' + c.city + '</h1></div></div>'; }
function freePlay() { mode = 'free'; list(); }
function growth() { mode = 'growth'; pick(nextCity(state.last), 'suggest'); }
function pick(i, from = 'list') { cid = i; city = route[i]; source = from; packFor(city.words[0]).catch(() => { }); if (from === 'garden')
    mode = 'free'; if (mode === 'growth')
    plan();
else
    menu(); }
function list() {
    page(title(t.where, t.any) + '<label class="search">' + icon('search') + '<input type="search" placeholder="' + t.search + '" aria-label="' + t.search + '" oninput="filterCities(this.value)"></label><section class="grid"></section>', mode === 'growth' ? 'plan()' : 'home()');
    filterCities('');
}
const clean = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('đ', 'd');
function filterCities(query) {
    let q = clean(query.trim());
    $('.grid').innerHTML = route.map((c, i) => clean([c.city, c.country, ...c.words, ...c.words.map(w => all[w].meaning)].join(' ')).includes(q) ? btn(landmark(c) + '<h3>' + c.city + '</h3><small>' + c.country + '</small>' + (stage(c) ? '<span class="stage">' + plant(stage(c), i) + '</span>' : ''), 'pick(' + i + ')', 'loc') : '').join('') || '<p style="grid-column:1/-1">' + t.none + '</p>';
}
const games = [['card', t.cards, t.tap], ['sound', t.find, t.findHint], ['pair', t.pairs, t.pairHint]];
function menu() {
    page(places(city) + games.map(([id, name, desc], i) => btn('<span class="symbol">' + icon(id) + '</span><span><b>' + name + '</b><small>' + desc + '</small></span>' + icon('next'), 'begin(' + i + ')', 'game')).join('') + btn(t.toGrowth, 'toPlan()', 'link'), source === 'garden' ? 'garden()' : 'list()');
}
function toPlan() { mode = 'growth'; source = 'suggest'; plan(); }
function preview() { return '<div class="preview">' + city.words.map(w => btn('<img alt="' + w + '" src="' + all[w].pic + '">' + (state.correct[w] ? '<b>' + icon('check') + '</b>' : ''), "sample('" + w + "')", 'word')).join('') + '</div>'; }
function sample(w) { hear(w); mark(w); }
function plan() {
    const n = count(city), review = n === 5, done = count(city, 'seen') === 5;
    page(title(review ? t.reviewTitle : n || count(city, 'seen') ? t.resumeTitle : t.newTitle) +
        '<section class="panel">' + places(city) + preview() + '<div class="steps"><span class="' + (!done ? 'on' : '') + '">' + t.step + '</span>' + icon('next') + '<span class="' + (done ? 'on' : '') + '">2. ' + t.find + '</span></div><p class="hint">' + (review ? t.bloomed : n ? t.progress + ' ' + n + '/5 · ' + t.goal : t.goal) + '</p></section>' + btn(icon('play') + (review ? t.review : n || count(city, 'seen') ? t.resume : t.start), 'startPlan()', 'btn big yellow') + '<div>' + btn(t.change, 'list()', 'link') + '</div>', 'home()');
}
function startPlan() { state.last = cid; save(); begin(count(city, 'seen') === 5 ? 1 : 0); }
function begin(type) {
    game = type;
    part = 0;
    items = city.words.slice();
    if (mode === 'growth') {
        let remaining = items.filter(w => !(game === 0 ? state.seen : state.correct)[w]);
        if (remaining.length)
            items = remaining;
    }
    if (type === 0)
        flash();
    else if (type === 1) {
        items = shuffle(items);
        listen();
    }
    else
        memory();
}
function leave() { mode === 'growth' ? plan() : menu(); }
function level() { return '<div class="tag">' + (mode === 'growth' ? 'Growth' : 'Free Play') + ' · ' + city.city + ' · ' + city.country + '</div><div class="meter" aria-label="' + t.word + ' ' + (part + 1) + ' / ' + items.length + '">' + items.map((_, i) => '<i class="' + (i < part ? 'ok' : i === part ? 'now' : '') + '"></i>').join('') + '</div>'; }
function advance() { if (++part === items.length) {
    if (mode === 'growth' && game === 0)
        begin(1);
    else
        finish();
}
else if (game === 0)
    flash();
else
    listen(); }
function flash() {
    const w = items[part];
    page(level() + '<div class="panel">' + btn('<img src="' + all[w].pic + '" alt="' + t.repeat + ' ' + w + '"><span class="icon">' + icon('sound') + '</span>', "hear('" + w + "')", 'flash') + '<div class="en" lang="en">' + w + '</div><p class="meaning">' + all[w].meaning + '</p><div class="row">' + (part ? '<button class="icon" aria-label="' + t.previous + '" onclick="part--;flash()">' + icon('back') + '</button>' : '') + btn((part + 1 < items.length ? t.nextWord : mode === 'growth' ? t.find : t.done) + icon('arrow'), 'advance()', 'btn yellow big') + '</div></div>', 'leave()');
    mark(w);
    hear(w);
}
function listen() {
    const target = items[part], options = shuffle([target, ...shuffle(city.words.filter(w => w !== target)).slice(0, 2)]);
    page(level() + '<h1>' + t.listenTitle + '</h1><div style="margin-top:16px">' + btn(icon('sound') + t.repeat, "hear('" + target + "')", 'btn big yellow listen') + '</div><div class="answers">' + options.map(w => btn('<img src="' + all[w].pic + '" alt="' + (all[w].meaning || w) + '">', "guess(this,'" + w + "')", 'answer')).join('') + '</div><div role="status" class="feedback"></div><div id="forward"></div>', 'leave()');
    hear(target);
}
function guess(el, w) {
    if (locked)
        return;
    const target = items[part];
    hear(target);
    document.querySelectorAll('.answer').forEach(b => b.classList.remove('again'));
    if (w !== target) {
        el.classList.add('again');
        $('.feedback').textContent = t.retry;
        return;
    }
    locked = true;
    mark(w, true);
    el.classList.add('correct');
    $('.feedback').textContent = t.right + ' ' + w + (all[w].meaning ? ' · ' + all[w].meaning : '');
    $('#forward').innerHTML = btn((part + 1 === items.length ? t.done : t.next) + icon('arrow'), 'advance()', 'btn yellow big');
}
let deck = [], first = -1, matched = [];
function memory() {
    first = -1;
    matched = [];
    deck = shuffle(items.flatMap(w => [{ w, pic: true }, { w, pic: false }]));
    page('<div class="tag">' + city.city + ' · ' + city.country + '</div><h1>' + t.match + '</h1><div class="tiles">' + deck.map((_, i) => '<button class="tile" aria-label="' + t.card + ' ' + (i + 1) + '" onclick="flip(' + i + ')">?</button>').join('') + '</div><div role="status" class="feedback">' + t.flip + '</div>', 'leave()');
}
function flip(i) {
    if (locked || i === first || matched.includes(i))
        return;
    const cards = document.querySelectorAll('.tile'), el = cards[i], { w, pic } = deck[i];
    el.classList.add('up');
    el.setAttribute('aria-label', pic ? all[w].meaning || w : w);
    el.innerHTML = pic ? '<img src="' + all[w].pic + '" alt="' + (all[w].meaning || w) + '">' : w;
    hear(w);
    mark(w);
    if (first === -1) {
        first = i;
        $('.feedback').textContent = t.partner;
        return;
    }
    let a = first;
    first = -1;
    if (deck[a].w === w) {
        matched.push(a, i);
        mark(w, true);
        [a, i].forEach(j => cards[j].classList.add('pair'));
        $('.feedback').textContent = t.right + ' ' + matched.length / 2 + ' / 5';
        if (matched.length === 10) {
            locked = true;
            timer = setTimeout(finish, 950);
        }
    }
    else {
        locked = true;
        $('.feedback').textContent = t.tryPair;
        timer = setTimeout(() => { [a, i].forEach(j => { cards[j].classList.remove('up'); cards[j].textContent = '?'; cards[j].setAttribute('aria-label', t.card + ' ' + (j + 1)); }); locked = false; }, 1150);
    }
}
function finish() {
    let flowered = stage(city) === 3, next = nextCity(cid + 1), finished = route.every(c => stage(c) === 3);
    if (mode === 'growth') {
        state.last = next;
        save();
    }
    let more = game === 0 ? btn(t.find + icon('arrow'), 'begin(1)', 'btn yellow big') : mode === 'growth' && !finished ? btn(t.to + ' ' + route[next].city + icon('arrow'), 'growth()', 'btn yellow big') : btn(t.pickGame, 'freeHere()', 'btn yellow big');
    page('<section class="panel"><div class="badge">' + plant(stage(city), cid) + '</div><h1>' + (flowered ? t.flower : t.five) + '</h1><p>' + city.city + ' · ' + city.country + '</p>' + preview() + (flowered ? '<button class="sentence" onclick="hear(city.words[0],1)"><h3 lang="en">' + icon('sound') + '' + city.lesson[0] + '</h3><p>' + city.lesson[1] + '</p></button>' : '<p class="hint">' + t.keepGoing + '</p>') + '</section><div class="row">' + more + btn(t.visit, 'garden()') + '</div><div>' + btn(t.again, 'begin(game)', 'link') + '</div>', 'home()');
}
function freeHere() { mode = 'free'; source = 'list'; menu(); }
function garden() {
    let plots = planted(), n = plots.filter(c => stage(c) === 3).length;
    page('<h1>' + t.garden + '</h1><div class="stat">' + [[t.seen, Object.keys(state.seen).length], [t.correct, Object.keys(state.correct).length], [t.flowers, n]].map(([t, v]) => '<div><strong>' + v + '</strong>' + t + '</div>').join('') + '</div>' +
        (plots.length ? '<p style="margin-bottom:16px">' + t.replay + '</p><div class="meadow">' + svg(sun, '0 0 100 100', 'class="meadowsun"') + svg(cloud + face, '0 0 100 42', 'class="meadowcloud"') + svg('<path fill="#c1ed8a" d="M0 125Q40 66 169 116Q258 78 360 107V190H0Z"/><path fill="#99da76" d="M0 102Q121 152 212 117T360 123V190H0Z"/><path fill="#79cf90" d="M0 167Q103 129 181 162Q300 122 360 151V190H0Z"/>', '0 0 360 190', 'class="meadowbg" preserveAspectRatio="none"') + '<div class="plots">' + plots.map(c => { const i = route.indexOf(c); return btn(plant(stage(c), i) + '<h3>' + c.city + '</h3><small>' + c.country + ' · ' + count(c) + '/5 ' + t.words + '</small>', "pick(" + i + ",'garden')", 'loc plot'); }).join('') + '<button class="plot add" onclick="freePlay()"><span>+</span><h3>' + t.more + '</h3><small>' + t.newCity + '</small></button></div></div>' : '<div class="panel"><img class="empty" alt="" src="' + art[3] + '"><h2>' + t.empty + '</h2><p class="hint">' + t.first + '</p></div>') +
        '<div class="row" style="margin-top:30px">' + btn('Free Play', 'freePlay()', 'btn big') + btn('Growth' + icon('arrow'), 'growth()', 'btn big yellow') + '</div><p class="hint" style="margin-top:24px">' + t.rest + '</p>', 'home()', '', true);
}
home();
