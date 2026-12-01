import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',EC='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const e=c=>({e:c}),X=v=>v?.e!==undefined,F=x=>Number.isFinite(x)?x:e(5),T=v=>X(v)?v:Math.trunc(v),EP=Date.UTC(1899,11,30);
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){const t=[];let m,i=0;K.lastIndex=0;while(K.lastIndex<s.length){if(!(m=K.exec(s)))break;if(!m[1]&&!m[2]&&!m[3]&&!m[4]&&!m[5])break;t.push(m)}
const o=v=>t[i]?.[5]===v,b=(w,g)=>()=>{let a=w();while(t[i]&&g.includes(t[i][5]))a=['b',t[i++][5],a,w()];return a};
const q=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const z=x[3].replaceAll('$','').split(':'),A=z[0],B=z[1]||z[0],h=s=>[s.charCodeAt(0)-64,+s.slice(1)],a=h(A),c=h(B);return z[1]?['g',{c1:Math.min(a[0],c[0]),r1:Math.min(a[1],c[1]),c2:Math.max(a[0],c[0]),r2:Math.max(a[1],c[1])}]:['r',a[0],a[1]]}
if(x[4]){const w=x[4].toUpperCase();if(!o('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w];const a=[];for(i++;!o(')');o(',')&&i++)a.push(j());i++;return['f',w,a]}
const a=j();i++;return a};
const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:q(),p=()=>{let a=u();for(;o('%');i++)a=['p',0,a];return a},j=b(b(b(b(b(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return j()}
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
In=v=>typeof v=='number',Is=v=>typeof v=='string',Ib=v=>typeof v=='boolean',
n=v=>In(v)?v:v===null?0:X(v)?v:Ib(v)?(v?1:0):(m=>m?m[2]?Number(m[1])/100:Number(m[1]):e(1))(N.exec(v)),
S=v=>Is(v)?v:v===null?'':X(v)?v:Ib(v)?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15))),
Y=v=>Ib(v)?v:X(v)?v:v===null?false:In(v)?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:e(1))(v.toUpperCase()),
R=v=>In(v)?0:Is(v)?1:2,
z=(v,t)=>v===null?(In(t)?0:Is(t)?'':false):v,
A=(a,b)=>{a=z(a,b);b=z(b,a);const r=R(a)-R(b);if(r)return r<0?-1:1;if(R(a)===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
function W(t){const M=new Map();for(const l of t.split('\n')){if(!l)continue;const y=l.split('\t'),f=y[0],s=y[1],c=f.charCodeAt(0)-64,r=+f.slice(1),x={f,c,r};if(s[0]=='=')x.a=parse(s.slice(1));else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,x)}
const G=(z,g,h)=>{if(z[0]=='r')g.push(z);else if(z[0]=='g')h.push(z[1]);else for(const a of(z[0]=='b'?[z[2],z[3]]:z[0]=='f'?z[2]:z[0]=='u'||z[0]=='p'?[z[2]]:[]))G(a,g,h)},A2=[...M.values()].filter(x=>x.a),Y2=new Map();
for(const f of A2){const g=[],h=[];G(f.a,g,h);const o=new Set();for(const z of g){const q=M.get(z[2]*32+z[1]);if(q&&q.a)o.add(q)}for(const q of h)for(const z of A2)if(z.c>=q.c1&&z.c<=q.c2&&z.r>=q.r1&&z.r<=q.r2)o.add(z);Y2.set(f,[...o])}
const Z=new Set();for(const f of A2){const d=new Set([f]),q=[...Y2.get(f)];let h=false;while(q.length){const w=q.pop();if(w===f){h=true;break}if(d.has(w))continue;d.add(w);for(const u of Y2.get(w))q.push(u)}if(h)Z.add(f)}
const V=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Z.has(x))return e(6);if(x.v===undefined){const v=Q(x.a);x.v=v===null?0:v}return x.v},
j=z=>z[0]=='g'?z[1]:z[0]=='r'?{c1:z[1],r1:z[2],c2:z[1],r2:z[2]}:null,
y=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(V(c,r));return o},
U=a=>{const o=[];for(const x of a){const q=j(x);if(q){for(const v of y(q)){if(X(v))return v;if(In(v))o.push(v)}}else{const v=n(Q(x));if(X(v))return v;o.push(v)}}return o},
sm=a=>{const x=U(a);if(X(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length]},
mm=(a,h)=>{const x=U(a);if(X(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m},
k=(v,l,t)=>{let f=-1;for(let g=0;g<l.length;g++){const x=l[g];if(x===null||X(x)||R(x)!==R(v))continue;const o=A(x,v);if(t===0){if(o===0)return g}else if(t===1?o<=0:o>=0)f=g;else break}return f},
ct=(a,l,h)=>a.length>=l&&a.length<=h,
d=(a,l)=>{if(!ct(a,1,2))return e(1);const t=S(Q(a[0]));if(X(t))return t;const g=a.length===2?T(n(Q(a[1]))):1;if(X(g))return g;if(g<0)return e(1);return l?t.slice(0,g):g===0?'':t.slice(-g)},
p2=(a,g)=>{if(!ct(a,1,1))return e(1);let v=n(Q(a[0]));if(X(v))return v;v=Math.floor(v);if(v<61||v>2958465)return e(5);const t=new Date(EP+v*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][g]},
J={SUM(a){const r=sm(a);return X(r)?r:F(r[0])},
AVERAGE(a){const r=sm(a);return X(r)?r:r[1]?F(r[0]/r[1]):e(0)},
MIN(a){return mm(a,0)},MAX(a){return mm(a,1)},
COUNT(a){let o=0;for(const x of a){const q=j(x);if(q){for(const v of y(q))if(In(v))o++;continue}const v=Q(x);if(In(v))o++;else if(Ib(v)||(Is(v)&&!X(n(v))))o++}return o},
IF(a){if(!ct(a,2,3))return e(1);const c=Y(Q(a[0]));if(X(c))return c;if(c)return Q(a[1]);return a.length===3?Q(a[2]):false},
VLOOKUP(a){if(!ct(a,3,4))return e(1);const v=Q(a[0]);if(X(v))return v;if(v===null)return e(4);const q=j(a[1]);if(!q)return e(1);const c=T(n(Q(a[2])));if(X(c))return c;const p=a.length===4?Y(Q(a[3])):true;if(X(p))return p;if(c<1)return e(1);if(c>q.c2-q.c1+1)return e(2);const g=k(v,y({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);if(g<0)return e(4);return V(q.c1+c-1,q.r1+g)},
INDEX(a){if(!ct(a,2,3))return e(1);const q=j(a[0]);if(!q)return e(1);let r=T(n(Q(a[1])));if(X(r))return r;let c=1;if(a.length===3){c=T(n(Q(a[2])));if(X(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return e(1);if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return e(2);return V(q.c1+c-1,q.r1+r-1)},
MATCH(a){if(!ct(a,2,3))return e(1);const v=Q(a[0]);if(X(v))return v;if(v===null)return e(4);const q=j(a[1]);if(!q)return e(1);let t=1;if(a.length===3){t=T(n(Q(a[2])));if(X(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return e(4);const g=k(v,y(q),t);return g<0?e(4):g+1},
CONCAT(a){let o='';for(const x of a){const q=j(x);for(const v of q?y(q):[Q(x)]){const t=S(v);if(X(t))return t;o+=t}}return o},
LEFT:a=>d(a,true),RIGHT:a=>d(a,false),
LEN(a){if(!ct(a,1,1))return e(1);const t=S(Q(a[0]));return X(t)?t:t.length},
DATE(a){if(!ct(a,3,3))return e(1);const o=[];for(const x of a){const v=T(n(Q(x)));if(X(v))return v;o.push(v)}if(o[0]<1900||o[0]>9999)return e(5);const s=(Date.UTC(o[0],o[1]-1,o[2])-EP)/864e5;if(s<61||s>2958465||s!==s)return e(5);return s},
YEAR:a=>p2(a,0),MONTH:a=>p2(a,1),DAY:a=>p2(a,2)};
function Q(z){const g=z[0];if(g=='l')return z[1];if(g=='r')return V(z[1],z[2]);if(g=='g'||g=='n')return e(g=='g'?1:3);if(g=='u'){const v=Q(z[2]);if(z[1]=='+')return v;const x=n(v);return X(x)?x:x===0?0:-x}if(g=='p'){const x=n(Q(z[2]));return X(x)?x:x/100}if(g=='f'){const f=J[z[1]];return f?f(z[2]):e(3)}return B(z[1],Q(z[2]),Q(z[3]))}
function B(o,a,b){if(o=='&'){const g=S(a);if(X(g))return g;const w=S(b);return X(w)?w:g+w}if('<><=>='.includes(o)){if(X(a))return a;if(X(b))return b;const g=A(a,b);return o=='='?g===0:o=='<>'?g!==0:o=='<'?g<0:o=='>'?g>0:o=='<='?g<=0:g>=0}const x=n(a);if(X(x))return x;const y=n(b);if(X(y))return y;if(o=='/')return y===0?e(0):F(x/y);if(o!='^')return F(o=='+'?x+y:o=='-'?x-y:x*y);if(x===0&&y===0)return e(5);if(x===0&&y<0)return e(0);const p=Math.pow(x,y);return Number.isNaN(p)?e(5):F(p)}
return A2.map(x=>{const v=V(x.c,x.r);return x.f+'\t'+(X(v)?EC[v.e]:Ib(v)?(v?'TRUE':'FALSE'):Is(v)?JSON.stringify(v):String(v))+'\n'}).join('')}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
// practice 1000000
