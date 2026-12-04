import {execSync} from 'node:child_process'; import {readFileSync,writeFileSync,existsSync} from 'node:fs'
const key=process.env.BLOTATO_API_KEY, B='https://backend.blotato.com/v2/dm-automations', H={'blotato-api-key':key,'content-type':'application/json'}
const P=JSON.parse(execSync(`python3 -c "import json;from posts import P;print(json.dumps(P))"`))
const tip=["In je DM, {{mention}}. Instagram verstopt hem soms bij de berichtverzoeken.","{{mention}} onderweg naar je DM. Soms landt hij bij de verzoeken."], gewoon=["{{mention}} staat in je DM. Proost!","{{mention}} je DM is gevuld. Proost!","Komt eraan, {{mention}}. Kijk in je DM."]
const reg=existsSync('automations.json')?JSON.parse(readFileSync('automations.json')):{}
for(const p of P){ if(reg[p[0]])continue
 const dm=readFileSync(`../${p[1]}/DM-CONCEPT.md`,'utf8').match(/^DM: (.*)$/m)[1]
 const art=p[0]==='11'
 const body={name:`VINOVONK-${p[6][0]} lemo film ${p[0]}`,accountId:'32003',platform:'instagram',target:{targetType:'instagram'},isActive:false,dmMessage:art?dm.replace('de gids','het artikel'):dm,buttons:[{title:art?'Lees het artikel':'Lees de gids',type:'url',url:'https://vinovonk.com'+p[7]}],commentReply:{variants:[...tip,...gewoon].map(text=>({text}))},triggers:[{type:'comment-received',keywords:p[6],postId:null,isActive:true}]}
 const r=await fetch(B,{method:'POST',headers:H,body:JSON.stringify(body)}); const t=await r.text()
 if(!r.ok){console.log('FOUT',p[0],r.status,t.slice(0,300));break}
 const f=JSON.parse(t).flow; reg[p[0]]=f.id; writeFileSync('automations.json',JSON.stringify(reg,null,1))
 const c=(await (await fetch(`${B}/${f.id}`,{headers:H})).json()); const g=c.flow??c
 console.log(p[0],f.id,g.isActive,JSON.stringify(g.triggers.map(x=>[x.keywords,x.postId])),g.buttons[0].url,g.commentReply?.variants?.length)
}
