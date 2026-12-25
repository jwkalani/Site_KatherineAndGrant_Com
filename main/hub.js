/* Main page demo: everything here is pretend data held in the browser. Nothing is saved or sent,
   and closing or reloading the site erases every trial account. The start page holds the sign in. */
(function(){
var framed=window.top!==window.self;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function btn(cls,text,fn){var b=el('button',cls,text);b.type='button';b.onclick=fn;return b}
function up(m){if(framed)parent.postMessage(m,'*')}

var HOUR=36e5,NOW=Date.now();
var TEAMS=['Katherine','Grant'];
var AFFS=['Mom','Dad','Step mom','Step dad','Aunt','Uncle','Sister','Brother','Cousin','Grandparent','Friend','Coworker','Other'];
var QUESTIONS=['What is your best piece of marriage advice?','What is your favorite memory of Katherine or Grant?','When did you know these two were the real deal?',
 'What song has to be played at the reception?','What is the secret to winning an argument?','Who will cry first on the wedding day?','Where should they go on their honeymoon?',
 'What did Grant or Katherine do that still makes you laugh?','What should they never, ever forget?','Describe the couple in three words.','What is your prediction for year one?','What meal should every married couple know how to cook?'];

/* the session: me is null for a guest; others are trial accounts made this visit */
var me=null,others=[],minutes=30;

/* who, team, affiliation, on now */
var data={people:[['Ben','Grant','Friend',false],['Chloe','Katherine','Friend',true],['Diego','Grant','Coworker',false],['Emma','Katherine','Cousin',false],
 ['Grant','Grant','Groom',true],['Helen','Grant','Mom',false],['Jordan','Grant','Friend',true],['Kate','Katherine','Bride',true],['Lani','Grant','Aunt',false],
 ['Leilani','Katherine','Cousin',false],['Marcus','Grant','Coworker',false],['Nina','Katherine','Sister',false],['Olivia','Katherine','Friend',true],
 ['Sam','Grant','Friend',false],['Tyler','Grant','Brother',false]].map(function(p){return {id:p[0],first:p[0],team:p[1],aff:p[2],on:p[3]}}),
 rsvp:{yes:['Lani','Ben','Chloe','Helen','Jordan','Olivia','Sam'],maybe:['Diego','Nina']},
/* by, hours ago, likes, text, photo, comments */
 posts:[
 ['Kate',2,14,'We are so excited. Drop your favorite memory of us below!','embrace',[['Chloe','The day you got back. I cried the whole drive home.'],['Ben','Team Grant says congratulations!']]],
 ['Lani',20,9,'My words of wisdom: eat before the champagne.',null,[['Grant','Noted. Very noted.']]],
 ['Jordan',46,22,'Found this one. Evidence that he does clean up well.','cap',[['Kate','Keeping this forever.']]],
 ['Grant',52,31,'Best yes I ever heard.','gondola',[['Olivia','I am not crying, you are.']]],
 ['Olivia',60,27,'That ring though.','ring',[['Emma','Stunning.']]],
 ['Helen',70,35,'Golden hour was made for these two.','kiss',[['Lani','Beautiful.'],['Kate','Love you all.']]],
 ['Emma',80,18,'Our bride.','portrait',[]],
 ['Chloe',96,11,'Prom night. The dress won.','prom',[['Nina','It really did.']]],
 ['Sam',110,8,'Date night, caught in the act.','diner',[]],
 ['Ben',130,16,'He still says he won.','axe',[['Kate','He did not.'],['Grant','I did.']]],
 ['Nina',150,13,'Pretty in pink.','pink',[]],
 ['Marcus',170,19,'The whole crew.','party',[['Jordan','What a day.']]],
 ['Leilani',190,24,'If they had met as kids: first day of school.','k_school',[['Kate','Stop it.']]],
 ['Tyler',210,21,'If they had met as kids: a very early proposal.','k_venice',[]],
 ['Diego',230,7,'If they had met as kids: practice makes perfect.','k_marina',[]],
 ['Lani',250,29,'If they had met as kids: dress rehearsal.','k_church',[['Helen','Too sweet.']]]
 ].map(function(p){return {by:p[0],t:NOW-p[1]*HOUR,likes:p[2],likers:{},text:p[3],photo:p[4]?'../images/'+p[4]+'.jpg':null,replies:p[5].slice()}}),
/* newest first */
 chat:[['Olivia','Who is booking a room near the venue?',0.2],['Jordan','Counting down already!',0.6],['Kate','Hi everyone! So happy you are here.',1.5],['Chloe','Team Katherine, where are you?',3],['Ben','Team Grant reporting for duty.',5],['Grant','Love seeing all of you in here.',8],['Emma','Right here! Loud and proud.',11],['Helen','Has anyone found a good hotel yet?',20],['Sam','I found one ten minutes from the beach.',23],['Helen','Send it to me please!',24],['Nina','What is everyone wearing? Asking for me.',28],['Chloe','Something I can dance in.',30],['Marcus','Is there an open bar? Important question.',44],['Jordan','Marcus asking the real questions.',45],['Lani','Eat something first, all of you.',50],['Tyler','I have been practicing my dance moves.',66],['Ben','Please do not.',67],['Kate','Tyler, we are saving you a spot on the floor.',72],['Diego','Flying in that Thursday. Who wants to share a ride?',90],['Leilani','Me! My flight lands at noon.',93],['Diego','Perfect, mine lands at one.',94],['Olivia','The photos on here are so good.',110],['Emma','The gondola one gets me every time.',115],['Grant','Best day, no contest.',130],['Sam','Shoe game predictions?',140],['Jordan','Kate wins all of them.',141],['Ben','Grant gets the one about snacks.',142],['Grant','I will take it.',143],['Chloe','Bridesmaid dress fitting done!',160],['Nina','You looked amazing.',162],['Helen','Grandma says she is coming.',180],['Lani','Wonderful news.',182],['Marcus','Who is in charge of the playlist?',200],['Kate','Send your song requests!',204],['Tyler','Anything from the 80s.',205],['Olivia','Seconded.',207],['Leilani','Is there parking at the venue?',230],['Grant','Yes, and we will post details soon.',236],['Sam','I still cannot believe he asked her on a boat.',260],['Emma','A very romantic boat.',262],['Diego','Team Grant needs more members.',290],['Ben','Recruiting at work today.',292],['Chloe','Team Katherine is already winning.',310],['Jordan','We will see about that.',330],['Nina','Happy Friday, everybody.',360],['Lani','I am bringing leis for the family.',380],['Kate','That made my whole week.',382],['Helen','So excited for you both.',420],['Marcus','Saved the date. It is on the fridge.',460],['Grant','Welcome to the page, everyone!',500]]
 .map(function(m,n){var r={},K=['\u{1F44D}','\u{1F919}','\u2764\uFE0F','\u{1F389}'];if(n%3!==1)r[K[2]]=(n*7)%9+1;if(n%4===0)r[K[0]]=(n*5)%11+2;if(n%7===2)r[K[1]]=(n%5)+1;if(n%9===3)r[K[3]]=(n%4)+2;return {by:m[0],text:m[1],t:NOW-m[2]*HOUR,r:r}})};

/* ---- who is who ---- */
[['Who is booking a room near the venue?','Kate','Great question. We will share ideas soon!',0.1],['Is there an open bar? Important question.','Grant','You already know the answer, Marcus.',40]]
 .forEach(function(a){data.chat.forEach(function(m){if(m.text===a[0])m.replies=[{by:a[1],text:a[2],t:NOW-a[3]*HOUR}]})});
data.posts.forEach(function(p){var n={'My words of wisdom: eat before the champagne.':0,'Best yes I ever heard.':2,'Golden hour was made for these two.':9,'Found this one. Evidence that he does clean up well.':1}[p.text];if(n!==undefined)p.q=n});
[['Helen',30,12,'Say thank you for the small things. Every single day.',0],['Ben',58,7,'Never keep score. Unless it is the shoe game.',0],['Nina',84,9,'Date nights are not optional.',0],
 ['Chloe',40,15,'The first time she talked about him for three hours straight.',2],['Sam',100,6,'When he drove two hours to bring her soup.',2],
 ['Marcus',64,11,'Anything you can sing badly with your arms in the air.',3],['Emma',120,8,'A slow one for the grandparents, then turn it up.',3],
 ['Jordan',76,10,'Grant. No question. Bring tissues.',5],['Olivia',98,13,'Kate will hold it together until the toast.',5],['Tyler',150,5,'Somewhere with a beach and no phone signal.',6]]
 .forEach(function(a){data.posts.push({by:a[0],t:NOW-a[1]*HOUR,likes:a[2],likers:{},text:a[3],photo:null,replies:[],q:a[4]})});

function everyone(){return data.people.concat(others)}
function find(id){if(me&&me.id===id)return me;return everyone().filter(function(p){return p.id===id})[0]}
function nameOf(id){var p=find(id);return p?p.first:'Guest'}
function mine(id){return !!me&&me.id===id}
function admin(){return !!me&&me.admin}
function save(){up({kgData:data})}
function ago(t){var h=(Date.now()-t)/HOUR;if(h<.02)return 'Just now';if(h<1)return Math.round(h*60)+' min ago';if(h<24)return Math.round(h)+' hr ago';var d=Math.round(h/24);return d+(d===1?' day ago':' days ago')}
function avatar(n){var a=el('span','av',n.slice(0,1).toUpperCase());var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%360;a.style.background='hsl('+h+' 32% 42%)';return a}

var view='posts',who=null,qn=0,openPhoto=null,log,pq='',cq='',editing=null;
var center=$('#view'),title=$('#title');
var TITLES={posts:'Posts',chat:'Group Chat',photos:'Photos',gifts:'Gifts',rsvp:'Who is coming',teams:'Teams',games:'Games',day:'Wedding day',settings:'My settings'};
var GAL={g_welcome:'Welcome Page Styles',g_looks:'Celebration Page Styles',g_chat:'Chat Box Styles',g_wager:'Wager Styles'};
function thumb(label,src,cls,fn){var b=btn('thumb '+(cls||''),'',fn),i=el('img');i.src=src;i.alt='';b.appendChild(i);b.appendChild(el('span',null,label));return b}
function gallery(){
 var G=window.KG_GALLERY;
 if(view==='g_chat'||view==='g_wager'){var f=el('iframe','chatpick');f.src=view==='g_chat'?'../chat/index.html':'../wagerlooks/index.html';f.title=GAL[view];return [f]}
 var g=el('div','gal');
 if(view==='g_welcome'){
  g.appendChild(thumb('Current Welcome Page','thumbs/current.jpg','current',function(){up({kgHome:true})}));
  G.welcome.forEach(function(w){g.appendChild(thumb(w[1],'../styles/thumbs/'+w[0]+'.jpg','',function(){location.replace('../styles/'+w[0]+'.html')}))});
  return [el('p','sub','Tap any design to see it. The music plays on.'),g]}
 var here=location.pathname.split('/').pop();
 G.looks.forEach(function(w){var on=w[0]+'.html'===here;g.appendChild(thumb(w[1]+(on?' (showing now)':''),'thumbs/'+w[0]+'.jpg',on?'now':'',function(){if(on)go('posts');else location.replace(w[0]+'.html#posts')}))});
 return [el('p','sub','Tap a look to try it.'),g]}
/* text with the searched word highlighted */
function hl(text,query){var f=document.createDocumentFragment(),low=text.toLowerCase(),q=(query||'').toLowerCase(),i=0,j;
 if(q)while((j=low.indexOf(q,i))>=0){f.appendChild(document.createTextNode(text.slice(i,j)));f.appendChild(el('mark',null,text.slice(j,j+q.length)));i=j+q.length}
 f.appendChild(document.createTextNode(text.slice(i)));return f}
function has(text,query){return text.toLowerCase().indexOf(query.toLowerCase())>=0}
function match(p){return !pq||[p.text,p.q!=null?QUESTIONS[p.q]:''].concat(p.replies.map(function(r){return r[1]})).some(function(x){return has(x,pq)})}
function onPosts(){return view==='posts'||view==='q'}
function bomb(label,cls,fn){var b=fn?btn('bomb '+(cls||''),'',fn):el('span','bomb '+(cls||''));
 b.innerHTML='<svg viewBox="0 0 150 48" preserveAspectRatio="none" aria-hidden="true"><path d="M30 24 L6 4 L22 4 L44 16 Z M30 24 L6 44 L22 44 L44 32 Z"/><rect x="5" y="16" width="30" height="16" rx="2"/><path d="M26 24 C34 3 98 0 128 8 C143 12 149 18 149 24 C149 30 143 36 128 40 C98 48 34 45 26 24 Z"/><path class="band" d="M118 6 L118 42 M126 8 L126 40"/></svg>';
 b.appendChild(el('span',null,label));return b}
function nameTag(id){return el('b','name'+(id===who?' hi':''),nameOf(id))}

/* a guest sees this wherever a signed in person could add something */
function join(){return btn('join','Create an account or login to post',function(){up({kgAuth:true})})}

function emojis(input){var r=el('span','emo');['❤️','🎉','🥂','😂','😍','👏'].forEach(function(e){r.appendChild(btn('e',e,function(){input.value+=e;input.focus()}))});return r}
function changed(){render();drawChat();save()}
function remove(list,x,what){if(confirm('Remove this '+what+'?')){list.splice(list.indexOf(x),1);changed()}}

/* ---- likes, comments, one post ---- */
function likeButton(p){
 if(!me){var s=el('span','count','👍 '+p.likes);return s}
 var on=p.likers[me.id];
 return btn('like'+(on?' liked':''),'👍 '+p.likes,function(){p.likers[me.id]=!on;p.likes+=on?-1:1;changed()})}
function comments(p,c){
 p.replies.forEach(function(r){var q=el('p','reply');q.appendChild(nameTag(r[0]));q.appendChild(document.createTextNode(' '));q.appendChild(hl(r[1],pq));
  if(mine(r[0])||admin())q.appendChild(btn('del','Remove',function(){remove(p.replies,r,'comment')}));c.appendChild(q)});
 if(!me){c.appendChild(join());return null}
 var f=el('form','rform'),i=el('input');i.placeholder='Write a comment';i.setAttribute('aria-label','Write a comment');f.appendChild(i);
 f.onsubmit=function(e){e.preventDefault();if(i.value.trim()){p.replies.push([me.id,i.value.trim()]);changed()}};c.appendChild(f);return i}
function editor(c){var e=editing,t=el('textarea'),row=el('div','row'),lab=el('label','addphoto',e.pic?'📷 Change photo':'📷 Add photo'),file=el('input');
 t.value=e.text;t.setAttribute('aria-label','Edit your post');t.oninput=function(){e.text=t.value};file.type='file';file.accept='image/*';file.hidden=true;
 file.onchange=function(){var r=new FileReader();r.onload=function(){e.pic=r.result;render()};if(file.files[0])r.readAsDataURL(file.files[0])};lab.appendChild(file);
 var box=el('div','editor');box.appendChild(t);if(e.pic){var im=el('img');im.src=e.pic;im.alt='Photo on this post';box.appendChild(im)}
 row.appendChild(lab);if(e.pic)row.appendChild(btn(null,'Remove photo',function(){e.pic=null;render()}));
 row.appendChild(btn(null,'Cancel',function(){editing=null;render()}));
 row.appendChild(btn('liked','Save',function(){if(!e.text.trim()&&!e.pic)return;e.p.text=e.text.trim();e.p.photo=e.pic;editing=null;changed()}));box.appendChild(row);c.appendChild(box)}
function card(p){
 var c=el('article','post'),h=el('header'),tools=el('div','tools');h.appendChild(avatar(nameOf(p.by)));
 var w=el('div','who');w.appendChild(nameTag(p.by));w.appendChild(el('small',null,ago(p.t)));h.appendChild(w);
 if(mine(p.by)||admin())tools.appendChild(btn('mini','Remove',function(){remove(data.posts,p,'post')}));
 if(mine(p.by))tools.appendChild(btn('mini','Edit',function(){editing={p:p,text:p.text,pic:p.photo};render()}));
 if(tools.firstChild)c.appendChild(tools);c.appendChild(h);
 if(p.q!=null){var ask=btn('ask','',function(){go('q:'+p.q)});ask.appendChild(el('small',null,'💣 Truth Bomb'));var line_=el('span');line_.appendChild(hl(QUESTIONS[p.q],pq));ask.appendChild(line_);c.appendChild(ask)}
 if(editing&&editing.p===p&&mine(p.by))editor(c);
 else{if(p.text){var tx=el('p','txt');tx.appendChild(hl(p.text,pq));c.appendChild(tx)}
  if(p.photo){var im=el('img');im.src=p.photo;im.alt='Shared photo';im.onclick=function(){show(p)};c.appendChild(im)}}
 var bar=el('div','acts'),input;
 bar.appendChild(likeButton(p));
 bar.appendChild(btn(null,'Comments ('+p.replies.length+')',function(){if(input)input.focus()}));
 c.appendChild(bar);input=comments(p,c);return c}
function feed(list){var box=el('div','feed');list.filter(match).sort(function(a,b){return b.t-a.t}).forEach(function(p){box.appendChild(card(p))});
 if(!box.children.length)box.appendChild(el('p','empty',pq?'Nothing matches "'+pq+'".':'Nothing shared yet.'));return box}

/* ---- the one group chat, as a timeline: no replies, just reactions ---- */
var ICONS=['\u{1F44D}','\u{1F919}','\u2764\uFE0F','\u{1F389}','\u{1F602}','\u{1F942}'],rpop=null;
/* trial: the bride and groom are whoever signs in with their first name */
function couple(n){return /^(kate|katherine)$/i.test(n)?'Bride':/^grant$/i.test(n)?'Groom':''}
function role(id){var p=find(id);return couple(p?p.first:id)}
var replyTo=null;
function tally(m,k){var n=(m.r&&m.r[k])||0;for(var u in m.who||{})if(m.who[u]===k)n++;return n}
function closeReact(){if(rpop){rpop.remove();rpop=null}$$('.msg.pick').forEach(function(x){x.classList.remove('pick')})}
function react(m,k){if(!me)return;m.who=m.who||{};if(m.who[me.id]===k)delete m.who[me.id];else m.who[me.id]=k;closeReact();var top=log.scrollTop;drawChat();log.scrollTop=top;save()}
function pick(m,row,bub){var again=rpop&&rpop.m===m;closeReact();if(again)return;row.classList.add('pick');rpop=el('div','rpop');rpop.m=m;
 if(me)ICONS.forEach(function(k){var x=btn(m.who&&m.who[me.id]===k?'mine':'',k,function(){react(m,k)});x.type='button';rpop.appendChild(x)});else rpop.appendChild(join());
 document.body.appendChild(rpop);
 var r=bub.getBoundingClientRect(),w=rpop.offsetWidth,h=rpop.offsetHeight,y=r.top-h-6;if(y<8)y=r.bottom+6;
 rpop.style.left=Math.max(8,Math.min(r.left+r.width/2-w/2,innerWidth-w-8))+'px';rpop.style.top=y+'px'}
function redrawChat(){var top=log.scrollTop;drawChat();log.scrollTop=top}
function chatRow(m,parent){
 var g=role(m.by),right=g||mine(m.by),row=el('div','msg '+(right?'r':'l')+(g==='Bride'?' bg bride':g?' bg groom':'')+(parent?' answer':'')),col=el('div','mcol'),who_=el('div','mwho'),n=nameTag(m.by),bub=el('div','bub');
 n.textContent='';n.appendChild(hl(nameOf(m.by),cq));who_.appendChild(n);if(g)who_.appendChild(el('span','role',g));
 if(parent)who_.appendChild(el('span','to','↳ to '+nameOf(parent.by)));
 bub.appendChild(hl(m.text,cq));bub.appendChild(el('small',null,ago(m.t)));bub.tabIndex=0;bub.setAttribute('role','button');bub.title='React to this message';
 bub.onclick=function(e){e.stopPropagation();pick(m,row,bub)};bub.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(m,row,bub)}};
 col.appendChild(who_);col.appendChild(bub);
 var chips=el('div','chips');ICONS.forEach(function(k){var c=tally(m,k);if(!c)return;var x=btn(me&&m.who&&m.who[me.id]===k?'mine':'',k+' '+c,function(){if(me)react(m,k);else pick(m,row,bub)});x.type='button';x.onmousedown=function(e){e.stopPropagation()};chips.appendChild(x)});
 /* only the bride and groom may comment on a message */
 if(!parent&&me&&role(me.id)){var rb=btn('say-back','↩ Reply',function(){replyTo=replyTo===m?null:m;redrawChat();var i=$('.replybox input');if(i){i.focus({preventScroll:true});var f=i.form,over=f.offsetTop+f.offsetHeight-log.offsetTop-log.scrollTop-log.clientHeight;if(over>0)log.scrollTop+=over}});rb.type='button';chips.appendChild(rb)}
 if(chips.firstChild)col.appendChild(chips);
 if(mine(m.by)||admin())col.appendChild(btn('del','Remove',function(){remove(parent?parent.replies:data.chat,m,parent?'comment':'message')}));
 row.appendChild(avatar(nameOf(m.by)));row.appendChild(col);return row}
