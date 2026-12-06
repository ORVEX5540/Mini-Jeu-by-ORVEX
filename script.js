const $=i=>document.getElementById(i),c=$('w'),x=c.getContext('2d'),arc=Math.PI/16;
let cr=parseInt(localStorage.getItem('wheelCredits'))||0,rt=0,bz=0,sk=0;
let us=JSON.parse(localStorage.getItem('orvexUsers'))||{},cu=localStorage.getItem('orvexCur')||null;
$('cr').textContent=cr;
const sv=()=>localStorage.setItem('orvexUsers',JSON.stringify(us));
function add(n){cr+=n;$('cr').textContent=cr;localStorage.setItem('wheelCredits',cr);if(cu&&us[cu]){us[cu].cr=cr;sv()}}
for(let i=0;i<32;i++){
const a=i*arc;x.beginPath();x.fillStyle=i%2?'#2c313a':'#e74c3c';x.moveTo(160,160);x.arc(160,160,160,a,a+arc);x.fill();x.stroke();
x.save();x.translate(160,160);x.rotate(a+arc/2);x.textAlign="right";x.fillStyle="#fff";x.font="bold 11px sans-serif";x.fillText(i+1,146,4);x.restore();
}
const go=v=>['g1','g2','shop','rank'].forEach(k=>$(k).classList.toggle('hid',k!==v));
$('sp').onclick=()=>{
if(bz)return;const n=parseInt($('bet').value);
if(isNaN(n)||n<1||n>32){$('m1').textContent="⚠️ Numéro invalide";$('m1').style.color="#e6b800";return}
bz=1;$('sp').disabled=1;$('m1').textContent="La roue tourne...";$('m1').style.color="";
const w=Math.floor(Math.random()*32)+1,sg=360/32,tg=270-((w-1)*sg)-(sg/2);
let d=tg-(rt%360);if(d<0)d+=360;rt+=2160+d;c.style.transform=`rotate(${rt}deg)`;
setTimeout(()=>{bz=0;$('sp').disabled=0;if(w===n){add(100);$('m1').textContent=`🎉 Bravo ! ${w} (+100)`;$('m1').style.color="#2ecc71"}else{$('m1').textContent=`Dommage ! Tombé sur ${w}`;$('m1').style.color="#e74c3c"}},4000);
};
$('to2').onclick=()=>{if(!bz)go('g2')};$('to1').onclick=()=>{if(!bz)go('g1')};
function fl(ch){
if(bz)return;if(cr<15){$('m2').textContent="❌ 15 crédits requis !";$('m2').style.color="#e74c3c";return}
add(-15);bz=1;$('bp').disabled=$('bf').disabled=1;$('cn').classList.add('fl');$('m2').textContent="Lancer...";$('m2').style.color="";
setTimeout(()=>{
$('cn').classList.remove('fl');const r=Math.random()<.5?'PILE':'FACE';$('cn').textContent=r;bz=0;$('bp').disabled=$('bf').disabled=0;
if(r===ch){sk=Math.min(sk+1,5);const g=20+(sk-1)*5;add(g);$('cm').textContent=sk>1?`🔥 Combot X${sk}${sk===5?' MAX':''}`:'';$('m2').textContent=`🎉 Gagné ! ${r} (+${g})`;$('m2').style.color="#2ecc71"}
else{sk=0;$('cm').textContent='';$('m2').textContent=`Perdu ! Tombé sur ${r}`;$('m2').style.color="#e74c3c"}
},600);
}
$('bp').onclick=()=>fl('PILE');$('bf').onclick=()=>fl('FACE');
$('bs').onclick=()=>{if(bz||!$('shop').classList.contains('hid'))return;bz=1;$('fd').classList.add('on');setTimeout(()=>{go('shop');$('fd').classList.remove('on');bz=0},3450)};
function buy(co,nm){if(cr<co){$('ms').textContent=`❌ Manque ${co-cr} crédits !`;$('ms').style.color="#e74c3c";return}add(-co);$('ms').textContent=`✅ Acheté : ${nm} !`;$('ms').style.color="#2ecc71"}
function rk(){
const lg=cu&&us[cu];$('ab').classList.toggle('hid',!!lg);$('rl').classList.toggle('hid',!lg);$('lo').classList.toggle('hid',!lg);
if(!lg){$('mr').textContent="Inscrivez-vous pour apparaître dans le classement !";$('mr').style.color="";return}
us[cu].cr=cr;sv();const sr=Object.entries(us).sort((a,b)=>b[1].cr-a[1].cr);
$('rl').innerHTML=sr.map(([u,d],i)=>`<div class="rr ${u===cu?'rm':''}"><span>#${i+1} ${u}</span><span>${d.cr} 💰</span></div>`).join('');
$('mr').textContent=`Connecté : ${cu}`;$('mr').style.color="#2ecc71";
}
$('br').onclick=()=>{if(!bz){rk();go('rank')}};
$('abtn').onclick=()=>{
const u=$('un').value.trim(),p=$('up').value;
if(!u||!p){$('mr').textContent="⚠️ Pseudo et mot de passe requis";$('mr').style.color="#e6b800";return}
if(us[u]){if(us[u].pw!==p){$('mr').textContent="❌ Mot de passe incorrect !";$('mr').style.color="#e74c3c";return}cr=us[u].cr;$('cr').textContent=cr;localStorage.setItem('wheelCredits',cr)}
else{us[u]={pw:p,cr:cr};sv()}
cu=u;localStorage.setItem('orvexCur',u);rk();
};
$('lo').onclick=()=>{cu=null;localStorage.removeItem('orvexCur');rk()};
$('st').onclick=()=>$('md').classList.add('act');$('cl').onclick=()=>$('md').classList.remove('act');
$('th').onclick=()=>{const l=document.body.classList.toggle('light');$('th').textContent=l?'🌙 Mode sombre':'☀️ Mode clair'};
