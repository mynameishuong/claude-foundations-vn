// Run with node test.cjs
const {readFileSync}=require('node:fs')
const vm=require('node:vm')
const tests=`
for(const t of [0,1]){
  const topics=tracks[t].topics
  assert.equal(topics.reduce((s,a)=>s+a[2],0),100)
  assert.equal(topics.length,banks[t].length)
  for(const [d,questions] of banks[t].entries()){
    assert.ok(sources[topics[d][5]])
    assert.equal(build(t,d).length,questions.length)
    for(const q of questions){
      assert.ok(q.q && q.why && q.n>=1 && q.n<=2)
      assert.equal(q.options.length,4)
      assert.equal(new Set(q.options).size,4)
      assert.ok(q.options.every(a=>a.trim()))
    }
  }
  for(let r=0;r<50;r++){
    const items=build(t)
    assert.equal(items.length,70)
    assert.equal(new Set(items.map(x=>question(x,t).q)).size,70)
    for(const [d,topic] of topics.entries()){
      assert.equal(items.filter(x=>x.d===d&&x.scored).length,topic[3])
    }
    assert.equal(grade(items,t).score,100)
    assert.equal(grade(items,t).count,60)
    for(const x of items){
      assert.equal([...x.order].sort().join(''),'0123')
      if(question(x,t).n===2){
        x.a=[0]
        assert.ok(!correct(x,t))
        x.a=[1,0]
      }else x.a=[0]
      assert.ok(correct(x,t))
      if(!x.scored)x.a=[]
    }
    assert.equal(grade(items,t).score,1000)
    const scored=items.filter(x=>x.scored)
    scored.slice(41).forEach(x=>x.a=[])
    assert.equal(grade(items,t).score,715)
    scored[41].a=question(scored[41],t).n===1?[0]:[0,1]
    assert.equal(grade(items,t).score,730)
  }
  console.log(tracks[t].code, 'passed')
}
`
const src=['study.js','associate.js','developer.js','app.js'].map(f=>readFileSync(__dirname+'/'+f,'utf8')).join('\n')
vm.runInNewContext(src.slice(0,src.indexOf("document.addEventListener('click'"))+tests,{
  assert: require('node:assert/strict'),console,document:{querySelector:()=>({})},
  localStorage:{getItem:()=>null}
})
