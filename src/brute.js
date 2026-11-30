const fs=require("fs");const E=require("./engine.js");
const d=JSON.parse(fs.readFileSync("slice-tools-c.json","utf8")).tools;
function combos(qs){let out=[{}];qs.forEach(q=>{const vals=q.type==="bool"?[true,false]:q.options.map(o=>o[0]);const n=[];out.forEach(a=>vals.forEach(v=>{const b=Object.assign({},a);b[q.id]=v;n.push(b)}));out=n;});return out;}
function run(id,fn,qsel){
  const t=d[id];const qs=t.questions.filter(qsel);const all=combos(qs);
  const rule={},lead={},kn={};let undefinedLead=0,r2three=0;
  all.forEach(a=>{const r=fn(t,a);rule[r.rule]=(rule[r.rule]||0)+1;if(r.lead)lead[r.lead]=(lead[r.lead]||0)+1;else undefinedLead++;r.knockouts.forEach(k=>kn[k]=(kn[k]||0)+1);});
  console.log(id,"combinations",all.length);console.log(" deciding rule:",JSON.stringify(rule));console.log(" lead counts:",JSON.stringify(lead));console.log(" no lead:",undefinedLead);console.log(" knockouts:",JSON.stringify(kn));
}
run("17.2",E.run172,q=>q.id!=="t17_q9"&&q.id!=="t17_q7"||q.id==="t17_q7");
run("18.2",E.run182,q=>!["t18_q9","t18_q11","t18_q12"].includes(q.id));
