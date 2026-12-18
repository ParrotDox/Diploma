var sections=["61041:73","61042:16519","61042:19042","61042:21565","61042:24088"];
async function read(id){let s=await figma.getNodeByIdAsync(id);if(!s||s.type!=="SECTION"||s.children.length!==28)throw Error(id);await figma.setCurrentPageAsync(s.parent);return k=>{let f=s.children.find(n=>parseInt(n.name)===k);if(!f)throw Error(k);return f}}
async function stage1(){let log=[];
const font={family:"M PLUS 1p",style:"Bold"};await figma.loadFontAsync(font);
const ink=[{type:"SOLID",color:{r:.18,g:.15,b:.14}}],white=[{type:"SOLID",color:{r:1,g:.99,b:.98}}];
function label(p,str,size){let t=p.children.find(n=>n.name==="Подпись вкладки");if(!t){t=figma.createText();p.appendChild(t);t.fontName=font;t.characters=str;t.name="Подпись вкладки";t.fontSize=size;t.fills=ink}return t}
function fix(n,w,h){n.layoutSizingHorizontal="FIXED";n.layoutSizingVertical="FIXED";n.resize(w,h)}
function row(n){n.paddingTop=n.paddingBottom=n.paddingLeft=n.paddingRight=n.itemSpacing=0;n.clipsContent=true;n.counterAxisAlignItems="CENTER"}
function go(dst,tr={type:"ON_CLICK"},nav="NAVIGATE"){return {trigger:tr,actions:[{type:"NODE",destinationId:dst.id,navigation:nav,transition:null,preserveScrollPosition:false}]}}
let links=0;
async function wire(n,...r){if(!n)return;await n.setReactionsAsync(r);links+=n.reactions.length}
function name(n,s){return n.findOne(c=>c.name===s)}
for(let j of [0,1,2,3,4]){
let f=await read(sections[j]),sec=f(1).parent,W=f(1).width,H=f(1).height,m=j<3,orange=name(f(1),"select-collection").children[0].fills;
let fonts=new Map();for(let t of sec.findAllWithCriteria({types:["TEXT"]}))for(let ft of t.getRangeAllFontNames(0,t.characters.length))fonts.set(JSON.stringify(ft),ft);await Promise.all([...fonts.values()].map(ft=>figma.loadFontAsync(ft)));let cards=0,modals=0;
for(let k=1;k<=28;k++){
let root=f(k);
if(!m&&k>=10){
let a=root.children[0];if(!a||a.type!=="FRAME")throw Error("modal "+k);
let w=k===18?361:k===19?372:k>=20&&k<=27?960:800,h=k===18?260:k===19?240:620;
let dx=(root.width-w)/2,dy=(root.height-h)/2;
root.paddingLeft=root.paddingRight=root.paddingTop=root.paddingBottom=0;
fix(a,w,h);root.resize(w,h);root.x+=dx;root.y+=dy;root.fills=[];root.clipsContent=false;
modals++;continue
}
if(m&&k>=14&&k<=17){
let opt=name(root,"action-type");if(opt)opt.parent.visible=false;
let sep=root.children[0].children.filter(c=>c.name.toLowerCase()==="separator");if(sep[1])sep[1].visible=false
}
if(m&&k<=9){
let bar=name(root,"left-bar"),tabs=name(root,"select-collection"),tools=name(root,"main-tools"),help=name(root,"help-container");
if(!bar||!tabs)throw Error("nav");
bar.layoutMode="VERTICAL";bar.primaryAxisAlignItems="MIN";bar.itemSpacing=6;bar.paddingLeft=bar.paddingRight=12;bar.paddingTop=10;bar.paddingBottom=4;bar.layoutSizingVertical="HUG";
let util=name(bar,"Служебные действия");
if(!util){util=figma.createFrame();bar.insertChild(0,util);util.name="Служебные действия";util.layoutMode="HORIZONTAL";util.fills=[];util.primaryAxisAlignItems="SPACE_BETWEEN";util.counterAxisAlignItems="CENTER";fix(util,W-24,40);
util.appendChild(tools);util.appendChild(help)}
help.visible=true;row(help);fix(help,80,40);row(tools);fix(tools,80,40);
for(let group of [tools,help.children[0]]){if(!group)continue;row(group);fix(group,80,40);for(let b of group.children){if(b.type==="FRAME"){fix(b,40,40);b.primaryAxisAlignItems=b.counterAxisAlignItems="CENTER"}}}
if(k>3){let back=util.children.find(c=>c.name==="Назад");if(!back){back=figma.createFrame();util.insertChild(0,back);back.name="Назад";back.layoutMode="HORIZONTAL";back.fills=[];back.primaryAxisAlignItems=back.counterAxisAlignItems="CENTER";fix(back,74,40);label(back,"‹ Назад",14)}await wire(back,go(f([0,0,0,0,1,2,3,3,6,7][k])))}
row(tabs);fix(tabs,W-24,44);tabs.cornerRadius=14;
for(let b=0;b<3;b++){
let cell=tabs.children[b];cell.layoutMode="HORIZONTAL";row(cell);cell.primaryAxisAlignItems="CENTER";cell.itemSpacing=3;fix(cell,(W-24)/3,44);cell.cornerRadius=0;cell.fills=(k===4?1:k===5?2:k>5?3:k)===b+1?orange:[];
let icon=cell.children[0];if(icon&&icon.type==="GROUP"&&icon.width>20)icon.rescale(19/icon.width);
label(cell,["Наборы","Колоды","Карточки"][b],W===320?11:13);
if(k!==b+1)await wire(cell,go(f(b+1)))
}
for(let g of root.findAll(c=>c.name==="workspace__actions-group")){row(g);fix(g,40*g.children.length,40);for(let b of g.children){fix(b,40,40);b.cornerRadius=0}}
}
if(k<=5||m){
for(let grid of root.findAll(n=>n.name==="grid"&&n.type==="FRAME")){
if(!m&&grid.layoutMode==="GRID"){grid.layoutMode="HORIZONTAL";grid.layoutWrap="WRAP";grid.itemSpacing=20;grid.counterAxisSpacing=20;grid.paddingLeft=grid.paddingRight=0;grid.primaryAxisAlignItems=grid.counterAxisAlignItems="MIN";grid.layoutSizingHorizontal=grid.layoutSizingVertical="FILL"}
let cw=m?grid.width-grid.paddingLeft-grid.paddingRight:Math.floor((grid.width-(j===3?32:60))/(j===3?3:4));
for(let card of grid.children){
if(card.type!=="FRAME")continue;
if(card.name.includes("empty")){fix(card,cw,m?76:222);continue}
if(!/^(lex|collection|deck)-card$/.test(card.name))continue;
cards++;card.paddingLeft=card.paddingRight=0;card.itemSpacing=0;card.primaryAxisAlignItems="MIN";card.layoutSizingHorizontal="FIXED";card.resize(cw,card.height);card.layoutSizingVertical="HUG";
for(let line of card.children.filter(n=>n.type==="FRAME"&&n.layoutPositioning!=="ABSOLUTE")){
line.layoutSizingHorizontal="FILL";line.paddingLeft=line.paddingRight=12;
line.paddingTop=line.name.endsWith("header")?12:5;line.paddingBottom=line.name.includes("info-cells")?12:5;
line.layoutSizingVertical="HUG";
if(line.name.endsWith("header")){line.primaryAxisAlignItems="SPACE_BETWEEN";if(line.children.length>1&&line.children[0].type==="TEXT")line.children[0].layoutSizingHorizontal="FILL"}
if(line.name.endsWith("desc"))for(let t of line.children)if(t.type==="TEXT"){t.layoutSizingHorizontal="FILL";t.textAutoResize="HEIGHT"}
}
}
}
}
}
log.push([W,cards,modals,links]);
}
return log}
var sections=["61041:73","61042:16519","61042:19042","61042:21565","61042:24088"];
async function read(id){let s=await figma.getNodeByIdAsync(id);if(!s||s.type!=="SECTION"||s.children.length!==28)throw Error(id);await figma.setCurrentPageAsync(s.parent);return k=>{let f=s.children.find(n=>parseInt(n.name)===k);if(!f)throw Error(k);return f}}
async function stage2(){let log=[];
const font={family:"M PLUS 1p",style:"Bold"};await figma.loadFontAsync(font);
const ink=[{type:"SOLID",color:{r:.18,g:.15,b:.14}}],white=[{type:"SOLID",color:{r:1,g:.99,b:.98}}];
function label(p,str,size){let t=p.children.find(n=>n.name==="Подпись вкладки");if(!t){t=figma.createText();p.appendChild(t);t.fontName=font;t.characters=str;t.name="Подпись вкладки";t.fontSize=size;t.fills=ink}return t}
function fix(n,w,h){n.layoutSizingHorizontal="FIXED";n.layoutSizingVertical="FIXED";n.resize(w,h)}
function row(n){n.paddingTop=n.paddingBottom=n.paddingLeft=n.paddingRight=n.itemSpacing=0;n.clipsContent=true;n.counterAxisAlignItems="CENTER"}
function go(dst,tr={type:"ON_CLICK"},nav="NAVIGATE"){return {trigger:tr,actions:[{type:"NODE",destinationId:dst.id,navigation:nav,transition:null,preserveScrollPosition:false}]}}
let links=0;
async function wire(n,...r){if(!n)return;await n.setReactionsAsync(r);links+=n.reactions.length}
function name(n,s){return n.findOne(c=>c.name===s)}
for(let j of [0,1,2,3,4]){
let f=await read(sections[j]),sec=f(1).parent,W=f(1).width,H=f(1).height,m=j<3,orange=name(f(1),"select-collection").children[0].fills;
let fonts=new Map();for(let t of sec.findAllWithCriteria({types:["TEXT"]}))for(let ft of t.getRangeAllFontNames(0,t.characters.length))fonts.set(JSON.stringify(ft),ft);await Promise.all([...fonts.values()].map(ft=>figma.loadFontAsync(ft)));
let page=sec.parent,tag="Меню • "+W+" px",box=page.children.find(n=>n.name===tag&&n.type==="SECTION");
if(!box){box=figma.createSection();box.name=tag;box.x=sec.x+sec.width+120;box.y=sec.y;box.resizeWithoutConstraints((W+60)*4+60,(H+80)*2+60);box.fills=sec.fills}
function btn(p,title,w,h){let b=p.children.find(c=>c.name===title);if(!b){b=figma.createFrame();p.appendChild(b);b.name=title;b.layoutMode="HORIZONTAL";b.fills=[];b.primaryAxisAlignItems=b.counterAxisAlignItems="CENTER";fix(b,w,h);label(b,title,title==="+"?24:18)}return b}
async function overlay(title,pos,source,x,y){
let o=box.children.find(n=>n.name===title);
if(!o){o=figma.createFrame();box.appendChild(o);o.name=title;o.x=60+pos%4*(W+60);o.y=45+Math.floor(pos/4)*(H+80);o.resize(W,H);o.fills=[];
let shade=figma.createRectangle();o.appendChild(shade);shade.name="Закрыть по касанию вне меню";shade.resize(W,H);shade.fills=[{type:"SOLID",color:{r:.12,g:.09,b:.08},opacity:.17}];
let pop=source.clone();o.appendChild(pop);pop.visible=true;pop.name="Действия";pop.layoutMode="VERTICAL";pop.primaryAxisSizingMode="AUTO";pop.counterAxisSizingMode="FIXED";pop.resize(pos>=5?Math.min(W-24,340):244,pop.height);pop.paddingLeft=pop.paddingRight=pop.paddingTop=pop.paddingBottom=4;pop.itemSpacing=0;pop.cornerRadius=16;pop.fills=white;pop.clipsContent=true;pop.effects=[{type:"DROP_SHADOW",color:{r:.1,g:.07,b:.04,a:.2},offset:{x:0,y:4},radius:14,visible:true,blendMode:"NORMAL"}];
for(let item of pop.children){item.layoutSizingHorizontal="FILL";item.layoutSizingVertical="FIXED";item.resize(pop.width-8,44);item.paddingLeft=item.paddingRight=10;item.cornerRadius=10;item.fills=[];item.primaryAxisAlignItems="MIN";item.counterAxisAlignItems="CENTER";
let text=item.findOne(c=>c.type==="TEXT");if(text){text.fontName=font;text.fontSize=13;text.lineHeight={unit:"PIXELS",value:17};text.textAutoResize="HEIGHT";text.layoutSizingHorizontal="FILL";text.textAlignHorizontal="LEFT";text.fills=/Удалить|Уничтожить/.test(text.characters)?[{type:"SOLID",color:{r:.65,g:.12,b:.1}}]:ink}}
pop.x=Math.max(12,Math.min(W-pop.width-12,x-pop.width));pop.y=Math.max(10,Math.min(H-pop.height-12,y))
}
await wire(o.children[0],{trigger:{type:"ON_CLICK"},actions:[{type:"CLOSE"}]});
return o}
let menus=[];
for(let k=1;k<=9;k++){
let root=f(k);
if(m){
let help=name(root,"help-container"),hg=help.children[0];hg.layoutMode="HORIZONTAL";row(hg);hg.primaryAxisAlignItems="CENTER";hg.itemSpacing=16;fix(hg,80,40);for(let b of hg.children){if(b.type==="FRAME")fix(b,40,40)}
for(let g of root.findAll(c=>c.name.includes("actions-group"))){row(g);fix(g,g.children.length*40,40);for(let b of g.children){fix(b,40,40);b.cornerRadius=0}}
}
if(k>5)continue;
let grid=name(root,"grid"),items=grid.children.filter(c=>!c.name.includes("empty")),empty=grid.children.find(c=>c.name.includes("empty"));
let head=name(root,"workspace__heading");head.layoutMode="HORIZONTAL";head.layoutSizingHorizontal="FILL";head.primaryAxisAlignItems="SPACE_BETWEEN";head.counterAxisAlignItems="CENTER";head.layoutSizingVertical="FIXED";head.resize(head.width,m?40:48);
let add=btn(head,"+",40,40);add.fills=orange;add.cornerRadius=13;
if(m){let sort=name(root,"workspace__sort"),tx=sort.findOne(c=>c.type==="TEXT");if(tx){tx.characters="По алфавиту";tx.textAutoResize="WIDTH_AND_HEIGHT"}fix(sort,W-24,44);sort.primaryAxisAlignItems="SPACE_BETWEEN"}
let dest=[0,4,5,6,5,6][k];
let original=root.findAll(c=>c.name.startsWith("Контекст")).find(c=>c.findAll(t=>t.type==="TEXT").length>2);
if(!original)throw Error("menu "+k);
let sample=original.children[0];
let menu=await overlay("0"+k+" • Действия с элементом",k-1,sample,m?W-20:items[0].absoluteBoundingBox.x-root.absoluteBoundingBox.x+items[0].width,items[0].absoluteBoundingBox.y-root.absoluteBoundingBox.y+45);
menus.push(menu);
for(let item of menu.children[1].children){let t=item.findOne(c=>c.type==="TEXT");if(!t)continue;let d=/Редактировать/.test(t.characters)?[0,11,13,8,13,8][k]:/Удалить|Уничтожить/.test(t.characters)?18:/Посмотреть карточку/.test(t.characters)?6:0;if(d)await wire(item,go(f(d),{type:"ON_CLICK"},!m&&d>=10?"OVERLAY":"NAVIGATE"))}
for(let card of items){
let line=card.children[0];if(line.children[0].type==="TEXT")line.children[0].layoutSizingHorizontal="FILL";line.primaryAxisAlignItems="MIN";line.counterAxisAlignItems="CENTER";line.itemSpacing=8;
let more=btn(line,"…",36,36);more.cornerRadius=12;more.fills=[{type:"SOLID",color:{r:.94,g:.92,b:.91}}];
await wire(more,go(menu,{type:"ON_CLICK"},"OVERLAY"));
await wire(card,go(f(dest)),go(menu,{type:"MOUSE_DOWN",delay:.45},"OVERLAY"))
}
let target=f([0,10,12,8,15,14][k]),nav=!m&&k!==3?"OVERLAY":"NAVIGATE";
if(k>=4){
let source=name(target,"action-type");
if(!m){for(let modal of [target,f(k===4?17:16)]){let opt=name(modal,"action-type");if(opt)opt.parent.visible=false;let ss=modal.children[0].children.filter(c=>c.name.toLowerCase()==="separator");if(ss[1])ss[1].visible=false}}
let picker=await overlay(k===4?"Добавить колоду":"Добавить карточку",k+1,source,add.absoluteBoundingBox.x-root.absoluteBoundingBox.x+40,add.absoluteBoundingBox.y-root.absoluteBoundingBox.y+46);
for(let i=0;i<2;i++)await wire(picker.children[1].children[i],go(i?f(k===4?17:16):target,{type:"ON_CLICK"},m?"NAVIGATE":"OVERLAY"));
target=picker;nav="OVERLAY";menus.push(picker)
}
for(let b of [add,empty])if(b)await wire(b,go(target,{type:"ON_CLICK"},nav))
}
log.push([W,box.id,box.children.length,links]);
if(j===0)figma.viewport.scrollAndZoomIntoView([f(3),f(4),f(5)])
}
return log}
var sections=["61041:73","61042:16519","61042:19042","61042:21565","61042:24088"];
async function read(id){let s=await figma.getNodeByIdAsync(id);if(!s||s.type!=="SECTION"||s.children.length!==28)throw Error(id);await figma.setCurrentPageAsync(s.parent);return k=>{let f=s.children.find(n=>parseInt(n.name)===k);if(!f)throw Error(k);return f}}
async function stage3(){let log=[];
const font={family:"M PLUS 1p",style:"Bold"};await figma.loadFontAsync(font);
const ink=[{type:"SOLID",color:{r:.18,g:.15,b:.14}}],white=[{type:"SOLID",color:{r:1,g:.99,b:.98}}];
function label(p,str,size){let t=p.children.find(n=>n.name==="Подпись вкладки");if(!t){t=figma.createText();p.appendChild(t);t.fontName=font;t.characters=str;t.name="Подпись вкладки";t.fontSize=size;t.fills=ink}return t}
function fix(n,w,h){n.layoutSizingHorizontal="FIXED";n.layoutSizingVertical="FIXED";n.resize(w,h)}
function row(n){n.paddingTop=n.paddingBottom=n.paddingLeft=n.paddingRight=n.itemSpacing=0;n.clipsContent=true;n.counterAxisAlignItems="CENTER"}
function go(dst,tr={type:"ON_CLICK"},nav="NAVIGATE"){return {trigger:tr,actions:[{type:"NODE",destinationId:dst.id,navigation:nav,transition:null,preserveScrollPosition:false}]}}
let links=0;
async function wire(n,...r){if(!n)return;await n.setReactionsAsync(r);links+=n.reactions.length}
function name(n,s){return n.findOne(c=>c.name===s)}
for(let j of [4,3,2,1,0]){
let f=await read(sections[j]),sec=f(1).parent,W=f(1).width,H=f(1).height,m=j<3,orange=name(f(1),"select-collection").children[0].fills;
let fonts=new Map();for(let t of sec.findAllWithCriteria({types:["TEXT"]}))for(let ft of t.getRangeAllFontNames(0,t.characters.length))fonts.set(JSON.stringify(ft),ft);await Promise.all([...fonts.values()].map(ft=>figma.loadFontAsync(ft)));

let box=sec.parent.children.find(n=>n.name==="Меню • "+W+" px");
box.x=sec.x+7400+(j===0?0:j===1?1800:j===2?0:j===3?2100:6600);let ix=7,info=[];
for(let i=1;i<=5;i++){
let root=f(i),grid=name(root,"grid"),menu=box.children.find(n=>parseInt(n.name)===i);
let list=grid.children.filter(n=>!n.name.includes("empty"));
for(let a=1;a<list.length;a++){
let card=list[a],title=i+" • Элемент "+(a+1);
let o=box.children.find(n=>n.name===title);
if(!o){o=menu.clone();box.appendChild(o);o.name=title}
o.x=60+ix%4*(W+60);o.y=45+Math.floor(ix/4)*(H+80);ix++;
let pop=o.children[1],x=card.absoluteBoundingBox.x-root.absoluteBoundingBox.x,y=card.absoluteBoundingBox.y-root.absoluteBoundingBox.y;
pop.x=Math.max(12,Math.min(W-pop.width-12,x+card.width-pop.width-10));pop.y=Math.max(12,Math.min(H-pop.height-12,y+50));
await wire(name(card,"…"),go(o,{type:"ON_CLICK"},"OVERLAY"));
await wire(card,go(f([0,4,5,6,5,6][i])),go(o,{type:"MOUSE_DOWN",delay:.45},"OVERLAY"))
}
}
box.resizeWithoutConstraints((W+60)*4+60,(H+80)*4+60);
if(!m){
for(let i=1;i<=9;i++){let tabs=name(f(i),"select-collection");for(let b=0;b<3;b++)if(i!==b+1)await wire(tabs.children[b],go(f(b+1)))}
}
for(let i=10;i<=28;i++){
let root=f(i),a=root.children[0];
if(i>=14&&i<=17){let title=a.children[0];if(title.type==="TEXT"){title.characters=({14:"Создать карточку",15:"Создать колоду",16:"Выбрать карточку",17:"Выбрать колоду"})[i]}}
if(i===18||i===19)continue;
if(m){let close=a.children.find(c=>c.name==="Закрыть окно");
if(!close){close=figma.createFrame();a.appendChild(close);close.name="Закрыть окно";close.layoutPositioning="ABSOLUTE";close.layoutMode="HORIZONTAL";close.primaryAxisAlignItems=close.counterAxisAlignItems="CENTER";fix(close,36,36);close.x=W-44;close.y=6;close.cornerRadius=18;close.fills=[{type:"SOLID",color:{r:.93,g:.91,b:.9}}];label(close,"×",20)}
let title=a.children[0];if(title.type==="TEXT"){title.layoutSizingHorizontal="FIXED";title.textAutoResize="HEIGHT";title.resize(W-66,title.height);a.paddingTop=16}
await wire(close,{trigger:{type:"ON_CLICK"},actions:[{type:"BACK"}]})
}
}
for(let i of [6,7,8,9]){
let r=f(i),actions=name(r,"workspace__actions-group");
if(actions&&i<=7)await wire(actions.children[0],go(f(i+2)));
let done=name(r,"check_circle");if(done&&i>=8)await wire(done,go(f(i-2)))
}
let samples=[];
for(let i of [3,4,5]){
let title="Пример • "+["","","","Удержание карточки","Добавление колоды","Добавление карточки"][i],sample=box.children.find(n=>n.name===title);
if(!sample){sample=f(i).clone();box.appendChild(sample);sample.name=title;
let o=box.children.find(n=>i===3?parseInt(n.name)===3:n.name===(i===4?"Добавить колоду":"Добавить карточку"));
for(let src of o.children){let layer=src.clone();sample.appendChild(layer);layer.layoutPositioning="ABSOLUTE";layer.x=src.x;layer.y=src.y;if(src.type==="RECTANGLE")await wire(layer,go(f(i)))}
}
sample.x=60+(i-3)*(W+60);sample.y=45+4*(H+80);samples.push(sample)
}
box.resizeWithoutConstraints((W+60)*4+60,(H+80)*5+60);
if(m&&j===0)figma.viewport.scrollAndZoomIntoView(samples);
log.push([W,box.id,box.children.length,links])
}
return log}
