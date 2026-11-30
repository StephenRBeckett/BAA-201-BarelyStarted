const fs=require("fs");const E=require("./engine.js");
const d=JSON.parse(fs.readFileSync("slice-tools-c.json","utf8")).tools;
function combos(qs){let out=[{}];qs.forEach(q=>{const vals=q.type==="bool"?[true,false]:q.options.map(o=>o[0]);const n=[];out.forEach(a=>vals.forEach(v=>{const b=Object.assign({},a);b[q.id]=v;n.push(b)}));out=n;});return out;}
function go(id,fn,qsel,leadKey){
  const t=d[id];const all=combos(t.questions.filter(qsel));
  let leadNonPos=0,ex=[];let r4=[],buy=[];
  all.forEach(a=>{const r=fn(t,a);
    if(r.lead&&r.scores[r.lead]<=0&&!["R4","R5"].includes(r.rule)){leadNonPos++;if(ex.length<2)ex.push({a,s:r.scores,lead:r.lead,rules:r.rules});}
    if(r.rule==="R4"&&r.lead&&buy.length<12)r4.push({a,s:r.scores,lead:r.lead,ru:r.runner_up});
    if(id==="17.2"&&r.lead==="buy"&&buy.length<5)buy.push({a,s:r.scores});
  });
  console.log(id,"lead with score <= 0 (not via R4/R5):",leadNonPos,"of",all.length);
  console.log(JSON.stringify(ex,null,0));
  if(id==="18.2")console.log("R4 sample:",JSON.stringify(r4.slice(0,3)),"count",r4.length);
  if(id==="17.2")console.log("buy sample:",JSON.stringify(buy));
}
go("17.2",E.run172,q=>true);
go("18.2",E.run182,q=>!["t18_q9","t18_q11","t18_q12"].includes(q.id));
