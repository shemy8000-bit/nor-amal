/* Noor engine: Whisper log-mel + CTC scoring for the HisnLabs tajweed-v2 model. Works in browser and node. */
(function(root){
const MEL=[[1, [0.02486259]], [1, [0.00199082, 0.02287177]], [2, [0.00398164, 0.02088095]], [3, [0.00597247, 0.01889013]], [4, [0.00796329, 0.01689931]], [5, [0.00995411, 0.01490848]], [6, [0.01194493, 0.01291766]], [7, [0.01393575, 0.01092684]], [8, [0.01592658, 0.00893602]], [9, [0.0179174, 0.0069452]], [10, [0.01990822, 0.00495438]], [11, [0.02189904, 0.00296355]], [12, [0.02388986, 0.00097273]], [13, [0.02588069]], [14, [0.02583533]], [14, [0.00101809, 0.0238445]], [15, [0.00300891, 0.02185368]], [16, [0.00499973, 0.01986286]], [17, [0.00699056, 0.01787204]], [18, [0.00898138, 0.01588122]], [19, [0.0109722, 0.01389039]], [20, [0.01296302, 0.01189957]], [21, [0.01495384, 0.00990875]], [22, [0.01694467, 0.00791793]], [23, [0.01893549, 0.00592711]], [24, [0.02087401, 0.00404043]], [25, [0.02211422, 0.00331861]], [26, [0.02173672, 0.00361097]], [27, [0.0204977, 0.00476219]], [28, [0.01848666, 0.00659262]], [29, [0.01585604, 0.00896277]], [30, [0.01273877, 0.01175133]], [31, [0.00925037, 0.01485314]], [32, [0.00549084, 0.01817747, 0.00281555]], [33, [0.00154637, 0.01632952, 0.00742019]], [35, [0.01118105, 0.01201886]], [36, [0.00606535, 0.01656128, 0.00436088]], [37, [0.0010298, 0.01277054, 0.00970719]], [39, [0.0069864, 0.0148543, 0.00439122]], [40, [0.00141805, 0.01148692, 0.01008974, 0.00040022]], [42, [0.00541111, 0.01473557, 0.00651819]], [44, [0.00827841, 0.01227756, 0.00396781]], [45, [0.00218781, 0.01018448, 0.00998188, 0.00228649]], [47, [0.00386943, 0.01127489, 0.00846622, 0.00133977]], [49, [0.00482029, 0.01167825, 0.00760868, 0.0010091]], [51, [0.00515696, 0.0115079, 0.00730182, 0.00119017]], [53, [0.0049821, 0.0108635, 0.00745119, 0.00179138]], [55, [0.00438592, 0.00983249, 0.00797396, 0.00273259]], [57, [0.00344745, 0.00849135, 0.00879769, 0.00394383]], [59, [0.00223576, 0.00690675, 0.00985924, 0.00536424, 0.00086923]], [61, [0.000811, 0.00513665, 0.0094623, 0.00694108, 0.0027784]], [64, [0.0032312, 0.00723705, 0.00862883, 0.00477391, 0.00091899]], [66, [0.00123364, 0.00494332, 0.00865301, 0.0068185, 0.00324858]], [69, [0.00261644, 0.00605185, 0.00888047, 0.00557448, 0.00226849]], [71, [0.00028637, 0.0034678, 0.00664923, 0.00787146, 0.0048099, 0.00174833]], [74, [0.00092459, 0.00387081, 0.00681703, 0.00728334, 0.00444812, 0.0016129]], [77, [0.00117033, 0.00389873, 0.00662713, 0.00704732, 0.00442171, 0.00179611]], [80, [0.0010893, 0.00361598, 0.00614267, 0.00710294, 0.00467145, 0.00223996]], [83, [0.00073923, 0.00307911, 0.00541899, 0.00739719, 0.00514546, 0.00289374, 0.00064202]], [86, [0.00017069, 0.00233757, 0.00450446, 0.00667135, 0.00579848, 0.00371323, 0.00162798]], [90, [0.00143453, 0.00344122, 0.0054479, 0.00659109, 0.00466001, 0.00272893, 0.00079785]], [93, [0.0004075, 0.00226583, 0.00412416, 0.00598248, 0.00570082, 0.00391251, 0.0021242, 0.00033589]], [97, [0.00100991, 0.00273085, 0.00445178, 0.00617272, 0.00515091, 0.00349481, 0.00183871, 0.00018261]], [101, [0.00129437, 0.00288807, 0.00448178, 0.00607548, 0.00488666, 0.003353, 0.00181934, 0.00028568]], [105, [0.00131314, 0.00278902, 0.00426489, 0.00574077, 0.00485998, 0.00343971, 0.00201943, 0.00059916]], [109, [0.00111217, 0.00247893, 0.00384569, 0.00521246, 0.00502864, 0.00371337, 0.0023981, 0.00108283]], [113, [0.00073175, 0.00199747, 0.00326318, 0.0045289, 0.00535569, 0.00413766, 0.00291963, 0.0017016, 0.00048358]], [117, [0.00020714, 0.00137928, 0.00255141, 0.00372355, 0.00489569, 0.00468089, 0.00355292, 0.00242494, 0.00129697, 0.00016899]], [122, [0.00065453, 0.00174001, 0.00282548, 0.00391096, 0.00499644, 0.00427098, 0.0032264, 0.00218181, 0.00113723, 9.265e-05]], [127, [0.00085463, 0.00185985, 0.00286508, 0.00387031, 0.00487553, 0.00408314, 0.00311578, 0.00214843, 0.00118108, 0.00021372]], [132, [0.00084834, 0.00177925, 0.00271016, 0.00364107, 0.00457197, 0.00407973, 0.00318389, 0.00228806, 0.00139222, 0.00049639]], [137, [0.00067162, 0.0015337, 0.00239579, 0.00325787, 0.00411996, 0.00422773, 0.00339812, 0.00256852, 0.00173891, 0.00090931, 7.97e-05]], [142, [0.00035598, 0.00115433, 0.00195268, 0.00275102, 0.00354937, 0.00434772, 0.00372996, 0.00296169, 0.00219342, 0.00142515, 0.00065688]], [148, [0.00066829, 0.00140762, 0.00214694, 0.00288627, 0.00362559, 0.00415458, 0.00344311, 0.00273164, 0.00202017, 0.0013087, 0.00059723]], [153, [9.927e-05, 0.00078393, 0.00146859, 0.00215326, 0.00283792, 0.00352259, 0.00399152, 0.00333265, 0.00267378, 0.00201491, 0.00135604, 0.00069717, 3.83e-05]], [159, [0.00010181, 0.00073586, 0.0013699, 0.00200395, 0.00263799, 0.00327204, 0.00390609, 0.00336826, 0.0027581, 0.00214794, 0.00153778, 0.00092763, 0.00031747]], [166, [0.00055304, 0.00114021, 0.00172738, 0.00231454, 0.00290171, 0.00348888, 0.00352334, 0.00295829, 0.00239325, 0.0018282, 0.00126315, 0.0006981, 0.00013306]], [172, [0.00026084, 0.0008046, 0.00134836, 0.00189211, 0.00243587, 0.00297963, 0.00352339, 0.00325138, 0.00272811, 0.00220484, 0.00168156, 0.00115829, 0.00063502, 0.00011175]], [179, [0.00038498, 0.00088854, 0.0013921, 0.00189565, 0.00239921, 0.00290277, 0.00340633, 0.00313276, 0.00264818, 0.00216359, 0.00167901, 0.00119442, 0.00070984, 0.00022525]], [186, [0.00036674, 0.00083307, 0.0012994, 0.00176573, 0.00223205, 0.00269838, 0.00316471, 0.00314131, 0.00269255, 0.0022438, 0.00179504, 0.00134628, 0.00089752, 0.00044876]]];
const PH=["ء", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي", "ا", "ۦ", "ۥ", "َ", "ُ", "ِ", "۪", "ـ", "ٲ", "ڇ", "ں", "۾", "ۜ", "ؙ"];
const NFFT=400,HOP=160,NB=201;
const WIN=new Float32Array(NFFT);for(let i=0;i<NFFT;i++)WIN[i]=0.5-0.5*Math.cos(2*Math.PI*i/NFFT);
const COS=new Float32Array(NB*NFFT),SIN=new Float32Array(NB*NFFT);
for(let k=0;k<NB;k++)for(let n=0;n<NFFT;n++){const a=2*Math.PI*k*n/NFFT;COS[k*NFFT+n]=Math.cos(a);SIN[k*NFFT+n]=Math.sin(a)}
function logMel(x){/* x Float32Array 16k mono -> {data Float32Array [80*F], frames F} */
 const pad=NFFT/2,L=x.length+2*pad,y=new Float32Array(L);
 for(let i=0;i<L;i++){let j=i-pad;if(j<0)j=-j;if(j>=x.length)j=2*(x.length-1)-j;y[i]=x[Math.max(0,Math.min(x.length-1,j))]}
 let F=1+Math.floor((L-NFFT)/HOP)-1;/* drop last frame */
 F=Math.min(3000,Math.floor(F/2)*2);
 const out=new Float32Array(80*F),fr=new Float32Array(NFFT),pw=new Float32Array(NB);let mx=-1e9;
 for(let t=0;t<F;t++){const o=t*HOP;for(let n=0;n<NFFT;n++)fr[n]=y[o+n]*WIN[n];
  for(let k=0;k<NB;k++){let re=0,im=0;const b=k*NFFT;for(let n=0;n<NFFT;n++){re+=fr[n]*COS[b+n];im-=fr[n]*SIN[b+n]}pw[k]=re*re+im*im}
  for(let m=0;m<80;m++){const[s,v]=MEL[m];let acc=0;for(let j=0;j<v.length;j++)acc+=v[j]*pw[s+j];const l=Math.log10(Math.max(acc,1e-10));out[m*F+t]=l;if(l>mx)mx=l}}
 for(let i=0;i<out.length;i++)out[i]=(Math.max(out[i],mx-8)+4)/4;
 return{data:out,frames:F}}
const LEAD=6400;
function prep(x){const y=new Float32Array(x.length+2*LEAD);y.set(x,LEAD);return y}
async function run(ort,sess,x){const m=logMel(prep(x));
 const r=await sess.run({mel:new ort.Tensor('float32',m.data,[1,80,m.frames]),riwaya:new ort.Tensor('int64',BigInt64Array.from([0n]),[1])});
 const o=r.logprobs;const T=o.dims[1],C=o.dims[2];return{lp:o.data,T,C}}
function lse(a,b){if(a===-Infinity)return b;if(b===-Infinity)return a;return a>b?a+Math.log1p(Math.exp(b-a)):b+Math.log1p(Math.exp(a-b))}
function ctc(L,seq){const{lp,T,C}=L;const ids=[...seq].map(c=>PH.indexOf(c)+1);if(ids.some(i=>i<=0))return -Infinity;
 const ext=[0];ids.forEach(i=>ext.push(i,0));const S=ext.length;let a=new Float64Array(S).fill(-Infinity);a[0]=lp[0*C+ext[0]];a[1]=lp[0*C+ext[1]];
 for(let t=1;t<T;t++){const b=new Float64Array(S).fill(-Infinity);for(let s=0;s<S;s++){let v=a[s];if(s>0)v=lse(v,a[s-1]);if(s>1&&ext[s]!==0&&ext[s]!==ext[s-2])v=lse(v,a[s-2]);b[s]=v+lp[t*C+ext[s]]}a=b}
 return lse(a[S-1],a[S-2])}
function greedy(L){const{lp,T,C}=L;let out='',prev=0;for(let t=0;t<T;t++){let bi=0,bv=-Infinity;for(let c=0;c<C;c++){const v=lp[t*C+c];if(v>bv){bv=v;bi=c}}if(bi!==prev&&bi!==0)out+=PH[bi-1];prev=bi}return out}
const V=['َ','ُ','ِ'];
const SIM={'ث':'تسف','ت':'طث','س':'صث','ص':'س','ذ':'زد','ز':'ذ','د':'ض','ض':'د','ط':'ت','ظ':'ذ','ح':'ه','ه':'ح','ق':'ك','ك':'ق','ع':'ء','ء':'ع','ش':'س','ف':'ث'};
/* letters we forgive because the model (or laptop mics) confuse them: target -> accepted */
const FORGIVE={'ث':'فست','ذ':'زد','ظ':'زذض'};
const LETTER_MARGIN=5,LETTER_OK=8;
const MARK=/[ً-ْٰ]/;
function clusters(w){const o=[];for(const c of w){if(MARK.test(c)&&o.length)o[o.length-1]+=c;else o.push(c)}return o}
const BASE={'أ':'ء','إ':'ء','ؤ':'ء','ئ':'ء','ء':'ء','ة':'ت','ى':'ا','ٱ':''};
/* text -> phonetic units, each tied to (word w, cluster c). fixed units are not varied. */
function unitsOf(text){const U=[];text.trim().split(/\s+/).forEach((word,w)=>{clusters(word.replace(/[^ء-ْٰٱ]/g,'')).forEach((cl,c)=>{
  let b=cl[0];const m=cl.slice(1);if(b==='آ'){U.push({l:'ء',v:'َ',w,c,fixed:false});U.push({l:'ا',v:'',w,c,fixed:true});return}
  b=b in BASE?BASE[b]:b;if(!b||PH.indexOf(b)<0)return;
  let v='';if(m.includes('َ')||m.includes('ً'))v='َ';else if(m.includes('ُ')||m.includes('ٌ'))v='ُ';else if(m.includes('ِ')||m.includes('ٍ'))v='ِ';
  if(m.includes('ّ'))U.push({l:b,v:'',w,c,fixed:true});
  U.push({l:b,v,w,c,fixed:!v});
  if(/[ًٌٍ]/.test(m))U.push({l:'ن',v:'',w,c,fixed:true});
  if(m.includes('ٰ'))U.push({l:'ا',v:'',w,c,fixed:true})})});
 /* a long alif/waw/ya with no vowel after a vowelled letter is a madd: keep it as written */
 return U}
const joinU=U=>U.map(x=>x.l+x.v).join('');
function units(w){return unitsOf(w)}
function sc(L,s){let v=ctc(L,s);if(s.endsWith('َ'))v=Math.max(v,ctc(L,s+'ا'));
 const last=s.slice(-1);if(V.includes(last))v=Math.max(v,ctc(L,s.slice(0,-1))-1.5);return v}
function judge(L,text){const U=unitsOf(text);const n=U.length;const target=joinU(U);
 const cache=new Map();const S=s=>{if(!cache.has(s))cache.set(s,sc(L,s));return cache.get(s)};
 const free=U.map((u,i)=>u.fixed?-1:i).filter(i=>i>=0);
 let best=U.map(x=>({...x}));
 if(free.length<=6){let bs=-Infinity,bc=null;const N=Math.pow(3,free.length);for(let k=0;k<N;k++){let q=k;const t=U.map(x=>({...x}));free.forEach(i=>{t[i].v=V[q%3];q=Math.floor(q/3)});const v=S(joinU(t));if(v>bs){bs=v;bc=t}}best=bc}
 else{for(let pass=0;pass<2;pass++)for(const i of free){let bv=-Infinity,bvv=best[i].v;for(const v of V){best[i].v=v;const s=S(joinU(best));if(s>bv){bv=s;bvv=v}}best[i].v=bvv}}
 const heard=best.map(x=>({...x}));
 for(const i of free){let cur=S(joinU(heard));for(const r of (SIM[U[i].l]||'')){const t=heard.map(x=>({...x}));t[i].l=r;const v=S(joinU(t));if(v>cur+LETTER_MARGIN){cur=v;heard[i].l=r}}}
 const hs=S(joinU(heard)),ts=S(target);
 const bad=[];U.forEach((u,i)=>{const h=heard[i];const lOk=h.l===u.l||(FORGIVE[u.l]||'').includes(h.l);const vOk=h.v===u.v;if(!lOk||!vOk)bad.push({i,w:u.w,c:u.c,letter:!lOk,vowel:!vOk,want:u,heard:h})});
 /* harakat are judged strictly; a letter is only called wrong when the model is very sure */
 const vowelBad=bad.some(x=>x.vowel);
 const ok=!bad.length||ts>=hs-2||(!vowelBad&&ts>=hs-LETTER_OK);
 return{ok,bad:ok?[]:bad,heard:joinU(heard),target,margin:hs-ts,greedy:greedy(L)}}
const api={logMel,run,ctc,greedy,judge,units,unitsOf,clusters,PH};
if(typeof module!=='undefined')module.exports=api;else root.Noor=api;
})(this);
