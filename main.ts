import{mkdirSync as K,readdirSync as L,readFileSync as P,writeFileSync as W}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,V='#VALUE!',D='#DIV/0!',H='#N/A',U='#NUM!',R='#REF!',G='#NAME?',C='#CIRC!',B=-22091616e5;
const e=c=>({e:c}),E=v=>v&&v.e;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const nu=v=>{if(typeof v!='string'){if(E(v))throw v;return v==null?0:+v}const m=NT.exec(v);if(!m)throw e(V);return m[1]/(m[2]?100:1)};
const tx=v=>{if(E(v))throw v;if(typeof v=='string')return v;return v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+''};
const tb=v=>{if(typeof v!='string'){if(E(v))throw v;return v==null?false:!!v}return{TRUE:true,FALSE:false}[v.toUpperCase()]??(()=>{throw e(V)})()};
const rk=v=>v===+v?0:typeof v=='string'?1:2,nz=(a,b)=>a===null?b===+b?0:typeof b=='string'?'':false:a;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const fi=x=>isFinite(x)?x:e(U),gi=a=>Math.trunc(nu(ev(a)));
let RF,M;
const parse=s=>{const t=s.match(/\d+(?:\.\d+)?|"(?:[^"]|"")*"|[$A-Za-z_][\w.$:]*|<>|<=|>=|[^\s]/g)||[];let i=0;RF=[];const is=v=>t[i]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(t[i]))a=['b',t[i++],a,nx()];return a};
const pri=()=>{const x=t[i++];if(!x)throw 0;if(+x==x)return['l',+x];if(x[0]=='"')return['l',x.slice(1,-1).replaceAll('""','"')];if(x[0]=='('){const y=cmp();i++;return y}const w=x.toUpperCase().replaceAll('$','');if(w[1]>='0'&&w[1]<='9'){const p=w.split(':'),cc=s=>[s.charCodeAt(0)-64,+s.slice(1)],a=cc(p[0]),b=p[1]?cc(p[1]):a,n=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),!p[1]];RF.push(n);return n}if(is('(')){i++;const A=[];for(;!is(')');is(',')&&i++)A.push(cmp());i++;return['f',w,A]}return['l',w=='TRUE'?true:w=='FALSE'?false:e(G)]};
const una=()=>is('-')?(i++,['b','-',['l',0],una()]):is('+')?(i++,una()):pri();
const pct=()=>{let a=una();for(;is('%');i++)a=['b','/',a,['l',100]];return a};
let cmp=pct;for(const o of['^','*/','+-','&','<>=<='])cmp=bin(cmp,o);
return cmp()};
const vl=(c,r)=>{const x=M[r*32+c]||{v:null};if(!x.a)return x.v;if(x.v===undefined){try{x.v=ev(x.a)}catch(w){x.v=w}}return x.v===null?0:x.v};
const rc=n=>n[0]=='g'?n:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const ns=a=>a.flatMap(x=>rc(x)?cs(rc(x)).filter(v=>{if(E(v))throw v;return v===+v}):[nu(ev(x))]);
const look=(v,A,t)=>{let f=-1;const w=rk(v);for(let k=0;k<A.length;k++){const x=A[k];if(x==null||E(x)||rk(x)!=w)continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const AM={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEFT:'12',RIGHT:'12',LEN:'11',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11'},
ag=(a,f)=>f(ns(a)),
vq=a=>{const v=ev(a[0]);if(E(v))return v;if(v==null)return e(H);const q=rc(a[1]);return q?[v,q]:e(V)},
side=(a,L)=>{const t=tx(ev(a[0])),n=a.length==2?gi(a[1]):1;if(n<0)return e(V);return L?t.slice(0,n):t.slice(t.length-n)},
part=(a,k)=>{let n=Math.floor(nu(ev(a[0])));if(n<61||n>2958465)return e(U);const d=new Date(B+n*864e5),s=d.toISOString().slice(0,10).split('-');return+s[k]},
F={SUM:a=>ag(a,x=>fi(x.reduce((p,c)=>p+c,0))),AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((p,c)=>p+c,0)/x.length):e(D)),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){n+=cs(q).filter(v=>v===+v).length;continue}let v;try{v=ev(x)}catch(w){continue}if(v==null)continue;try{nu(v);n++}catch(w){}}return n},IF:a=>{const c=tb(ev(a[0]));if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},VLOOKUP:a=>{const r=vq(a);if(E(r))return r;const v=r[0],q=r[1];const c=gi(a[2]);const p=a.length==4?tb(ev(a[3])):true;if(c<1)return e(V);if(c>q[3]-q[1]+1)return e(R);const k=look(v,cs([0,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?e(H):vl(q[1]+c-1,q[2]+k)},INDEX:a=>{const q=rc(a[0]);if(!q)return e(V);let r=gi(a[1]),c=1;if(a.length==3)c=gi(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return e(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return e(R);return vl(q[1]+c-1,q[2]+r-1)},MATCH:a=>{const r=vq(a);if(E(r))return r;const v=r[0],q=r[1];let t=1;if(a.length==3)t=Math.sign(gi(a[2]));if(q[2]!=q[4]&&q[1]!=q[3])return e(H);const k=look(v,cs(q),t);return k<0?e(H):k+1},CONCAT:a=>a.map(x=>rc(x)?cs(rc(x)).map(tx).join(''):tx(ev(x))).join(''),LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>tx(ev(a[0])).length,DATE:a=>{const y=gi(a[0]),m=gi(a[1]),d=gi(a[2]);if(y<1900||y>9999)return e(U);const s=(Date.UTC(y,m-1,d)-B)/864e5;return s>=61&&s<=2958465?s:e(U)},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const bin=(op,a,b)=>{if(op=='&')return tx(a)+tx(b);if(!'+-*/^'.includes(op)){if(E(a))throw a;if(E(b))throw b;const o=ord(a,b);return o==0?op.includes('='):o<0?op.includes('<'):op.includes('>')}const x=nu(a),y=nu(b);if(op=='/')return y==0?e(D):fi(x/y);if(op!='^')return fi({'+':x+y,'-':x-y,'*':x*y}[op]);if(x==0)return y==0?e(U):y<0?e(D):0;return fi(Math.pow(x,y))};
const ev=n=>{switch(n[0]){case'l':return n[1];case'g':return n[5]?vl(n[1],n[2]):e(V);case'f':{const f=F[n[1]],m=AM[n[1]];if(!f)return e(G);if(m&&(n[2].length<m[0]||n[2].length>m[1]))return e(V);return f(n[2])}case'b':return bin(n[1],ev(n[2]),ev(n[3]))}throw 0};
const fmt=v=>E(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
const run=t=>{const f=[];M={};t.replace(/([A-Z]\d+)\t(.*)/g,(m,rf,ct)=>{const q=[rf.charCodeAt(0)-64,+rf.slice(1)],z=ct[0]=='=';let v;if(!z)v=ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(ct&&ct==+ct?+ct:ct);const x={ref:rf,c:q[0],r:q[1],v,a:z?parse(ct.slice(1)):null,rf:RF};M[q[1]*32+q[0]]=x;if(z)f.push(x);return''});
for(const x of f)x.d=x.rf.flatMap(n=>f.filter(g=>g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]));
const reach=(x,t,s=new Set())=>x.d.some(y=>y===t||!s.has(y)&&reach(y,t,s.add(y)));for(const x of f)if(reach(x,x)){x.a=null;x.v=e(C)}
return f.map(x=>x.ref+'\t'+fmt(vl(x.c,x.r))+'\n').join('')};
for(const id of L(I)){K(O+'/'+id,{recursive:true});W(O+'/'+id+'/values.txt',run(P(I+'/'+id+'/workbook.txt','utf8')))}
