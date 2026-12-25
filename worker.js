importScripts('worker-output.js');
const B='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
self.ask=p=>{flush();postMessage({t:'i',p});return new Promise(r=>answer=r)};
let ready;
try{importScripts(B+'pyodide.js');ready=loadPyodide({indexURL:B}).then(async p=>{py=p;py.setStdout({write});py.setStderr({write});for(const f of ['imports', 'sleep', 'input', 'transform', 'run'])py.runPython(await(await fetch('py_'+f+'.py')).text());postMessage({t:'r'})})}catch(e){ready=Promise.reject(e)}
ready.catch(()=>postMessage({t:'f'}));
onmessage=async({data:m})=>{if(m.t==='a')return answer(m.v);
try{await ready;for(const n in m.files)py.FS.writeFile(n,m.files[n]);
await py.loadPackagesFromImports(m.code);
const r=await py.globals.get('_run')(m.code,m.name);flush();postMessage({t:'d',e:r&&JSON.parse(r)})}
catch(x){flush();postMessage({t:'d',e:['Erro',String(x)]})}};
