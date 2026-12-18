var sections=["61041:73","61042:16519","61042:19042","61042:21565","61042:24088"];
async function read(id){let s=await figma.getNodeByIdAsync(id);if(!s||s.type!=="SECTION"||s.children.length!==28)throw Error(id);await figma.setCurrentPageAsync(s.parent);return k=>{let f=s.children.find(n=>parseInt(n.name)===k);if(!f)throw Error(k);return f}}
async function mobileRevision(){let log=[];
function fixed(n,w,h){n.layoutSizingHorizontal="FIXED";n.layoutSizingVertical="FIXED";n.resize(w,h)}
function paint(s){return [{type:"SOLID",color:{r:parseInt(s.slice(0,2),16)/255,g:parseInt(s.slice(2,4),16)/255,b:parseInt(s.slice(4),16)/255}}]}
function find(n,s){return n.findOne(c=>c.name===s)}
let bold={family:"M PLUS 1p",style:"Bold"};await figma.loadFontAsync(bold)
for(let j of [2,1,0]){
let f=await read(sections[j]),W=f(1).width,H=f(1).height,sec=f(1).parent;
let fonts=new Map();for(let t of sec.findAllWithCriteria({types:["TEXT"]}))for(let ft of t.getRangeAllFontNames(0,t.characters.length))fonts.set(JSON.stringify(ft),ft);await Promise.all([...fonts.values()].map(ft=>figma.loadFontAsync(ft)));
for(let k=10;k<=28;k++){
let root=f(k),a=root.children[0],flow=a.children.filter(c=>c.visible&&c.layoutPositioning!=="ABSOLUTE"),last=flow[flow.length-1];
root.primaryAxisAlignItems="MIN";root.overflowDirection="VERTICAL";a.minHeight=H;
if(k===24){
let group=find(a,"button-group"),buttons=group.children;
group.layoutMode="HORIZONTAL";group.layoutWrap="WRAP";group.primaryAxisAlignItems="MIN";group.counterAxisAlignItems="MIN";group.itemSpacing=8;group.counterAxisSpacing=8;group.layoutSizingHorizontal="FILL";group.layoutSizingVertical="HUG";
for(let i=0;i<6;i++){
let b=buttons[i],t=b.children[0];b.paddingTop=b.paddingBottom=b.paddingLeft=b.paddingRight=0;b.primaryAxisAlignItems=b.counterAxisAlignItems="CENTER";b.effects=[];b.strokes=[];b.cornerRadius=12;
fixed(b,Math.floor((group.width-16)/3),48);
b.fills=paint(["FBE0DF","FBE7D9","F1ECEA","FCEAC4","DDF1E8","2A604E"][i]);t.fontName=bold;t.fontSize=W===320?13:14;t.textAutoResize="WIDTH_AND_HEIGHT";t.fills=paint(["922D32","92421D","493B38","734608","225842","FFFFFF"][i])
}
}
if(k>=24&&k<=27){
let head=find(a,"workspace__card-header"),icons=find(a,"workspace__icons");
if(icons&&icons.width>110)icons.rescale(.6875);
if(head){head.itemSpacing=6;let w=head.children[0];fixed(w,W-100,w.height);for(let t of w.children)if(t.type==="TEXT"){t.textAutoResize="HEIGHT";t.resize(W-100,t.height);t.textAlignHorizontal="CENTER"}}
let preview=find(a,"workspace__card-preview");if(preview){preview.primaryAxisAlignItems="CENTER";preview.minHeight=Math.min(300,preview.height)}
for(let g of a.findAll(n=>n.name==="button-group"&&n.children.length===1)){g.children[0].layoutSizingHorizontal="FILL";g.children[0].cornerRadius=12}
}
if(k===19){last.itemSpacing=14;last.paddingTop=22;last.minHeight=H-a.children[0].height;last.primaryAxisAlignItems="MIN"}
if(k===18){last.primaryAxisAlignItems="SPACE_BETWEEN";last.minHeight=H-78}
if(last.name==="generate-button"){last.layoutSizingHorizontal="FILL";last.cornerRadius=12;last.primaryAxisAlignItems="CENTER";last.minHeight=48}
if(k<=15||k>=24){
if(W===320)a.itemSpacing=8;
let free=H-a.paddingTop-a.paddingBottom-(flow.length-1)*a.itemSpacing-flow.reduce((s,n)=>s+n.height,0)-4;
if(free>0){
let grow=k<=13?flow[flow.length-2]:k<=15?find(a,"tags-area"):k===28?null:find(a,"workspace__card-preview");
if(grow){let desc=find(grow,"desc");if(desc){desc.minHeight=desc.height+free;desc.counterAxisAlignItems="MIN"}else grow.minHeight=grow.height+free}
else a.primaryAxisAlignItems="SPACE_BETWEEN"
}}
if(k===24||k===10)log.push([W,k,a.height,last.y,last.height])
}
if(j===0)figma.viewport.scrollAndZoomIntoView([f(24),f(25)])
}
return log}
var sections=["61041:73","61042:16519","61042:19042","61042:21565","61042:24088"];
async function read(id){let s=await figma.getNodeByIdAsync(id);if(!s||s.type!=="SECTION"||s.children.length!==28)throw Error(id);await figma.setCurrentPageAsync(s.parent);return k=>{let f=s.children.find(n=>parseInt(n.name)===k);if(!f)throw Error(k);return f}}
async function webRevision(){let log=[];
function find(n,s){return n.findOne(c=>c.name===s)}
for(let j of [0,1,2,3,4]){
let f=await read(sections[j]),s=f(1).parent,W=f(1).width,H=f(1).height,box=s.parent.children.find(n=>n.name==="Меню • "+W+" px");
if(j<3)for(let k of [24,25,26,27]){
let a=f(k),head=find(a,"workspace__card-header"),wrap=head.children[0],t=wrap.children[0];
if(t.type==="TEXT"){await Promise.all(t.getRangeAllFontNames(0,t.characters.length).map(x=>figma.loadFontAsync(x)));if(k===25||k===27)t.fontSize=W===320?17:19;t.textAutoResize="HEIGHT";t.resize(W-94,t.height);wrap.layoutSizingVertical="HUG";wrap.resize(W-94,t.height);wrap.layoutSizingVertical="HUG"}
}
if(j<2)continue;
let samples=box.children.filter(n=>n.name.startsWith("Пример"));
for(let n of [f(1),f(2),f(3),f(4),f(5),...samples]){
let head=find(n,"workspace__heading");if(!head)continue;let plus=head.children.find(c=>c.name==="+");if(plus){plus.visible=false;await plus.setReactionsAsync([])}
if(j>=3){
let msgs=n.findAll(c=>/^pop-up (успеха|ошибки)$/.test(c.name));
for(let t of msgs){t.visible=true;let p=t.parent;t.x=p.width-t.width-24;t.y=p.height-t.height-24-(t.name.includes("успеха")?t.height+8:0);t.constraints={horizontal:"MAX",vertical:"MAX"}}
}
}
for(let k of [4,5]){
let n=f(k),tile=find(n,"collection-card_state_empty"),o=box.children.find(c=>c.name===(k===4?"Добавить колоду":"Добавить карточку")),sample=samples.find(c=>c.name.includes(k===4?"колоды":"карточки")&&!c.name.includes("Удержание"));
if(!o||!tile||!sample)throw Error("picker "+k);
let target=tile.absoluteBoundingBox,base=n.absoluteBoundingBox,pop=o.children[1],x=target.x-base.x+(target.width-pop.width)/2,y=target.y-base.y+target.height/2;
if(j===2){let grid=find(sample,"grid");let all=grid.children;for(let i=0;i<all.length-2;i++)all[i].visible=false;
let visibleTile=find(sample,"collection-card_state_empty");y=visibleTile.absoluteBoundingBox.y-sample.absoluteBoundingBox.y+visibleTile.height/2}
let finalY=y+30+pop.height<=H-16?y+30:y-30-pop.height;
for(let menu of [pop,sample.children.find(c=>c.name==="Действия")]){if(!menu)throw Error("missing "+k);menu.x=Math.round(x);menu.y=Math.round(finalY)}
log.push([W,k,tile.reactions.length,pop.x,pop.y])
}
if(j===4)figma.viewport.scrollAndZoomIntoView([f(4)])
}
return log}