function replyForm(m){var f=el('form','replybox'),i=el('input'),s=el('button',null,'Reply');i.placeholder='Answer '+nameOf(m.by);i.setAttribute('aria-label',i.placeholder);s.type='submit';f.appendChild(i);f.appendChild(s);
 f.onsubmit=function(e){e.preventDefault();if(!i.value.trim())return;(m.replies=m.replies||[]).push({by:me.id,text:i.value.trim(),t:Date.now()});replyTo=null;redrawChat();save()};
 i.onkeydown=function(e){if(e.key==='Escape'){replyTo=null;redrawChat()}};return f}
function drawChat(){if(!log)return;closeReact();log.innerHTML='';data.chat.filter(function(m){return !cq||[m].concat(m.replies||[]).some(function(x){return has(nameOf(x.by)+' '+x.text,cq)})}).forEach(function(m){
 log.appendChild(chatRow(m));(m.replies||[]).forEach(function(x){log.appendChild(chatRow(x,m))});
 if(replyTo===m&&me&&role(me.id))log.appendChild(replyForm(m))});
 if(!log.children.length)log.appendChild(el('p','empty',cq?'No messages match "'+cq+'".':'No messages yet.'))}
document.addEventListener('click',function(e){if(rpop&&!e.target.closest('.rpop,.bub,.chips'))closeReact()},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeReact()});
addEventListener('scroll',closeReact,true);
function groupChat(){
 var c=el('section','panel groupchat');c.appendChild(el('h3',null,'Group chat'));
 if(me){
  var f=el('form','say'),i=el('input'),s=el('button',null,'Send');i.id='say';i.placeholder='Say something to everyone';i.setAttribute('aria-label','Message everyone');s.type='submit';
  f.appendChild(i);f.appendChild(s);c.appendChild(f);c.appendChild(emojis(i));
  f.onsubmit=function(e){e.preventDefault();if(!i.value.trim())return;data.chat.unshift({by:me.id,text:i.value.trim(),t:Date.now()});i.value='';drawChat();log.scrollTop=0;save()}}
 else c.appendChild(join());
 log=el('div','log');c.appendChild(log);
 c.onclick=function(e){if(view!=='chat'&&e.target.isConnected&&!e.target.closest('input,button,form,.emo,.bub,.chips'))go('chat')};
 return c}

