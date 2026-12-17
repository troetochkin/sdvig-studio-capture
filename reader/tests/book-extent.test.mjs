import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {makeBook,makeBinding} from '../src/book.js';
import {physicalLeaves,stacks} from '../src/book-extent.mjs';
test('reader resizes both paper stacks and closed fore edge when a different PDF is opened',()=>{
 const model=JSON.parse(gunzipSync(readFileSync(new URL('../viewer/book.bin',import.meta.url))));
 const book=makeBook(model,true),cut=makeBinding(model);
 const original=model.closed.find(q=>q.mat==='Срез').p.length/3;
 let previous=0;
 for(const pages of [1,4,40,127,300]){
  const count=physicalLeaves(pages);
  book.setLeaves(count);cut.setLeaves(count);
  assert.equal(cut.group.getObjectByName('Срез').geometry.attributes.position.count,count*original);
  for(const fraction of [0,.5,1]){
   book.update({fraction,open:0,curve:0,turn:null});
   const n=stacks(count,fraction);
   const edges=book.group.children.filter(o=>o.name==='Срез листов');
   for(let j=0;j<2;j++){
    const g=edges[j].geometry,cols=g.attributes.position.count/(3*count+1);
    assert.equal(g.drawRange.count,6*(cols-1)*3*(j?n.right:n.left));
   }
  }
  book.update({fraction:.5,open:0,curve:0,turn:null});
  const height=new T.Vector2();book.sampleBlock(height);
  assert.ok(height.x+height.y>previous);previous=height.x+height.y;
  book.shut(1);book.shut(0);
 }
});
