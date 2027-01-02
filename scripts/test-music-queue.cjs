const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const {outputText}=ts.transpileModule(fs.readFileSync(path.resolve('lib/musicQueue.ts'),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}});
const m={exports:{}};new Function('module','exports',outputText)(m,m.exports);
const {newShuffleCheckpoint,normalizeShuffleCheckpoint,selectShuffleTrack,advanceShuffleTrack}=m.exports;
const ids=['fake-mars','fake-venus','fake-earth','fake-jupiter','fake-pluto'];
let seed=123456;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
let state=newShuffleCheckpoint(ids,ids[0],0,rng);
assert.equal(state.videoId,ids[0]);assert.equal(state.played.length,1);assert.equal(state.remaining.length,ids.length-1);
for(let round=0;round<4;round++){
 const visited=new Set([state.videoId]);
 while(state.remaining.length){const old=state;state=advanceShuffleTrack(ids,state,rng);assert.notEqual(state.videoId,old.videoId);assert.ok(!visited.has(state.videoId));visited.add(state.videoId);assert.equal(state.seconds,0);assert.equal(state.played.length+state.remaining.length,ids.length);assert.deepEqual(normalizeShuffleCheckpoint(ids,JSON.parse(JSON.stringify(state)),rng),state);}
 assert.equal(visited.size,ids.length);const previous=state.videoId;state=advanceShuffleTrack(ids,state,rng);assert.notEqual(state.videoId,previous);assert.equal(state.played.length,1);assert.equal(state.remaining.length,ids.length-1);
}
const selected=state.remaining[1];state=selectShuffleTrack(ids,state,selected,rng);assert.equal(state.videoId,selected);assert.ok(!state.remaining.includes(selected));assert.ok(state.played.includes(selected));const pending=[...state.remaining];const already=state.played[0];state=selectShuffleTrack(ids,state,already,rng);assert.equal(state.videoId,already);assert.deepEqual(state.remaining,pending);
state={...state,seconds:42.25};assert.deepEqual(normalizeShuffleCheckpoint(ids,JSON.parse(JSON.stringify(state)),rng),state);
const legacy=normalizeShuffleCheckpoint(ids,{videoId:ids[2],seconds:13.5},rng);assert.equal(legacy.videoId,ids[2]);assert.equal(legacy.seconds,13.5);assert.equal(legacy.remaining.length,ids.length-1);assert.ok(!legacy.remaining.includes(ids[2]));
const invalid=normalizeShuffleCheckpoint(ids,{videoId:ids[2],seconds:5,played:[ids[2],ids[2]],remaining:[ids[0]]},rng);assert.equal(invalid.videoId,ids[2]);assert.equal(invalid.remaining.length,ids.length-1);
const single=['fake-only'];assert.equal(advanceShuffleTrack(single,newShuffleCheckpoint(single),rng).videoId,single[0]);
console.log('SHUFFLE QUEUE fake-ID cycles/no adjacent repeat/manual choice/checkpoint migration/refresh PASS');