/* ---- the post box: one line until clicked, with the Truth Bomb ---- */
var nextQ=0;
function compose(box){box.innerHTML='';
 if(!me){box.appendChild(join());return}
 var f=el('form','compose'),t=el('textarea'),row=el('div','row'),lab=el('label','addphoto','📷 Photo or GIF'),file=el('input'),go_=el('button',null,'Post'),note=el('span','note'),pic=null,q=null;
 var asked=el('div','asked'),words=el('p','q');asked.hidden=true;asked.appendChild(words);
 function open(){f.classList.add('open');measure()}
 function drop(){q=null;asked.hidden=true;t.placeholder='Share a memory, a wish or a photo'}
 asked.appendChild(btn('mini','×',drop));asked.lastChild.title='Drop the question';
 var tb=bomb('Truth Bomb','',function(){q=nextQ;nextQ=(nextQ+1)%QUESTIONS.length;words.textContent=QUESTIONS[q];asked.hidden=false;t.placeholder='Your answer (click the bomb again for another question)';open();t.focus()});
 t.rows=1;t.placeholder='Share a memory, a wish or a photo';t.setAttribute('aria-label','New post');file.type='file';file.accept='image/*';file.hidden=true;go_.type='submit';
 file.onchange=function(){var r=new FileReader();r.onload=function(){pic=r.result;note.textContent='Photo ready';open()};if(file.files[0])r.readAsDataURL(file.files[0])};
 lab.appendChild(file);row.appendChild(lab);row.appendChild(tb);row.appendChild(emojis(t));row.appendChild(note);row.appendChild(go_);
 f.appendChild(asked);f.appendChild(t);f.appendChild(row);
 f.addEventListener('focusin',open);
 document.addEventListener('click',function(e){if(f.isConnected&&!f.contains(e.target)&&!t.value.trim()&&!pic&&q===null){f.classList.remove('open');measure()}});
 f.onsubmit=function(e){e.preventDefault();if(!t.value.trim()&&!pic)return;var p={by:me.id,t:Date.now(),text:t.value.trim(),photo:pic,likes:0,likers:{},replies:[]};if(q!==null)p.q=q;
  data.posts.push(p);t.value='';pic=null;note.textContent='';drop();f.classList.remove('open');pq='';save();go('posts')};
 box.appendChild(f)}

