/* The Wedding Wager: a page inside the celebration frame. Middle = the bets, left = winners, right = leaderboard. */
window.kgWager=function(hub){
var el=hub.el,btn=hub.btn,KEY='kgWager2';
var Q=[
 ['cry','Who cries first?',['The bride','The groom','Both, simultaneously','Neither. Stone cold.']],
 ['vows','The groom during vows',['Full ugly cry','One manly tear','"It\'s allergies"','Drier than the chicken']],
 ['mom','Mother-son dance song',['A Song for Mama (Boyz II Men)','Simple Man (Lynyrd Skynyrd)','My Wish (Rascal Flatts)','Landslide (Fleetwood Mac)','What a Wonderful World','Something nobody saw coming']],
 ['dad','Father-daughter dance song',['My Girl','Isn\'t She Lovely','Butterfly Kisses','Daughters (John Mayer)','Unforgettable','Something else']],
 ['kiss','Length of the first kiss',['Under 3 seconds. Church polite.','3 to 7. Classy.','Over 7. Get a room.']],
 ['best','The best man\'s speech will...',['Mention an ex','Reference Vegas','Lose his place on his phone','Cry harder than the groom','Actually be good (boo)']],
 ['toast','Who rambles the longest?',['Best man','Maid of honor','Father of the bride','Father of the groom','Someone who stole the mic']],
 ['floor','First to hit the floor after "just one drink"',['An aunt','An uncle','A college friend','Grandma, obviously','Nobody until the Cha Cha Slide']],
 ['worm','Will somebody attempt the worm?',['Yes, and it is glorious','Yes, and they will need ice','No. Cooler heads prevail.']],
 ['shoes','When do the bride\'s heels come off?',['Before dinner','Right after the first dance','Once the dancing starts','Heels till death']],
 ['tie','The fate of the groom\'s tie',['Gone before 9 pm','Gone after 9 pm','Becomes a headband','Stays on like a gentleman']],
 ['cake','Cake smash?',['Groom strikes','Bride strikes','Mutual destruction','Classy. No smash.']],
 ['bouquet','Who gets the bouquet?',['A single friend who boxed someone out','A married woman. Awkward.','A small child','The floor']],
 ['open','First slurred "I love you, man"',['Before dinner is over','Before the cake','Late night','Everyone behaves (lol)']],
 ['baby','"So when are the babies coming?"',['Not once. Miracle.','1 to 3 times','Lost count']],
 ['last','Last one dancing',['The bride','The groom','Somebody\'s parent','That one cousin','The caterer']],
 ['sleep','When do the newlyweds crash?',['Before midnight, still dressed','1 or 2 am','Still at the after-party','Sunrise. Legends.']]
];
var GUESTS=['Kate','Grant','Helen','Ben','Chloe','Diego','Emma','Jordan','Lani','Leilani','Marcus','Nina','Olivia','Sam','Tyler'];
var FACES=['🦊','🐙','🦩','🦁','🐸','🐼','🦄','🐵','🐷','🦖','🤠','🥸','🧜','🧙','🦸','👽','🤖','🍹','🌮','🍕'];
var COLORS=['#f6c7b6','#c9d8f2','#d5ead0','#f3e2a9','#e3cdee','#bfe3e0','#f4c6da','#ddd3c6'];

/* pretend guests: most bet on most boxes, a few have not bet at all */
function fresh(){
 var sim={},order=GUESTS.slice().sort(function(){return Math.random()-.5}),idle=order.slice(0,4);
 GUESTS.forEach(function(g){var p={};if(idle.indexOf(g)<0)Q.forEach(function(x){if(Math.random()<.85)p[x[0]]=Math.floor(Math.random()*x[2].length)});sim[g]=p});
 return {sim:sim,mine:{},faces:{},res:{},last:{}};
}
var S=null;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.sim){S=fresh();save()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function add(p){[].slice.call(arguments,1).forEach(function(k){p.appendChild(k)});return p}
function full(a){return (a.first+' '+(a.last||'')).trim().toLowerCase()}
/* everyone on the guest list, ranked; people with the same wins share a place, names break the order */
function people(){
 var me=hub.me(),real=(me?[me]:[]).concat(hub.others()),taken={},list=[];
 real.forEach(function(a){var k=full(a);taken[a.first.toLowerCase()]=1;list.push({key:k,id:a.id,name:a.first,on:a===me||a.on,mine:a===me,picks:S.mine[k]||{}})});
 hub.guests().forEach(function(a){var k=a.first.toLowerCase();if(!taken[k])list.push({key:k,id:a.id,name:a.first,on:a.on,picks:S.sim[a.first]||{}})});
 list.forEach(function(p){p.wins=Object.keys(S.res).filter(function(id){return p.picks[id]===S.res[id]}).length;p.bet=Object.keys(p.picks).length>0});
 list.sort(function(a,b){return (b.bet-a.bet)||(b.wins-a.wins)||a.name.localeCompare(b.name)});
 var n=0,last=null;list.forEach(function(p){if(p.wins>0){if(p.wins!==last){n++;last=p.wins}p.place=n}else p.place=n+1});
 return list;
}
function nth(n){return n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th')}
function look(p){var f=S.faces[p.key];if(f)return f;var h=0,i;for(i=0;i<p.key.length;i++)h=(h*31+p.key.charCodeAt(i))%9973;
 var g=GUESTS.map(function(x){return x.toLowerCase()}).indexOf(p.key);return {emo:FACES[g>=0?g:h%FACES.length],color:COLORS[h%COLORS.length]}}
function face(a){var d=el('span','av wface');if(a.pic){var i=el('img');i.src=a.pic;i.alt='';d.appendChild(i)}else{d.textContent=a.emo;d.style.background=a.color}return d}

var shade=null;
function close_(){if(shade){shade.remove();shade=null}}
function modal(){close_();shade=el('div','wshade');var b=el('div','wbox');shade.appendChild(b);document.body.appendChild(shade);return b}
addEventListener('keydown',function(e){if(e.key==='Escape')close_()});
function picture(p){
 var b=modal(),file=el('input'),grid=el('div','wgrid');
 function use(a){S.faces[p.key]=a;save();close_();hub.refresh()}
 file.type='file';file.accept='image/*';file.hidden=true;
 file.onchange=function(){var f=file.files[0];if(!f)return;var url=URL.createObjectURL(f),img=new Image();
  img.onload=function(){var c=document.createElement('canvas');c.width=c.height=360;var s=Math.min(img.width,img.height);
   c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,360,360);URL.revokeObjectURL(url);use({pic:c.toDataURL('image/jpeg',.82)})};
  img.onerror=function(){alert('That picture would not open. Try a JPG or PNG.')};img.src=url};
 FACES.forEach(function(f,i){var c=btn('av wface',f,function(){use({emo:f,color:COLORS[i%COLORS.length]})});c.style.background=COLORS[i%COLORS.length];c.setAttribute('aria-label','Character '+f);grid.appendChild(c)});
 add(b,el('h3',null,'My picture'),el('p','sub','Use a photo or pick a character. Photos stay on this device.'),btn('liked','\ud83d\udcf7 Use a photo',function(){file.click()}),file,grid,btn('','Cancel',close_));
}
/* calling a bet: remember where everyone stood, so the list can show who moved */
function places(){var o={};people().forEach(function(p,i){o[p.key]=i});return o}
function settle(change){S.last=places();change();save();hub.refresh()}
function callIt(x){var b=modal(),o=el('div','wopts');x[2].forEach(function(t,i){o.appendChild(btn('',t,function(){close_();settle(function(){S.res[x[0]]=i})}))});
 add(b,el('h3',null,x[1]),el('p','sub','What actually happened?'),o,btn('','Cancel',close_))}

/* ---- middle ---- */
function page(){
 var me=hub.me(),list=people(),out=[el('p','sub','No money. All bragging rights. Questionable judgment.')];
 if(!me)out.push(hub.join());
 Q.forEach(function(x){
  var id=x[0],called=id in S.res,count=x[2].map(function(){return 0}),total=0;
  list.forEach(function(p){if(id in p.picks){count[p.picks[id]]++;total++}});
  var top=Math.max.apply(null,count),mine=me?(S.mine[full(me)]||{})[id]:undefined;
  var c=el('section','panel wbet'),h=el('div','whead');
  add(h,add(el('div'),el('h3',null,x[1]),el('small',null,total+(total===1?' person has bet':' people have bet')+(called?' \u00b7 closed':''))),
   called?btn('wcall','Undo',function(){settle(function(){delete S.res[id]})}):btn('wcall liked','Call it',function(){callIt(x)}));
  var o=el('div','wopts');
  x[2].forEach(function(t,i){
   var k=btn(called&&S.res[id]===i?'win':mine===i?'pick':'','',function(){if(!me)return hub.signIn();var key=full(me);S.mine[key]=S.mine[key]||{};S.mine[key][id]=i;save();hub.refresh()});
   if(called){var bar=el('i');bar.style.width=(total?Math.round(100*count[i]/total):0)+'%';k.appendChild(bar)}
   add(k,el('span',null,t+(!called&&top&&count[i]===top?' \ud83d\udd25':'')),el('em',null,called?count[i]+(S.res[id]===i?' \u2713':''):mine===i?'Your pick':''));
   k.disabled=called;o.appendChild(k)});
  add(c,h,o);
  if(called&&mine!==undefined)c.appendChild(el('p','wresult',mine===S.res[id]?'\ud83c\udf89 You called it. +1 win':'\ud83d\ude43 Not this one.'));
  out.push(c)});
 out.push(el('p','sub','Trial run: the other players and their bets are pretend, and everyone can see Call it.'),
  btn('wreset','Reset the test',function(){var keep=S.faces;S=fresh();S.faces=keep;save();hub.refresh()}));
 return out}
/* ---- left, under the menu ---- */
function winners(box){
 var won=people().filter(function(p){return p.wins>0}).slice(0,3),place=0;
 box.appendChild(el('h3',null,'Winners'));
 [0,1,2].forEach(function(i){var p=won[i];place=p?p.place:place+1;if(place>3)return;
  var d=el('div','wspot r'+place),t=el('div');
  add(t,el('strong',null,nth(place)),el('b',null,p?p.name:'Open'),el('small',null,p?p.wins+(p.wins===1?' win':' wins'):'Waiting for a call'));
  add(d,face(p?look(p):{emo:'?',color:'#eee2d8'}),t);box.appendChild(d)})}
/* ---- right: the same shape as the Online list ---- */
function board(box){
 var list=people(),any=list.some(function(p){return p.wins>0});
 var head=el('div','teamhead wl');add(head,el('span'),el('span'),el('span','team','Wins'));box.appendChild(head);
 [[true,'Betting'],[false,'Not betting yet']].forEach(function(g){
  var part=list.filter(function(p){return p.bet===g[0]});if(!part.length)return;
  box.appendChild(el('h4','grp',g[1]+' ('+part.length+')'));var ul=el('div','plist');
  part.forEach(function(p){
   var i=list.indexOf(p),was=S.last[p.key],moved=was===undefined?0:was-i;
   var b=btn('p wl'+(p.on?' on':'')+(p.mine?' me':''),'',function(){if(p.mine)picture(p);else hub.person(p.id)});
   if(p.mine)b.title='Change my picture';
   var n=el('span','pwho'),t=el('span','pn',p.name+(p.mine?' (you)':''));
   t.appendChild(el('small',null,p.bet&&any?nth(p.place)+' place':'\u00a0'));add(n,face(look(p)),t);
   add(b,n,el('span','wmv'+(moved>0?' up':moved<0?' down':''),moved>0?'\u25b2'+moved:moved<0?'\u25bc'+-moved:''),el('span','team',p.bet?String(p.wins):''));
   ul.appendChild(b)});
  box.appendChild(ul)});
 if(hub.me())box.appendChild(el('p','sub','Tap your name to change your picture.'))}
return {page:page,winners:winners,board:board,close:close_};
};
