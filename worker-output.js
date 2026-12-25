let py,answer,buf='',last=0;const dec=new TextDecoder();
function flush(){if(buf){postMessage({t:'o',s:buf});buf='';last=Date.now()}}
function write(b){buf+=dec.decode(b,{stream:true});if(buf.length>20000)buf=buf.slice(-10000);if(Date.now()-last>100)flush();return b.length}
self.flush=flush;