/* ---- create account and settings share these fields ---- */
function select(list,value,empty){var s=el('select');s.appendChild(new Option(empty,''));list.forEach(function(x){s.appendChild(new Option(x,x))});s.value=value||'';return s}
function field(label,input){var l=el('label','field');l.appendChild(el('span',null,label));l.appendChild(input);return l}
function input(value){var i=el('input');i.value=value||'';return i}
function settings(){
 if(!me)return [join()];
 var f=el('form','panel settings'),first=input(me.first),last=input(me.last),team=select(TEAMS,me.team,'Pick a team'),aff=select(AFFS,me.aff,'Pick one'),note=input(me.note),ok=el('button',null,'Save'),said=el('span','note');
 first.required=true;ok.type='submit';note.placeholder='Anything you like';
 f.appendChild(field('First name',first));f.appendChild(field('Last name',last));f.appendChild(field('Team',team));f.appendChild(field('I am their',aff));f.appendChild(field('In your own words',note));
 var row=el('div','row');row.appendChild(said);row.appendChild(ok);f.appendChild(row);
 f.onsubmit=function(e){e.preventDefault();if(!first.value.trim())return;me.first=first.value.trim();me.last=last.value.trim();me.team=team.value;me.aff=aff.value;me.note=note.value.trim();up({kgMe:me});changed();drawPeople();said.textContent='Saved'};
 var out=[f];
 if(me.admin){var a=el('section','panel');a.appendChild(el('h3',null,'Admin'));
  var t=el('select');[1,5,15,30,60].forEach(function(n){t.appendChild(new Option(n+(n===1?' minute (for testing)':' minutes'),n))});t.value=minutes;
  t.onchange=function(){minutes=+t.value;up({kgMinutes:minutes})};a.appendChild(field('Ask "Are you still there?" after',t));
  a.appendChild(el('p','sub','To remove a post, comment or message, press Remove on it. To remove an account, click the name under Online.'));out.push(a)}
 out.push(btn('out','Sign out',function(){up({kgSignOut:true})}));
 return out}

