(function(root){
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function parseCorrection(reply){
  var r=(reply||'').trim(); if(!r) return null;
  var m=r.match(/replace\s+([A-Za-z][\w'-]*)\s+with\s+([A-Za-z][\w'-]*)/i);
  if(m) return {from:m[1],to:m[2]};
  m=r.match(/([A-Za-z][\w'-]*)\s*(?:->|→)\s*([A-Za-z][\w'-]*)/);
  if(m) return {from:m[1],to:m[2]};
  // "David not Devit" / "it's David, not devil" / "name is David not Devit"
  m=r.match(/(?:it'?s\s+|name is\s+|called\s+)?([A-Z][a-z]+)\s*,?\s+not\s+([A-Za-z][\w'-]*)/);
  if(m) return {from:m[2],to:m[1]};
  return null;
}
function applyCorrection(text,reply){
  var c=parseCorrection(reply); if(!c||!text) return {text:text||'',correction:c,changed:false};
  var re=new RegExp('\\b'+esc(c.from)+'\\b','gi');
  var out=text.replace(re,c.to);
  return {text:out,correction:c,changed:out!==text};
}
var api={parseCorrection:parseCorrection,applyCorrection:applyCorrection};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.TalaCorrection=api;
})(typeof window!=='undefined'?window:this);
