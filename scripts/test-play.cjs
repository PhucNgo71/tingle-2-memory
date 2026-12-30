// Run with node scripts/test-play.cjs. The test uses no browser or network.
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')

const root = path.join(__dirname, '../public')
const scripts = ['map/words.js','map/sights.js','map/lang.js','play/text.js','play/play.js']
const code = scripts.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n;\n')
const store = new Map()
function openPlay(pathname) {
  const nodes = new Map()
  const ctx = vm.createContext({
    location: {pathname},
    localStorage: {getItem:k=>store.get(k)||null, setItem:(k,v)=>store.set(k,v)},
    document: {documentElement:{}, querySelector(selector){
      if(!nodes.has(selector))nodes.set(selector,{})
      return nodes.get(selector)
    }},
    window:{addEventListener(){},scrollTo(){}},
    setTimeout(){},clearTimeout(){}
  })
  vm.runInContext(code,ctx)
  return expression=>vm.runInContext(expression,ctx)
}

for(const pathname of ['/play','/vi/play','/ja/play','/ko/play']) {
  const run=openPlay(pathname)
  const route=run('route'), all=run('all')
  assert.equal(route.length,33)
  assert.equal(Object.keys(all).length,165)
  for(const city of route){
    assert.equal(city.words.length,5)
    const file=all[city.words[0]].pack
    const voices=JSON.parse(fs.readFileSync(path.join(root,'map/voice/'+file+'.json'),'utf8'))
    assert.ok(voices[city.words[0]][1],city.id+' sentence')
    for(const w of city.words) {
      assert.ok(fs.existsSync(path.join(root,all[w].pic)),w)
      assert.ok(voices[w][0],w)
      if(pathname!='/play')assert.ok(all[w].meaning,w)
    }
  }
  assert.ok(!run("main.innerHTML.includes('undefined')"))
}
const a=openPlay('/vi/play')
a("mark('pho');mark('pho')")
assert.equal(a('stage(city)'),1)
a("mark('pho',true);mark('pho',true)")
assert.equal(a('count(city)'),1)
assert.equal(a('stage(city)'),2)
a("mode='growth';city.words.forEach(w=>mark(w,true))")
assert.equal(a('stage(city)'),3)
assert.equal(openPlay('/play')('nextCity(state.last)'),1)
const trip=JSON.stringify({got:{lake:1},done:0,path:['Tokyo']})
store.set('tingle-daily-v1-b',trip)
store.set('tingle-kids-v1',JSON.stringify({now:'b',kids:[{id:''},{id:'b'}]}))
const b=openPlay('/vi/play')
assert.equal(b('count(city)'),1)
assert.equal(b('route[state.last].id'),'Tokyo')
b("mark('rice',true)")
assert.equal(b('count(city)'),2)
assert.equal(store.get('tingle-daily-v1-b'),trip)
assert.equal(Object.keys(JSON.parse(store.get('tingle-garden-v1')).correct).length,5)
console.log('PASS Free Play & Growth: cities, cards, word and sentence recordings, garden, profiles and Map progress')
