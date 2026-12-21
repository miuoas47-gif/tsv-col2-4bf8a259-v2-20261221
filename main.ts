import fs from"fs";
let f=fs.readdirSync("/input")[0],r=(""+fs.readFileSync("/input/"+f)).split("\n");
r.pop();
fs.mkdirSync("/output",{recursive:true});
fs.writeFileSync("/output/"+f.slice(0,-3)+".out",r.map(s=>[s.split("\t")[1].replace(/\d+/g,m=>(m=m.replace(/^0+/,""),"9".repeat(m.length)+"8"+m)),s]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(x=>x[1]).join("\n")+"\n");
