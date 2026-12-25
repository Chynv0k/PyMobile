function fileName(n){n=(n||'').trim().replace(/[\/\\]/g,'');if(!n)return;return /\.(py|txt)$/.test(n)?n:n+'.py'}
function create(code,n){n=fileName(n||prompt('Nome do arquivo:'));if(!n)return;if(n in S.files){const [a,x]=n.split('.');let i=2;while(`${a}_${i}.${x}` in S.files)i++;n=`${a}_${i}.${x}`}S.files[n]=code;dlg.close();open(n)}
