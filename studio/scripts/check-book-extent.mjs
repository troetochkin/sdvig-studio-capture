import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {makeBook,makeBinding} from '../reader-src/book.js';
import {bookProfile} from '../lib/design.mjs';
import {structure} from '../lib/materials.mjs';
import {physicalLeaves,stacks} from '../lib/book-extent.mjs';
const model=JSON.parse(gunzipSync(readFileSync('public/reader/viewer/book.bin')));
const originalVertices=model.closed.find(q=>q.mat==='Срез').p.length/3;
let previous=0;
for(const pages of [1,4,40,127,300]){
 const leaves=physicalLeaves(pages);
 const book=makeBook(model,true,leaves),closed=makeBinding(model,leaves);
 const profile=bookProfile(structure('glue',pages),140);
 book.setProfile(profile);
 const strips=closed.group.getObjectByName('Срез').geometry.attributes.position;
 assert.equal(strips.count,originalVertices*leaves);
 const edges=book.group.children.filter(o=>o.name==='Срез листов');
 const pile=new T.Vector2();
 for(const fraction of [0,.5,1]){
  book.update({fraction,open:0,curve:0,turn:null});
  const n=stacks(leaves,fraction);
  const expected=[n.left,n.right];
  for(let j=0;j<2;j++){
   const geo=edges[j].geometry;
   const rows=3*leaves+1,cols=geo.attributes.position.count/rows;
   assert.equal(geo.drawRange.count,6*(cols-1)*3*expected[j]);
   assert.ok(geo.attributes.position.array.slice(0,geo.drawRange.count?cols*(3*expected[j]+1)*3:0).every(Number.isFinite));
  }
  book.sampleBlock(pile);
  assert.ok(Number.isFinite(pile.x+pile.y));
 }
 book.update({fraction:0,open:0,curve:0,turn:null,frontCover:true});
 const left=book.group.getObjectByName('Левая страница');
 const leftBack=book.group.getObjectByName('Левая страница · оборот');
 const right=book.group.getObjectByName('Правая страница');
 assert.equal(left.visible,false);
 assert.equal(leftBack.visible,false);
 assert.equal(right.visible,true);
 assert.equal(edges[0].geometry.drawRange.count,0);
 assert.ok(book.group.children.some(o=>o.name==='Форзац'&&o.userData.board<0&&o.visible));
 book.update({fraction:.5,open:0,curve:0,turn:null});
 assert.equal(left.visible,true);
 assert.equal(leftBack.visible,true);
 book.sampleBlock(pile);
 const height=pile.x+pile.y;
 assert.ok(height>previous, pages+' pages did not increase open geometry');
 previous=height;
 book.shut(1);book.shut(0);
 console.log(pages+' PDF pages → '+leaves+' leaves; depth '+profile.depth.toFixed(3));
 for(const root of [book.group,closed.group])root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});
}