/* ---- the pages ---- */
function panel(title,text,label,done){var c=el('section','panel tile');c.appendChild(el('h3',null,title));c.appendChild(el('p',null,text));
 if(label){var b=btn(null,label,function(){b.textContent=done});c.appendChild(b)}return c}
function grid(cls,kids){var g=el('div','grid '+cls);kids.forEach(function(k){g.appendChild(k)});return g}
function nameRow(label,ids){var c=el('section','panel');c.appendChild(el('h3',null,label+' ('+ids.length+')'));var r=el('div','faces');
 ids.slice().sort(function(a,b){return nameOf(a).localeCompare(nameOf(b))}).forEach(function(id){var x=btn('face','',function(){person(id)});x.appendChild(avatar(nameOf(id)));x.appendChild(el('span',null,nameOf(id)));r.appendChild(x)});c.appendChild(r);return c}
function accounts(){return (me?[me]:[]).concat(everyone())}
function removeAccount(id){
 if(!confirm('Remove '+nameOf(id)+' and everything they posted?'))return;
 data.people=data.people.filter(function(p){return p.id!==id});others=others.filter(function(o){return o.id!==id});
 data.posts=data.posts.filter(function(p){return p.by!==id});data.posts.forEach(function(p){p.replies=p.replies.filter(function(r){return r[0]!==id})});
 data.chat=data.chat.filter(function(m){return m.by!==id});data.chat.forEach(function(m){if(m.who)delete m.who[id];if(m.replies)m.replies=m.replies.filter(function(r){return r.by!==id})});
 ['yes','maybe'].forEach(function(k){data.rsvp[k]=data.rsvp[k].filter(function(x){return x!==id})});
 up({kgDrop:id});view='posts';who=null;changed();drawPeople();report()}
