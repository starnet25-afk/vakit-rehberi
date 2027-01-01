// Kedi Kareleri: üretici + mantık çözücü (oyunda da kullanılır)
function RNG(seed){let s=seed>>>0;return function(){s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// tüm çözümleri say (en fazla lim)
function countSol(N,reg,lim){let cnt=0;const colU=new Array(N).fill(false),regU=new Array(N).fill(false);let prev=-9;
  function rec(r,pc){if(cnt>=lim)return;if(r===N){cnt++;return}
    for(let c=0;c<N;c++){if(colU[c]||Math.abs(c-pc)<=1)continue;const g=reg[r*N+c];if(regU[g])continue;colU[c]=regU[g]=true;rec(r+1,c);colU[c]=regU[g]=false;if(cnt>=lim)return}}
  rec(0,-9);return cnt}
function findSols(N,reg,lim){const out=[];const colU=new Array(N).fill(false),regU=new Array(N).fill(false);const p=[];
  function rec(r,pc){if(out.length>=lim)return;if(r===N){out.push(p.slice());return}
    for(let c=0;c<N;c++){if(colU[c]||Math.abs(c-pc)<=1)continue;const g=reg[r*N+c];if(regU[g])continue;colU[c]=regU[g]=true;p.push(c);rec(r+1,c);p.pop();colU[c]=regU[g]=false;if(out.length>=lim)return}}
  rec(0,-9);return out}
function connected(N,reg,g){let start=-1,tot=0;for(let i=0;i<N*N;i++)if(reg[i]===g){tot++;if(start<0)start=i}if(tot===0)return false;
  const seen=new Set([start]),q=[start];while(q.length){const i=q.pop();const r=Math.floor(i/N),c=i%N;for(const[dr,dc]of[[1,0],[-1,0],[0,1],[0,-1]]){const rr=r+dr,cc=c+dc;const j=rr*N+cc;if(rr>=0&&rr<N&&cc>=0&&cc<N&&reg[j]===g&&!seen.has(j)){seen.add(j);q.push(j)}}}return seen.size===tot}
function countFrom(N,reg,init,lim){const out=[];const colU=new Array(N).fill(false),regU=new Array(N).fill(false);const p=[];
  const fixedRow=new Array(N).fill(-1);for(let i=0;i<N*N;i++)if(init[i]===1)fixedRow[Math.floor(i/N)]=i%N;
  function rec(r,pc){if(out.length>=lim)return;if(r===N){out.push(p.slice());return}
    for(let c=0;c<N;c++){if(fixedRow[r]>=0&&c!==fixedRow[r])continue;const i=r*N+c;if(init[i]===2&&fixedRow[r]!==c)continue;if(colU[c]||Math.abs(c-pc)<=1)continue;const g=reg[i];if(regU[g])continue;colU[c]=regU[g]=true;p.push(c);rec(r+1,c);p.pop();colU[c]=regU[g]=false;if(out.length>=lim)return}}
  rec(0,-9);return out}
// mantık çözücü: döner {ok, lvl (gereken en zor kural 1..4), steps}
function logicSolve(N,reg,opt){
  opt=opt||{};const NN=N*N;const st=new Array(NN).fill(0);// 0 aday,1 kedi,2 çarpı
  const units=[];for(let i=0;i<N;i++){const a=[],b=[];for(let j=0;j<N;j++){a.push(i*N+j);b.push(j*N+i)}units.push(a,b)}
  const regs=[];for(let g=0;g<N;g++)regs.push([]);for(let i=0;i<NN;i++)regs[reg[i]].push(i);for(const g of regs)units.push(g);
  const rowsOf=[],colsOf=[];for(let i=0;i<N;i++){rowsOf.push(units[2*i]);colsOf.push(units[2*i+1])}
  let maxL=0;const steps=[];
  function place(i,list){st[i]=1;const r=Math.floor(i/N),c=i%N;const el=[];
    const kill=j=>{if(st[j]===0){st[j]=2;el.push(j)}};
    for(let j=0;j<N;j++){kill(r*N+j);kill(j*N+c)}for(const j of regs[reg[i]])kill(j);
    for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N)kill(rr*N+cc)}return el}
  function cand(u){return u.filter(i=>st[i]===0)}
  function hasCat(u){return u.some(i=>st[i]===1)}
  function broken(){for(const u of units){if(!hasCat(u)&&cand(u).length===0)return true}return false}
  let placed=0;
  if(opt.init){for(let i=0;i<NN;i++)if(opt.init[i]===2)st[i]=2;for(let i=0;i<NN;i++)if(opt.init[i]===1){place(i);placed++}}
  const stopAt=opt.firstPlace;
  for(let guard=0;guard<500&&placed<N;guard++){
    // kural 1: tek aday
    let done=false;
    for(let k=0;k<units.length;k++){const u=units[k];if(hasCat(u))continue;const c=cand(u);if(c.length===1){place(c[0]);placed++;steps.push({k:'place',i:c[0],l:1,u:k});maxL=Math.max(maxL,1);done=true;break}}
    if(done){if(stopAt)break;continue}
    // kural 2: bölge tek satır/sütunda -> o satırın geri kalanı çarpı; satır tek bölgede -> bölgenin geri kalanı
    const elim=(cells,l,why)=>{const e=cells.filter(i=>st[i]===0);if(!e.length)return false;for(const i of e)st[i]=2;steps.push({k:'x',cells:e,l,why});maxL=Math.max(maxL,l);return true};
    for(let g=0;g<N&&!done;g++){if(hasCat(regs[g]))continue;const c=cand(regs[g]);if(!c.length)continue;
      const rs=new Set(c.map(i=>Math.floor(i/N))),cs=new Set(c.map(i=>i%N));
      if(rs.size===1){const r=[...rs][0];if(elim(rowsOf[r].filter(i=>reg[i]!==g),2,{t:'regRow',g,r}))done=true}
      if(!done&&cs.size===1){const cc=[...cs][0];if(elim(colsOf[cc].filter(i=>reg[i]!==g),2,{t:'regCol',g,c:cc}))done=true}}
    for(let k=0;k<2*N&&!done;k++){const u=units[k];if(hasCat(u))continue;const c=cand(u);if(!c.length)continue;const gs=new Set(c.map(i=>reg[i]));
      if(gs.size===1){const g=[...gs][0];if(elim(regs[g].filter(i=>!u.includes(i)),2,{t:'lineReg',k,g}))done=true}}
    if(done)continue;
    // kural 3: bu kareye kedi koyarsam bir birim boş kalır -> çarpı
    for(let i=0;i<NN&&!done;i++){if(st[i]!==0)continue;const save=st.slice();place(i);const bad=broken();for(let j=0;j<NN;j++)st[j]=save[j];if(bad){st[i]=2;steps.push({k:'x',cells:[i],l:3});maxL=Math.max(maxL,3);done=true}}
    if(done)continue;
    // kural 4: k bölge k satıra/sütuna sıkışmış (k=2,3)
    if(opt.noL4)break;
    const free=[];for(let g=0;g<N;g++)if(!hasCat(regs[g]))free.push(g);
    const combos=(arr,k)=>{const out=[];const rec=(s,a)=>{if(a.length===k){out.push(a.slice());return}for(let x=s;x<arr.length;x++){a.push(arr[x]);rec(x+1,a);a.pop()}};rec(0,[]);return out};
    for(const k of[2,3]){if(done)break;for(const set of combos(free,k)){const c=[];for(const g of set)c.push(...cand(regs[g]));
      for(const ax of[0,1]){const lines=new Set(c.map(i=>ax?i%N:Math.floor(i/N)));if(lines.size===k){const others=[];for(const l of lines){const u=ax?colsOf[l]:rowsOf[l];for(const i of u)if(!set.includes(reg[i]))others.push(i)}if(elim(others,4,{t:'multi',n:k,ax})){done=true;break}}}
      if(done)break}}
    if(!done)break;
  }
  return {ok:placed===N,lvl:maxL,steps,st,placed};
}
// bulmaca üret
function genPuzzle(N,rnd,want){
  for(let att=0;att<4000;att++){
    // kediler: satır başına sütun, değmez
    let perm=null;for(let t=0;t<200&&!perm;t++){const p=[],used=new Set();let ok=true;for(let r=0;r<N;r++){const opts=[];for(let c=0;c<N;c++)if(!used.has(c)&&(r===0||Math.abs(c-p[r-1])>1))opts.push(c);if(!opts.length){ok=false;break}const c=opts[Math.floor(rnd()*opts.length)];p.push(c);used.add(c)}if(ok)perm=p}
    if(!perm)continue;
    const reg=new Array(N*N).fill(-1);const front=[];
    for(let r=0;r<N;r++){reg[r*N+perm[r]]=r}
    // bölge büyüt: rastgele bölge seç (küçük olanlara ağırlık) ve komşu boş kareye yay
    const size=new Array(N).fill(1);const bias=Array.from({length:N},()=>0.3+rnd()*1.7);
    let left=N*N-N;
    while(left>0){
      const g=(()=>{let tot=0;const w=[];for(let k=0;k<N;k++){const v=bias[k]/Math.pow(size[k],0.6);w.push(v);tot+=v}let x=rnd()*tot;for(let k=0;k<N;k++){x-=w[k];if(x<=0)return k}return N-1})();
      const cells=[];for(let i=0;i<N*N;i++)if(reg[i]===g)cells.push(i);
      const opts=[];for(const i of cells){const r=Math.floor(i/N),c=i%N;for(const[dr,dc]of[[1,0],[-1,0],[0,1],[0,-1]]){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N&&reg[rr*N+cc]===-1)opts.push(rr*N+cc)}}
      if(!opts.length){bias[g]=0.0001;if(bias.every(b=>b<0.001)){for(let k=0;k<N;k++)bias[k]=1}continue}
      const i=opts[Math.floor(rnd()*opts.length)];reg[i]=g;size[g]++;left--;
    }
    let tries=0;
    while(tries++<400){const sols=findSols(N,reg,2);if(sols.length===1)break;
      const alt=sols.find(a=>a.some((c,r)=>c!==perm[r]));const rows=[];for(let r=0;r<N;r++)if(alt[r]!==perm[r])rows.push(r);
      let moved=false;for(let t=0;t<12&&!moved;t++){const r=rows[Math.floor(rnd()*rows.length)];const i=r*N+alt[r];const g=reg[i];
        const nb=[];for(const[dr,dc]of[[1,0],[-1,0],[0,1],[0,-1]]){const rr=r+dr,cc=alt[r]+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N&&reg[rr*N+cc]!==g)nb.push(reg[rr*N+cc])}
        if(!nb.length)continue;reg[i]=-2;if(!connected(N,reg,g)){reg[i]=g;continue}reg[i]=nb[Math.floor(rnd()*nb.length)];moved=true}
      if(!moved)break}
    if(countSol(N,reg,2)!==1)continue;
    const L=logicSolve(N,reg);if(!L.ok)continue;
    if(want&&!want(L.lvl))continue;
    // bölgeleri renge göre yeniden numaralandır (okuma sırası)
    const map={},out=[];let k=0;for(let i=0;i<N*N;i++){if(map[reg[i]]===undefined)map[reg[i]]=k++;out.push(map[reg[i]])}
    const sol=[];for(let r=0;r<N;r++)sol.push(perm[r]);
    return {N,reg:out,sol,lvl:L.lvl,att};
  }
  return null;
}
if(typeof module!=='undefined')module.exports={RNG,countSol,logicSolve,genPuzzle,countFrom};
