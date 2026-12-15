var $=function(i){return document.getElementById(i)};
var W={soz:"kitob maktab do'st oila uy shahar bahor qish yoz kuz quyosh oy yulduz daryo tog' bog' gul daraxt non choy suv yo'l mashina samolyot telefon kompyuter dastur o'quvchi o'qituvchi savol javob vaqt kun tun sabr bilim mehnat tinchlik quvonch tabassum sayohat musiqa rasm qalam daftar stol deraza eshik olma anor uzum nok qovun".split(" "),
maqol:["Ilm olish najot yo'li","Oz-oz o'rganib dono bo'lur","Birlashgan o'zar birlashmagan to'zar","Mehnat qilsang rohat ko'rarsan","Yaxshi so'z jon ozig'i","Sabr tagi sariq oltin","Bir yigitga yetmish hunar oz","Ko'p yashagan emas ko'p o'qigan biladi","Do'st boshga kulfat tushganda bilinar","Tinchlik bor joyda baraka bor"],
yil:["Yangi yil muborak bo'lsin","Archa yonida bayram qilamiz","Qor yog'moqda va hamma xursand","2027 yil omad keltirsin","Sovg'alar archa ostida kutmoqda","Qorbobo hammaga sovg'a olib keladi","Yangi yilda yangi maqsadlar qo'yamiz","Soat o'n ikkida tilak tilaymiz","Stolda palov va shirinliklar bor","Do'stlar bilan qorda o'ynaymiz"],
raqam:"2027 15-yanvar 100% +998 3.14 A1B2 12:30 2026 #tez 50so'm 7/24 v2.0 @uz 99% 1-sinf 365 kun".split(" ")};
var N={soz:"So‘zlar",maqol:"Maqollar",yil:"Yangi yil",raqam:"Raqamlar"},DUR=[15,30,60],DN={15:"Oson 15s",30:"O‘rta 30s",60:"Qiyin 60s"};
var SEED={15:[["Jasur",62],["Madina",55],["Sardor",48],["Dilnoza",41],["Bekzod",34]],30:[["Madina",71],["Jasur",64],["Sardor",57],["Dilnoza",49],["Bekzod",42]],60:[["Jasur",78],["Madina",70],["Sardor",63],["Dilnoza",55],["Bekzod",47]]};
var dur=30,typ="soz",words=[],idx=0,ok=0,typed=0,left=30,tmr=null,started=false,done=false;
function norm(s){return s.replace(/[‘’ʻ`´]/g,"'")}
function gen(){var a=[],i;if(typ=="soz"||typ=="raqam"){for(i=0;i<160;i++)a.push(W[typ][Math.random()*W[typ].length|0])}
 else{var s=W[typ].slice().sort(function(){return Math.random()-.5});while(a.length<160)s.forEach(function(x){a=a.concat(x.split(" "))})}return a}
function btns(id,items,cur,f){$(id).innerHTML="";items.forEach(function(it){var b=document.createElement("button");b.textContent=it[1];b.className=it[0]==cur?"on":"";b.onclick=function(){f(it[0])};b.style.marginRight="6px";$(id).appendChild(b)})}
function menu(){btns("lv",DUR.map(function(d){return[d,DN[d]]}),dur,function(d){dur=d;reset()});btns("tp",Object.keys(N).map(function(k){return[k,N[k]]}),typ,function(k){typ=k;reset()})}
function reset(){clearInterval(tmr);started=done=false;idx=ok=typed=0;left=dur;words=gen();$("words").innerHTML=words.map(function(w,i){return"<span id=w"+i+">"+w.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</span>"}).join(" ");$("w0").className="cur";$("words").scrollTop=0;$("inp").value="";$("inp").disabled=false;$("res").style.display="none";$("tm").textContent=dur;$("wp").textContent=0;$("ac").textContent=100;$("lt").textContent=DN[dur];menu();board();$("inp").focus()}
function wpm(){var t=dur-left;return t>0?Math.round(ok/5/(t/60)):0}
function tick(){left--;$("tm").textContent=left;$("wp").textContent=wpm();if(left<=0)finish()}
$("inp").addEventListener("input",function(){if(done)return;if(!started){started=true;tmr=setInterval(tick,1000)}
 var v=norm(this.value),w=norm(words[idx]),c=$("w"+idx);
 if(/\s$/.test(v)){var t=v.trim();typed+=w.length+1;if(t==w){ok+=w.length+1;c.className="ok"}else c.className="bad";idx++;this.value="";c=$("w"+idx);c.className="cur";$("words").scrollTop=Math.max(0,c.offsetTop-$("words").offsetTop-40);$("ac").textContent=typed?Math.round(ok/typed*100):100}
 else c.className=w.indexOf(v)==0?"cur":"cur err"});
function load(d){try{var r=JSON.parse(localStorage.getItem("tezyoz"+d));if(r&&r.length)return r}catch(e){}return SEED[d].slice()}
function save(d,l){try{localStorage.setItem("tezyoz"+d,JSON.stringify(l))}catch(e){}}
function board(me){var l=load(dur);$("lb").innerHTML=l.map(function(r,i){return"<tr"+(me===i?' class="me"':"")+"><td>"+(i+1)+(i==0?" 🥇":"")+"</td><td></td><td>"+r[1]+"</td></tr>"}).join("");[].forEach.call($("lb").rows,function(tr,i){tr.cells[1].textContent=l[i][0]})}
function finish(){clearInterval(tmr);done=true;$("inp").disabled=true;var s=wpm(),a=typed?Math.round(ok/typed*100):100,l=load(dur),r=$("res");r.style.display="block";
 r.innerHTML="<b style=\"font-size:20px\">Natija: "+s+" so‘z/daq, aniqlik "+a+"%</b><div id=ex></div>";
 var top=s>0&&(l.length<5||s>l[l.length-1][1]);
 if(top){$("ex").innerHTML="<p>🎉 Siz TOP-5 ga kirdingiz! Ismingizni yozing:</p><input id=nm maxlength=14 placeholder=Ism><button id=sv class=on>Saqlash</button>";
  $("sv").onclick=function(){var n=$("nm").value.trim()||"Mehmon";l.push([n,s]);l.sort(function(x,y){return y[1]-x[1]});var p=l.findIndex(function(x){return x[0]==n&&x[1]==s});l=l.slice(0,5);save(dur,l);board(p);$("ex").innerHTML="<p>Saqlandi! Reytingdagi o‘rningiz: "+(p+1)+".</p>"}}
 else $("ex").innerHTML="<p>TOP-5 ga kirish uchun "+(l[l.length-1][1]+1)+" so‘z/daq kerak. Yana urinib ko‘ring!</p>"}
$("rs").onclick=reset;
document.addEventListener("keydown",function(e){if(e.key=="Tab"){e.preventDefault();reset()}});
// 2027 countdown
function cd(){var d=new Date(2027,0,1)-new Date();if(d<=0){$("cd").textContent="Yangi yil muborak! 🎉";return}var D=d/864e5|0,h=d/36e5%24|0,m=d/6e4%60|0,s=d/1e3%60|0,p=function(x){return(x<10?"0":"")+x};$("cd").textContent=D+" kun "+p(h)+":"+p(m)+":"+p(s)}
cd();setInterval(cd,1000);
// themes
var TH=[["light","Qish"],["dark","Tun"],["green","Zumrad"]],ti=0;
$("th").onclick=function(){ti=(ti+1)%3;document.documentElement.setAttribute("data-theme",TH[ti][0]);this.textContent="Mavzu: "+TH[ti][1]};
// decor
var C=["#e63946","#3a86ff","#ffbe0b","#8338ec","#06d6a0","#ff7b00"];
[].forEach.call(document.querySelectorAll(".bb"),function(c){c.onclick=function(){var i=C.indexOf(c.getAttribute("fill"));c.setAttribute("fill",C[(i+1)%C.length]);$("bu").textContent="Shar rangi o‘zgardi ✨"}});
$("star").onclick=function(){var t=["Yulduz yonmoqda! 2027 yil omadli bo‘lsin ⭐","Tilak tiling: bu yil tezroq yozishni o‘rganasiz!"];$("bu").textContent=t[Math.random()*2|0]};
$("sm").onclick=function(){var t=["Yangi yil muborak! 🎁","Qor juda yaxshi, lekin burnim sovib ketdi 🥕","Har kuni 10 daqiqa mashq qiling, natija bo‘ladi.","Tezlikdan oldin aniqlik muhim!"];$("bu").textContent=t[Math.random()*t.length|0]};
// clickable snowflakes
var snow=true,fl=[];
function mk(){var b=document.createElement("button");b.className="flake";b.textContent=["❄️","❅","❆"][Math.random()*3|0];b.setAttribute("aria-label","Qor parchasi");b.style.left=Math.random()*95+"%";b.style.animationDuration=8+Math.random()*10+"s";b.style.animationDelay=-Math.random()*10+"s";b.onclick=function(){b.textContent="✨";setTimeout(function(){b.style.left=Math.random()*95+"%";b.textContent="❄️"},300);$("bu").textContent="Qor parchasi ushlandi! ❄️"};document.body.appendChild(b);fl.push(b)}
for(var i=0;i<14;i++)mk();
$("sn").onclick=function(){snow=!snow;fl.forEach(function(f){f.style.display=snow?"":"none"});this.textContent="Qor: "+(snow?"yoqilgan":"o‘chirilgan");this.className=snow?"on":""};
reset();
