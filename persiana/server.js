// http://localhost:4401
const http=require('http'),fs=require('fs'),path=require('path');
const T={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp4':'video/mp4','.woff2':'font/woff2'};
const D=__dirname,FIJAS={comun:path.join(D,'comun')};
const local=(carpeta,puerto)=>http.createServer((q,r)=>{let u;try{u=decodeURIComponent(q.url.split('?')[0])}catch{r.writeHead(400);return r.end()}
  if(u==='/__reload'){r.writeHead(204);return r.end()}
  const [,a,...b]=u.split('/');const raiz=FIJAS[a]||path.join(D,carpeta);let f=path.join(raiz,FIJAS[a]?b.join('/'):u);if(f!==raiz&&!f.startsWith(raiz+path.sep)){r.writeHead(403);return r.end()}
  fs.stat(f,(e,s)=>{if(!e&&s.isDirectory()){f=path.join(f,'index.html');try{s=fs.statSync(f)}catch{e=1}}if(e){r.writeHead(404);return r.end('No encontrado')}
    const h={'Content-Type':T[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache','Accept-Ranges':'bytes'},m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||'');
    if(m){const i=+m[1],j=Math.min(m[2]?+m[2]:s.size-1,s.size-1);if(i>j){r.writeHead(416);return r.end()}r.writeHead(206,{...h,'Content-Range':`bytes ${i}-${j}/${s.size}`,'Content-Length':j-i+1});return fs.createReadStream(f,{start:i,end:j}).pipe(r)}
    r.writeHead(200,{...h,'Content-Length':s.size});fs.createReadStream(f).pipe(r)})}).listen(puerto,'127.0.0.1',()=>console.log(carpeta+': http://localhost:'+puerto));
local('web',4401);
