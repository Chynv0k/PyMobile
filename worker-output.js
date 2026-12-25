let py,answer,buf='',last=0;const dec=new TextDecoder();
function flush(){if(buf){postMessage({t:'o',s:buf});buf='';last=Date.now()}}
function write(b){buf+=dec.decode(b,{stream:true});if(Date.now()-last>60||buf.length>4000)flush();return b.length}
self.flush=flush;
