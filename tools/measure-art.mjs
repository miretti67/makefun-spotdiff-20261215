// Union the actual SVG bounds across both variants, including ancestor transforms.
import {openBrowser} from './browser.mjs';
const browser=await openBrowser();
const page=await browser.newPage(); await page.setViewportSize({width:1600,height:600});
page.on('console',m=>console.log(m.text()));
const scenes = ['nightMarket','glasshouse','lighthouseCove','bakeryWindow','observatoryLoft',
  'clockworkWorkshop','winterCabin','coralReef','trainStation','moonGarden','midnightLibrary','harvestFair'];
for(const name of ['config','art/svgKit','art/filters','art/palette','scenes/sceneRegistry',
  ...scenes.map(n=>'scenes/'+n)]){
  await page.addScriptTag({path:'game/src/'+name+'.js'});
}
await page.addStyleTag({content:'body {display:flex;margin:0}svg{width:800px;height:600px}'});
const bounds=[];
for(let index=0;index<scenes.length;index++){
  bounds.push(await page.evaluate(i=>{
    const scene=OddPair.scenes[i];
    document.body.innerHTML=scene.render(undefined,'a')+scene.render(scene.after,'b');
    return Object.fromEntries(scene.differences.map(({id})=>{
      const xs=[],ys=[];
      for(const g of document.querySelectorAll('[data-spot="'+id+'"]')){
        const {x,y,width,height}=g.getBBox({stroke:true});
        if(!(width||height)) continue;
        const m=g.ownerSVGElement.getScreenCTM().inverse().multiply(g.getScreenCTM());
        for(const u of [x,x+width])for(const v of [y,y+height]){
          const p=new DOMPoint(u,v).matrixTransform(m);
          xs.push(p.x);ys.push(p.y);
        }
      }
      return [id,[Math.floor(Math.min(...xs)),Math.floor(Math.min(...ys)),Math.ceil(Math.max(...xs)),Math.ceil(Math.max(...ys))]];
    }));
  },index));
  await page.screenshot({path:'out/art'+index+'.jpg',quality:90});
}
for (const [i, scene] of bounds.entries()) {
  console.table(scene);
}
await browser.close();
