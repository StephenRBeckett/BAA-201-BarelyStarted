const fs=require('fs');const M=require('./main.js');
const rd=f=>JSON.parse(fs.readFileSync(__dirname+'/'+f,'utf8'));
const tools={},facts={};['slice-tools','slice-tools-b','slice-tools-c','slice-tools-e','slice-tools-f','slice-tools-g','slice-tools-h','slice-tools-i'].forEach(f=>{const j=rd(f+'.json');Object.assign(tools,j.tools);Object.assign(facts,j.facts)});
const data=rd('main-data.json'),cat=rd('main-cat.json');M.init(data,cat,tools,facts);
let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
const pick=a=>a[Math.floor(rnd()*a.length)];
let bad=0,N=4000,sizes=[];
for(let i=0;i<N;i++){
  const st=M.newState();
  data.questions.forEach(q=>{
    if(['flow','per_decision','date'].includes(q.type))return;
    const r=rnd();
    if(r<0.15) return; // unanswered
    if(r<0.25&&q.ns!==false){st.u.push(q.sets);return}
    if(q.type==='multi'){const n=Math.floor(rnd()*3);st.a[q.sets]=[...new Set(Array.from({length:n},()=>pick(q.opts)[0]))]}
    else if(q.type==='bool')st.a[q.sets]=rnd()<0.5;
    else st.a[q.sets]=pick(q.opts)[0];
  });
  st.a.structure=pick(['sole_trader','partnership','llp','company','social_other','undecided',undefined]);
  if(st.a.structure)st.a.structure_status=st.a.structure==='undecided'?'undecided':'known';
  if(rnd()<0.3)st.a.structure_purpose_form=pick(['cio','cic_guarantee','co_operative_society','unsure','resolve_conflict','cic_shares_or_cbs']);
  if(rnd()<0.2)st.a.home_rating='red';
  try{const m=M.manual(st);
    const ids=m.items.map(x=>x.id);
    if(new Set(ids).size!==ids.length){bad++;console.log('dup',ids.filter((x,k)=>ids.indexOf(x)!==k))}
    for(let k=1;k<m.items.length;k++){if(m.items[k].phase<m.items[k-1].phase){bad++;console.log('order');break}}
    sizes.push(m.ids.length);
    // invariant: undecided => 3.1 and 3.2 present
    if(st.a.structure==='undecided'&&!(m.ids.includes('3.1')&&m.ids.includes('3.2'))){bad++;console.log('undecided lacks 3.1/3.2')}
    // invariant: known sole_trader => 3.3 present
    if(st.a.structure==='sole_trader'&&!m.ids.includes('3.3')){bad++;console.log('3.3 missing')}
  }catch(e){bad++;console.log('CRASH',e.message)}
}
sizes.sort((a,b)=>a-b);console.log('runs',N,'bad',bad,'files min/median/max',sizes[0],sizes[N>>1],sizes[N-1]);
