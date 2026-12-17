// PDF pages are printed faces. Two faces form one physical leaf; an odd
// final page has an unnumbered blank reverse. The original mesh has 63 leaves.
export const referenceLeaves=63;
export function physicalLeaves(pages,split=false){
 const faces=Array.isArray(split?.slots)?split.slots.length:pages;
 if(!Number.isFinite(faces)||faces<1)return 1;
 return Math.max(1,Math.ceil(faces/2));
}
export const blockRatio=leaves=>Math.max(1,leaves)/referenceLeaves;
export function stacks(leaves,fraction){
 const left=Math.round(leaves*Math.max(0,Math.min(1,fraction)));
 return {left,right:leaves-left};
}
// Resample the closed model's individual fore-edge strips, not just its
// outside dimensions. Retain the reference profiles and the overall Z
// interval; the selected binding/paper thickness scales the interval.
export function closedSlices(items,leaves){
 const source=items.filter(item=>item.mat==='Срез');
 if(!source.length||source.length===leaves)return items;
 const bounds=source.map(item=>{
  const z=item.p.filter((_,i)=>i%3===2);
  return [Math.min(...z),Math.max(...z)];
 });
 const lo=Math.min(...bounds.map(b=>b[0])),hi=Math.max(...bounds.map(b=>b[1]));
 const pitch=(hi-lo)/leaves;
 const resampled=Array.from({length:leaves},(_,i)=>{
  const n=Math.min(source.length-1,Math.floor((i+.5)*source.length/leaves));
  const item=source[n],[a,b]=bounds[n],height=Math.max(1e-8,b-a);
  return {...item,p:item.p.map((v,k)=>k%3===2?lo+i*pitch+(v-a)/height*pitch*(i===leaves-1?1:.977):v)};
 });
 return [...items.filter(item=>item.mat!=='Срез'),...resampled];
}
