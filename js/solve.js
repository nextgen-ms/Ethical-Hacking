const cd=s=>String(s).split('، ').map(x=>`<code${/[\u0621-\u064A]/.test(x)?' class="ar"':''}>${x}</code>`).join('، '),J=a=>a.join('، ');
const VG=(m,t,k,r,otp)=>{t=A(t);const e=m=='e',K=A(k)||'A',kk=sp(t).map((_,i)=>K[i%K.length]),x=sp(t).map(ix),ky=kk.map(ix),z=x.map((v,i)=>v+(e?1:-1)*ky[i]),y=z.map(v=>mod(v,26));return[
otp?`المفتاح عشوائي وبطول الرسالة: ${cd(K.slice(0,t.length))}.`:`المفتاح هو الكلمة ${cd(K)}${K.length<t.length?'، ونكررها حتى يصبح طولها مساوياً لطول النص: '+cd(kk.join('')):''}.`,
`نكتب تحت كل حرف من النص حرف المفتاح المقابل له: ${cd(J(sp(t).map((c,i)=>c+'/'+kk[i])))}.`,
`نحوّل الحروف إلى أرقام (A=0 … Z=25): أرقام النص ${cd(J(x))}، وأرقام المفتاح ${cd(J(ky))}.`,
e?`نجمع رقم كل حرف مع رقم حرف المفتاح، وإذا زاد الناتج عن 25 نطرح منه 26: ${cd(J(x.map((v,i)=>`${v}+${ky[i]}=${z[i]}`+(z[i]>25?`←${y[i]}`:''))))}.`:`نطرح رقم حرف المفتاح من رقم كل حرف، وإذا صار الناتج سالباً نضيف إليه 26: ${cd(J(x.map((v,i)=>`${v}−${ky[i]}=${z[i]}`+(z[i]<0?`←${y[i]}`:''))))}.`,
`نحوّل الأرقام إلى حروف: ${cd(J(y.map(v=>v+'='+ch(v))))}، فيكون الناتج ${cd(r.o)}.`]};
const SOLVE=[
(m,t,k,r)=>{t=A(t);const e=m=='e',s=+k,x=sp(t).map(ix),z=x.map(v=>v+(e?s:-s)),y=z.map(v=>mod(v,26));return[
`المفتاح: الإزاحة Shift = ${cd(s)}.`,
`نحوّل كل حرف إلى رقمه في الأبجدية (A=0 ، B=1 ، … ، Z=25): ${cd(J(sp(t).map((c,i)=>c+'='+x[i])))}.`,
e?`نجمع الإزاحة ${s} على كل رقم، وإذا زاد الناتج عن 25 نطرح منه 26: ${cd(J(x.map((v,i)=>`${v}+${s}=${z[i]}`+(z[i]>25?`←${y[i]}`:''))))}.`:`نطرح الإزاحة ${s} من كل رقم، وإذا صار الناتج سالباً نضيف إليه 26: ${cd(J(x.map((v,i)=>`${v}−${s}=${z[i]}`+(z[i]<0?`←${y[i]}`:''))))}.`,
`نحوّل الأرقام إلى حروف: ${cd(J(y.map(v=>v+'='+ch(v))))}، فيكون الناتج ${cd(r.o)}.`]},
(m,t,k,r)=>{t=A(t);const x=sp(t).map(ix);return[
'لا يوجد مفتاح. القاعدة: الحرف الأول يقابل الأخير والثاني يقابل ما قبل الأخير، أي A↔Z و B↔Y و C↔X وهكذا.',
`نحوّل كل حرف إلى رقمه: ${cd(J(sp(t).map((c,i)=>c+'='+x[i])))}.`,
`نطبّق القاعدة: الرقم الجديد = 25 − الرقم القديم: ${cd(J(x.map(v=>`25−${v}=${25-v}`)))}.`,
`نحوّل الأرقام إلى حروف: ${cd(J(x.map(v=>(25-v)+'='+ch(25-v))))}، فيكون الناتج ${cd(r.o)}.`,
m=='d'?'ملاحظة: خطوات الفك هي نفسها خطوات التشفير، لأن عكس الأبجدية مرتين يعيد الحرف إلى أصله.':'ملاحظة: لفك التشفير نكرر الخطوات نفسها على النص المشفّر.']},
(m,t,k,r)=>{t=A(t);const[a,b]=k.split(',').map(Number),ai=[...Array(26).keys()].find(i=>a*i%26==1),e=m=='e',x=sp(t).map(ix),z=x.map(v=>e?a*v+b:ai*(v-b)),y=z.map(v=>mod(v,26)),L=cd(J(sp(t).map((c,i)=>c+'='+x[i])));return[
`المفتاح: a = ${cd(a)} و b = ${cd(b)}.`+(e?` والمعادلة: E(x) = (${a}·x + ${b}) mod 26.`:' وللفك نحتاج المعكوس الضربي a⁻¹.'),
e?`نحوّل الحروف إلى أرقام: ${L}.`:`نبحث عن a⁻¹ بحيث ${a} × a⁻¹ ≡ 1 (mod 26). نجد a⁻¹ = ${cd(ai)} لأن ${a}×${ai} = ${a*ai} = ${(a*ai-1)/26}×26 + 1. فمعادلة الفك: D(y) = ${ai}·(y − ${b}) mod 26.`,
e?`نطبّق المعادلة على كل رقم: ${cd(J(x.map((v,i)=>`${a}×${v}+${b}=${z[i]}`)))}.`:`نحوّل الحروف إلى أرقام ${L}، ثم نطبّق المعادلة: ${cd(J(x.map((v,i)=>`${ai}×(${v}−${b})=${z[i]}`)))}.`,
`نأخذ الباقي على 26 (mod 26)، وإذا كان الناتج سالباً نضيف إليه مضاعفات 26 حتى يصبح موجباً: ${cd(J(z.map((v,i)=>`${v}→${y[i]}`)))}.`,
`نحوّل الأرقام إلى حروف: ${cd(J(y.map(v=>v+'='+ch(v))))}، فيكون الناتج ${cd(r.o)}.`]},
(m,t,k,r)=>{t=A(t);const e=m=='e',K=A(k),u=[...new Set(K)].join(''),C=[...new Set(K+ABC)],P=sp(ABC),f=e?P:C,to=e?C:P;return[
`المفتاح: الكلمة السرية ${cd(K)}.`,
`نحذف الحروف المكررة من الكلمة فتصبح ${cd(u)}، ثم نكمل بقية حروف الأبجدية بالترتيب دون تكرار فنحصل على الأبجدية المشفّرة: ${cd(C.join(''))}.`,
`نضع الأبجدية العادية فوق الأبجدية المشفّرة (الجدول أدناه)، فكل حرف يقابله الحرف الذي تحته${e?'':'. وفي الفك نبحث عن الحرف في السطر السفلي ونأخذ ما يقابله في السطر العلوي'}.`,
`نستبدل كل حرف من النص: ${cd(J(sp(t).map(c=>c+'→'+to[f.indexOf(c)])))}.`,
`فيكون الناتج ${cd(r.o)}.`]},
VG,
(m,t,k,r)=>{t=A(t);const e=m=='e',R=Math.max(2,+k||3),n=t.length,rl=i=>{const p=i%(2*R-2);return p<R?p:2*R-2-p},rows=Array.from({length:R},()=>[]);for(let i=0;i<n;i++)rows[rl(i)].push(i);const cnt=rows.map(a=>a.length);let q=0;
return e?[`المفتاح: عدد القضبان = ${cd(R)}.`,`نكتب حروف النص بشكل زجزاج: حرف على القضيب 1، ثم 2، حتى القضيب ${R}، ثم نصعد عائدين إلى القضيب 1 وهكذا (الجدول أدناه).`,`نقرأ كل قضيب من اليسار إلى اليمين: ${cd(J(rows.map((a,i)=>`القضيب ${i+1}: ${a.map(p=>t[p]).join('')}`)))}.`,`نصل القضبان معاً بالترتيب فيكون الناتج ${cd(r.o)}.`]:[`المفتاح: عدد القضبان = ${cd(R)}، وطول النص المشفّر ${n} حرفاً.`,`نرسم نمط الزجزاج لنعرف عدد الحروف على كل قضيب: ${cd(J(cnt.map((c,i)=>`القضيب ${i+1}: ${c}`)))}.`,`نقسّم النص المشفّر بحسب هذه الأعداد: ${cd(J(cnt.map((c,i)=>{const s=t.slice(q,q+c);q+=c;return `${i+1}: ${s}`})))}، ثم نضع حروف كل جزء في مواضع قضيبه (الجدول أدناه).`,`نقرأ الجدول بشكل زجزاج من اليسار إلى اليمين فيكون النص الأصلي ${cd(r.o)}.`]},
(m,t,k,r)=>{t=A(t);const e=m=='e',K=sp(A(k)||'KEY'),w=K.length,rk=K.map((c,i)=>[c,i]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]).map(x=>x[1]),rank=[];rk.forEach((p,j)=>rank[p]=j+1);let tt=t;if(e)while(tt.length%w)tt+='X';const R=tt.length/w,rg=[...Array(R).keys()],rn=cd(J(K.map((c,i)=>c+'='+rank[i])));
return e?[`المفتاح: الكلمة ${cd(K.join(''))}، وعدد أعمدتها ${w}.`,`نرقّم حروف المفتاح بحسب ترتيبها الأبجدي: ${rn}.`,`نكتب النص صفاً بعد صف تحت المفتاح${tt.length>t.length?' (أضفنا '+(tt.length-t.length)+' حرف X في النهاية لإكمال الصف الأخير)':''}.`,`نقرأ الأعمدة من الأعلى إلى الأسفل بحسب أرقام الترتيب: ${cd(J(rk.map((p,j)=>`العمود ${j+1}: ${rg.map(i=>tt[i*w+p]).join('')}`)))}.`,`نصل الأعمدة معاً فيكون الناتج ${cd(r.o)}.`]:[`المفتاح: الكلمة ${cd(K.join(''))}، وعدد الأعمدة ${w}، وعدد الصفوف ${R} (لأن ${t.length} ÷ ${w} = ${R}).`,`نرقّم حروف المفتاح أبجدياً: ${rn}.`,`نقسّم النص المشفّر إلى ${w} أجزاء طول كل منها ${R}، ونضع كل جزء في العمود الذي يحمل رقم ترتيبه (الجدول أدناه): ${cd(J(rk.map((p,j)=>`الجزء ${t.slice(j*R,(j+1)*R)} ← تحت الحرف ${K[p]}`)))}.`,`نقرأ الجدول صفاً بعد صف فيكون الناتج ${cd(r.o)}${r.o.endsWith('X')?' (الحرف X في النهاية حشو أضيف أثناء التشفير)':''}.`]},
(m,t,k,r)=>{const e=m=='e',K=A(k)||'K',by=e?sp(A(t)).map(c=>c.charCodeAt(0)):t.trim().split(/\s+/).filter(Boolean).map(h=>parseInt(h,16)),kb=by.map((_,i)=>K.charCodeAt(i%K.length)),y=by.map((v,i)=>v^kb[i]);return[
`المفتاح: الحرف ${cd(K)}${K.length<by.length?'، ونكرره بطول النص':''}.`,
e?`نحوّل كل حرف إلى رمز ASCII ثم إلى 8 بتات: ${cd(J(by.map(v=>`${String.fromCharCode(v)}=${v}=${b8(v)}`)))}.`:`نحوّل كل قيمة Hex إلى 8 بتات: ${cd(J(by.map(v=>`${hx(v)}=${b8(v)}`)))}.`,
`نحوّل المفتاح بالطريقة نفسها: ${cd(J(kb.map(v=>`${String.fromCharCode(v)}=${v}=${b8(v)}`)))}.`,
`نطبّق XOR بت ببت (البتان المتشابهان ينتجان 0 والمختلفان ينتجان 1): ${cd(J(by.map((v,i)=>`${b8(v)}⊕${b8(kb[i])}=${b8(y[i])}`)))}.`,
e?`نكتب كل ناتج بالنظام الست عشري: ${cd(J(y.map(v=>b8(v)+'='+hx(v))))}، فيكون الناتج ${cd(r.o)}.`:`نحوّل كل ناتج إلى الحرف المقابل في ASCII: ${cd(J(y.map(v=>`${v}=${String.fromCharCode(v)}`)))}، فيكون الناتج ${cd(r.o)}.`]},
(m,t,k,r)=>VG(m,t,A(k).slice(0,A(t).length),r,true),
(m,t,k,r)=>{const[p,q,e]=k.split(',').map(BigInt),n=p*q,f=(p-1n)*(q-1n);let d=1n;while(d*e%f!=1n)d++;const N=t.trim().split(/\s+/).filter(Boolean).map(BigInt),en=m=='e',ex=en?e:d,y=N.map(v=>mp(v,ex,n));return[
`نحسب n = p × q = ${p} × ${q} = ${cd(n)}.`,
`نحسب φ(n) = (p−1)(q−1) = ${p-1n} × ${q-1n} = ${cd(f)}.`,
`المفتاح العام e = ${cd(e)} (أولي مع ${f}). ونحسب d بحيث e×d mod ${f} = 1، فنجد d = ${cd(d)} لأن ${e}×${d} = ${e*d} = ${e*d/f}×${f} + 1. إذن المفتاح العام (${e}, ${n}) والمفتاح الخاص (${d}, ${n}).`,
en?`نشفّر كل عدد بالقانون c = m^e mod n: ${cd(J(N.map((v,i)=>`${v}^${e}=${v**e} ، ${v**e} mod ${n} = ${y[i]}`)))}.`:`نفك كل عدد بالقانون m = c^d mod n: ${cd(J(N.map((v,i)=>`${v}^${d} mod ${n} = ${y[i]}`)))}. (تُحسب القوة بالضرب المتكرر مع أخذ الباقي في كل خطوة لتبقى الأعداد صغيرة).`,
`فيكون الناتج ${cd(r.o)}.`]},
(m,t,k,r)=>{t=A(t).slice(0,16);const en=m=='e';return[
'الكتلة 16 حرفاً (16 بايت) تُرتَّب في مصفوفة 4×4 تسمى الحالة State، ويُملأ الجدول عموداً بعد عمود.',
`نكتب الحروف: العمود الأول ${cd(t.slice(0,4))}، والثاني ${cd(t.slice(4,8))}، والثالث ${cd(t.slice(8,12))}، والرابع ${cd(t.slice(12))} (الجدول الأول أدناه).`,
en?'نطبّق ShiftRows: الصف 0 لا يتحرك، والصف 1 يُزاح خانة واحدة إلى اليسار، والصف 2 خانتين، والصف 3 ثلاث خانات (إزاحة دورانية).':'نطبّق Inverse ShiftRows: نعكس الحركة، فنزيح الصف 1 خانة واحدة إلى اليمين، والصف 2 خانتين، والصف 3 ثلاث خانات.',
`نقرأ الجدول الجديد عموداً بعد عمود فيكون الناتج ${cd(r.o)}.`]},
(m,t,k,r)=>{if(m=='e'){const by=[...t].map(c=>c.charCodeAt(0)&255),bits=by.map(b8).join(''),g=bits.match(/.{1,6}/g).map(x=>x.padEnd(6,'0')),ci=g.map(x=>parseInt(x,2));return[
`نحوّل كل حرف إلى رمز ASCII ثم إلى 8 بتات: ${cd(J(by.map((v,i)=>`${t[i]}=${v}=${b8(v)}`)))}.`,
`ندمج كل البتات في سلسلة واحدة ${cd(bits)} ثم نقسمها إلى مجموعات من 6 بتات: ${cd(g.join(' '))}${bits.length%6?' (نكمل المجموعة الأخيرة بأصفار)':''}.`,
`نحوّل كل مجموعة إلى رقم: ${cd(J(g.map((x,i)=>`${x}=${ci[i]}`)))}.`,
`نأخذ الحرف المقابل لكل رقم من جدول Base64 (A–Z ثم a–z ثم 0–9 ثم + و /): ${cd(J(ci.map(i=>i+'='+B64[i])))}${(3-by.length%3)%3?'، ونضيف علامة = للإكمال':''}.`,
`فيكون الناتج ${cd(r.o)}.`]}
const s=t.replace(/=/g,''),ci=[...s].map(c=>B64.indexOf(c)),bits=ci.map(i=>i.toString(2).padStart(6,'0')),g8=bits.join('').match(/.{8}/g);return[
`نحوّل كل حرف إلى رقمه في جدول Base64: ${cd(J([...s].map((c,i)=>c+'='+ci[i])))}.`,
`نحوّل كل رقم إلى 6 بتات: ${cd(bits.join(' '))}.`,
`ندمجها في سلسلة واحدة ثم نقسمها إلى مجموعات من 8 بتات: ${cd(g8.join(' '))}.`,
`نحوّل كل مجموعة إلى رقم ثم إلى الحرف المقابل في ASCII: ${cd(J(g8.map(x=>`${x}=${parseInt(x,2)}=${String.fromCharCode(parseInt(x,2))}`)))}.`,
`فيكون الناتج ${cd(r.o)}.`]}
];
function cph(i){const c=CIPHERS[i],S=SOLVE[i];return(c.pre?viz(c.pre):'')+c.ex.map(([p,k],j)=>{const e=c.run('e',p,k),d=c.run('d',e.o,k),st=(m,r,inp)=>`<ol class="st">${S(m,inp,k,r).map(s=>`<li>${s}</li>`).join('')}</ol>`,same=d.o===A(p)||d.o===p;
return`<div class="eg"><h4>المسألة ${j+1}</h4><div class="pb"><div><b>المعطيات:</b> النص الأصلي ${cd(p)}${k?`، والمفتاح ${cd(k)}`:''}.</div><div><b>المطلوب:</b> تشفير النص، ثم فك التشفير للتأكد من الرجوع إلى النص الأصلي.</div></div><div class="hd e">أولاً: التشفير Encryption</div>${st('e',e,p)}${e.h}<div class="ans">✅ النص المشفّر: ${cd(e.o)}</div><div class="hd d">ثانياً: فك التشفير Decryption</div><p class="nt">نطبّق عكس الخطوات السابقة على النص المشفّر ${cd(e.o)} باستخدام المفتاح نفسه.</p>${st('d',d,e.o)}${d.h}<div class="ans">✅ الناتج بعد فك التشفير: ${cd(d.o)} ${same?'وهو النص الأصلي، فالحل صحيح.':'وهو النص الأصلي مع حرف الحشو X الذي أضيف أثناء التشفير، فالحل صحيح.'}</div></div>`}).join('')}
function sha256(ascii){function rr(v,a){return(v>>>a)|(v<<(32-a))}var mp=Math.pow,mw=mp(2,32),i,j,result='',words=[],bl=ascii.length*8;var hash=sha256.h=sha256.h||[],k=sha256.k=sha256.k||[],pc=k.length,isC={};for(var c=2;pc<64;c++){if(!isC[c]){for(i=0;i<313;i+=c)isC[i]=c;hash[pc]=(mp(c,.5)*mw)|0;k[pc++]=(mp(c,1/3)*mw)|0}}
ascii+='\x80';while(ascii.length%64-56)ascii+='\x00';for(i=0;i<ascii.length;i++){j=ascii.charCodeAt(i);words[i>>2]|=j<<((3-i)%4)*8}words[words.length]=((bl/mw)|0);words[words.length]=(bl);
for(j=0;j<words.length;){var w=words.slice(j,j+=16),old=hash;hash=hash.slice(0,8);for(i=0;i<64;i++){var w15=w[i-15],w2=w[i-2],a=hash[0],e=hash[4];var t1=hash[7]+(rr(e,6)^rr(e,11)^rr(e,25))+((e&hash[5])^((~e)&hash[6]))+k[i]+(w[i]=(i<16)?w[i]:(w[i-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+w[i-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10)))|0);var t2=(rr(a,2)^rr(a,13)^rr(a,22))+((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));hash=[(t1+t2)|0].concat(hash);hash[4]=(hash[4]+t1)|0}for(i=0;i<8;i++)hash[i]=(hash[i]+old[i])|0}
for(i=0;i<8;i++)for(j=3;j+1;j--){var b=(hash[i]>>(j*8))&255;result+=((b<16)?0:'')+b.toString(16)}return result}
const U8=s=>unescape(encodeURIComponent(s));
function hashlab(){return`<div class="lab"><label>النص الأول<input id="hA" dir="ltr" value="NextGen Academy" autocomplete="off"></label><label>النص الثاني (غيّر فيه حرفاً واحداً)<input id="hB" dir="ltr" value="NextGen Academz" autocomplete="off"></label><div id="hO"></div></div>`}
function hashInit(){const a=document.getElementById('hA');if(!a)return;const b=document.getElementById('hB'),o=document.getElementById('hO');const go=()=>{const x=sha256(U8(a.value)),y=sha256(U8(b.value));let d=0,hx='',hy='';for(let i=0;i<64;i++){const p=parseInt(x[i],16),q=parseInt(y[i],16);d+=(p^q).toString(2).replace(/0/g,'').length;hx+=p!==q?`<mark>${x[i]}</mark>`:x[i];hy+=p!==q?`<mark>${y[i]}</mark>`:y[i]}o.innerHTML=`<div class="hd e">SHA-256 للنص الأول</div><div class="hxx">${hx}</div><div class="hd d">SHA-256 للنص الثاني</div><div class="hxx">${hy}</div><div class="ans">عدد البتات المختلفة بين البصمتين: <code>${d}</code> من 256 ، أي نحو <code>${Math.round(d/2.56)}%</code> ${x===y?'(النصان متطابقان فالبصمتان متطابقتان)':'وهذا مثال على تأثير Avalanche.'}</div>`};a.oninput=go;b.oninput=go;go()}
