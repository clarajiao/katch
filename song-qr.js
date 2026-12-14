import qrcode from './vendor/qrcode-generator.mjs';

// Local SVG only: no third-party QR requests, tracking URLs or uploaded notes.
export function songQR(url,{x=900,y=1352,size=224}={}){
 const qr=qrcode(0,'M');qr.addData(url,'Byte');qr.make();
 const count=qr.getModuleCount(),quiet=4,cells=count+quiet*2;
 const unit=Math.floor(size/cells),extent=cells*unit;
 const left=x+Math.floor((size-extent)/2),top=y+Math.floor((size-extent)/2);
 let path='';
 for(let row=0;row<count;row++)for(let col=0;col<count;col++)if(qr.isDark(row,col))path+=`M${(col+quiet)*unit} ${(row+quiet)*unit}h${unit}v${unit}h-${unit}Z`;
 return `<g data-song-qr="true" transform="translate(${left} ${top})" shape-rendering="crispEdges"><rect width="${extent}" height="${extent}" fill="#fff"/><path d="${path}" fill="#191f1c"/></g>`;
}
