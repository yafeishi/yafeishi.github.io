const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const file = path.resolve("app/components/note-layout.ts");
const js = ts.transpileModule(fs.readFileSync(file,"utf8"), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const mod = new Module(file, module); mod._compile(js, file);
const {getGalleryImages} = mod.exports;
const img = n => ({type:"img",src:`/image-${n}.png`,alt:`Image ${n}`});
const p = text => ({type:"p",inlines:[{type:"text",text}]});
const cases = [
  ["explicit gallery", {layout:"gallery",blocks:[img(1),p("caption"),img(2)]}, 2],
  ["explicit article", {layout:"article",blocks:[img(1), p("caption"),img(2),img(3)]}, 0],
  ["legacy photo post", {blocks:[img(1),p("caption"),p("note"),img(2),img(3)]}, 3],
  ["caption first", {blocks:[p("caption"),img(1),img(2),img(3)]}, 3],
  ["photos only", {blocks:[img(1),img(2),img(3)]}, 3],
  ["long article", {blocks:[img(1),p("x".repeat(1201)),img(2),img(3)]}, 0],
  ["interleaved article", {blocks:[p("first"),img(1),p("next"),img(2),img(3)]}, 0],
  ["structured article", {blocks:[img(1),{type:"h2",text:"heading"},p("note"),img(2),img(3)]}, 0],
  ["single cover ordinary article", {blocks:[img(1),p("article")]}, 0],
  ["empty explicit gallery", {layout:"gallery",blocks:[p("caption")]}, 0],
  ["deduplicate", {layout:"gallery",blocks:[img(1),img(1),img(2)]}, 2],
];
for (const [name,note,expected] of cases) assert.equal(getGalleryImages(note).length,expected,name);
console.log(`PASS ${cases.length} gallery layout cases`);
