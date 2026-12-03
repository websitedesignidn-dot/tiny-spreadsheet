import*as $ from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const JT='TRUE',JF='FALSE';
const vE={e:'#VALUE!'},dE={e:'#DIV/0!'},rE={e:'#REF!'},nE={e:'#NAME?'},aE={e:'#N/A'},uE={e:'#NUM!'};
const e=v=>v&&v.e,F=x=>isFinite(x)?x:uE;
const NR=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)$/;
const N=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:vE)(NR.exec(v.trim()));
const T=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?v?JT:JF:+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?v!==0:(u=>u==JT?true:u==JF?false:vE)(v.toUpperCase());
const Z=(a,b)=>{const n=(v,w)=>v==null?typeof w=='number'?0:typeof w=='string'?'':false:v;a=n(a,b);b=n(b,a);const x=rk(a),y=rk(b);if(x!==y)return x-y;const l=a.toLowerCase?.()??a,m=b.toLowerCase?.()??b;return l<m?-1:l>m?1:0;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,K=s=>[s.charCodeAt(0)-64,+s.slice(1)],sm=x=>x.reduce((s,v)=>s+v,0);
let at,fs;
const TK=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const BP=o=>'=<><=>='.includes(o)?1:o=='&'?2:o=='+'||o=='-'?3:o=='*'||o=='/'?4:o=='^'?5:-1;
function P(s,ds){
 const t=[...s.matchAll(TK)];
 let i=0;
 const op=v=>t[i]&&t[i][5]==v;
 const pr=()=>{
  const x=t[i++];
  if(x[1]!=null)return['l',+x[1]];
  if(x[2]!=null)return['l',x[2].slice(1,-1).replace(/""/g,'"')];
  if(x[3]!=null){
   const s=x[3].replace(/\$/g,'').split(':'),A=K(s[0]);
   if(s.length==1){const g=at[A[1]*32+A[0]];if(g&&g.o)ds.add(g);return['r',A[0],A[1],A[0],A[1]];}
   const G=K(s[1]),a=Math.min(A[0],G[0]),b=Math.min(A[1],G[1]),c=Math.max(A[0],G[0]),d=Math.max(A[1],G[1]);
   for(const g of fs)if(g.c>=a&&g.c<=c&&g.r>=b&&g.r<=d)ds.add(g);
   return['g',a,b,c,d];
  }
  if(x[4]!=null){
   const w=x[4].toUpperCase();
   if(op('(')){i++;const a=[];if(!op(')')){for(;;){a.push(ex(0));if(!op(','))break;i++;}}i++;return['f',w,a];}
   if(w==JT||w==JF)return['l',w==JT];
   return['x',w];
  }
  const z=ex(0);i++;return z;
 };
 const ex=p=>{
  let a;
  if(op('-')||op('+'))a=['u',t[i++][5],ex(7)];
  else a=pr();
  while(op('%')){i++;a=['p',a];}
  while(t[i]&&BP(t[i][5])>=p){const o=t[i++][5];a=['b',o,a,ex(BP(o)+1)];}
  return a;
 };
 return ex(0);
}
const cn=s=>s[0]=="'"?s.slice(1):s==JT?true:s==JF?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
for(const id of $.readdirSync(I)){
 at={};fs=[];
 for(const l of $.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
  if(!l)continue;
  const[r,t]=l.split('\t');
  const k=K(r),x={f:r,c:k[0],r:k[1],t};
  x.o=x.t[0]=='=';if(!x.o)x.v=cn(x.t);
  at[x.r*32+x.c]=x;if(x.o)fs.push(x);
 }
 for(const x of fs){const ds=new Set();x.a=P(x.t.slice(1),ds);x.d=ds;}
 let n=0;const st=[];
 const vs=v=>{
  v.i=v.l=n++;v.s=st.push(v);
  for(const w of v.d){if(w.i==null){vs(w);v.l=v.l<w.l?v.l:w.l;}else if(w.s)v.l=v.l<w.i?v.l:w.i;}
  if(v.l==v.i){const c=[];for(let w;w!==v;){w=st.pop();w.s=0;c.push(w);}if(c.length>1||v.d.has(v))for(const x of c)x.v={e:'#CIRC!'};}
 };
 for(const f of fs)if(f.i==null)vs(f);
 const V=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.o)return x.v;if(x.v==null)x.v=ev(x.a)??0;return x.v;};
 const Q=a=>a.length==5?a:null;
 const L=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
 const H=(v,l,t)=>{let k=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x==null||e(x)||rk(x)!==rk(v))continue;const o=Z(x,v);if(t){if(t*o<=0)k=j;else break;}else if(!o)return j;}return k;};
 const W=v=>e(v)?v:Math.trunc(v),G=(a,l,h)=>a.length<l||a.length>h;
 const WN=a=>W(N(ev(a)));
 const Y=(a,l)=>{if(G(a,1,2))return vE;const t=T(ev(a[0]));if(e(t))return t;const n=a.length==2?WN(a[1]):1;if(e(n))return n;if(n<0)return vE;return l?t.slice(0,n):t.slice(-n||9e9);};
 const A=(a,k)=>{if(G(a,1,1))return vE;let n=N(ev(a[0]));if(e(n))return n;if((n=Math.floor(n))<61||n>2958465)return uE;const s=new Date((n-25569)*864e5).toISOString();return +s.split(/[-T]/)[k];};
 const Ag=(a,fn)=>{const o=[];for(const g of a){const q=Q(g);for(const v of q?L(q):[N(ev(g))]){if(e(v))return v;if(typeof v=='number')o.push(v);}}return fn(o);};
 const FN={
  SUM:a=>Ag(a,x=>F(sm(x))),
  AVERAGE:a=>Ag(a,x=>x.length?F(sm(x)/x.length):dE),
  MIN:a=>Ag(a,x=>x.length?Math.min(...x):0),
  MAX:a=>Ag(a,x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;for(const g of a){const q=Q(g);for(const v of q?L(q):[ev(g)])if(typeof v=='number'||!q&&v!==null&&!e(N(v)))n++;}return n;},
  IF:a=>{if(G(a,2,3))return vE;const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
  VLOOKUP:a=>{if(G(a,3,4))return vE;const v=ev(a[0]);if(e(v))return v;if(v==null)return aE;const q=Q(a[1]);if(!q)return vE;const c=WN(a[2]);if(e(c))return c;const p=B(a.length==4?ev(a[3]):true);if(e(p))return p;if(c<1||c>q[3]-q[1]+1)return c<1?vE:rE;q[3]=q[1];const k=H(v,L(q),p?1:0);return k<0?aE:V(q[1]+c-1,q[2]+k);},
  INDEX:a=>{if(G(a,2,3))return vE;const q=Q(a[0]);if(!q)return vE;let r=WN(a[1]),c=a.length==3?WN(a[2]):1;if(e(r))return r;if(e(c))return c;if(a.length<3&&q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return vE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return rE;return V(q[1]+c-1,q[2]+r-1);},
  MATCH:a=>{if(G(a,2,3))return vE;const v=ev(a[0]);if(e(v))return v;if(v==null)return aE;const q=Q(a[1]);if(!q)return vE;let t=a.length==3?WN(a[2]):1;if(e(t))return t;if(q[2]!==q[4]&&q[1]!==q[3])return aE;const k=H(v,L(q),Math.sign(t));return k<0?aE:k+1;},
  CONCAT:a=>{let s='';for(const g of a){const q=Q(g);for(const v of q?L(q):[ev(g)]){if(e(v))return v;s+=T(v);}}return s;},
  LEFT:a=>Y(a,1),
  RIGHT:a=>Y(a,0),
  LEN:a=>{if(G(a,1,1))return vE;const t=ev(a[0]);return e(t)?t:T(t).length;},
  DATE:a=>{if(G(a,3,3))return vE;const p=a.map(WN),x=p.find(e);if(x)return x;if(p[0]<1900||p[0]>9999)return uE;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?uE:F(s);},
  YEAR:a=>A(a,0),
  MONTH:a=>A(a,1),
  DAY:a=>A(a,2),
 };
 const ev=n=>{
  const k=n[0];
  if(k=='l')return n[1];
  if(k=='r')return V(n[1],n[2]);
  if(k=='g'||k=='x')return k=='g'?vE:nE;
  if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:-x;}
  if(k=='p'){const x=N(ev(n[1]));return e(x)?x:x/100;}
  if(k=='f')return(FN[n[1]]||(()=>nE))(n[2]);
  const o=n[1],a=ev(n[2]),b=ev(n[3]);
  if(o=='&')return(s=>e(s)?s:(t=>e(t)?t:s+t)(T(b)))(T(a));
  const j=['=','<>','<','>','<=','>='].indexOf(o);
  if(j>=0){if(e(a))return a;if(e(b))return b;const x=Z(a,b);return[x==0,x!=0,x<0,x>0,x<=0,x>=0][j];}
  const x=N(a),y=N(b);if(e(x))return x;if(e(y))return y;
  if(o!='^')return o=='+'?F(x+y):o=='-'?F(x-y):o=='*'?F(x*y):y==0?dE:F(x/y);
  if(x==0)return y==0?uE:y<0?dE:0;
  const p=x**y;
  return p!==p?uE:F(p);
 };
 const fm=v=>e(v)?v.e:typeof v=='boolean'?v?JT:JF:typeof v=='string'?JSON.stringify(v):String(v);

 $.mkdirSync(O+'/'+id,{recursive:true});
 $.writeFileSync(O+'/'+id+'/values.txt',fs.map(x=>x.f+'\t'+fm(V(x.c,x.r))+'\n').join(''));
}
