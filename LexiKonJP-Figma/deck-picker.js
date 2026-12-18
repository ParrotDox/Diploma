const sections=["61041:73","61042:16519","61042:19042","61042:21565","61042:24088"];
async function read(id){let s=await figma.getNodeByIdAsync(id);if(!s||s.type!=="SECTION"||s.children.length!==28)throw Error(id);await figma.setCurrentPageAsync(s.parent);return k=>{let f=s.children.find(n=>parseInt(n.name)===k);if(!f)throw Error(k);return f}}
async function main(){let log=[];let ids=["61042:26878","61042:27200","61042:27378","61042:27556","61042:27734"];
function find(n,s){return n.findOne(c=>c.name===s)}
for(let j of [4,3,2,1,0]){
let f=await read(sections[j]),s=f(1).parent,W=f(1).width,H=f(1).height,box=await figma.getNodeByIdAsync(ids[j]);
if(!box||box.type!=="SECTION"||box.parent.id!==s.parent.id)throw Error("section");
let mob=W<500;
let modal=f(17),window=modal.children[0],grid=find(window,"grid-container"),filters=find(window,"Поиск и сортировка колод");
if(!filters){
filters=find(f(2),"workspace__filter-group").clone();window.insertChild(window.children.indexOf(grid),filters);filters.name="Поиск и сортировка колод";
}
let field=find(filters,"workspace__search"),sort=find(filters,"workspace__sort");
for(let t of filters.findAllWithCriteria({types:["TEXT"]}))await Promise.all(t.getRangeAllFontNames(0,t.characters.length).map(x=>figma.loadFontAsync(x)));
filters.layoutSizingHorizontal="FILL";filters.layoutMode=mob?"VERTICAL":"HORIZONTAL";filters.itemSpacing=mob?8:12;filters.layoutSizingVertical="HUG";
for(let item of [field,sort]){
let t=item.findOne(c=>c.type==="TEXT");t.characters=item===field?"Поиск по названию колоды":"По алфавиту";t.fontSize=mob?14:16;t.textAutoResize="WIDTH_AND_HEIGHT";item.primaryAxisAlignItems="SPACE_BETWEEN";item.layoutSizingHorizontal="FIXED";item.layoutSizingVertical="FIXED";item.resize(mob?filters.width:item===sort?216:filters.width-228,44);if(mob)item.layoutSizingHorizontal="FILL"
}
if(mob){window.minHeight=H;window.layoutSizingVertical="FIXED";window.resize(W,H);grid.minHeight=80;grid.layoutSizingVertical="FILL";let list=find(grid,"grid");list.layoutSizingVertical="HUG"}
grid.clipsContent=true;grid.overflowDirection="VERTICAL";
log.push([W,filters.width,grid.height,window.height,modal.id]);let examples=box.children.filter(n=>n.name.startsWith("Пример")),aux=box.children.filter(n=>!examples.includes(n));if(examples.length!==3||aux.length!==15)throw Error("count");
for(let i=0;i<3;i++){let sample=examples[i];box.appendChild(sample);sample.x=48+i*(W+64);sample.y=64}
for(let n of aux){let sample=examples[n.name.includes("колоду")||parseInt(n.name)===4?1:n.name.includes("карточку")||parseInt(n.name)===5?2:0];n.x=sample.x;n.y=sample.y;n.locked=true}
box.resizeWithoutConstraints(3*(W+64)+32,H+112);box.name="Примеры меню • "+W+" px";
let targets=new Set();for(let i=1;i<=5;i++)for(let n of f(i).findAll(c=>c.name==="…"||c.name.includes("state_empty")||c.name.endsWith("-card")))for(let r of n.reactions)for(let a of r.actions)if(aux.some(o=>o.id===a.destinationId))targets.add(a.destinationId);
let area=find(modal,"grid-container"),list=find(area,"grid"),font={family:"M PLUS 1p",style:"Bold"};await figma.loadFontAsync(font);
if(!mob){list.resize(list.width,4*190+3*16);list.gridRowGap=16}
let count=0;
for(let card of list.children){if(!card.name.includes("card")||!card.visible)continue;let header=card.children[0];if(!header||header.type!=="FRAME")continue;
let selected=count===0,check=find(header,"Выбор колоды");if(!check){
check=figma.createFrame();header.appendChild(check);check.name="Выбор колоды";check.layoutMode="HORIZONTAL";check.resize(22,22);check.primaryAxisSizingMode=check.counterAxisSizingMode="FIXED";check.primaryAxisAlignItems=check.counterAxisAlignItems="CENTER";check.cornerRadius=6;
let green=[{type:"SOLID",color:{r:.16,g:.36,b:.30}}];check.strokes=selected?green:[{type:"SOLID",color:{r:.56,g:.52,b:.5}}];check.fills=selected?green:[];header.primaryAxisAlignItems="SPACE_BETWEEN";header.counterAxisAlignItems="CENTER";
if(selected){card.strokes=green;card.strokeWeight=2;card.fills=[{type:"SOLID",color:{r:.95,g:.98,b:.965}}];let t=figma.createText();check.appendChild(t);t.fontName=font;t.characters="✓";t.fontSize=14;t.fills=[{type:"SOLID",color:{r:1,g:1,b:1}}]}}
count++}
log.push([W,targets.size,count,list.children[0].height,box.width]);
if(j===0)figma.viewport.scrollAndZoomIntoView([modal])}
figma.closePlugin(log.join(" | "))}main().catch(e=>figma.closePlugin(String(e)))
