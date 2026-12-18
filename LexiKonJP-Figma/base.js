async function build(W,WEB){
let ids=Array.from({length:28},(_,i)=>i);
let p=await figma.getNodeByIdAsync(WEB?"61039:9504":"61039:6981");if(!p||p.type!="PAGE")throw Error();await figma.setCurrentPageAsync(p);let src=p.children.filter(n=>n.type=="FRAME").slice(0,28);if(src.length!=28||src[16].width!=1280)throw Error("source");let fonts=new Map();for(let i of ids)for(let t of src[i].findAllWithCriteria({types:["TEXT"]}))for(let f of t.getRangeAllFontNames(0,t.characters.length))fonts.set(JSON.stringify(f),f);await Promise.all([...fonts.values()].map(f=>figma.loadFontAsync(f)));
let mob=W<500,H=({320:568,390:844,1024:768,1680:1050})[W],label=(WEB?"Web":"Mobile")+' • '+W+' × '+H,cols=mob?7:4,sec=p.children.find(n=>n.type=="SECTION"&&n.name==label);if(!sec){sec=figma.createSection();sec.name=label;sec.x=Math.max(...src.map(n=>n.x+n.width))+600;sec.y=Math.min(...src.map(n=>n.y))+(WEB?({390:0,1024:4600,1680:11200})[W]:W==320?0:3400);sec.resizeWithoutConstraints(cols*(W+100)+100,Math.ceil(28/cols)*(H+140)+100);sec.fills=[{type:"SOLID",color:{r:.18,g:.165,b:.16}}]}
let order=[16,15,14,13,12,10,11,8,9,17,18,19,20,21,23,24,25,22,26,0,6,7,1,2,5,3,4,27],out=[];
function size(n,w,h){n.resize(Math.max(1,w),Math.max(1,h))}
function fit(n,w){
if(n.type=="TEXT"){let fs=n.fontSize;if(typeof fs=="number"&&fs>16){n.fontSize=fs>=30?21:16;n.lineHeight={unit:"PERCENT",value:135}}
if(n.width>w||n.layoutSizingHorizontal=="FILL"||n.textAutoResize=="NONE"){n.textAutoResize="HEIGHT";size(n,w,n.height)}return}
if(n.type!="FRAME"||n.layoutMode=="NONE")return;
let name=n.name,cs=n.children.filter(c=>c.visible&&c.layoutPositioning!="ABSOLUTE"),grid=n.layoutMode=="GRID",stack=grid||/^(wrapper|workspace__filter-group|workspace__editor|action-type|button-group|workspace__card-header|confirm-deny-area)$/.test(name)&&n.width>260;
if(!cs.length){if(n.width>w)size(n,w,n.height);return}
let row=name.startsWith("workspace__actions")||name.startsWith("settings-questions")||/^(left-bar|select-collection|main-tools|help-container|settings-questions-container|workspace__tools|workspace__actions-group)$/.test(name);
if(name==="workspace__tools")for(let child of cs)if(child.type==="FRAME"&&child.children.length>1)child.name="workspace__actions-group";
if(stack)n.layoutMode="VERTICAL";if(row)n.layoutMode="HORIZONTAL";
let v=n.layoutMode=="VERTICAL",bar=name=="left-bar"||name=="workspace__tools";
if(row&&!bar){w=Math.min(w,cs.length*40+2)}if(row){n.itemSpacing=bar?4:0;n.paddingLeft=n.paddingRight=bar?4:0;n.paddingTop=n.paddingBottom=2;n.counterAxisAlignItems="CENTER";n.primaryAxisAlignItems=bar?"SPACE_BETWEEN":"CENTER"}
if(name=="logo-container"||name=="workspace__navigation"||name=="help-container"&&W<350){n.visible=false;return}
if(v||bar||n.width>260){n.paddingLeft=n.paddingRight=grid?0:Math.min(n.paddingLeft,10);n.paddingTop=n.paddingBottom=Math.min(n.paddingTop,12);n.itemSpacing=grid?14:Math.min(12,n.itemSpacing)}
if(name=="right-bar")n.paddingLeft=n.paddingRight=n.paddingTop=n.paddingBottom=0;
if(name=="workspace")n.paddingLeft=n.paddingRight=12;
if(grid||stack){n.primaryAxisAlignItems="MIN";n.counterAxisAlignItems="CENTER";n.itemSpacing=10}
n.layoutSizingHorizontal="FIXED";n.layoutSizingVertical="FIXED";size(n,w,n.height);
let inner=w-n.paddingLeft-n.paddingRight;
for(let a of n.children.filter(c=>c.layoutPositioning=="ABSOLUTE"))a.visible=false;
let wrap=!v&&!row&&cs.length>1&&cs.reduce((s,c)=>s+c.width,0)+n.itemSpacing*(cs.length-1)>inner+1&&cs.filter(c=>c.type=="FRAME"&&c.width>40).length>1;
if(wrap){n.layoutWrap="WRAP";n.counterAxisSpacing=6}
let big=cs.reduce((a,b)=>a.width>b.width?a:b),rest=inner-(cs.length-1)*Math.max(0,n.itemSpacing)-cs.filter(c=>c!==big).reduce((s,c)=>s+c.width,0);
for(let c of cs){
let cw=row? (c.name.startsWith("workspace__actions")?120:c.name.startsWith("settings-questions")?80:c.name==="select-collection"?122:c.name==="main-tools"||c.name==="help-container"?82:40):v||wrap?(grid||c.width>=inner||c.layoutSizingHorizontal=="FILL"||stack&&c.width>150?inner:c.width):c===big&&!row&&c.width>rest?Math.max(48,rest):Math.min(inner,c.width);
if(c.type=="FRAME"||c.type=="TEXT"){if(c.layoutSizingVertical=="FILL")c.layoutSizingVertical="FIXED";fit(c,cw)}
}
if(row&&!bar){n.primaryAxisSizingMode="AUTO"}if(row){n.layoutSizingVertical="HUG"}
if(v||wrap||cs.some(c=>c.height>n.height)||n.height>65||bar){n.layoutSizingVertical="HUG";if(v)n.primaryAxisAlignItems="MIN"}
if(/^(generate-button|workspace__search|workspace__sort)$/.test(name))n.minHeight=44;
if(name.includes("state")||name.includes("statе"))n.minHeight=100
}
for(let i of ids){let s=src[i],pos=order.indexOf(i),name=String(pos+1).padStart(2,"0")+"  "+s.name;let existing=sec.children.find(c=>c.name===name);
if(existing){
if(existing.id==="61041:530"){
let tools=existing.findOne(c=>c.name==="workspace__tools");
if(tools){for(let g of tools.children)if(g.type==="FRAME"&&g.children.length>1){
g.layoutMode="HORIZONTAL";g.layoutSizingHorizontal="FIXED";size(g,120,40);g.itemSpacing=0;for(let b of g.children){b.layoutSizingHorizontal="FIXED";size(b,40,40)}
}}
}
continue}
let n=s.clone();sec.appendChild(n);n.name=name;n.x=100+pos%cols*(W+100);n.y=90+Math.floor(pos/cols)*(H+140);let main=i>=8&&i<=16;
try{if(mob){n.layoutMode="VERTICAL";n.primaryAxisSizingMode=n.counterAxisSizingMode="FIXED";n.paddingLeft=n.paddingRight=n.paddingTop=n.paddingBottom=0;n.itemSpacing=0;n.primaryAxisAlignItems="MIN";n.counterAxisAlignItems="CENTER";for(let c of n.children){if(c.layoutPositioning=="ABSOLUTE"){c.visible=false;continue}fit(c,W)}size(n,W,H);n.clipsContent=true;n.overflowDirection="VERTICAL";if(main){let bar=n.children[0];if(bar&&bar.name=="left-bar")bar.name="left-bar"}}
else {if(!main){for(let c of n.children){if(c.name=="Slider")c.visible=false;else {c.layoutSizingHorizontal="FIXED";c.layoutSizingVertical="FIXED"}}
n.primaryAxisAlignItems=n.counterAxisAlignItems="CENTER";n.fills=[{type:"SOLID",color:{r:.9,g:.89,b:.88}}]}
size(n,W,H);if(main){for(let a of n.findAll(c=>c.layoutPositioning==="ABSOLUTE"&&c.name.startsWith("Контекст"))){a.x=Math.max(8,Math.min(a.x,a.parent.width-a.width-12))}}}
out.push([i,n.id,n.width,n.height,Math.round(Math.max(...n.children.filter(c=>c.visible).map(c=>c.y+c.height)))])}catch(e){n.remove();out.push([i,String(e)]);break}}
return {sec,out}
}
async function run(){
let total=0,first,report=[];
for(let w of [320,390,391,1024,1680]){
figma.notify("LexiKonJP • "+(w===391?390:w)+" px");
let W=w===391?390:w;
let page=await figma.getNodeByIdAsync(w>390?"61039:9504":"61039:6981");
await figma.setCurrentPageAsync(page);
let sec=page.children.find(n=>n.type==="SECTION"&&n.name.startsWith((w>390?"Web":"Mobile")+" • "+W+" ×"));
let r=sec&&sec.children.length===28?{sec,out:[]}:await build(W,w>390);
if(w===1680)first=r.sec;
let issues=new Set();
for(let frame of r.sec.children){
let num=Number(frame.name.slice(0,2));
if(w>=1024&&num<=5)for(let menu of frame.findAll(n=>n.name.startsWith("Контекстное меню")))menu.visible=false;
if(w>=1024&&num>=6&&num<=9)for(let pv of frame.findAll(n=>n.type==="FRAME"&&n.name==="workspace__card-preview")){pv.clipsContent=true;pv.overflowDirection="VERTICAL"}
if(w===1024&&num===4)for(let a of frame.findAll(n=>n.layoutPositioning==="ABSOLUTE"&&/ошибки|успеха/.test(n.name)))a.x=a.parent.width-a.width-16;
if(w===1024&&num>=6&&num<=9){
for(let c of frame.findAll(n=>n.type==="FRAME"&&n.name==="workspace__card-preview")){
for(let a of c.children)if(a.type==="FRAME"&&a.width>c.width-36&&a.layoutPositioning!=="ABSOLUTE"){
a.layoutSizingHorizontal="FILL";
if(a.name==="workspace__card-header")for(let child of a.children)if(child.name==="wrapper")child.layoutSizingHorizontal="FILL"
}
}}
if(w===1024&&num<=5){
let grid=frame.findOne(c=>c.name==="grid"&&c.type==="FRAME");
if(grid&&grid.layoutMode==="GRID"){
let h=grid.height;grid.layoutMode="HORIZONTAL";grid.layoutWrap="WRAP";grid.itemSpacing=16;grid.counterAxisSpacing=16;grid.paddingLeft=grid.paddingRight=0;grid.primaryAxisAlignItems="MIN";grid.counterAxisAlignItems="MIN";grid.layoutSizingHorizontal="FILL";grid.layoutSizingVertical="FILL";
for(let card of grid.children){card.layoutSizingHorizontal="FIXED";card.layoutSizingVertical="FIXED";card.resize(Math.floor((grid.width-32)/3),Math.max(228,Math.floor((h-16)/2)))}
grid.clipsContent=true;grid.overflowDirection="VERTICAL"
}}
if(num===18||num===19){frame.primaryAxisAlignItems="CENTER";frame.counterAxisAlignItems="CENTER";frame.fills=[{type:"SOLID",color:{r:.9,g:.89,b:.88}}]}
if(w<500&&num<=9){let bar=frame.children[0];if(bar&&bar.name==="left-bar"){bar.paddingTop=bar.paddingBottom=6;bar.strokes=[]}}
function inspect(n){
if(!n.visible)return;
if(n.type==="TEXT"&&n.absoluteBoundingBox){let x=n.absoluteBoundingBox.x-frame.absoluteBoundingBox.x;if(x< -2||x+n.width>frame.width+2){let a=n,s="";while(a&&a!==frame){s+=a.name.slice(-9)+":"+Math.round(a.x)+"/"+Math.round(a.width)+" ";a=a.parent}issues.add(num+s)}}
if(n.children)for(let child of n.children)inspect(child)
}
inspect(frame);
if(frame.width!==(w===391?390:w))issues.add("width"+num)
}
report.push(r.sec.id+"="+r.sec.children.length+" "+[...issues].join(","));
total+=r.sec.children.length;
let err=r.out.find(a=>a.length===2);
if(err)throw Error(w+" / "+err.join(" "));
}
await figma.setCurrentPageAsync(first.parent);
figma.viewport.scrollAndZoomIntoView(first.children.filter(n=>n.name.startsWith('01 ')));
figma.closePlugin(report.join(" | "));
}
run().catch(e=>{console.error(e);figma.closePlugin(String(e))})
