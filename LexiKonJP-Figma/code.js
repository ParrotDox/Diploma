const sections=["61041:73","61042:16519","61042:19042","61042:21565","61042:24088"];
async function read(id){let s=await figma.getNodeByIdAsync(id);if(!s||s.type!=="SECTION"||s.children.length!==28)throw Error(id);await figma.setCurrentPageAsync(s.parent);return k=>{let f=s.children.find(n=>parseInt(n.name)===k);if(!f)throw Error(k);return f}}
async function main(){let log=[];
figma.showUI(`<button id="save" disabled>Экспорт LexiKonJP</button><div id="msg"></div><script>
let data={};onmessage=e=>{let m=e.data.pluginMessage;if(!m)return;data[m.key]=m.value;msg.textContent=m.key+' '+Object.keys(data).length;if(m.key==='styles'){save.disabled=false;save.textContent='Сохранить LexiKonJP-report4-13b.json'}};
save.onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='LexiKonJP-report4-13b.json';a.click();msg.textContent='Экспортировано'}</script>`,{width:360,height:105});
async function png(n,key,width){try{let data=await n.exportAsync({format:"PNG",constraint:{type:"WIDTH",value:width}});figma.ui.postMessage({key,value:figma.base64Encode(data)})}catch(e){log.push(key+e)}}
let box=await figma.getNodeByIdAsync("61042:27378");if(!box||box.type!=="SECTION")throw Error("box");await figma.setCurrentPageAsync(box.parent);
for(let [i,src] of box.children.filter(n=>n.name.startsWith("Пример")).entries()){let n=src.clone();try{
let g=n.findOne(c=>c.name==="grid"),tile=g.children.find(c=>c.name.includes("state_empty")),peer=g.children.find(c=>c.visible&&c!==tile);
let plus=tile.children[0];for(let ft of plus.getRangeAllFontNames(0,plus.characters.length))await figma.loadFontAsync(ft);
tile.layoutSizingVertical="FIXED";tile.resize(peer.width,peer.height);tile.paddingLeft=tile.paddingTop=tile.paddingRight=tile.paddingBottom=0;tile.primaryAxisAlignItems=tile.counterAxisAlignItems="CENTER";
let bar=n.children.find(c=>c.name==="right-bar");bar.minHeight=n.height-bar.y;n.fills=bar.fills.length?bar.fills:[{type:"SOLID",color:{r:.96,g:.96,b:.96}}];
let pop=n.children.find(c=>c.name==="Действия");if(i>0)pop.y=Math.min(n.height-pop.height-12,Math.round(tile.absoluteBoundingBox.y-n.absoluteBoundingBox.y+tile.height/2+32));
log.push([n.name,n.width,n.height,g.children.filter(c=>c.visible).map(c=>[c.name,c.width,c.height,c.children.map(x=>[x.name,x.x,x.y,x.width,x.height])])]);await png(n,"wx"+i,780)}finally{n.remove()}}
figma.ui.postMessage({key:"styles",value:log})}main().catch(e=>figma.closePlugin(String(e)))
