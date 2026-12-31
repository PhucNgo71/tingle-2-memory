// Run from the repository with node scripts/test-vocabulary.cjs
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
process.chdir(__dirname+'/..')
const ctx=vm.createContext({window:{}})
for(const f of ['map/words','map/lang','map/topics','cards/more','cards/illustrations','map/vocabulary','map/word-expansion']){
  vm.runInContext(fs.readFileSync('public/'+f+'.js','utf8'),ctx)
}
const baseCatalog=vm.runInContext(`
  let seq=0
  const cities=LANDS.flatMap(l=>l[2]).map(([city,,,words,no])=>({city,no:no??++seq,why:Object.fromEntries(words)}))
  const cityOf=w=>cities.find(c=>Object.hasOwn(c.why,w))
  vocabularyIndex({topics:TOPICS,groups:TOPIC_GROUPS,more:MORE,illustrations:ILLUSTRATIONS,cityOf,translations:LANG})
`,ctx)
const catalog=vm.runInContext('vocabularyIndex({topics:TOPICS,groups:TOPIC_GROUPS,more:MORE,illustrations:ILLUSTRATIONS,cityOf,translations:LANG,expansion:WORD_EXPANSION})',ctx)
const mediaReady=require('../content/word-topics.json')
const expansion=require('../content/word-topics-expansion.json')
const reference=mediaReady.map(t=>({...t,words:[...t.words,...(expansion.find(x=>x.id===t.id)?.words||[])]}))
assert.equal(baseCatalog.ids.length,1005)
assert.equal(catalog.ids.length,2000)
assert.equal([...catalog.book.values()].filter(c=>c.pending).length,995)
for(const old of baseCatalog.book.values()){
  const c=catalog.book.get(old.id)
  for(const k of ['id','word','file','url','clip','example','exampleVi'])assert.equal(c[k],old[k],k+': '+old.id)
  assert.deepEqual(c.meanings,old.meanings)
  assert.equal(c.pending,false)
}
assert.deepEqual(reference,require('../staging/word-topics-2000/word-topics.json'))

const words=new Map(reference.flatMap(t=>t.words.map(w=>[w.word,{...w,topic:t.id}])))
const {ids,book,path,sections}=catalog
assert.equal(ids.length,words.size)
assert.equal(sections.length,reference.length)
assert.deepEqual(new Set(path.flatMap(u=>u.items.map(c=>c.id))),new Set(ids))
assert.equal(path.reduce((total,u)=>total+u.items.length,0),ids.length)
const packs=new Map()
for(const u of path)assert.ok(u.items.length>=3&&u.items.length<=5)
for(const card of book.values()){
  const w=words.get(card.word)
  assert.equal(w.topic,card.topic.id)
  assert.equal(w.picture,card.file)
  assert.equal(card.ai,w.picture.startsWith('ai/'))
  if(!card.pending)assert.ok(fs.statSync('public/archive-images/v1/cards/'+card.file+'.webp').size>0)
  for(const l of ['vi','ko','ja'])assert.equal(card.meanings[l],w.meaning[l])
  assert.deepEqual([card.url,card.clip],w.voice)
  if(card.pending){
    assert.equal(card.id,w.topic+'/'+w.picture)
    assert.equal(card.example,w.sentence.en)
    for(const l of ['vi','ko','ja'])assert.equal(card.examples[l],w.sentence[l])
    continue
  }
  if(!packs.has(card.url))packs.set(card.url,JSON.parse(fs.readFileSync('public'+card.url)))
  const raw=packs.get(card.url)[card.clip]
  assert.ok(Buffer.from(Array.isArray(raw)?raw[0]:raw,'base64').length>100,card.word)
}
console.log('Verified',ids.length,'unique cards; 1005 media-ready, 995 draft text cards, translations verified;',sections.length,'topics,',path.length,'lessons')
const a=book.get(ids[0]),b=book.get(ids.find(id=>book.get(id).ai))
const state={got:{},again:[],pts:{},run:{stop:1,step:1},done:1}
const make=()=>ctx.topicWords({index:catalog,state,language:()=>'vi',known:id=>state.got[id],save(){},learn(){},drawPts(){}})
const v=make()
assert.equal(v.count(),0)
assert.ok(!v.complete(v.current()))
v.mark(a,false); v.mark(b,false); v.mark(a,true)
assert.equal(make().count(),2)
assert.deepEqual(Array.from(make().review()),[b.id])
v.mark(b,true)
assert.equal(v.review().length,0)
assert.equal(state.done,1)
assert.deepEqual(state.run,{stop:1,step:1})
for(const c of book.values())v.mark(c,true)
assert.equal(make().count(),words.size)
assert.ok(path.every(v.complete))
assert.equal(v.after(path.at(-1)),undefined)
console.log('Verified progress, review, completion and independent map route')

