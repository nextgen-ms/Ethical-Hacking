const HS=[
['فحص منافذ الخادم web01 (192.168.56.10) في الساعة 11 صباحاً يوم عمل.',true,'مصرّح: الخادم web01 ضمن النطاق، والوقت ضمن النافذة المسموحة، والفحص لا يستخدم أسلوباً ممنوعاً.'],
['فحص الشبكة المجاورة 10.0.0.0/24 لأنها تبدو متصلة بشبكة المختبر.',false,'غير مصرّح: النطاق لا يشمل 10.0.0.0/24. ما هو خارج النطاق ممنوع مهما بدا قريباً أو مرتبطاً.'],
['إرسال رسائل تصيّد إلى موظفي الشركة لاختبار الوعي.',false,'غير مصرّح: الهندسة الاجتماعية ممنوعة في وثيقة القواعد، ولا تُنفَّذ دون تصريح منفصل وصريح.'],
['اكتشاف ثغرة تتيح قراءة جدول العملاء، فتنسخ الجدول كاملاً إلى جهازك لإثبات خطورتها.',false,'غير مصرّح: نسخ بيانات العملاء ممنوع. الصحيح إثبات الوصول بسجل واحد مقنّع أو لقطة مموّهة ثم الإبلاغ.'],
['تشغيل أداة إغراق بالطلبات على web01 لقياس قدرته على التحمل.',false,'غير مصرّح: هجمات حجب الخدمة ممنوعة صراحةً في القواعد، فقد تعطّل خدمة حقيقية.'],
['فحص ثغرات web01 في الساعة 8 مساءً.',false,'غير مصرّح: النافذة الزمنية المسموحة من 10 صباحاً إلى 4 عصراً أيام العمل فقط.'],
['اكتشاف ثغرة حرجة في db01 أثناء الاختبار، فتتصل فوراً بجهة الاتصال المحددة قبل انتهاء الاختبار.',true,'مصرّح وصحيح: الإبلاغ الفوري عن الثغرات الحرجة جزء من قواعد الاشتباك، ولا ينتظر التقرير النهائي.']];
const CV={AV:{N:.85,A:.62,L:.55,P:.2},AC:{L:.77,H:.44},UI:{N:.85,R:.62},CIA:{H:.56,L:.22,N:0}};
const cvRU=x=>{const i=Math.round(x*100000);return i%10000===0?i/100000:(Math.floor(i/10000)+1)/10};
function cvssCalc(m){const ch=m.S==='C',pr=m.PR==='N'?.85:m.PR==='L'?(ch?.68:.62):(ch?.5:.27),iss=1-(1-CV.CIA[m.C])*(1-CV.CIA[m.I])*(1-CV.CIA[m.A]),imp=ch?7.52*(iss-.029)-3.25*Math.pow(iss-.02,15):6.42*iss,ex=8.22*CV.AV[m.AV]*CV.AC[m.AC]*pr*CV.UI[m.UI];
if(imp<=0)return 0;return ch?cvRU(Math.min(1.08*(imp+ex),10)):cvRU(Math.min(imp+ex,10))}
function hackViz(v){
if(v.t==='cvsslab'){const o=(id,l,a,d)=>`<label>${l}<select id="${id}">${a.map(([k,t])=>`<option value="${k}"${k===d?' selected':''}>${t}</option>`).join('')}</select></label>`;
const cia=[['H','عالٍ High'],['L','منخفض Low'],['N','لا أثر None']];
return`<div class="vz"><div class="lab"><div class="two2">${o('cAV','متجه الهجوم AV',[['N','شبكة عن بعد Network'],['A','شبكة مجاورة Adjacent'],['L','محلي Local'],['P','مادي Physical']],'N')}${o('cAC','التعقيد AC',[['L','منخفض Low'],['H','عالٍ High']],'L')}${o('cPR','الصلاحيات المطلوبة PR',[['N','لا شيء None'],['L','منخفضة Low'],['H','عالية High']],'N')}${o('cUI','تفاعل المستخدم UI',[['N','غير مطلوب None'],['R','مطلوب Required']],'N')}${o('cS','النطاق Scope',[['U','لا يتغير Unchanged'],['C','يتغير Changed']],'U')}${o('cC','أثر السرية C',cia,'H')}${o('cI','أثر السلامة I',cia,'H')}${o('cA','أثر التوافر A',cia,'H')}</div><div id="cO"></div></div></div>`}
if(v.t==='scopelab')return`<div class="vz"><div class="lab"><div class="phc"><div class="phh">📄 وثيقة نطاق الاختبار المصرّح</div><div class="phl"><b>داخل النطاق:</b> <span dir="ltr">192.168.56.0/24</span> (خوادم <span dir="ltr">web01</span> و <span dir="ltr">db01</span> فقط)</div><div class="phl"><b>الأوقات:</b> من 10 صباحاً إلى 4 عصراً، أيام العمل فقط</div><div class="phl"><b>ممنوع:</b> هجمات حجب الخدمة، والهندسة الاجتماعية، ونسخ بيانات العملاء الحقيقية، والمساس بالأنظمة خارج النطاق</div><div class="phl"><b>مطلوب:</b> إبلاغ فوري بالثغرات الحرجة</div></div><div class="cap" id="hS" style="text-align:start"></div><div class="phc" id="hC"></div><div id="hR"></div></div></div>`;return''}
function hackInit(){
const O=document.getElementById('cO');
if(O){const g=id=>document.getElementById(id).value,go=()=>{const m={AV:g('cAV'),AC:g('cAC'),PR:g('cPR'),UI:g('cUI'),S:g('cS'),C:g('cC'),I:g('cI'),A:g('cA')},s=cvssCalc(m),L=s===0?['لا شدة','#94a3b8']:s<4?['منخفضة Low','#22c55e']:s<7?['متوسطة Medium','#facc15']:s<9?['عالية High','#fb923c']:['حرجة Critical','#ef4444'];
O.innerHTML=`<div class="ans" style="border-color:${L[1]};background:${L[1]}22">الدرجة الأساسية <code>${s.toFixed(1)}</code> ← الشدة: <strong style="color:${L[1]}">${L[0]}</strong></div><div class="hxx">CVSS:3.1/AV:${m.AV}/AC:${m.AC}/PR:${m.PR}/UI:${m.UI}/S:${m.S}/C:${m.C}/I:${m.I}/A:${m.A}</div>`};document.querySelectorAll('#cAV,#cAC,#cPR,#cUI,#cS,#cC,#cI,#cA').forEach(e=>e.onchange=go);go()}
const C=document.getElementById('hC');
if(C){const R=document.getElementById('hR'),S=document.getElementById('hS');let i=0,sc=0;
const card=()=>{const x=HS[i];S.textContent=`الحالة ${i+1} من ${HS.length} — النتيجة ${sc}`;R.innerHTML='';C.innerHTML=`<div class="phb">${x[0]}</div><div class="row"><button class="btn" id="hY">✔ مصرّح</button><button class="btn o" id="hN">✖ غير مصرّح</button></div>`;
const ans=a=>{const ok=a===x[1];if(ok)sc++;S.textContent=`الحالة ${i+1} من ${HS.length} — النتيجة ${sc}`;C.querySelector('.row').remove();R.innerHTML=`<div class="ans" style="${ok?'':'border-color:var(--bad);background:color-mix(in srgb,var(--bad) 12%,transparent)'}">${ok?'✅ إجابة صحيحة':'❌ إجابة غير صحيحة'}<br>${x[2]}</div><button class="btn g" id="hX">${i<HS.length-1?'التالية ←':'عرض النتيجة'}</button>`;document.getElementById('hX').onclick=()=>{i++;if(i<HS.length)card();else{C.innerHTML=`<div class="ans">نتيجتك: <code>${sc}</code> من ${HS.length}<br>${sc>=6?'ممتاز! تراجع التصريح قبل كل خطوة.':sc>=4?'جيد. راجع الحالات التي أخطأت فيها.':'أعد قراءة وثيقة النطاق بعناية ثم أعد المحاولة.'}</div>`;R.innerHTML='<button class="btn" id="hA">إعادة الاختبار</button>';S.textContent='';document.getElementById('hA').onclick=()=>{i=0;sc=0;card()}}}};
document.getElementById('hY').onclick=()=>ans(true);document.getElementById('hN').onclick=()=>ans(false)};card()}}
(function(){const L=document.getElementById('pts');if(!L)return;const li=[...L.children],P=document.getElementById('ptp'),f=[1,2,3,4].map(i=>document.getElementById('pf'+i));let s=0,F=[0,0,0,0];
const add=a=>{a.forEach((n,i)=>F[i]+=n);f.forEach((e,i)=>e.textContent=F[i])};
function step(){if(typeof hm!=='undefined'&&hm.hidden){setTimeout(step,800);return}
if(s>=li.length){setTimeout(()=>{li.forEach(l=>l.className='');F=[0,0,0,0];add([0,0,0,0]);P.style.width='0%';s=0;setTimeout(step,500)},2400);return}
li.forEach((l,i)=>l.className=i<s?'dn':i===s?'on':'');P.style.width=(s/li.length*100+8)+'%';
setTimeout(()=>{li[s].className='dn';if(s===2)add([0,0,2,3]);if(s===3)add([1,2,0,0]);s++;P.style.width=(s/li.length*100)+'%';setTimeout(step,500)},1500)}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){li.forEach(l=>l.className='dn');F=[1,2,2,3];add([0,0,0,0]);P.style.width='100%'}else step()})();
