import test from 'node:test';
import assert from 'node:assert/strict';
import {physicalLeaves,stacks,blockRatio,closedSlices} from './book-extent.mjs';
import {structure,bindings} from './materials.mjs';
import {bookProfile,papers} from './design.mjs';
import {parseLayout} from '../reader-src/publication.mjs';
import {sourceLayer,pdfLayout} from '../reader-src/pdf-layout.mjs';

test('single PDF page mapping preserves exact count and order for odd, landscape and large editions',()=>{
 for(const count of [1,2,3,4,25,127,300]){
  const layout=parseLayout({count,split:Array(count).fill(false)});
  assert.equal(layout.total,count);
  assert.equal(layout.split,false);
  for(let n=1;n<=count;n++) assert.deepEqual(sourceLayer(layout.split,n),{ix:n-1,pair:false,right:false});
 }
 assert.equal(pdfLayout([true,true]).total,4,'explicit spread mode remains available');
});
test('leaf count tracks printed pages without inserting a numbered page for an odd reverse',()=>{
 for(const pages of [1,2,3,4,5,40,127,300,600]){
  const leaves=physicalLeaves(pages);
  assert.equal(leaves,Math.ceil(pages/2));
  for(const f of [0,.15,.25,.5,.75,.9,1]){
   const {left,right}=stacks(leaves,f);
   assert.equal(left+right,leaves);
   assert.ok(left>=0&&right>=0);
  }
  assert.deepEqual(stacks(leaves,0),{left:0,right:leaves});
  assert.deepEqual(stacks(leaves,1),{left:leaves,right:0});
 }
 assert.equal(physicalLeaves(6,pdfLayout([true,false,true,false])),4);
 assert.equal(blockRatio(126),2);
});
test('all bindings scale both closed depth and open text block with page count',()=>{
 for(const binding of Object.keys(bindings)){
  const profiles=[2,4,40,127,300].map(p=>bookProfile(structure(binding,p),140));
  for(let i=1;i<profiles.length;i++){
   assert.ok(profiles[i].depth>profiles[i-1].depth,binding);
   assert.ok(profiles[i].pile>profiles[i-1].pile,binding);
  }
  const base=structure(binding,40);
  assert.ok(bookProfile(base,350,papers.silk).depth>bookProfile(base,60,papers.silk).depth);
  assert.ok(profiles[0].depth>0);
 }
});
test('closed book creates exactly one fore-edge strip per physical leaf',()=>{
 const source=Array.from({length:63},(_,i)=>({mat:'Срез',p:[0,0,i,1,1,i+.98],i:[0,1]}));
 const original=[{mat:'Картон',p:[0,0,0]},...source];
 for(const count of [1,2,20,63,64,150,300]){
  const result=closedSlices(original,count);
  const strips=result.filter(s=>s.mat==='Срез');
  assert.equal(strips.length,count);
  assert.equal(result.filter(s=>s.mat==='Картон').length,1);
  assert.equal(strips[0].p[2],0);
  assert.ok(Math.abs(strips.at(-1).p[5]-62.98)<1e-8);
  assert.ok(strips.every(s=>s.p[5]>s.p[2]));
 }
});