var PAGES={
 chat:function(){return []},
 posts:function(){return [feed(data.posts)]},
 q:function(){return [el('h3','asking',QUESTIONS[qn]),feed(data.posts.filter(function(p){return p.q===qn}))]},
 person:function(){var p=find(who),out=[btn('back','← Back to Posts',function(){go('posts')})];
  if(p)out.push(el('p','sub',[p.aff,p.team?'Team '+p.team:'',p.note?'"'+p.note+'"':''].filter(Boolean).join(' · ')));
  if(admin()&&!mine(who))out.push(btn('out','Remove this account',function(){removeAccount(who)}));
  out.push(feed(data.posts.filter(function(p){return p.by===who||p.replies.some(function(r){return r[0]===who})})));return out},
 photos:function(){
  var list=data.posts.filter(function(p){return p.photo}).sort(function(a,b){return b.likes-a.likes||b.t-a.t});
  var out=[el('p','sub','Ranked by thumbs up. Tap a photo to see it and its comments.')];if(!me)out.push(join());
  out.push(grid('photos',list.map(function(p,n){
   var f=el('figure'),i=el('img');i.src=p.photo;i.alt=p.text||'Shared photo';i.onclick=function(){show(p)};f.appendChild(i);
   var cap=el('figcaption');cap.appendChild(el('b','rank','#'+(n+1)));cap.appendChild(likeButton(p));
   cap.appendChild(el('span',null,'💬 '+p.replies.length));f.appendChild(cap);return f})));return out},
 gifts:function(){return [grid('tiles',[panel('Cash fund','Help them start their life together.','Give a gift','Link coming soon'),
  panel('Registry','Things they picked out.','See the registry','Link coming soon'),
  panel('Honeymoon','Send them somewhere warm.','Add to the trip','Link coming soon')])]},
 rsvp:function(){
  var all=accounts().map(function(p){return p.id}),yes=data.rsvp.yes.filter(function(x){return all.indexOf(x)>=0}),maybe=data.rsvp.maybe;
  var top=el('section','panel');top.appendChild(el('p','big',yes.length+' coming'));top.appendChild(el('p','sub',all.length+' people have created an account'));
  if(!me)top.appendChild(join());else{var on=yes.indexOf(me.id)>=0;top.appendChild(btn(on?'liked':'',on?'You are on the list ✓':'RSVP',function(){if(!on){data.rsvp.yes.push(me.id);changed()}}))}
  return [top,nameRow('Coming',yes),nameRow('Maybe',maybe),nameRow('Not answered yet',all.filter(function(x){return yes.indexOf(x)<0&&maybe.indexOf(x)<0&&x!=='Kate'&&x!=='Grant'}))]},
 teams:function(){return [grid('tiles two',TEAMS.map(function(t){
  var c=nameRow('Team '+t,accounts().filter(function(p){return p.team===t}).map(function(p){return p.id}));
  if(!me)c.appendChild(join());else c.appendChild(btn(me.team===t?'liked':'',me.team===t?'You are in ✓':'Join Team '+t,function(){me.team=t;up({kgMe:me});changed();drawPeople()}));return c}))]},
 games:function(){return [grid('tiles',[wagerTile(),panel('The Shoe Game','Who said it first? Guess before they answer.','Play','Opens closer to the wedding'),
  panel('Then and Now','Match the old photo to the year.','Play','Opens closer to the wedding'),
  panel('Toast Bingo','Fill your card during the speeches.','Play','Opens closer to the wedding')])]},
 day:function(){var line=el('div','timeline');
  [['First','Ceremony','Find your seat.'],['Then','Champagne toast','Meet by the fountain and grab a glass.'],['Next','Dinner and speeches','Phones up for Toast Bingo.'],['Late','Dancing','The floor is open.']]
  .forEach(function(d){var c=el('section','panel step');c.appendChild(el('b',null,d[0]));c.appendChild(el('h3',null,d[1]));c.appendChild(el('p',null,d[2]));line.appendChild(c)});
  return [line,el('p','sub','On the day, updates arrive here and by text.')]},
 settings:settings
};
var WAGER=window.kgWager({el:el,btn:btn,join:join,me:function(){return me},others:function(){return others},
 guests:function(){return data.people},person:person,signIn:function(){up({kgAuth:true})},
 refresh:function(){var y=scrollY;drawSide();render();drawPeople();scrollTo({top:y,behavior:'instant'})}});
function wagerTile(){var c=el('section','panel tile');c.appendChild(el('h3',null,'The Wedding Wager'));c.appendChild(el('p',null,'Call it right and climb the board. Who cries first?'));
 c.appendChild(btn('liked','Play now',function(){go('wager')}));return c}
