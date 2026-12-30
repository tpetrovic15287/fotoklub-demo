'use strict';
// Stands in for a real database: made-up members, saved only in this browser.
// Every rule about who may do what lives here, so the page only has to show the answer.
const sb=(()=>{
const KEY='fotoklub-demo-1';
const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const plus=(n,from)=>{const d=from?new Date(from+'T12:00'):new Date;d.setDate(d.getDate()+n);return iso(d)};
const now=()=>{const d=new Date;return iso(d)+pad(d.getHours())+':'+pad(d.getMinutes())};
const ago=n=>{const d=new Date;d.setDate(d.getDate()-n);return +d};
// id, width / height, title, category, author, public, likes, days ago
const PH=[
['pier',1.5,'Mol u sumrak','nature','u4',1,['u2','u3','u5','u6','u7','u8'],38],
['dahlia',1.779,'Dalija','macro','u6',1,['u1','u2','u4','u8'],3],
['stars',1.939,'Dva sata neba','night','u5',1,['u1','u3','u4','u6','u7'],5],
['dunes',.999,'Tragovi','nature','u2',1,['u4','u8'],6],
['lantern',1.5,'Lampion','bw','u8',1,['u2','u5','u6'],8],
['peaks',1.5,'Prvi snijeg','nature','u1',1,['u3','u4','u5','u7'],10],
['petals',1.5,'Žuto','macro','u7',1,['u6'],12],
['shore',1.335,'Obala odozgo','nature','u3',1,['u1','u2','u4','u6','u8'],15],
['fern',1.5,'Paprat','macro','u4',0,['u1','u7'],17],
['eclipse',1.5,'Sedam faza','night','u8',1,['u2','u3','u4','u5'],21],
['jelly',1.5,'Meduza','nature','u5',1,['u1','u6'],24],
['plain',1.499,'Jutro na jezeru','nature','u6',1,['u8'],29]];
const seed=()=>({n:100,club:'Fotoklub Zlatni sat',venue:'Dom kulture, 1. kat',contact:'fotoklub@example.com',open:true,potm:'pier',
people:[['u1','Nika Radić','member',1],['u2','Filip Matić','editor',1],['u3','Vesna Grgić','admin',1],['u4','Dora Lončar','member',1],['u5','Karlo Vidović','member',0],['u6','Ana Bošnjak','member',1],['u7','Josip Pavić','member',0],['u8','Tena Blažević','member',1]].map(([id,name,role,paid])=>({id,name,role,paid:!!paid})).concat([{id:'r1',name:'Marin Šarić',email:'marin@example.com',level:'Početnik',role:'pending'},{id:'r2',name:'Iva Klarić',email:'iva@example.com',level:'Profesionalac',role:'pending'}]),
photos:PH.map(([id,r,t,cat,by,pub,likes,d])=>({id,src:id,r,t,cat,by,pub:!!pub,likes,set:'',at:ago(d),com:({stars:[['u4','Kako si riješio šum na ovako dugoj ekspoziciji?'],['u5','Spojio sam više kraćih snimki u jednu.']],peaks:[['u7','Oblaci su došli u pravom trenutku.']],lantern:[['u3','Odlična je količina crnog u kadru.']]}[id]||[]).map(([by,x],i)=>({id:id+i,by,x}))})),
cur:{theme:'Linije i uzorci',desc:'Tražimo ritam, ponavljanje i geometriju, u gradu ili u prirodi.',ends:plus(9),e:[['tiles',1.636,'Ljuske','u4',['u5','u8']],['pyramid',1.5,'Vrh','u5',['u6']],['folds',1.5,'Nabori','u6',['u3','u4']],['frames',1.5,'Prolaz','u7',['u2']],['facade',1.5,'Origami','u8',['u7']]].map(([id,r,t,by,v])=>({id,src:id,r,t,by,v}))},
past:[{theme:'Voda',photo:'pier',by:'u4',v:5},{theme:'Noć',photo:'stars',by:'u5',v:4},{theme:'Crno-bijelo',photo:'lantern',by:'u8',v:4}],
sess:[{id:'s1',d:plus(3),time:'10:00',name:'Fotošetnja starim gradom',place:'Nalazimo se kod gradske fontane',kind:'trip',cap:15,b:['u2','u4','u5','u6','u8','u7']},{id:'s2',d:plus(6),time:'18:30',name:'Radionica: obrada fotografije',place:'Dom kulture, 1. kat',kind:'class',cap:10,b:['u5','u7','u3']},{id:'s3',d:plus(11),time:'17:00',name:'Portret u studiju',place:'Klupski studio',kind:'class',cap:4,b:['u2','u4','u6','u8']},{id:'s4',d:plus(16),time:'21:00',name:'Snimanje zvjezdanih tragova',place:'Parkiralište kod planinarskog doma',kind:'trip',cap:12,b:['u5','u8']}],
gear:[['k1','Stativ od karbona','Nosi do 12 kg, s kugličnom glavom.',null],['k2','Makroobjektiv 100 mm f/2.8','Bajonet Canon RF.','u6'],['k3','Teleobjektiv 70–200 mm f/2.8','Bajonet Sony E, s torbom.',null],['k4','Komplet studijske rasvjete','Dvije glave, dva softboxa i okidač.','u2'],['k5','Set ND filtara 77 mm','ND8, ND64 i ND1000.',null]].map(([id,name,x,by],i)=>({id,name,x,by,until:by?plus(2+i):null})),
posts:[{id:'p1',t:'Prijave za izložbu su otvorene',x:'Svaki član može predložiti tri fotografije za godišnju izložbu u Domu kulture. Odabir radimo zajedno, na sljedećem klupskom sastanku.',pub:true,mem:true,by:'u3',at:ago(2)},{id:'p2',t:'Dan otvorenih vrata',x:'Donesite fotoaparat ili samo mobitel. Pokazat ćemo vam studio, posuditi objektiv i pregledati nekoliko vaših fotografija.',pub:true,mem:false,by:'u2',at:ago(5)},{id:'p3',t:'Novi pisač za velike formate',x:'Upute i cijene ispisa objavljujemo nakon probnog tjedna.',pub:false,mem:false,by:'u2',at:ago(1)}]});
let M={d:seed(),me:'u1'},disk=false;
try{localStorage.setItem(KEY+'-t','1');localStorage.removeItem(KEY+'-t');disk=true;const s=JSON.parse(localStorage.getItem(KEY));if(s?.d?.cur)M=s}catch{}
// Someone may come back to the demo weeks later. Past dates move forward, so there is always something to book and vote on.
(d=>{for(const s of d.sess)while(s.d+s.time<=now())s.d=plus(14,s.d);while(d.cur.ends<plus(0))d.cur.ends=plus(14,d.cur.ends);for(const g of d.gear)while(g.until&&g.until<plus(0))g.until=plus(7,g.until)})(M.d);
const save=()=>{if(disk)localStorage.setItem(KEY,JSON.stringify(M))};
const P=id=>M.d.people.find(p=>p.id===id),nm=id=>P(id)?.name||'Bivši član',lvl=()=>Math.max(0,['pending','member','editor','admin'].indexOf(P(M.me)?.role));
const no=m=>{throw{code:'P0001',message:m}},need=n=>lvl()<n&&no('Nemate ovlasti za ovu radnju.');
const drop=(a,f)=>{for(let i=a.length;i--;)if(f(a[i]))a.splice(i,1)},id=k=>k+M.d.n++,flip=(a,x)=>a.includes(x)?drop(a,y=>y===x):a.push(x);
const find=(a,i)=>a.find(x=>x.id===i)||no('Ova stavka više ne postoji.');
const put=(k,i,o,x)=>{const a=M.d[k];i?Object.assign(find(a,i),o):a.push({id:id(k),...x,...o})};
const fixed=i=>['u1','u2','u3'].includes(i)&&no('Ovu osobu demo koristi za prikaz uloga.');
const image=a=>/^data:image\/jpeg;base64,/.test(a.p_src)&&a.p_ratio>0||no('Odaberite fotografiju.');
const dropPhoto=i=>{const d=M.d;drop(d.photos,p=>p.id===i);if(d.potm===i)d.potm=null};
const seen=(p,l)=>p&&(p.pub||l>0);
const R={
club_data(){const d=M.d,l=lvl(),m=P(M.me),show=p=>({id:p.id,src:p.src,r:p.r,t:p.t,cat:p.cat,set:p.set,at:p.at,pub:p.pub,by:nm(p.by),own:p.by===M.me,likes:p.likes.length,liked:p.likes.includes(M.me),com:l?p.com.map(c=>({id:c.id,x:c.x,by:nm(c.by),own:c.by===M.me})):null});
const photos=d.photos.filter(p=>seen(p,l)).sort((a,b)=>b.at-a.at),past=i=>photos.find(p=>p.id===i);
return JSON.parse(JSON.stringify({club:d.club,venue:d.venue,contact:d.contact,open:d.open,me:m?{id:m.id,name:m.name,role:m.role,paid:!!m.paid}:null,
photos:photos.map(show),potm:past(d.potm)?d.potm:null,
// Authors and vote counts stay hidden from everyone, admins included, until the contest is closed.
cur:{theme:d.cur.theme,desc:d.cur.desc,ends:d.cur.ends,e:d.cur.e.map(x=>({id:x.id,src:x.src,r:x.r,t:x.t,own:x.by===M.me,voted:x.v.includes(M.me)}))},
past:d.past.map(x=>({theme:x.theme,photo:past(x.photo)?x.photo:null,by:nm(x.by),v:x.v})),
sess:[...d.sess].filter(s=>s.d+s.time>now()).sort((a,b)=>(a.d+a.time).localeCompare(b.d+b.time)).map(({b,...s})=>({...s,taken:b.length,mine:b.includes(M.me),names:l?b.map(nm):null})),
posts:d.posts.filter(p=>p.pub||l>1).sort((a,b)=>b.at-a.at).map(p=>({...p,x:p.mem&&l<1?null:p.x,by:l?nm(p.by):null})),
gear:l?d.gear.map(g=>({...g,by:g.by?nm(g.by):null,mine:!!g.by&&g.by===M.me})):null,
people:l?d.people.filter(p=>p.role!=='pending').map(p=>({id:p.id,name:p.name,role:p.role,paid:l>2?p.paid:undefined,n:d.photos.filter(x=>x.by===p.id).length})).sort((a,b)=>a.name.localeCompare(b.name,'hr')):null,
req:l>2?d.people.filter(p=>p.role==='pending'):null}))},
save_post(a){need(2);put('posts',a.p_id,{t:a.p_title,x:a.p_body,pub:a.p_published,mem:a.p_members_only},{by:M.me,at:Date.now()})},
save_session(a){need(2);const s=a.p_id&&find(M.d.sess,a.p_id);if(a.p_day+a.p_time<=now())no('Odaberite datum i vrijeme u budućnosti.');if(s&&a.p_cap<s.b.length)no('Već je prijavljeno više članova od tog broja mjesta.');put('sess',a.p_id,{d:a.p_day,time:a.p_time,name:a.p_name,place:a.p_place,kind:a.p_kind,cap:a.p_cap},{b:[]})},
save_gear(a){need(2);put('gear',a.p_id,{name:a.p_name,x:a.p_note},{by:null,until:null})},
delete_item(a){need(2);drop(M.d[{post:'posts',sess:'sess',gear:'gear'}[a.p_kind]],x=>x.id===a.p_id)},
book(a){need(1);const s=find(M.d.sess,a.p_id);if(!s.b.includes(M.me)&&s.b.length>=s.cap)no('Termin je popunjen.');flip(s.b,M.me)},
borrow(a){need(1);const g=find(M.d.gear,a.p_id);if(g.by){if(g.by!==M.me)need(2);g.by=g.until=null}else{g.by=M.me;g.until=plus(7)}},
add_photo(a){need(1);image(a);M.d.photos.push({id:id('f'),src:a.p_src,r:a.p_ratio,t:a.p_title,cat:a.p_cat,set:a.p_settings,pub:a.p_public,by:M.me,likes:[],com:[],at:Date.now()})},
delete_photo(a){need(1);if(find(M.d.photos,a.p_id).by!==M.me)need(2);dropPhoto(a.p_id)},
like(a){need(1);const p=find(M.d.photos,a.p_id);if(p.by===M.me)no('Vlastitu fotografiju ne možete označiti.');flip(p.likes,M.me)},
comment(a){need(1);find(M.d.photos,a.p_id).com.push({id:id('c'),by:M.me,x:a.p_text})},
delete_comment(a){need(1);const p=find(M.d.photos,a.p_photo);if(find(p.com,a.p_id).by!==M.me)need(2);drop(p.com,c=>c.id===a.p_id)},
enter(a){need(1);image(a);const c=M.d.cur;if(c.e.some(x=>x.by===M.me))no('Već ste poslali fotografiju na ovaj natječaj.');c.e.push({id:id('e'),src:a.p_src,r:a.p_ratio,t:a.p_title,by:M.me,v:[]})},
withdraw(a){need(1);if(find(M.d.cur.e,a.p_id).by!==M.me)no('Nemate ovlasti za ovu radnju.');drop(M.d.cur.e,x=>x.id===a.p_id)},
vote(a){need(1);const c=M.d.cur,x=find(c.e,a.p_id),had=x.v.includes(M.me);if(x.by===M.me)no('Ne možete glasati za svoju fotografiju.');for(const y of c.e)drop(y.v,v=>v===M.me);if(!had)x.v.push(M.me)},
// Closing names the winner, moves the photo to the public gallery and opens the next theme. On a tie, the earlier entry wins.
close_contest(a){need(2);if(a.p_ends<=plus(0))no('Odaberite datum i vrijeme u budućnosti.');const d=M.d,w=[...d.cur.e].sort((x,y)=>y.v.length-x.v.length)[0];
if(w?.v.length){d.photos.push({id:w.id,src:w.src,r:w.r,t:w.t,cat:'other',set:'',pub:true,by:w.by,likes:[],com:[],at:Date.now()});d.potm=w.id;d.past.unshift({theme:d.cur.theme,photo:w.id,by:w.by,v:w.v.length})}
d.cur={theme:a.p_theme,desc:a.p_desc,ends:a.p_ends,e:[]}},
set_role(a){need(3);fixed(a.p_user);P(a.p_user).role=a.p_role},
set_paid(a){need(3);P(a.p_user).paid=a.p_paid},
remove_account(a){const u=a.p_user,d=M.d;fixed(u);if(u!==M.me)need(3);d.photos.filter(p=>p.by===u).forEach(p=>dropPhoto(p.id));
for(const p of d.photos){drop(p.likes,x=>x===u);drop(p.com,c=>c.by===u)}drop(d.cur.e,x=>x.by===u);for(const x of d.cur.e)drop(x.v,v=>v===u);for(const s of d.sess)drop(s.b,x=>x===u);for(const g of d.gear)if(g.by===u)g.by=g.until=null;drop(d.people,p=>p.id===u)},
save_club(a){need(3);Object.assign(M.d,{club:a.p_name,venue:a.p_venue,contact:a.p_contact,open:a.p_open})}};
// A change that fails, or no longer fits in the browser's storage, is undone as a whole.
const go=async f=>{const before=JSON.stringify(M);try{const data=f();try{save()}catch{no('Preglednik nema mjesta za još fotografija. Izbrišite neku pa pokušajte ponovno.')}return{data,error:null}}catch(error){M=JSON.parse(before);return{data:null,error}}};
return{demo:{role:()=>({u1:'member',u2:'editor',u3:'admin'})[M.me]||(M.me?'':'guest'),as:r=>go(()=>{M.me={member:'u1',editor:'u2',admin:'u3'}[r]||null}),reset:()=>go(()=>{M={d:seed(),me:P(M.me)&&['u1','u2','u3'].includes(M.me)?M.me:null}})},
rpc:(f,a={})=>go(()=>R[f](a)),
signOut:()=>go(()=>{M.me=null}),signIn:()=>go(()=>{M.me='u1'}),
signUp:o=>go(()=>{const i=id('n');M.d.people.push({id:i,name:o.name,level:o.level,email:o.email,role:'pending'});M.me=i})};
})();
