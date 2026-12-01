import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),X=v=>v!=null&&typeof v=='object'&&'e'in v;
const[e0,e1,e2,e3,e4,e5,e6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E);
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|[<>]=?|[-+*/^&=(),%]))/y;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let m;
function P(s){const t=[];let i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v;
const B=(n,ps)=>()=>{let a=n();while(ps.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a;};
const R=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q]=x[3].replaceAll('$','').split(':').map(at);return q?['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1],p[0],p[1]];}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')'))a.push(C()),o(',')&&i++;i++;return['f',w,a];}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w];}
const e=C();i++;return e;};
const U=()=>{let a=o('-')|o('+')?['n',t[i++][5],U()]:R();while(o('%'))i++,a=['p',a];return a;};
const C=B(B(B(B(B(U,'^'),'*/'),'+-'),'&'),'<=<>=>');return C();}
function W(text){
const C={},od=[];
for(const l of text.split('\n')){if(!l)continue;const t=l.indexOf('\t'),f=l.slice(0,t),[c,r]=at(f),s=l.slice(t+1),x={c,r,ref:f};
if(s[0]==='='){x.f=P(s.slice(1));od.push(x);}else x.v=s[0]==="'"?s.slice(1):({'TRUE':true,'FALSE':false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s));
C[r*32+c]=x;}
const F=Object.values(C).filter(x=>x.f);
for(const f of F){const o=new Set();
const nm=t=>{const k=t[0];if(k==='r'){const g=C[t[2]*32+t[1]];if(g&&g.f)o.add(g);}else if(k==='g'){for(const g of F)if(g.c>=t[1]&&g.c<=t[3]&&g.r>=t[2]&&g.r<=t[4])o.add(g);}else if(k==='b')nm(t[2]),nm(t[3]);else if(k==='f')t[2].forEach(nm);else if(k==='n'||k==='p')nm(t[k==='n'?2:1]);};
nm(f.f);f.d=[...o];}
for(const f of F){const s=new Set([f]),k=[...f.d];while(k.length){const w=k.pop();if(w===f){f.v=e6;break;}if(s.has(w))continue;s.add(w);k.push(...w.d);}}
const N=v=>typeof v=='number'?v:v==null?0:X(v)?v:typeof v=='boolean'?+v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:e1;
const T=v=>typeof v=='string'?v:v==null?'':X(v)?v:v===true?'TRUE':v===false?'FALSE':Number(v.toPrecision(15))+'';
const Bo=v=>typeof v=='boolean'?v:X(v)?v:v==null?false:typeof v=='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:e1;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=(v,t)=>v==null?[0,'',false][rk(t)]:v;
const OR=(a,b)=>{a=Z(a,b);b=Z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const FI=x=>isFinite(x)?x:e5;
const get=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.f||'v'in x)return x.v;const v=ev(x.f);x.v=v===null?0:v;return x.v;};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return get(n[1],n[2]);
if(k==='g')return e1;
if(k==='m')return e3;
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return X(x)?x:-x||0;}
if(k==='p'){const x=N(ev(n[1]));return X(x)?x:x/100;}
if(k==='f')return FN[n[1]]?FN[n[1]](n[2]):e3;
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(X(a))return a;if(X(b))return b;
if(o==='&')return T(a)+T(b);
if('<=<>=>'.includes(o)){const x=OR(a,b);return{'=':x===0,'<>':x!==0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o];}
const x=N(a),y=N(b);if(X(x))return x;if(X(y))return y;
if(o==='^'){if(x===0)return y===0?e5:y<0?e0:0;const p=x**y;return p!==p?e5:FI(p);}
return{'+':FI(x+y),'-':FI(x-y),'*':FI(x*y),'/':y===0?e0:FI(x/y)}[o];}
const rc=n=>n[0]==='g'||n[0]==='r'?n.slice(1):null;
const CO=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o;};
const WH=v=>X(v)?v:Math.trunc(v);
const WN=n=>WH(N(ev(n)));
function NU(a){const o=[];for(const n of a){const q=rc(n);if(q){for(const v of CO(q)){if(X(v))return v;if(typeof v==='number')o.push(v);}}else{const v=N(ev(n));if(X(v))return v;o.push(v);}}return o;}
function LK(v,l,t){let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||X(x)||rk(x)!==r)continue;const o=OR(x,v);if(t===0?!o:t===1?o<=0:o>=0){if(!t)return k;f=k;}else if(t)break;}return f;}
function SD(a,l){if(a.length>2||!a.length)return e1;const t=T(ev(a[0]));if(X(t))return t;const n=a.length===2?WN(a[1]):1;if(X(n))return n;if(n<0)return e1;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function PT(a,k){if(a.length!==1)return e1;let n=N(ev(a[0]));if(X(n))return n;n|=0;if(n<61||n>2958465)return e5;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const AG=(a,f)=>{const x=NU(a);return X(x)?x:f(x);};
const MM=(x,h)=>{let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m;};
const FN={
SUM:a=>AG(a,x=>FI(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>AG(a,x=>x.length?FI(x.reduce((s,y)=>s+y,0)/x.length):e0),
MIN:a=>AG(a,x=>MM(x,0)),
MAX:a=>AG(a,x=>MM(x,1)),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of CO(q))if(typeof v==='number')n++;}else{const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!X(N(v)))?1:0;}}return n;},
IF:a=>{if(a.length<2||a.length>3)return e1;const c=Bo(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return e1;const v=ev(a[0]);if(X(v))return v;if(v===null)return e4;const q=rc(a[1]);if(!q)return e1;const col=WN(a[2]);if(X(col))return col;const ap=a.length===4?Bo(ev(a[3])):true;if(X(ap))return ap;if(col<1)return e1;if(col>q[2]-q[0]+1)return e2;const k=LK(v,CO([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return e4;return get(q[0]+col-1,q[1]+k);},
INDEX:a=>{if(a.length<2||a.length>3)return e1;const q=rc(a[0]);if(!q)return e1;let r=WN(a[1]);if(X(r))return r;let c=1;if(a.length===3){c=WN(a[2]);if(X(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return e1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return e2;return get(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return e1;const v=ev(a[0]);if(X(v))return v;if(v===null)return e4;const q=rc(a[1]);if(!q)return e1;let t=a.length===3?WN(a[2]):1;if(X(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return e4;const k=LK(v,CO(q),t);return k<0?e4:k+1;},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?CO(q):[ev(n)]){const t=T(v);if(X(t))return t;s+=t;}}return s;},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(a.length!==1)return e1;const t=T(ev(a[0]));return X(t)?t:t.length;},
DATE:a=>{if(a.length!==3)return e1;const p=a.map(WN),e=p.find(X);if(e)return e;if(p[0]<1900||p[0]>9999)return e5;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(!isFinite(s)||s<61||s>2958465)return e5;return s;},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
const FM=v=>X(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):v+'';
return od.map(x=>`${x.ref}\t${FM(get(x.c,x.r))}\n`).join('');}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
