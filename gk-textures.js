/* GermanKeiv original procedural object-texture library.
 * 200 generated, license-free texture variations. Backgrounds are intentionally untouched.
 * API: GKTextures.rect(ctx,id,x,y,w,h,alpha), circle(...), polygon(...), rounded(...).
 */
(function(){
  'use strict';
  const COUNT=200, SIZE=32, cache=new WeakMap();
  function tile(id){
    const c=document.createElement('canvas');c.width=c.height=SIZE;const g=c.getContext('2d');
    const family=Math.floor(id/20),v=id%20,step=5+(v%6)*2,a=.25+(v%5)*.075;
    g.strokeStyle='rgba(218,178,96,'+a+')';g.fillStyle='rgba(255,248,226,'+(a*.78)+')';g.lineWidth=1+(v%3)*.45;
    if(family===0){for(let x=-32;x<64;x+=step){g.beginPath();g.moveTo(x,0);g.lineTo(x+32,32);g.stroke();}}
    else if(family===1){for(let y=3;y<32;y+=step)for(let x=3+(Math.floor(y/step)%2)*step/2;x<32;x+=step){g.beginPath();g.arc(x,y,1+(v%3),0,Math.PI*2);g.fill();}}
    else if(family===2){for(let p=0;p<32;p+=step){g.beginPath();g.moveTo(p,0);g.lineTo(p,32);g.moveTo(0,p);g.lineTo(32,p);g.stroke();}}
    else if(family===3){for(let x=-32;x<64;x+=step){g.beginPath();g.moveTo(x,0);g.lineTo(x+32,32);g.moveTo(x+32,0);g.lineTo(x,32);g.stroke();}}
    else if(family===4){for(let r=3;r<26;r+=step){g.beginPath();g.arc(16,16,r,0,Math.PI*2);g.stroke();}}
    else if(family===5){for(let y=-16;y<48;y+=step){g.beginPath();for(let x=-16;x<=48;x+=4)g.lineTo(x,y+Math.abs(((x+y+v)%16)-8));g.stroke();}}
    else if(family===6){for(let y=-32;y<64;y+=step){g.beginPath();g.moveTo(16,y);g.lineTo(32,y+16);g.lineTo(16,y+32);g.lineTo(0,y+16);g.closePath();g.stroke();}}
    else if(family===7){for(let i=0;i<42;i++){const x=(i*17+v*7)%32,y=(i*23+v*11)%32;g.fillRect(x,y,1+(i%3),1+(i%2));}}
    else if(family===8){for(let y=4;y<32;y+=step){g.beginPath();for(let x=0;x<=32;x+=2)g.lineTo(x,y+Math.sin((x+v)*.42)*2.5);g.stroke();}}
    else {for(let y=0;y<32;y+=step)for(let x=0;x<32;x+=step)g.strokeRect(x+1,y+1,step-2,step-2);}
    return c;
  }
  function patterns(ctx){let a=cache.get(ctx);if(!a){a=Array.from({length:COUNT},(_,i)=>ctx.createPattern(tile(i),'repeat'));cache.set(ctx,a);}return a;}
  function paint(ctx,id,path,b,alpha){if(!ctx||!b)return;id=((Math.floor(Number(id)||0)%COUNT)+COUNT)%COUNT;ctx.save();path(ctx);ctx.clip();ctx.globalAlpha*=alpha==null?0.42:alpha;ctx.fillStyle=patterns(ctx)[id];ctx.fillRect(b.x,b.y,b.w,b.h);ctx.restore();}
  function rect(ctx,id,x,y,w,h,alpha){paint(ctx,id,c=>{c.beginPath();c.rect(x,y,w,h);},{x,y,w,h},alpha);}
  function circle(ctx,id,x,y,r,alpha){paint(ctx,id,c=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);},{x:x-r,y:y-r,w:r*2,h:r*2},alpha);}
  function polygon(ctx,id,pts,alpha){if(!pts||pts.length<3)return;const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys);paint(ctx,id,c=>{c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();},{x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y},alpha);}
  function rounded(ctx,id,x,y,w,h,r,alpha){paint(ctx,id,c=>{c.beginPath();c.roundRect(x,y,w,h,r);},{x,y,w,h},alpha);}
  window.GKTextures=Object.freeze({count:COUNT,rect,circle,polygon,rounded,version:'1.1.0-pearl-gold'});
})();