function render(){
 title.textContent=view==='person'?nameOf(who)+': posts and comments':view==='q'?'Truth Bombs':view==='wager'?'The Wedding Wager':GAL[view]||TITLES[view];
 $('#composebox').hidden=!onPosts();
 document.body.classList.toggle('chatview',view==='chat');document.body.classList.toggle('gallery',!!GAL[view]);document.body.classList.toggle('withside',onPosts()||view==='chat');
 center.className='page-'+view;center.innerHTML='';
 var hero=$('#hero');if(hero)center.appendChild(hero.content.cloneNode(true));
 (view==='wager'?WAGER.page():GAL[view]?gallery():PAGES[view]()).forEach(function(n){center.appendChild(n)});
 $$('[data-w="nav"] a').forEach(function(a){a.classList.toggle('cur',a.dataset.v===(view==='q'?'posts':view==='wager'?'games':view));if(a.dataset.v==='settings')a.hidden=!me});
 if(openPhoto){if(data.posts.indexOf(openPhoto)<0)close_();else draw()}
 measure()}
/* the start page keeps a history for its Back button, so tell it where we are */
function report(){up({kg:'main',url:location.href.split('#')[0],sub:view==='person'?'person:'+who:view==='q'?'q:'+qn:view})}
function setSub(s){editing=null;if(s.indexOf('person:')===0){view='person';who=s.slice(7)}else if(s.indexOf('q:')===0){view='q';qn=+s.slice(2)||0;who=null}else{view=TITLES[s]||GAL[s]||s==='wager'?s:'posts';who=null}
 if(!onPosts())pq='';if(view!=='chat')cq=''}

/* ---- the left column extras: chat search on the chat page, post search and Truth Bombs on Posts ---- */
function search(label,value,fn){var i=el('input','find');i.type='search';i.placeholder=label;i.setAttribute('aria-label',label);i.value=value;i.oninput=function(){fn(i.value.trim())};return i}
var sideBox=$('[data-side]'),sideHome=sideBox.parentNode;
/* on a phone the extras go under the title line, so the line stays in the same place on every page */
function placeSide(){var phone=innerWidth<=900,dock=$('.chatdock'),before=center;
 if(!phone){if(sideBox.parentNode!==sideHome)sideHome.appendChild(sideBox)}
 else if(view==='chat'){if(sideBox.nextSibling!==dock)dock.parentNode.insertBefore(sideBox,dock)}
 else if(sideBox.nextSibling!==before)before.parentNode.insertBefore(sideBox,before)}
function drawSide(){placeSide();$$('[data-side]').forEach(function(box){box.innerHTML='';box.hidden=!(onPosts()||view==='chat'||view==='wager');
 if(view==='wager'){WAGER.winners(box);return}
 if(view==='chat'){box.appendChild(search('Search the chat',cq,function(v){cq=v;drawChat();log.scrollTop=0}));return}
 if(!onPosts())return;
 box.appendChild(search('Search posts',pq,function(v){pq=v;render()}));
 box.appendChild(btn('allposts'+(view==='posts'?' liked':''),'All Posts',function(){pq='';go('posts')}));
 box.appendChild(bomb('Truth Bombs','head'));
 var list=el('div','qlist');QUESTIONS.forEach(function(text,n){var count=data.posts.filter(function(p){return p.q===n}).length,b=btn('qbtn'+(view==='q'&&qn===n?' cur':''),'',function(){go('q:'+n)});
  b.appendChild(el('span',null,text));b.appendChild(el('small',null,count?count+(count===1?' answer':' answers'):'No answers yet'));list.appendChild(b)});box.appendChild(list)})}

/* everything above the line is locked, so a new page simply starts at the top */
function top_(){scrollTo({top:0,behavior:'instant'})}
function go(v){WAGER.close();setSub(v);drawSide();render();drawChat();drawPeople();report();top_()}
function person(id){go('person:'+id)}

/* ---- saving a photo ---- */
function fileName(p){var m=/([^\/]+)\.jpg$/.exec(p.photo),t=/^data:image\/(\w+)/.exec(p.photo);return 'KatherineAndGrant_'+(m?m[1]:'photo')+'.'+(t?t[1].replace('jpeg','jpg'):'jpg')}
function toBlob(url){var c=url.indexOf(','),type=url.slice(5,url.indexOf(';')),s=atob(url.slice(c+1)),n=new Uint8Array(s.length);for(var i=0;i<s.length;i++)n[i]=s.charCodeAt(i);return new Blob([n],{type:type})}
/* a page opened straight from a folder may not read its own pictures, so a copy comes in as a script */
function photoBlob(p){
 if(p.photo.indexOf('data:')===0)return Promise.resolve(toBlob(p.photo));
 if(location.protocol!=='file:')return fetch(p.photo).then(function(r){return r.blob()});
 var stem=/([^\/]+)\.jpg$/.exec(p.photo)[1];
 return new Promise(function(done,fail){var s=el('script');s.src='dl/'+stem+'.js';s.onload=function(){done(toBlob(window.KGDL[stem]));s.remove()};s.onerror=fail;document.head.appendChild(s)})}
function download(p){photoBlob(p).then(function(blob){
 var x={blob:blob,name:fileName(p)};
 if(framed)up({kgSave:x});
 else{var a=el('a');a.href=URL.createObjectURL(blob);a.download=x.name;document.body.appendChild(a);a.click();a.remove()}})}

/* ---- photo popup ---- */
function show(p){openPhoto=p;draw()}
function close_(){openPhoto=null;var m=$('#photo');if(m)m.remove()}
function draw(){var p=openPhoto,m=$('#photo');if(!m){m=el('div');m.id='photo';document.body.appendChild(m);m.onclick=function(e){if(e.target===m)close_()}}
 m.innerHTML='';var box=el('div','sheet');box.appendChild(btn('x','×',close_));
 var d=btn('dl','',function(){download(p)});d.title='Download this photo';d.setAttribute('aria-label','Download this photo');
 d.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>';box.appendChild(d);
 var i=el('img');i.src=p.photo;i.alt=p.text||'Photo';box.appendChild(i);
 var side=el('div','talk');side.appendChild(nameTag(p.by));side.appendChild(el('p','txt',p.text));var l=el('div','acts');l.appendChild(likeButton(p));side.appendChild(l);comments(p,side);box.appendChild(side);m.appendChild(box)}
