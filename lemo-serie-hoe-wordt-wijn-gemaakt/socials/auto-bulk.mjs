// DM-automations voor de bulkwijn-films. Uit en zonder postId: funnel-selfheal zet ze aan
// en bindt ze zodra de IG-post met "Reageer met X" live staat.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
const B='https://backend.blotato.com/v2/dm-automations', H={'blotato-api-key':process.env.BLOTATO_API_KEY,'content-type':'application/json'}
const tip=["In je DM, {{mention}}. Instagram verstopt hem soms bij de berichtverzoeken.","{{mention}} onderweg naar je DM. Soms landt hij bij de verzoeken."], gewoon=["{{mention}} staat in je DM. Proost!","{{mention}} je DM is gevuld. Proost!","Komt eraan, {{mention}}. Kijk in je DM."]
const F=[
 ['b1','BULKWIJN','/artikelen/wat-is-bulkwijn/',"Hier is het artikel over bulkwijn: wat het is, waarom een derde van de exportwijn in een container reist, en hoe je op het etiket ziet wie jouw fles vulde. Kijk naar het land van de bottelaar. Proost, Jeroen"],
 ['b2','BULKPRIJS','/artikelen/prijs-van-bulkwijn-2026/',"Hier is het artikel over de prijs van bulkwijn: waarom het gemiddelde al jaren tussen €0,69 en €0,79 per liter blijft, terwijl Nieuw-Zeeland en Australië hard zakken. Met de cijfers per land, het rooien in Frankrijk en Californië, en wat je er in de Nederlandse supermarkt van merkt. De cijfers komen van de beurs zelf, dus lees ze met dat in je achterhoofd. Proost, Jeroen"]]
const reg=existsSync('automations.json')?JSON.parse(readFileSync('automations.json')):{}
for(const [id,kw,pad,dm] of F){ if(reg[id]){console.log('bestaat',id,reg[id]);continue}
 const body={name:`VINOVONK-${kw} lemo film ${id}`,accountId:'32003',platform:'instagram',target:{targetType:'instagram'},isActive:false,dmMessage:dm,buttons:[{title:'Lees het artikel',type:'url',url:'https://vinovonk.com'+pad}],commentReply:{variants:[...tip,...gewoon].map(text=>({text}))},triggers:[{type:'comment-received',keywords:[kw],postId:null,isActive:true}]}
 const r=await fetch(B,{method:'POST',headers:H,body:JSON.stringify(body)}); const t=await r.text()
 if(!r.ok){console.log('FOUT',id,r.status,t.slice(0,300));break}
 const f=JSON.parse(t).flow; reg[id]=f.id; writeFileSync('automations.json',JSON.stringify(reg,null,1))
 const c=await (await fetch(`${B}/${f.id}`,{headers:H})).json(); const g=c.flow??c
 console.log(id,f.id,'actief:',g.isActive,JSON.stringify(g.triggers.map(x=>[x.keywords,x.postId])),g.buttons[0].url,g.commentReply?.variants?.length,'dm',g.dmMessage.length)
}
