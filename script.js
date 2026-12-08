const $=i=>document.getElementById(i),c=$('w'),x=c.getContext('2d'),arc=(Math.PI*2)/37;
let cr=parseInt(localStorage.getItem('wheelCredits'))||0,rt=0,bz=0,sk=0,tempCrown=false;$('cr').textContent=cr;
const add=n=>{cr+=n;$('cr').textContent=cr;localStorage.setItem('wheelCredits',cr)};
const reds=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
for(let i=0;i<37;i++){
    const a=i*arc;x.beginPath();x.fillStyle=i===0?'#27ae60':reds.has(i)?'#c0392b':'#1e2229';x.moveTo(190,190);x.arc(190,190,190,a,a+arc);x.fill();x.stroke();
    x.save();x.translate(190,190);x.rotate(a+arc/2);x.textAlign="right";x.fillStyle="#fff";x.font="bold 12px sans-serif";x.fillText(i,174,4);x.restore();
}
const numsEl=$('rl-nums');
for(let r=3;r>=1;r--)for(let col=0;col<12;col++){
    const n=col*3+r,d=document.createElement('div');
    d.className=`rb ${reds.has(n)?'rb-red':'rb-blk'}`;d.dataset.t='num';d.dataset.v=n;d.textContent=n;numsEl.appendChild(d);
}
let rlBet={t:'num',v:'0',lbl:'Numéro 0 (x36)'},rlStake=10;
const updRl=()=>{const v=Math.max(1,parseInt($('rl-bet').value)||1);rlStake=v;$('sp').textContent=`Lancer la roulette (${v})`;$('m1').textContent=`Pari sélectionné : ${rlBet.lbl} • Mise : ${v} crédits`;$('m1').style.color=''};
document.querySelectorAll('.chip').forEach(ch=>ch.onclick=()=>{
    if(bz)return;document.querySelectorAll('.chip').forEach(el=>el.classList.remove('act'));ch.classList.add('act');
    $('rl-bet').value=ch.dataset.m;updRl();
});
$('rl-bet').oninput=()=>{document.querySelectorAll('.chip').forEach(el=>el.classList.toggle('act',el.dataset.m===$('rl-bet').value));updRl()};
document.querySelectorAll('.rb').forEach(b=>b.onclick=()=>{
    if(bz)return;document.querySelectorAll('.rb').forEach(el=>el.classList.remove('act'));b.classList.add('act');
    const t=b.dataset.t,v=b.dataset.v,lbl=t==='num'?`Numéro ${v} (x36)`:b.textContent;
    rlBet={t,v,lbl};updRl();
});
const go=v=>{if(!bz){['menu','g1','g2','g3','g4','shop'].forEach(k=>$(k).classList.toggle('hid',k!==v));document.querySelector('.mn').classList.toggle('no-bg',v==='shop')}};
$('c1').onclick=()=>go('g1');$('c2').onclick=()=>go('g2');$('c3').onclick=()=>go('g3');$('c4').onclick=()=>go('g4');
$('logo').onclick=$('b1').onclick=$('b2').onclick=$('b3').onclick=$('b4').onclick=$('b5').onclick=()=>go('menu');
$('sp').onclick=()=>{
    if(bz)return;const stk=parseInt($('rl-bet').value);
    if(isNaN(stk)||stk<1){$('m1').textContent="⚠️ Mise invalide";$('m1').style.color="#e6b800";return}
    if(cr<stk){$('m1').textContent=`❌ ${stk} crédits requis !`;$('m1').style.color="#e74c3c";return}
    add(-stk);bz=1;$('sp').disabled=1;$('m1').textContent="Les jeux sont faits, rien ne va plus...";$('m1').style.color="";
    const w=Math.floor(Math.random()*37),sg=360/37,tg=270-(w*sg)-(sg/2);
    let d=tg-(rt%360);if(d<0)d+=360;rt+=2160+d;c.style.transform=`rotate(${rt}deg)`;
    setTimeout(()=>{
        bz=0;$('sp').disabled=0;let mult=0;const {t,v}=rlBet;
        if(t==='num'&&w===+v)mult=36;
        else if(w>0){
            if(t==='col'&&((v==='red'&&reds.has(w))||(v==='blk'&&!reds.has(w))))mult=2;
            if(t==='par'&&((v==='even'&&w%2===0)||(v==='odd'&&w%2===1)))mult=2;
            if(t==='half'&&((v==='1'&&w<=18)||(v==='2'&&w>=19)))mult=2;
            if(t==='doz'&&((v==='1'&&w<=12)||(v==='2'&&w>=13&&w<=24)||(v==='3'&&w>=25)))mult=3;
        }
        const colName=w===0?'Vert':reds.has(w)?'Rouge':'Noir';
        if(mult>0){const gain=stk*mult;add(gain);$('m1').textContent=`🎉 Tombé sur ${w} (${colName}) ! Gagné +${gain} crédits`;$('m1').style.color="#2ecc71"}
        else{$('m1').textContent=`Perdu ! Tombé sur ${w} (${colName})`;$('m1').style.color="#e74c3c"}
    },4000);
};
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
let dk=[],ph=[],dh=[],bjOn=0;
const sc=h=>{let s=0,a=0;h.forEach(k=>{if(k.v==='A'){a++;s+=11}else s+=['J','Q','K'].includes(k.v)?10:+k.v});while(s>21&&a>0){s-=10;a--}return s};
const rnd=(h,id,animFrom=0)=>{
    const el=$(id);
    el.innerHTML=h.map((k,i)=>{
        const cls=i>=animFrom?'deal-start':'';
        return `<div class="pcard ${['♥','♦'].includes(k.s)?'red':''} ${cls}">${k.v}${k.s}</div>`;
    }).join('');
    el.querySelectorAll('.deal-start').forEach((card,idx)=>{
        setTimeout(()=>requestAnimationFrame(()=>card.classList.remove('deal-start')),idx*160+20);
    });
};
function bjEnd(txt,col,win){bjOn=0;$('bj-new').classList.remove('hid');$('bj-hit').classList.add('hid');$('bj-stand').classList.add('hid');rnd(dh,'d-cards',1);$('d-sc').textContent=sc(dh);$('m3').textContent=txt;$('m3').style.color=col;if(win)add(win)}
$('bj-new').onclick=()=>{
    if(cr<25){$('m3').textContent="❌ 25 crédits requis !";$('m3').style.color="#e74c3c";return}
    add(-25);dk=[];['♠','♥','♦','♣'].forEach(s=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'].forEach(v=>dk.push({v,s})));
    dk.sort(()=>Math.random()-.5);ph=[dk.pop(),dk.pop()];dh=[dk.pop()];bjOn=1;
    $('bj-new').classList.add('hid');$('bj-hit').classList.remove('hid');$('bj-stand').classList.remove('hid');
    rnd(ph,'p-cards',0);rnd(dh,'d-cards',0);$('p-sc').textContent=sc(ph);$('d-sc').textContent=sc(dh);$('m3').textContent="Tirer ou Rester ?";$('m3').style.color="";
    if(sc(ph)===21)bjEnd("🎉 BLACKJACK ! (+50 crédits)","#2ecc71",50);
};
$('bj-hit').onclick=()=>{
    if(!bjOn)return;ph.push(dk.pop());rnd(ph,'p-cards',ph.length-1);const p=sc(ph);$('p-sc').textContent=p;
    if(p>21)bjEnd(`💥 Dépassé (${p}) ! Perdu.`,"#e74c3c",0);else if(p===21)$('bj-stand').click();
};
$('bj-stand').onclick=()=>{
    if(!bjOn)return;while(sc(dh)<17)dh.push(dk.pop());const p=sc(ph),d=sc(dh);
    if(d>21||p>d)bjEnd(`🎉 Gagné ! ${p} contre ${d} (+50)`,"#2ecc71",50);
    else if(p===d)bjEnd(`🤝 Égalité (${p}) ! Mise rendue (+25)`,"#f1c40f",25);
    else bjEnd(`Perdu ! ${p} contre ${d}`,"#e74c3c",0);
};
const syms=['🍒','🍋','🔔','💎','7️⃣'];
$('sl-btn').onclick=()=>{
    if(bz)return;if(cr<20){$('m4').textContent="❌ 20 crédits requis !";$('m4').style.color="#e74c3c";return}
    add(-20);bz=1;$('sl-btn').disabled=1;$('m4').textContent="Les rouleaux tournent...";$('m4').style.color="";
    const reels=[$('r1'),$('r2'),$('r3')];reels.forEach(r=>r.classList.add('spin'));
    const res=[0,1,2].map(()=>syms[Math.floor(Math.random()*syms.length)]);
    const [s1,s2,s3]=res;
    const iv=setInterval(()=>reels.forEach(r=>{if(r.classList.contains('spin'))r.textContent=syms[Math.floor(Math.random()*syms.length)]}),80);
    [700,1150,1600].forEach((t,i)=>setTimeout(()=>{
        const rl=reels.at(i);rl.classList.remove('spin');rl.textContent=res.at(i);
        if(i===2){
            clearInterval(iv);bz=0;$('sl-btn').disabled=0;
            if(s1===s2&&s2===s3){const g=s1==='7️⃣'?250:100;add(g);$('m4').textContent=`🎉 JACKPOT ${res.join('')} (+${g})`;$('m4').style.color="#2ecc71"}
            else if(s1===s2||s2===s3||s1===s3){add(30);$('m4').textContent=`✨ Paire ! (+30 crédits)`;$('m4').style.color="#f1c40f"}
            else{$('m4').textContent="Perdu ! Retentez votre chance";$('m4').style.color="#e74c3c"}
        }
    },t));
};
let isEarly=localStorage.getItem('orvexEarlyShop')==='1';
function syncShop(on){
    isEarly=on;$('shop-soon').classList.toggle('hid',on);$('shop-real').classList.toggle('hid',!on);
    $('buy').textContent=on?'Gratuit (Test)':'500 Crédits';
    if(!on){tempCrown=false;document.querySelector('.cr').innerHTML=`Crédits : <span id="cr">${cr}</span>`}
}
if($('early-shop')){$('early-shop').checked=isEarly;syncShop(isEarly);$('early-shop').onchange=e=>{localStorage.setItem('orvexEarlyShop',e.target.checked?'1':'0');syncShop(e.target.checked)}}
$('bs').onclick=()=>{if(bz||!$('shop').classList.contains('hid'))return;bz=1;$('fd').classList.add('on');setTimeout(()=>{bz=0;go('shop');$('fd').classList.remove('on')},3450)};
$('buy').onclick=()=>{
    if(isEarly){
        tempCrown=true;document.querySelector('.cr').innerHTML=`👑 Crédits : <span id="cr">${cr}</span>`;
        $('ms').textContent="✅ Couronne d'Or équipée (temporaire) !";$('ms').style.color="#2ecc71";return;
    }
    if(cr<500){$('ms').textContent=`❌ Manque ${500-cr} crédits !`;$('ms').style.color="#e74c3c";return}
    add(-500);$('ms').textContent="✅ Couronne d'Or achetée !";$('ms').style.color="#2ecc71";
};
$('st').onclick=()=>$('md').classList.add('act');$('cl').onclick=()=>$('md').classList.remove('act');
$('th').onclick=()=>{const l=document.body.classList.toggle('light');$('th').textContent=l?'🌙 Mode sombre':'☀️ Mode clair'};
if($('rl-tuto'))$('rl-tuto').onclick=()=>$('tuto-md')?.classList.add('act');
if($('tuto-cl'))$('tuto-cl').onclick=()=>$('tuto-md')?.classList.remove('act');
$('cmd-btn').onclick=()=>{$('cmd-md').classList.add('act');$('pin-in').value='';$('cmd-in').value='';$('cmd-msg').textContent='';$('pin-box').classList.remove('hid');$('con-box').classList.add('hid');$('cmd-title').textContent="🔒 Code d'accès"};
$('cmd-cl').onclick=()=>$('cmd-md').classList.remove('act');
$('pin-ok').onclick=()=>{
    if($('pin-in').value==='1901'){$('pin-box').classList.add('hid');$('con-box').classList.remove('hid');$('cmd-title').textContent='💻 Console ADMIN';$('cmd-msg').textContent=''}
    else{$('cmd-msg').textContent='❌ Code incorrect';$('cmd-msg').style.color='#e74c3c'}
};
$('cmd-run').onclick=()=>{
    const pts=$('cmd-in').value.trim().toLowerCase().split(' ').filter(Boolean);
    const [cIn,aStr,unit]=pts;
    const cmd=String.fromCharCode(47)+'give';
    const amt=parseInt(aStr);
    if(pts.length===3&&cIn===cmd&&unit==='crd'&&amt>0){
        add(amt);$('cmd-msg').textContent=`✅ +${amt} crédits ajoutés !`;$('cmd-msg').style.color='#2ecc71';$('cmd-in').value='';
    }else{$('cmd-msg').textContent=`❌ Commande inconnue (ex: ${cmd} 100 crd)`;$('cmd-msg').style.color='#e74c3c'}
};
