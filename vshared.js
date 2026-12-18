/* Shared code for vandernoth.com/study and vandernoth.com/ai: login, loading screen, V AI (Gemini). */
(function(){
'use strict';
const FB='https://mrvandernothdatawebsite-default-rtdb.firebaseio.com';
const GEM_FB={apiKey:"AIzaSyD1TCAIDpP-Pd1ijCOp-4AQTfV-nYz1lz0",authDomain:"mrvandernothdatawebsite.firebaseapp.com",databaseURL:FB,projectId:"mrvandernothdatawebsite",storageBucket:"mrvandernothdatawebsite.firebasestorage.app",messagingSenderId:"635502950777",appId:"1:635502950777:web:e13ea454d1661abfe917a8",measurementId:"G-YYXLQGG4ED"};
const GEM_CDN='https://www.gstatic.com/firebasejs/12.5.0';
const GEM_MODELS=['gemini-3.5-flash-lite','gemini-3.8-flash','gemini-2.5-flash-lite'];
const ROSTER={
 "yonatan-adaki":{name:"Yonatan Adaki",hash:"e5c573043100a05fb5a6ce755d1d2de4846330307b2a55e747d794c976d91057",period:3},
 "alyssa-ayub":{name:"Alyssa Ayub",hash:"f30178a2be8ab2d5a8fd1c762951c30ad85a6c1b1bcf9b4890c9eb19e57a4de8",period:3},
 "kent-bianco":{name:"Kent Bianco",hash:"79c85b0d94fa05af5dce0d697eb3e63158a6980c7eea8d8488dd773f838c80ce",period:3},
 "akia-bryan":{name:"Akia Bryan",hash:"4d087f0c5aa2bc77a430d5efb09887880562dd27c5f26e0bcd8ca33bf6f9f7d4",period:3},
 "phoenix-callway":{name:"Phoenix Callway",hash:"844ae2dacef404cdfc9ac138cd2b9ff2a431f30651a011aa380ac13cf693046b",period:3},
 "joseph-demarco":{name:"Joseph DeMarco",hash:"05fac2348b7956551e127b4b7134981e0c84d0294b15b5af378aca04ba32396c",period:3},
 "kiera-florio":{name:"Kiera Florio",hash:"9cef91bc43c25a8ead651ee603760dd741260c85637cb907852f0b89ec648739",period:3},
 "william-gallagher":{name:"William Gallagher",hash:"e1a3d4b9f30ff82bee26f15cfc12d3efc7e4654d96a74cf040e6d5e159f55cc3",period:3},
 "gianluca-gesmundo":{name:"Gianluca Gesmundo",hash:"7961b0f04e9cccf1344fa3386703f9999f405236c16f62e7f017f8be85c1b5f9",period:3},
 "ashley-gigila":{name:"Ashley Gigila",hash:"e2f8984114228d4de35be3e0af9a5e7b337e16a45abb63f1bfc98ae24757d168",period:3},
 "emily-quevara-cruz":{name:"Emily Guevara Cruz",hash:"edeb7ce798f1d88cafed87a962380a708b52043accb4d9fed0da3f43f15b214f",period:3},
 "zoey-jung":{name:"Zoey Jung",hash:"b7d544d8d3a3a9d40bfc440bc5b407f9714d78a2bf9f25b5afc7fa1dd398114a",period:3},
 "taylor-lawrence":{name:"Taylor Lawrence",hash:"8adf8cfdfc433b7e44cd43d2ab461ec7fe757d000a119eebe7e94a5d553f397d",period:3},
 "jackson-liskow":{name:"Jackson Liskow",hash:"0c89d594b7abe4c5df1ab219cdee00448cc73d5ca115b8c6726e552b7b14265d",period:3},
 "christopher-lucero-sarceno":{name:"Christopher Lucero Sarceno",hash:"438d41422a1abaf148877cc5a9b51eb0cba24ffa380bdeab4eeecab94e19da9c",period:3},
 "caitlin-maggiore":{name:"Caitlin Maggiore",hash:"7ed7e7eb29e9bad511fbd1333b49292cefa1f734bf10b9ff3c2245caaf532095",period:3},
 "sarah-pensamiento-bratti":{name:"Sarah Pensamiento Bratti",hash:"946bba97725342612885ece269e4d9626a59d85f63da769b3cf00f85f872441b",period:3},
 "diego-quirogas-escobar":{name:"Diego Quirogas Escobar",hash:"c60aaa84e734c247f19aaf54403b49012111bfda1200580adeca1c699acd1bcd",period:3},
 "juliana-reciniello":{name:"Juliana Reciniello",hash:"6c5d0902d612de8d23ea3532977d9b418d06d910cd234035a3f1f2045c380e9f",period:3},
 "jolie-roman":{name:"Jolie Roman",hash:"a759228cb223ea5292c26f455977d1a68681a9af26fc1b31b3a46c3a109f2911",period:3},
 "tiffany-show":{name:"Tiffany Show",hash:"2b786d0c021ead586683b28f9423559193cf52f6d239cc11d54125d3ecd2c9ee",period:3},
 "rebecca-station":{name:"Rebecca Station",hash:"1852ca038ac2a22a68cc8c69b1a123a5460a0bd580acc6719e4bacf72f86ebed",period:3},
 "hunter-allstadt":{name:"Hunter Allstadt",hash:"569d7bf9a2ba0418ad5b45f4541d9e6c29fced7af4feb61d60ba6ef252b0a203",period:4},
 "carter-baravarian":{name:"Carter Baravarian",hash:"75ec79da9e6f2cabe9b3671e48e88b492a5a80210129ec5bb1a2f4689f028cd6",period:4},
 "finn-borg":{name:"Finn Borg",hash:"772aedd82f93665089d91ba93e89dd7cd80ad80bd009b1c30ee290a16f13d8f5",period:4},
 "jenna-brenseke":{name:"Jenna Brenseke",hash:"0716cd29783574f70096a1c007fad73b29c93ea231e952fb2a7147bc6e5cb419",period:4},
 "emma-buckely":{name:"Emma Buckley",hash:"634d8fa979057633a57bade134131a020373b6b88392537f65ef4968f75a84c9",period:4},
 "samuel-davis":{name:"Samuel Davis",hash:"704664c8b2d1a56a189d5448c5223198c3e6515ccbb73437c2019ac2f7772678",period:4},
 "betty-driscoll":{name:"Betty Driscoll",hash:"880718017df3173b1fb9cb60a23ec924e398fe83c442f1b9a4ea62f26d01f6cb",period:4},
 "hansel-fuentess-murillo":{name:"Hansel Fuentes Murillo",hash:"687de79974c64f398fda063ab1a60d80e7606998da13c3b7526c15b9129f1d6f",period:4},
 "elizabeth-ho":{name:"Elizabeth Ho",hash:"efb244782032059b3f0e261b899457f8269edcd4400e1e440e2f0b57c41e2551",period:4},
 "savannah-hardy":{name:"Savannah Hardy",hash:"b0a08903fd4a5c85f800aa6770f863cc287657d9d9f2ea786d3171efe863e889",period:4},
 "ella-negreira":{name:"Ella Negreira",hash:"7dd7f088d5d526447205012b71e2259990929df8f9c35494284cf0d532930787",period:4},
 "frank-ofrias":{name:"Frank Ofrias",hash:"8469ef2043d798a02076a08b27d42b183d3fa94a73a7f0ac33e72cba3b8aacf1",period:4},
 "ava-oliviera":{name:"Ava Oliviera",hash:"3d7bb920cbd948f9c1ddea0afc0c3dcbf1070bf931b9548fbb66e3826c59425a",period:4},
 "sean-reinhardt":{name:"Sean Reinhardt",hash:"d771f058808b1e9484c78c5d068b17bc6a97e74eb65bd48c26aa3c662cc75e33",period:4},
 "anthony-repetti":{name:"Anthony Repetti",hash:"8ea2b7fcd6539caff76d35d32925b46f23d59957106fb7205bbe6d08e184b1c0",period:4},
 "macky-robert":{name:"Macky Robert",hash:"08e390021faba6b98b14d59053d373818210cb0c92c94e2fb6540f1899f0ff32",period:4},
 "madison-roseto":{name:"Madison Roseto",hash:"d3776a128a2f0957b450110b6d03bdb20401866f44105c49b3738616778c86a3",period:4},
 "sakina-shazad":{name:"Sakina Shazad",hash:"0a3538e1a4eec39f6512757961401a261ce19e99d9977e484929eb395ceee695",period:4},
 "kaia-trombetta":{name:"Kaia Trombetta",hash:"3c29add10587beb35bea98073813e9be375ff0973fb22d432a0e75be3cffdc1c",period:4},
 "liam-vivas-colman":{name:"Liam Vivas-Colman",hash:"ddea11e773f1b40fe677c81dda5967736fe1a2b3b282a8b5d4abb82e47e671e8",period:4},
 "brynn-winters":{name:"Brynn Winters",hash:"792d37af4d204665b5da8c17a69485a1d2319fb9ea409e6687fe8a441adb9ca2",period:4},
 "kyla-ashcroff":{name:"Kyla Ashcroff",hash:"0c68c6290f08db92020ea79e1a0132173c2aadcd4626a8fa80c5081146f33267",period:6},
 "luke-caviedes":{name:"Luke Caviedes",hash:"5791cbaaf39799f1dd5d6289f547e5b30db278a83655b4c07766604f312190f9",period:6},
 "christopher-clarke":{name:"Christopher Clarke",hash:"61883243ac88886c20e8a38d7b4db17e0cfcb3b37c8cc4cd7eb917bd16368bda",period:6},
 "jeremy-cruz":{name:"Jeremy Cruz",hash:"8c2d7cc9335b1bad1dab58a253d9a0f173cd03007c41c4903ac9224cd0277082",period:6},
 "saika-dalusma":{name:"Saika Dalusma",hash:"ba2d5afa383850e56924b21e1b78165128dbd1677a959fda451120c8bc0d032f",period:6},
 "juliana-dos-santos":{name:"Juliana Dos Santos",hash:"ce150a2f4d1cf3cf51c1fd76a0303a607294ed59f863522ef0f80394257cedc2",period:6},
 "aaron-edwards":{name:"Aaron Edwards",hash:"d524aeb38eaf82c2896aa5fbbb8e26e82fe27cdff6d6ea5b7d701763c762c532",period:6},
 "melanie-fardette":{name:"Melanie Fardette",hash:"5316a0fbc457a22638560a968c8e885872d0f685cf8cf73b25bc67e3b7c8b0f9",period:6},
 "joshua-flores-padilla":{name:"Joshua Flores Padilla",hash:"6e7ff55e458cab77a91df84b1a207e05fe9c6ed4644dac3ba56b0a2717629e49",period:6},
 "melany-guevara-cruz":{name:"Melany Guevara Cruz",hash:"8b7112425f45ac09a92b097b255e9786fdd80be8514fa14f9a68eb619daf5dca",period:6},
 "colton-hughes":{name:"Colton Hughes",hash:"bfdc579392ea0fd717d6e2dd13ca2dfbf08b422d6b7c3f2eaccd842cf62a48ea",period:6},
 "leo-johnson":{name:"Leo Johnson",hash:"a1797ba155f0200e65f270cccef09d08671b5066ae66299d0026b823cb7ddc11",period:6},
 "francesca-lanzetta":{name:"Francesca Lanzetta",hash:"cace69a0c6cbe344f425e53e6ccf9ffeb2817247f027ed092827c47276c90caa",period:6},
 "isabelle-minkoff":{name:"Isabelle Minkoff",hash:"e4ef80075136af4bf4e0e97cb26c5f0a2cfe6198bfc943b822e6ddeb5557f7e3",period:6},
 "jack-mitola":{name:"Jack Mitola",hash:"c92cccd5f5b05145c3dc7bd6a1ebcf1cc95a0cd8a5c4e091c6946ecc4b182717",period:6},
 "isabella-molina-narvaes":{name:"Isabella Molina-Narvaes",hash:"d7daf06893506a015c6d94a29eb6ccf5b78fb0c2e7e4a86fc0554cdee5c586a5",period:6},
 "grace-park":{name:"Grace Park",hash:"49d9b751e4376b4534699a132fad68234a33b20ce9cd626e2558ea5648907811",period:6},
 "jacqueline-paz":{name:"Jacqueline Paz",hash:"00b06f9ac6ab6ad24ebcaa004db8eed423af11d2695e0718f3439a7b4a78a6ff",period:6},
 "damian-peranio":{name:"Damian Peranio",hash:"79e7f989aa0e5c393e35cf09094c2050cea8a3dfaae459944f0fb0341d9a741e",period:6},
 "juila-petrone":{name:"Julia Petrone",hash:"087f5e02328500d9e99543a520dc076335e2f7de3b86d09cdd8c1c1abd9bf8cf",period:6},
 "alessandro-ponce-martinez":{name:"Alessandro Ponce Martinez",hash:"e6474277d86ad6bbe5d55fff41e0c0b78f2deb8e3c2bc363e81faac234f40af1",period:6},
 "declan-rennard":{name:"Declan Rennard",hash:"d3ec2defd9e6032e2bc289e1d7d8d6f7bc941bc50bd4306943ff311aad67ea16",period:6},
 "jace-rowe":{name:"Jace Rowe",hash:"b11d6f67718d49f32986e83e4b440368edc5a06af86a8a7c2163345a9471bdf5",period:6},
 "danie-schnipper":{name:"Danie Schnipper",hash:"c5dc103c23001c560544f8a3cd240c5e2802bb432baeaac4a6497363aff967b7",period:6},
 "khadija-alvi":{name:"Khadija Alvi",hash:"e11f8c5b4f0edb213995043c1257e1c6fb1356d00bea05394a3cfc4feea3dfb9",period:8},
 "elizabeth-arana":{name:"Elizabeth Arana",hash:"2ae894b62dae5337ebefae6ac820631edbdeb40b3ae590e194d24b82c159d356",period:8},
 "makayla-bickoff":{name:"Makayla Bickoff",hash:"a4ea768229383cd387d3c844d15f8d11502d21b316ad55ed8411ad15e3ccb7bf",period:8},
 "adam-campos":{name:"Adam Campos",hash:"cb71c76770434f4f1f42bca9e0f2bba9ad705f79aa64ca0054730c2a7028dd42",period:8},
 "ariana-campos":{name:"Ariana Campos",hash:"6f0f5835ea039b43dba0bc549f29c1d55b1146958c687d4532232e6efe4ae9c2",period:8},
 "mariah-fardette":{name:"Mariah Fardette",hash:"e406243519a3eedb20732f0e787d36abcab4ae8798e4ce2ffaacd08b80d78c9c",period:8},
 "breadan-foley":{name:"Breadan Foley",hash:"a1f7c7847ad81f310ffac4cfc0bd04b6ff26c631f79057c64de09b35ad13bff5",period:8},
 "peter-grimaldi":{name:"Peter Grimaldi",hash:"1584ade31ad9fadd2f7bd817ca14eaff1676bd036ec585e7247984e78fe76f57",period:8},
 "luca-kaminsky":{name:"Luca Kaminsky",hash:"10da42ef57ed1ed92e2fa5bc7946e2f6f88a65fc9c463b455bd585b3bfb0a27c",period:8},
 "massimo-kazandjilan":{name:"Massimo Kazandjian",hash:"ddbdfb24dcca4afeab83cfbde77871699d194a1348899ea5715208940fda9113",period:8},
 "bennett-kleczka":{name:"Bennett Kleczka",hash:"df465c6d84b011e505412129c4079b8653ac6f65bcb932b92272b2feeeb159fd",period:8},
 "giuliana-lanzetta":{name:"Giuliana Lanzetta",hash:"f8ef5a9956905cb97d0ff8ba66876c769262fedf579e75d9ff6edf35448ac601",period:8},
 "austin-mcnamara":{name:"Austin McNamara",hash:"24a50d73b1305a4b38ed57f795ec6559846703242ec019a2f84c2675ff69587e",period:8},
 "eden-peral-fieseler":{name:"Eden Peral Fieseler",hash:"24c7460753134e9206ade535307abb06983ae90b21d292fb36aade7a3461ee1a",period:8},
 "oliva-portugal":{name:"Olivia Portugal",hash:"df756ada3c7f553154b6a465a18bd0960af2773ca147fb745e8b838b3b49b2a5",period:8},
 "victoria-risani":{name:"Victoria Risani",hash:"6dbb4177ce70c2a81690b14f7a022982e59e43a326e96b7c17194c66a52dabbe",period:8},
 "giuliana-sangimino":{name:"Giuliana Sangimino",hash:"5e552b2082f5ac3baa00820971d7c2edbf413cc4c1f9ff63da47807ee30e54fa",period:8},
 "meybelin-saravia-garcia":{name:"Meybelin Saravia Garcia",hash:"c40bbc1069c09633250063f77da4c7d4ffcecb18bd8bf439d45f0f1b52210d44",period:8},
 "kendrick-scott":{name:"Kendrick Scott",hash:"408acfb8bc6ae17a40bf2553ecc6f62b2035750f566ff11553389e95cdb3dafa",period:8},
 "ethan-turner":{name:"Ethan Turner",hash:"3c0c792cd88a0662425365cdd5b160134a2e614561c3595b28d054d843543388",period:8},
 "genesis-ventura":{name:"Genesis Ventura",hash:"0f061f4c3a5ff1d555f0dbfbda4f52b819993776e62650f8ec7252485ad84560",period:8},
 "lucas-yabut":{name:"Lucas Yabut",hash:"257608c12ee97c693270c39c84b0ae6d16b8481a0eed1c53e8e7b24f864eb6e7",period:8},
 "hailey-zak":{name:"Hailey Zak",hash:"1be3be89b88da76dd8c42009cc84a52f1f936305c2ab3e7b7304ad60b77c785f",period:8},
 "mikayla-zito":{name:"Mikayla Zito",hash:"568dd823c327db814b3ecd7ce85fe9aae35be69d74fc65bb1b6761c63adf58a6",period:8}
};
const HP='c911b5e5e416b76452ff14ea016f0b923e7bfb5a89fb6e039b5abbbfcca27a90',HC='11c8b5e7177693073ff6050f8653efeb8ef1155708805b4c045fcda4606df4da';
const TBASE={'mr-v':{name:'Mr. V'},'mr-r':{name:'Mr. R'}};
const V=window.V={ROSTER,C:{cls:{},students:{},teachers:{},olock:{}},me:null};
const $=id=>document.getElementById(id);V.$=$;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));V.esc=esc;
const dk=s=>String(s).replace(/%([0-9A-F]{2})/g,(m,h)=>String.fromCharCode(parseInt(h,16)));
const ek=s=>String(s).replace(/[.$#\[\]\/%]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase().padStart(2,'0'));
V.embed=/[?&]embed=1/.test(location.search)||window.top!==window;
if(V.embed)document.addEventListener('DOMContentLoaded',()=>document.body.classList.add('embed'));
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
V.sha=sha;
/* ---------- database (read only, plus small writes) ---------- */
async function jget(path,ms){
  const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),ms||7000);
  try{const r=await fetch(FB+'/'+path+'.json',{signal:ctl.signal,cache:'no-store'});if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(t)}
}
async function jsend(method,path,body){const r=await fetch(FB+'/'+path+'.json',{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok)throw new Error('save '+r.status);return true}
V.jget=jget;V.jsend=jsend;V.ek=ek;
V.load=async function(){
  const get=async p=>{try{return await jget(p)}catch(e){return null}};
  const [cls,st,te,ol]=await Promise.all([get('cls'),get('students'),get('teachers'),get('olock')]);
  const C=V.C;C.cls=cls||{};C.students={};Object.entries(st||{}).forEach(([k,v])=>{if(v&&v.name&&v.hash)C.students[dk(k)]=v});
  C.teachers={};Object.entries(te||{}).forEach(([k,v])=>{if(v&&v.name)C.teachers[dk(k)]=v});C.olock=ol||{};
  V.loaded=!!cls;
};
V.students=()=>Object.assign({},ROSTER,V.C.students);
V.teachers=()=>{const T={};Object.keys(TBASE).forEach(id=>{const o=V.C.teachers[id]||{};T[id]={name:o.name||TBASE[id].name}});Object.entries(V.C.teachers).forEach(([id,o])=>{if(!TBASE[id])T[id]={name:o.name}});return T};
/* ---------- session (shared with the home page) ---------- */
const SKEY='mrv_sess';
V.sessSet=o=>{const j=JSON.stringify(Object.assign({t:Date.now()},o));try{localStorage.setItem(SKEY,j)}catch(e){}try{sessionStorage.setItem(SKEY,j)}catch(e){}try{document.cookie=SKEY+'='+encodeURIComponent(j)+';max-age=315360000;path=/;SameSite=Lax'}catch(e){}try{window.name='mrvsess:'+j}catch(e){}};
V.sessGet=()=>{const tries=[()=>localStorage.getItem(SKEY),()=>sessionStorage.getItem(SKEY),()=>{const m=document.cookie.match(new RegExp('(?:^|; )'+SKEY+'=([^;]*)'));return m?decodeURIComponent(m[1]):null},()=>String(window.name).indexOf('mrvsess:')===0?String(window.name).slice(8):null];for(const f of tries){try{const v=f();if(v)return JSON.parse(v)}catch(e){}}return null};
V.sessClear=()=>{try{localStorage.removeItem(SKEY);localStorage.removeItem('mrv_owner')}catch(e){}try{sessionStorage.removeItem(SKEY);sessionStorage.removeItem('mrv_owner');document.cookie='mrv_owner=;max-age=0;path=/';document.cookie=SKEY+'=;max-age=0;path=/'}catch(e){}try{if(/^mrv(sess|own)/.test(String(window.name)))window.name=''}catch(e){}};
V.blocked=id=>{const o=(V.C.olock||{})[id];return !!(o&&o.login)};
V.restore=function(){
  V.me=null;
  try{if(localStorage.getItem('mrv_owner')==='1'||/(?:^|; )mrv_owner=1/.test(document.cookie)||String(window.name).indexOf('mrvown:1')===0||sessionStorage.getItem('mrv_owner')==='1')V.me={role:'owner',id:'owner',name:'Mr. V (owner)'}}catch(e){}
  if(!V.me){const s=V.sessGet();if(s){
    if(s.role==='teacher'&&V.teachers()[s.id])V.me={role:'teacher',id:s.id,name:V.teachers()[s.id].name};
    else if(s.role==='student'&&V.students()[s.id]&&!V.blocked(s.id))V.me={role:'student',id:s.id,name:V.students()[s.id].name};
  }}
  return V.me;
};
V.isT=()=>!!V.me&&(V.me.role==='teacher'||V.me.role==='owner');
V.first=()=>V.me?String(V.me.name).replace(/^Mr\.?\s*|^Mrs\.?\s*|^Ms\.?\s*/,'').split(/\s+/)[0]:'';
V.logout=function(){V.sessClear();V.me=null;try{localStorage.removeItem('mrv_owner')}catch(e){}location.reload()};
/* ---------- loading screen: same as the home page ---------- */
V.loaderRun=function(promise,minMs){
  const L=$('loader'),Vl=$('vlogo'),fill=$('ldfill');if(!L)return Promise.resolve();
  let loaded=false;Promise.resolve(promise).catch(()=>{}).then(()=>{loaded=true});
  const t0=performance.now(),min=minMs||1200;
  const LN=['Warming up the lab…','Sharpening pencils…','Mixing the V Coins…','Charging the microscopes…','Almost there…'],TP=['New: the glass V AI with art, slides and assignments','New: the guide cursor that points and clicks for you','New: Study page with timed quizzes','New: teachers control what V AI can do'];
  const lv=$('ldver'),lt=$('ldtext');if(lv)lv.innerHTML='<b>Version 17.0</b> · The Study Glass Update<br>'+esc(TP[Math.floor(Date.now()/1500)%TP.length]);
  return new Promise(res=>{
    (function step(t){
      const el=t-t0,k=loaded&&el>min?1:Math.min(.88,el/min*.9);
      if(lt)lt.textContent=LN[Math.min(LN.length-1,Math.floor(k*LN.length))];
      Vl.style.setProperty('--p',Math.round(k*100)+'%');L.style.setProperty('--p',Math.round(k*100)+'%');
      if(k<1||el<min)requestAnimationFrame(step);
      else setTimeout(()=>{L.classList.add('exit');setTimeout(()=>{L.classList.add('off');res()},880)},160);
    })(t0);
  });
};
V.showLoader=function(ms){const L=$('loader');if(!L)return Promise.resolve();L.classList.remove('off','exit');return V.loaderRun(Promise.resolve(),ms||700)};
/* ---------- login box ---------- */
V.loginBox=function(host,onDone){
  host.innerHTML='<div class="login"><div class="box"><h2 style="margin:0 0 4px">Welcome back!</h2><p class="note" style="margin:0 0 14px">You need to log in to use this page. It is the same login as the home page.</p>'+
   '<div class="seg" id="lr"><button data-r="student" class="on">Student</button><button data-r="teacher">Teacher</button></div>'+
   '<label class="lab" for="lwho">Your name</label><input class="field" id="lsrch" placeholder="Search your name…" autocomplete="off" style="margin-bottom:8px"><select class="field" id="lwho" size="1"></select>'+
   '<div id="lstu"><label class="lab" for="lpw">Password</label><input class="field" id="lpw" type="password" autocomplete="current-password"></div>'+
   '<div id="ltea" style="display:none"><label class="lab" for="lsite">Site password</label><input class="field" id="lsite" type="password" autocomplete="off"><label class="lab" for="lconf">Classroom confirmation code</label><input class="field" id="lconf" type="password" autocomplete="off"></div>'+
   '<p class="err" id="lerr" role="alert"></p><button class="btn big" id="lgo" style="width:100%">Log in</button><p class="note" style="margin:12px 0 0">Forgot it? Ask your teacher. You can also log in from <a href="../">the home page</a>.</p></div></div>';
  let role='student';
  const fill=()=>{
    const q=($('lsrch').value||'').toLowerCase(),sel=$('lwho');
    const list=role==='student'?Object.entries(V.students()).map(([id,s])=>[id,s.name,s.period]):Object.entries(V.teachers()).map(([id,t])=>[id,t.name,0]);
    list.sort((a,b)=>a[1].localeCompare(b[1]));
    const f=list.filter(x=>x[1].toLowerCase().includes(q));
    sel.innerHTML=f.map(x=>'<option value="'+esc(x[0])+'">'+esc(x[1])+(x[2]?' (period '+x[2]+')':'')+'</option>').join('')||'<option value="">No match</option>';
  };
  const setRole=r=>{role=r;host.querySelectorAll('#lr button').forEach(b=>b.classList.toggle('on',b.dataset.r===r));$('lstu').style.display=r==='student'?'':'none';$('ltea').style.display=r==='teacher'?'':'none';fill()};
  host.querySelectorAll('#lr button').forEach(b=>b.onclick=()=>setRole(b.dataset.r));
  $('lsrch').oninput=fill;fill();
  const go=async()=>{
    const err=$('lerr');err.textContent='';const id=$('lwho').value;if(!id){err.textContent='Pick your name from the list.';return}
    $('lgo').disabled=true;
    try{
      if(!V.loaded)await V.load();
      if(V.blocked(id)){err.textContent='This account is locked by the owner.';return}
      if(role==='student'){
        const st=V.students()[id];
        if(!st||await sha(id+':'+$('lpw').value)!==st.hash){err.textContent='Wrong password. Try again.';return}
        V.sessSet({role:'student',id});
      }else{
        const a=V.C.cls.auth||{};
        if(await sha($('lsite').value)!==(a.hp||HP)){err.textContent='Wrong site password.';return}
        if(await sha(String($('lconf').value).trim())!==(a.hc||HC)){err.textContent='Wrong classroom confirmation code.';return}
        V.sessSet({role:'teacher',id});
      }
      V.restore();onDone();
    }catch(e){err.textContent='Login is not available in this browser.'}
    finally{const b=$('lgo');if(b)b.disabled=false}
  };
  $('lgo').onclick=go;host.querySelectorAll('input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter')go()}));
};
/* ---------- top bar ---------- */
V.topBar=function(host,page,other){
  host.innerHTML='<a class="mark hm" href="../" title="Back to the home page">V</a><span class="pg">'+esc(page)+'</span><span class="sp"></span>'+
   '<a class="chip sw" href="'+esc(other[1])+'">'+esc(other[0])+'</a>'+
   (V.me?'<span class="chip" title="Logged in">👤 '+esc(V.me.name)+'</span><button class="chip" id="vout">Log out</button>':'')+
   '<a class="chip hm" href="../">Home</a>';
  const o=$('vout');if(o)o.onclick=()=>{if(confirm('Log out of the website?'))V.logout()};
};
/* ---------- V AI (Gemini through Firebase AI Logic) ---------- */
const G=V.gem={AI:null,ai:null,ready:null,lastErr:'',busy:false};
G.cfg=()=>{const c=Object.assign({on:true,daily:25,dailyT:200,model:GEM_MODELS[0],site:'6Lc4LEguAAAAAEVerCBleXFGRMEjyQK3qg09SO3q',dbg:''},(V.C.cls&&V.C.cls.ai)||{});if(!c.mv&&(!c.model||/^gemini-2\.5-flash$/.test(c.model)||/^gemini-3\.8-flash$/.test(c.model)))c.model=GEM_MODELS[0];return c};
G.day=()=>new Date().toLocaleDateString('en-CA');
G.limit=()=>{const c=G.cfg();return !V.me?0:V.me.role==='owner'?9999:V.me.role==='teacher'?+c.dailyT:+c.daily};
/* teacher rules for V AI (cls.ai.rules) */
G.rules=()=>Object.assign({hints:false,noEssay:false,schoolOnly:true,noArt:false,noDeck:false,noGuide:false,noStudyAi:false,level:'',custom:''},G.cfg().rules||{});
G.rulesText=()=>{
  const r=G.rules(),t=V.isT(),o=[];
  if(r.hints&&!t)o.push('STRICT TEACHER RULE: never state the final answer to practice problems, quiz questions, tests, worksheets or graded work. Give a hint, ask a guiding question, and walk through a similar example with different numbers. If the student is still stuck after trying, give a bigger hint but still not the final answer.');
  if(r.noEssay&&!t)o.push('STRICT TEACHER RULE: never write a full essay, paragraph answer or finished homework for a student. Offer an outline, sentence starters and feedback on their own writing.');
  if(r.schoolOnly)o.push('Only help with school and learning topics; politely steer other requests back to learning.');
  if(r.level)o.push('Write at a '+r.level+' reading level.');
  if(r.custom&&String(r.custom).trim())o.push("Extra rules from Mr. V (follow them): "+String(r.custom).trim().slice(0,600));
  return o.length?' '+o.join(' '):'';
};
G.usedLocal=()=>{try{const o=JSON.parse(localStorage.getItem('mrv_aiq_'+V.me.id)||'{}');return o.d===G.day()?o.n:0}catch(e){return 0}};
G.used=async()=>{
  if(!V.me)return 0;
  if(V.me.role!=='student')return G.usedLocal();
  try{const o=await jget('wallets/'+ek(V.me.id)+'/aiq',5000);return o&&o.d===G.day()?o.n:0}catch(e){return G.usedLocal()}
};
G.bump=async()=>{
  const n=(await G.used())+1;
  if(V.me.role==='student'){try{await jsend('PUT','wallets/'+ek(V.me.id)+'/aiq',{d:G.day(),n})}catch(e){}}
  else try{localStorage.setItem('mrv_aiq_'+V.me.id,JSON.stringify({d:G.day(),n}))}catch(e){}
  return n;
};
G.init=function(){
  if(G.ready)return G.ready;
  G.ready=(async()=>{
    const c=G.cfg(),ac=!!(c.site||c.dbg);
    if(c.dbg)self.FIREBASE_APPCHECK_DEBUG_TOKEN=c.dbg;
    const [A,AI,AC]=await Promise.all([import(GEM_CDN+'/firebase-app.js'),import(GEM_CDN+'/firebase-ai.js'),ac?import(GEM_CDN+'/firebase-app-check.js'):Promise.resolve(null)]);
    const app=A.initializeApp(GEM_FB,'mrvai'+Date.now());
    if(AC)AC.initializeAppCheck(app,{provider:new AC.ReCaptchaEnterpriseProvider(c.site||'6LdPlaceholder-debug-token-in-use'),isTokenAutoRefreshEnabled:true});
    G.AI=AI;G.ai=AI.getAI(app,{backend:new AI.GoogleAIBackend(),useLimitedUseAppCheckTokens:true});
  })();
  G.ready.catch(()=>{G.ready=null});return G.ready;
};
G.clean=t=>{let s=String(t||'').slice(0,4000);s=s.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g,'[email removed]').replace(/\b(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g,'[number removed]');
  try{(V.me&&V.me.name||'').split(/\s+/).filter(x=>x.length>2).forEach(n=>{s=s.replace(new RegExp('\\b'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','gi'),'the student')})}catch(e){}return s};
G.err=e=>{const m=String(e&&e.message||e);G.lastErr=m;
  if(/overload|UNAVAILABLE|503/i.test(m))return 'V AI is very busy right now. Try again in a moment.';
  if(/NetworkError|Failed to fetch|fetch-error|Load failed/i.test(m)&&!/403|429|ACCESS_DENIED/i.test(m))return 'V AI could not reach Google (it may be busy). Try again in a moment.';
  if(/ACCESS_DENIED|Permission denied on the service|API has not been used|SERVICE_DISABLED/i.test(m))return 'AI Logic is not turned on yet for this Firebase project. Mr. V needs to turn it on in the Firebase console (AI services, AI Logic).';
  if(/app.?check|appcheck|403|permission|PERMISSION|attestation|token/i.test(m))return 'V AI is blocked by Firebase App Check. Mr. V needs to finish the App Check step on the home page (V AI box).';
  if(/429|quota|RESOURCE_EXHAUSTED|rate/i.test(m))return 'V AI is busy right now (the free limit was reached). Try again in a minute.';
  if(/404|not found|NOT_FOUND/i.test(m))return 'V AI could not find its model. Mr. V can change the model name on the home page.';
  if(/api.?not.?enabled|has not been used|AI Logic|disabled|SERVICE_DISABLED/i.test(m))return 'AI Logic is not turned on yet in the Firebase console.';
  if(/fetch|network|Failed to|import/i.test(m))return 'V AI could not connect. Check the internet.';
  return 'V AI had a problem.'};
/* history: [{role:'user'|'model',text}] ending with the new user message */
G.stream=async function(history,system,onText,opts){
  await G.init();opts=opts||{};
  const c=G.cfg(),names=[c.model].concat(GEM_MODELS.filter(x=>x!==c.model));let last;
  const h=history.slice();const msg=h.pop().text;
  const hist=[];h.forEach(m=>{const r=m.role==='user'?'user':'model';if(hist.length&&hist[hist.length-1].role===r)hist[hist.length-1].parts[0].text+='\n'+m.text;else hist.push({role:r,parts:[{text:m.text}]})});
  while(hist.length&&hist[0].role!=='user')hist.shift();
  if(hist.length&&hist[hist.length-1].role==='user')hist.pop();
  for(const name of names){
    for(const think of [1,0]){
      try{
        const generationConfig=Object.assign({temperature:.9},opts.gen||{});
        if(think&&/gemini-3/.test(name))generationConfig.thinkingConfig={thinkingLevel:'minimal'};
        const model=G.AI.getGenerativeModel(G.ai,{model:name,systemInstruction:system,generationConfig});
        const chat=model.startChat({history:hist});
        const res=await chat.sendMessageStream(G.clean(msg));let all='';
        for await(const ch of res.stream){if(opts.signal&&opts.signal.aborted)return all;all+=ch.text();onText(all)}
        if(!all.trim())throw new Error('empty answer');G.model=name;return all;
      }catch(e){last=e;const m=String(e&&e.message);
        if(think&&/gemini-3/.test(name)&&/thinking|INVALID_ARGUMENT|400/i.test(m)&&!/403|app.?check|permission/i.test(m))continue;break}
    }
    if(!/404|not found|NOT_FOUND|shut ?down|deprecat|429|503|overload|UNAVAILABLE|RESOURCE_EXHAUSTED|NetworkError|Failed to fetch|fetch-error|Load failed/i.test(String(last&&last.message)))break;
  }
  throw last;
};
/* one question, whole answer back (used for JSON) */
G.once=async function(prompt,system,json){
  await G.init();const c=G.cfg(),names=[c.model].concat(GEM_MODELS.filter(x=>x!==c.model));let last;
  for(const name of names){
    try{const gc={temperature:1};if(json)gc.responseMimeType='application/json';
      const m=G.AI.getGenerativeModel(G.ai,{model:name,systemInstruction:system||undefined,generationConfig:gc});
      const r=await m.generateContent(G.clean(prompt));return r.response.text()}
    catch(e){last=e;if(!/404|not found|NOT_FOUND|shut ?down|deprecat|429|503|overload|UNAVAILABLE|RESOURCE_EXHAUSTED|NetworkError|Failed to fetch|fetch-error|Load failed/i.test(String(e&&e.message)))break}
  }
  throw last;
};
/* markdown-lite to safe html */
V.md=function(t){
  const inl=x=>esc(x).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g,'$1<i>$2</i>').replace(/`([^`]+)`/g,'<code>$1</code>');
  const out=[];let list=null,code=false,buf=[];
  const close=()=>{if(list){out.push('</'+list+'>');list=null}};
  String(t).split('\n').forEach(line=>{
    if(/^```/.test(line)){if(code){out.push('<pre><code>'+esc(buf.join('\n'))+'</code></pre>');buf=[];code=false}else{close();code=true}return}
    if(code){buf.push(line);return}
    let m=/^\s*(?:[-*•])\s+(.*)$/.exec(line);
    if(m){if(list!=='ul'){close();out.push('<ul>');list='ul'}out.push('<li>'+inl(m[1])+'</li>');return}
    m=/^\s*\d+[.)]\s+(.*)$/.exec(line);
    if(m){if(list!=='ol'){close();out.push('<ol>');list='ol'}out.push('<li>'+inl(m[1])+'</li>');return}
    close();
    m=/^(#{1,4})\s+(.*)$/.exec(line);
    if(m){out.push('<h4>'+inl(m[2])+'</h4>');return}
    if(/^\s*(---|\*\*\*)\s*$/.test(line)){out.push('<hr>');return}
    if(line.trim())out.push('<p>'+inl(line)+'</p>');
  });
  if(code)out.push('<pre><code>'+esc(buf.join('\n'))+'</code></pre>');close();return out.join('');
};
/* teacher / owner control box for V AI, used in the pages */
V.aiControls=function(host,onSaved){
  const c=G.cfg(),r=G.rules();
  const ck=(id,on,lab)=>'<label style="display:flex;gap:10px;align-items:flex-start;font-weight:700;margin:8px 0;cursor:pointer"><input type="checkbox" id="'+id+'" style="margin-top:4px;flex:none"'+(on?' checked':'')+'><span>'+lab+'</span></label>';
  host.innerHTML='<div class="box"><h3 style="margin:0 0 6px">V AI controls</h3><p class="note" style="margin:0 0 10px">Only Mr. V, teachers and the owner can see this. It changes V AI on the home page, /ai and /study.</p>'+
   ck('vcon',c.on,'V AI is on for everyone')+
   '<div class="row" style="margin-top:6px"><div><label class="lab" for="vcd">Student answers per day</label><input class="field" id="vcd" type="number" min="1" max="500" value="'+c.daily+'" style="width:140px"></div><div><label class="lab" for="vct">Teacher answers per day</label><input class="field" id="vct" type="number" min="1" max="2000" value="'+c.dailyT+'" style="width:140px"></div></div>'+
   '<h4 style="margin:16px 0 4px">Rules for students</h4>'+
   ck('vr1',r.hints,'Hints only: never give the final answer to practice, quiz or test questions')+
   ck('vr2',r.noEssay,'Do not write full essays or finished homework')+
   ck('vr3',r.schoolOnly,'School topics only')+
   ck('vr4',r.noArt,'Turn off art and image making')+
   ck('vr5',r.noDeck,'Turn off presentation making')+
   ck('vr6',r.noGuide,'Turn off the guide cursor')+
   ck('vr9',r.noStudyAi,'Turn off the V AI helper panel on the Study page')+
   '<label class="lab" for="vr7">Reading level</label><select class="field" id="vr7" style="width:220px"><option value="">Normal</option><option value="simple, 5th grade">Simple (5th grade)</option><option value="7th grade">7th grade</option><option value="8th grade">8th grade</option></select>'+
   '<label class="lab" for="vr8">Your own rules (optional)</label><textarea class="field" id="vr8" rows="3" maxlength="600" placeholder="Example: Always ask the student what they already tried. Never help during the unit test."></textarea>'+
   '<div class="row" style="margin-top:12px"><button class="btn" id="vcsave">Save</button><span class="note" id="vcmsg"></span></div></div>';
  $('vr7').value=r.level||'';$('vr8').value=r.custom||'';
  $('vcsave').onclick=async()=>{
    const rules={hints:$('vr1').checked,noEssay:$('vr2').checked,schoolOnly:$('vr3').checked,noArt:$('vr4').checked,noDeck:$('vr5').checked,noGuide:$('vr6').checked,noStudyAi:$('vr9').checked,level:$('vr7').value,custom:$('vr8').value.trim()};
    const cfg=Object.assign({},G.cfg(),{on:$('vcon').checked,daily:Math.max(1,+$('vcd').value||25),dailyT:Math.max(1,+$("vct").value||200),mv:2,rules});
    try{await V.jsend('PUT','cls/ai',cfg);V.C.cls.ai=cfg;G.ready=null;$('vcmsg').textContent='Saved. It changed everywhere.';if(onSaved)onSaved()}catch(e){$('vcmsg').textContent='Could not save.'}
  };
};
/* ---------- creative tools: art (SVG), presentations (.pptx), assignments ---------- */
V.cleanSvg=function(t){
  const m=/<svg[\s\S]*<\/svg>/i.exec(String(t||''));if(!m)return '';
  let s=m[0].replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,'').replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi,'').replace(/(xlink:)?href\s*=\s*("(?!#)[^"]*"|'(?!#)[^']*')/gi,'');
  if(!/xmlns=/.test(s))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
  if(!/viewBox=/i.test(s))s=s.replace('<svg','<svg viewBox="0 0 800 600"');
  return s.slice(0,60000);
};
V.svgUrl=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
V.makeArt=async function(desc,style){
  const sys='You are an award-winning illustrator who draws with SVG code. Output ONLY one complete <svg> element, nothing else: no markdown fences, no explanation. Use viewBox="0 0 800 600". Make it beautiful, rich and clearly recognizable: layered shapes, smooth gradients (linearGradient/radialGradient), soft shadows, a real background, a clear focal subject, a pleasing color palette, and small details. Use only shapes, paths, gradients, filters and simple text. No scripts, no images, no external links. Keep it school appropriate.';
  const out=await G.once('Draw this: '+desc+'\nStyle: '+(style||'colorful modern flat illustration with soft gradients'),sys,false);
  const svg=V.cleanSvg(out);if(!svg)throw new Error('The drawing did not come out. Try again.');return svg;
};
V.svgToPng=function(svg,name){
  const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=1600;c.height=1200;const x=c.getContext('2d');x.drawImage(img,0,0,1600,1200);c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(name||'v-ai-art')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')};img.src=V.svgUrl(svg);
};
V.jsonOf=t=>{let s=String(t||'').trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim();const a=s.search(/[\[{]/);if(a>0)s=s.slice(a);const b=Math.max(s.lastIndexOf('}'),s.lastIndexOf(']'));if(b>0)s=s.slice(0,b+1);return JSON.parse(s)};
V.makeDeck=async function(topic,n,aud){
  n=Math.max(3,Math.min(14,+n||7));
  const sys='You make excellent classroom presentations. Return ONLY JSON: {"title":string,"subtitle":string,"slides":[{"title":string,"bullets":[string,string,string],"notes":string,"image":string}]} with exactly '+n+' slides after the title slide. Each slide has 3 to 4 short, clear bullets (max 14 words each), speaker notes of 1 to 2 sentences, and "image" is a short idea for a picture. Include a vocabulary or key idea slide and a final check-your-understanding slide. Facts must be correct and age appropriate.';
  const out=await G.once('Topic: '+topic+'\nAudience: '+(aud||'7th grade students'),sys,true);
  const d=V.jsonOf(out);if(!d||!Array.isArray(d.slides)||!d.slides.length)throw new Error('The slides did not come out. Try again.');
  d.slides=d.slides.slice(0,n+2).map(x=>({title:String(x.title||'').slice(0,90),bullets:(x.bullets||[]).slice(0,5).map(b=>String(b).slice(0,160)),notes:String(x.notes||'').slice(0,400),image:String(x.image||'').slice(0,120)}));
  d.title=String(d.title||topic).slice(0,90);d.subtitle=String(d.subtitle||'').slice(0,120);return d;
};
V.loadScript=u=>new Promise((res,rej)=>{if(document.querySelector('script[data-u="'+u+'"]'))return res();const s=document.createElement('script');s.src=u;s.dataset.u=u;s.onload=res;s.onerror=()=>rej(new Error('Could not load the PowerPoint maker.'));document.head.appendChild(s)});
V.downloadDeck=async function(d){
  await V.loadScript('https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js');
  const P=new window.PptxGenJS();P.layout='LAYOUT_16x9';
  const cols=['2563EB','7C3AED','0891B2','059669','D97706'];
  let s=P.addSlide();s.background={color:'0F172A'};
  s.addShape(P.ShapeType.rect,{x:0,y:0,w:.35,h:5.625,fill:{color:'2563EB'}});
  s.addText(d.title,{x:.9,y:1.6,w:8.4,h:1.4,fontSize:40,bold:true,color:'FFFFFF',fontFace:'Calibri'});
  s.addText(d.subtitle||'',{x:.9,y:3.1,w:8.4,h:.8,fontSize:20,color:'93C5FD',fontFace:'Calibri'});
  s.addText('Made with V AI · vandernoth.com',{x:.9,y:4.8,w:8,h:.4,fontSize:12,color:'64748B'});
  d.slides.forEach((x,i)=>{
    const c=cols[i%cols.length];s=P.addSlide();s.background={color:'F8FAFF'};
    s.addShape(P.ShapeType.rect,{x:0,y:0,w:10,h:1.1,fill:{color:c}});
    s.addText(x.title,{x:.5,y:.12,w:9,h:.86,fontSize:30,bold:true,color:'FFFFFF',fontFace:'Calibri',valign:'middle'});
    s.addText(x.bullets.map(b=>({text:b,options:{bullet:true,breakLine:true}})),{x:.6,y:1.45,w:x.image?5.6:8.8,h:3.4,fontSize:22,color:'1E293B',fontFace:'Calibri',valign:'top',paraSpaceAfter:12});
    if(x.image){s.addShape(P.ShapeType.roundRect,{x:6.6,y:1.5,w:3,h:3.2,fill:{color:'E0ECFF'},line:{color:c,width:2},rectRadius:.2});s.addText('Picture idea:\n'+x.image,{x:6.7,y:1.6,w:2.8,h:3,fontSize:14,italic:true,color:'475569',align:'center',valign:'middle'})}
    if(x.notes)s.addNotes(x.notes);
    s.addText(String(i+2),{x:9.2,y:5.2,w:.5,h:.3,fontSize:11,color:'94A3B8',align:'right'});
  });
  await P.writeFile({fileName:(d.title||'presentation').replace(/[^\w ]+/g,'').slice(0,40)+'.pptx'});
};
V.makeAsg=async function(o){
  const sys='You are an expert middle school teacher who writes excellent assignments. Return ONLY JSON: {"title":string,"description":string,"kind":"quiz"|"work","questions":[...]}. "description" is 2 to 3 sentences of directions. Each question is one of: {"t":"mc","q":string,"o":[4 answer choices],"c":index 0-3 of the correct choice,"pts":1} or {"t":"short","q":string,"c":[accepted answers, lowercase, 1 to 3 of them],"pts":1} or {"t":"long","q":string,"pts":3,"model":string (a model answer)}. If the assignment type is a quiz, use "kind":"quiz" and only mc and short questions. Otherwise use "kind":"work" and mostly long and short questions with a few mc. Write exactly the requested number of questions, mixed easy and harder. Facts must be correct and age appropriate. Never put the answer inside the question.';
  const out=await G.once('Subject/topic: '+o.topic+'\nAssignment type: '+o.type+'\nDifficulty: '+o.level+'\nNumber of questions: '+o.n+'\nThe class studies: Math Linear Inequalities; Science Unit 5 Evolution; Social Studies Topic 2.6 Slavery in the British Colonies.',sys,true);
  const d=V.jsonOf(out);if(!d||!Array.isArray(d.questions)||!d.questions.length)throw new Error('The assignment did not come out. Try again.');
  d.title=String(d.title||o.topic).slice(0,100);d.description=String(d.description||'').slice(0,500);
  d.questions=d.questions.slice(0,25).map(q=>{
    const t=q.t==='mc'&&Array.isArray(q.o)&&q.o.length>=2?'mc':q.t==='short'?'short':'long';
    const r={t,q:String(q.q||'').slice(0,500),pts:Math.max(1,Math.min(10,+q.pts||1))};
    if(t==='mc'){r.o=q.o.slice(0,4).map(x=>String(x).slice(0,160));r.c=Math.max(0,Math.min(r.o.length-1,+q.c||0))}
    if(t==='short'){r.c=(Array.isArray(q.c)?q.c:[q.c]).map(x=>String(x||'').toLowerCase().trim()).filter(Boolean);if(!r.c.length)r.t='long',delete r.c}
    if(r.t==='long')r.model=String(q.model||'').slice(0,500);
    return r}).filter(q=>q.q);
  d.kind=d.kind==='quiz'&&d.questions.every(q=>q.t!=='long')?'quiz':'work';return d;
};
V.postAsg=async function(a){
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const qs=a.questions.map(q=>{const r={t:q.t,q:q.q,pts:q.pts};if(q.t==='mc'){r.o=q.o;r.c=q.c}if(q.t==='short')r.c=q.c;return r});
  await V.jsend('PUT','assignments/'+id,{title:a.title,desc:a.description||'',link:'',due:a.due||'',dueT:'',files:[],file:null,qs,kind:a.kind,showAns:false,retry:false,by:V.me.id,byName:V.me.name,ts:Date.now(),edited:Date.now(),to:{m:'all'},at:0,draft:false});
  if(a.notify)await V.jsend('PUT','notes/'+id,{to:'all',msg:'📚 New assignment: '+a.title+'. Do it today!',from:V.me.name,plain:false,size:'small',ts:Date.now()});
  return id;
};
V.listAsg=async function(){
  const o=await jget('assignments',6000)||{};
  return Object.entries(o).map(([id,a])=>Object.assign({id},a)).filter(a=>a&&a.title).sort((x,y)=>(y.ts||0)-(x.ts||0)).slice(0,12);
};
})();