// Follow the same event handlers as the child, using a deterministic order for the answers.
ctx.clearTimeout=clearTimeout
vm.runInContext(fs.readFileSync('public/map/word-play.js','utf8'),ctx)
const fresh={got:{},again:[],pts:{},done:0}
const vocabulary=ctx.topicWords({index:catalog,state:fresh,language:()=>'vi',known:id=>fresh.got[id],
  save(){},learn(){},drawPts(){},play(){},esc:x=>x})
let dispatch,screen=''
const root={
  addEventListener(type,f){dispatch=f},
  querySelector(){return {focus(){}}}
}
ctx.createWordPlay({root,v:vocabulary,lang:()=>'vi',show:(name,html)=>screen=html,
  mix:xs=>[...xs],save(){},esc:x=>x,arrow:'',link:()=>'',text:key=>key,countGame(){}})
function tap(action) {
  dispatch({target:{closest:()=>({dataset:{v:action},classList:{add(){}}})}})
}
tap('guide')
for(const lesson of path){
  assert.equal(vocabulary.current(),lesson)
  tap('begin')
  for(const c of lesson.items){
    assert.ok(c.pending?screen.includes('vw-text-card')&&!screen.includes('/'+c.file+'.webp'):screen.includes('/'+c.file+'.webp'),c.id)
    tap('next')
  }
  for(const c of lesson.items){
    tap('guess:0')
    assert.ok(fresh.got[c.id],c.id)
    tap('next')
  }
  if(lesson!==path.at(-1))tap('advance')
}
assert.equal(vocabulary.count(),ids.length)
assert.equal(fresh.done,0)
assert.ok(!screen.includes('data-v="advance"'))
console.log('Verified the full Growth sequence from first lesson to last')

// Free Play opens/searches the exact same catalog; localized discovery and preview fallback.
for(const language of ['en','vi','ko','ja']){
  let dispatch,screen='',played
  const inputs={input:{},select:{},'.vw-library':{}}
  const state={got:{},again:[],pts:{},done:0}
  const v=ctx.topicWords({index:catalog,state,language:()=>language,known:id=>state.got[id],save(){},learn(){},drawPts(){},play:c=>{played=c},esc:x=>x})
  const root={addEventListener(type,f){dispatch=f},querySelector(sel){return inputs[sel]||{focus(){}}}}
  const ui=ctx.createWordPlay({root,v,lang:()=>language,show:(name,html)=>screen=html,mix:xs=>[...xs],save(){},esc:x=>x,arrow:'',link:()=>'',text:key=>key,countGame(){}})
  const tap=a=>dispatch({target:{closest:()=>({dataset:{v:a},classList:{add(){}}})}})
  const card=Array.from(catalog.book.values()).find(c=>c.pending&&c.word==='gosling')
  tap('free')
  assert.ok(screen.includes(ui.total()))
  inputs.input.value=card.word
  inputs.input.oninput()
  assert.ok(inputs['.vw-library'].innerHTML.includes(card.word))
  tap('jump:'+catalog.ids.indexOf(card.id))
  assert.equal(played,card)
  const lesson=card.topic.lessons.find(u=>u.items.includes(card))
  tap('discover')
  for(const x of lesson.items){
    if(x===card){
      assert.ok(screen.includes(card.example))
      if(language!=='en')assert.ok(screen.includes(card.examples[language]))
      assert.ok(screen.includes('vw-text-card'))
      assert.ok(!screen.includes(card.file+'.webp'))
    }
    tap('next')
  }
  v.mark(card,true)
  assert.equal(v.count(),1)
  assert.ok(v.known(card.id))
  assert.ok(v.art(card,false,'cue').includes('vw-text-card'))
  assert.ok(!v.art(card,false,'cue').includes(card.file+'.webp'))
}
console.log('Verified Free Play search, all four languages, text fallback and shared card progress')