document.addEventListener('keydown',function(e){if(e.key==='Escape')close_()});

/* ---- menu and Online list ---- */
$$('[data-w="nav"]').forEach(function(b){
 Object.keys(TITLES).forEach(function(v){var a=el('a',null,TITLES[v]);a.href='#';if(v==='posts')a.insertAdjacentHTML('beforeend','<svg class="home" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Home"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>');a.dataset.v=v;a.onclick=function(e){e.preventDefault();go(v)};b.appendChild(a)})});

/* name, then a column for each team */
function line(p,on){
 var b=btn('p'+(on?' on':'')+(p.id===who?' sel':'')+(mine(p.id)?' me':''),'',function(){person(p.id)});
 var n=el('span','pwho');n.appendChild(avatar(p.first));var t=el('span','pn',p.first);t.appendChild(el('small',null,p.aff||' '));n.appendChild(t);b.appendChild(n);
 TEAMS.forEach(function(team){var c=el('span','team '+team[0],p.team===team?'♥':'');if(p.team===team)c.setAttribute('aria-label','Team '+team);b.appendChild(c)});
 return b}
function drawPeople(){$$('[data-w="people"]').forEach(function(box){box.innerHTML='';
 box.parentNode.querySelector('h3').textContent=view==='wager'?'Leaderboard':'Online';
 if(view==='wager'){WAGER.board(box);return}
 var head=el('div','teamhead');head.appendChild(el('span'));head.appendChild(el('span','team K','K'));head.appendChild(el('span','team G','G'));head.children[1].title='Team Katherine';head.children[2].title='Team Grant';box.appendChild(head);
 if(me){var mineList=el('div','plist');mineList.appendChild(line(me,true));box.appendChild(mineList)}
 var rest=everyone().filter(function(p){return !(me&&couple(me.first)&&couple(p.first)===couple(me.first))});
 [[true,'On now'],[false,'Away']].forEach(function(g){var list=rest.filter(function(p){return !!p.on===g[0]}).sort(function(a,b){return a.first.localeCompare(b.first)});
  box.appendChild(el('h4','grp',g[1]+' ('+(list.length+(g[0]&&me?1:0))+')'));var ul=el('div','plist');
  list.forEach(function(p){ul.appendChild(line(p,p.on))});box.appendChild(ul)})})}

/* how tall the locked bars are, so the columns and titles can sit under them */
function measure(){var head=$('.top').offsetHeight,menu=$('.menu'),wide=innerWidth>900,root=document.documentElement.style,chat=$('#chat'),panel=$('#chat .groupchat'),toph=head+(menu&&wide?menu.offsetHeight:0);
 root.setProperty('--headh',head+'px');root.setProperty('--toph',toph+'px');
 if(panel){var tall='';
  if(view==='chat')tall=Math.max(240,wide?innerHeight-toph-24:innerHeight-Math.round(chat.getBoundingClientRect().top+scrollY)-18)+'px';
  else if(wide){var card=$('.menuside:not(.sideonly) .card');tall=Math.max(170,Math.round(Math.max(200,Math.min(card?card.offsetHeight:440,innerHeight*.4))/2))+'px'}
  panel.style.height=tall}
 root.setProperty('--chath',chat.offsetHeight+'px')}

function redraw(){var c=$('#chat');c.innerHTML='';c.appendChild(groupChat());compose($('[data-w="compose"]'));if(!TITLES[view]&&!GAL[view]&&view!=='wager'&&view!=='person'&&view!=='q')view='posts';if(view==='person'&&!find(who)){view='posts';who=null}drawSide();render();drawChat();drawPeople();measure()}
addEventListener('message',function(e){if(e.data&&e.data.kgActive)up({kgActive:true})});
addEventListener('message',function(e){if(!framed||e.source!==parent||!e.data)return;var s=e.data.kgSession;
 if(e.data.kgGo){close_();setSub(e.data.kgGo);drawSide();render();drawChat();drawPeople();top_()}
 if(s){var was=me&&me.id;me=s.me;others=s.others||[];if(me&&couple(me.first)&&(!me.team||!me.aff)){me.team=me.team||(couple(me.first)==='Bride'?'Katherine':'Grant');me.aff=me.aff||couple(me.first);up({kgMe:me})}minutes=s.minutes||30;if(s.data){data=s.data;openPhoto&&close_()}
  redraw();if(was!==(me&&me.id)&&!me&&view==='settings')go('posts');save()}});
/* any sign of life resets the start page's timeout clock */
var last=0;['pointerdown','pointermove','keydown','scroll','touchstart'].forEach(function(n){addEventListener(n,function(){if(Date.now()-last>2000){last=Date.now();up({kgActive:true})}},{passive:true})});

$$('[data-w="count"]').forEach(function(b){b.appendChild(el('b','big',String(Math.max(0,Math.ceil((new Date(2027,5,18)-new Date())/864e5)))));b.appendChild(el('span',null,' days to go'))});
addEventListener('resize',function(){closeReact();placeSide();measure()});addEventListener('load',measure);if(document.fonts)document.fonts.ready.then(measure);
setSub(decodeURIComponent(location.hash.slice(1)));
redraw();report();up({kgHello:true});

/* pretend people arrive and leave, so the list visibly reorders */
var movers=['Ben','Emma','Helen','Sam'],turn=0;
setInterval(function(){var n=movers[turn++%movers.length];data.people.forEach(function(p){if(p.id===n)p.on=!p.on});drawPeople()},7000);
})();
