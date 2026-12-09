const $=i=>document.getElementById(i),c=$('w'),x=c.getContext('2d'),arc=(Math.PI*2)/37;
let cr=parseInt(localStorage.getItem('wheelCredits'))||0,rt=0,bz=0,sk=0,hasCrown=localStorage.getItem('orvexCrown')==='1',tempCrown=false,hasSlot2=localStorage.getItem('orvexSlot2')==='1',tempSlot2=false,admX2=false;$('cr').textContent=cr;
let sndOn=localStorage.getItem('orvexSnd')!=='0',actx=null;$('snd-btn').textContent=sndOn?'🔊':'🔇';
const tone=(f,d=.08,tp='sine',v=.12)=>{
    if(!sndOn)return;
    try{
        if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();
        if(actx.state==='suspended')actx.resume();
        const o=actx.createOscillator(),g=actx.createGain();o.type=tp;o.frequency.value=f;
        g.gain.setValueAtTime(v,actx.currentTime);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d);
        o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+d);
    }catch(e){}
};
const sfx={
    clk:()=>tone(650,.04,'triangle',.09),
    chip:()=>tone(980,.05,'sine',.11),
    tick:()=>tone(420,.025,'square',.05),
    card:()=>tone(520,.05,'triangle',.08),
    win:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.14,'triangle',.14),i*85)),
    jackpot:()=>[523,659,784,1046,784,1046,1318].forEach((f,i)=>setTimeout(()=>tone(f,.16,'square',.12),i*80)),
    lose:()=>[330,260,196].forEach((f,i)=>setTimeout(()=>tone(f,.16,'sawtooth',.09),i*110))
};
$('snd-btn').onclick=()=>{sndOn=!sndOn;localStorage.setItem('orvexSnd',sndOn?'1':'0');$('snd-btn').textContent=sndOn?'🔊':'🔇';if(sndOn)sfx.clk()};
let stData=JSON.parse(localStorage.getItem('orvexStats')||'null')||{p:0,w:0,best:0,won:0};
const recStat=gain=>{stData.p++;if(gain>0){stData.w++;stData.won+=gain;if(gain>stData.best)stData.best=gain}localStorage.setItem('orvexStats',JSON.stringify(stData))};
const add=n=>{if(n>0&&admX2)n*=2;cr+=n;$('cr').textContent=cr;localStorage.setItem('wheelCredits',cr)};
const reds=new Set('1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36'.split(',').map(Number));
const wheelOrder='0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26'.split(',').map(Number);
wheelOrder.forEach((num,i)=>{
    const a=i*arc;x.beginPath();x.fillStyle=num===0?'#27ae60':reds.has(num)?'#c0392b':'#1e2229';x.moveTo(190,190);x.arc(190,190,190,a,a+arc);x.fill();x.stroke();
    x.save();x.translate(190,190);x.rotate(a+arc/2);x.textAlign="right";x.fillStyle="#fff";x.font="bold 12px sans-serif";x.fillText(num,174,4);x.restore();
});
const numsEl=$('rl-nums');
for(let r=3;r>=1;r--)for(let col=0;col<12;col++){
    const n=col*3+r,d=document.createElement('div');
    d.className=`rb ${reds.has(n)?'rb-red':'rb-blk'}`;d.dataset.t='num';d.dataset.v=n;d.textContent=n;numsEl.appendChild(d);
}
let activeSlot=0,bets=[{t:'num',v:'0',lbl:'Numéro 0 (x36)'},{t:'col',v:'red',lbl:'ROUGE (x2)'}];
const slot2On=()=>hasSlot2||tempSlot2,crownOn=()=>hasCrown||tempCrown;
const isConflict=(a,b)=>(a.t===b.t&&a.v===b.v)||(a.t===b.t&&['col','par','half'].includes(a.t)&&a.v!==b.v);
const clampBet=(el,min)=>{let v=parseInt(el.value);if(isNaN(v)||v<min)return min;if(v>10000){v=10000;el.value=10000}return v};
const updRl=()=>{
    const s0=clampBet($('rl-bet-0'),1),s1=slot2On()?clampBet($('rl-bet-1'),1):0,tot=s0+s1;
    $('slbl-0').textContent=bets.at(0).lbl;$('slbl-1').textContent=bets.at(1).lbl;
    $('sp').textContent=`Lancer la roulette (${tot})`;
    $('m1').textContent=slot2On()?`Pari 1 : ${bets.at(0).lbl} (${s0}) • Pari 2 : ${bets.at(1).lbl} (${s1})`:`Pari 1 : ${bets.at(0).lbl} • Mise : ${s0} crédits`;
    $('m1').style.color='';
};
const markBoard=()=>{
    document.querySelectorAll('.rb').forEach(b=>{
        b.classList.toggle('act',b.dataset.t===bets.at(0).t&&b.dataset.v===bets.at(0).v);
        b.classList.toggle('act2',slot2On()&&b.dataset.t===bets.at(1).t&&b.dataset.v===bets.at(1).v);
    });
};
$('scol-0').onclick=()=>{if(!bz){sfx.clk();activeSlot=0;$('scol-0').classList.add('sel');$('scol-1').classList.remove('sel')}};
$('scol-1').onclick=()=>{if(!bz&&slot2On()){sfx.clk();activeSlot=1;$('scol-1').classList.add('sel');$('scol-0').classList.remove('sel')}};
document.querySelectorAll('.chip').forEach(ch=>ch.onclick=e=>{
    e.stopPropagation();if(bz)return;sfx.chip();const s=+ch.dataset.s;activeSlot=s;
    $('scol-0').classList.toggle('sel',s===0);$('scol-1').classList.toggle('sel',s===1);
    document.querySelectorAll(`.chip[data-s="${s}"]`).forEach(el=>el.classList.remove('act'));ch.classList.add('act');
    $(`rl-bet-${s}`).value=ch.dataset.m;updRl();
});
document.querySelectorAll('.rl-in').forEach(inp=>inp.oninput=()=>{
    if(parseInt(inp.value)>10000)inp.value=10000;
    const s=+inp.dataset.s;document.querySelectorAll(`.chip[data-s="${s}"]`).forEach(el=>el.classList.toggle('act',el.dataset.m===inp.value));updRl();
});
document.querySelectorAll('.rb').forEach(b=>b.onclick=()=>{
    if(bz)return;const t=b.dataset.t,v=b.dataset.v,lbl=t==='num'?`Numéro ${v} (x36)`:b.textContent,cand={t,v,lbl};
    if(slot2On()&&isConflict(cand,bets.at(1-activeSlot))){
        sfx.lose();$('m1').textContent="⚠️ Impossible : pari identique ou opposé à l'autre case !";$('m1').style.color="#e6b800";return;
    }
    sfx.chip();bets.splice(activeSlot,1,cand);markBoard();updRl();
});
const calcMult=(b,w)=>{
    if(b.t==='num'&&w===+b.v)return 36;
    if(w>0){
        if(b.t==='col'&&((b.v==='red'&&reds.has(w))||(b.v==='blk'&&!reds.has(w))))return 2;
        if(b.t==='par'&&((b.v==='even'&&w%2===0)||(b.v==='odd'&&w%2===1)))return 2;
        if(b.t==='half'&&((b.v==='1'&&w<=18)||(b.v==='2'&&w>=19)))return 2;
        if(b.t==='doz'&&((b.v==='1'&&w<=12)||(b.v==='2'&&w>=13&&w<=24)||(b.v==='3'&&w>=25)))return 3;
    }
    return 0;
};
const go=v=>{if(!bz){sfx.clk();['menu','g1','g2','g3','g4','g5','shop'].forEach(k=>$(k).classList.toggle('hid',k!==v));document.querySelector('.mn').classList.toggle('no-bg',v==='shop')}};
$('c1').onclick=()=>go('g1');$('c2').onclick=()=>go('g2');$('c3').onclick=()=>go('g3');$('c4').onclick=()=>go('g4');$('c5').onclick=()=>go('g5');
$('logo').onclick=$('b1').onclick=$('b2').onclick=$('b3').onclick=$('b4').onclick=$('b5').onclick=$('b6').onclick=()=>go('menu');
$('sp').onclick=()=>{
    if(bz)return;const s0=parseInt($('rl-bet-0').value),s1=slot2On()?parseInt($('rl-bet-1').value):0;
    if(isNaN(s0)||s0<1||s0>10000||(slot2On()&&(isNaN(s1)||s1<1||s1>10000))){$('m1').textContent="⚠️ Mise entre 1 et 10 000";$('m1').style.color="#e6b800";return}
    const tot=s0+s1;if(cr<tot){sfx.lose();$('m1').textContent=`❌ ${tot} crédits requis !`;$('m1').style.color="#e74c3c";return}
    add(-tot);bz=1;$('sp').disabled=1;$('m1').textContent="Les jeux sont faits, rien ne va plus...";$('m1').style.color="";
    const idx=Math.floor(Math.random()*37),w=wheelOrder.at(idx),sg=360/37,tg=270-(idx*sg)-(sg/2);
    let d=tg-(rt%360);if(d<0)d+=360;rt+=2160+d;c.style.transform=`rotate(${rt}deg)`;
    const tk=setInterval(()=>sfx.tick(),120);
    setTimeout(()=>{
        clearInterval(tk);bz=0;$('sp').disabled=0;const gain=s0*calcMult(bets.at(0),w)+(slot2On()?s1*calcMult(bets.at(1),w):0);
        const col=w===0?'Vert':reds.has(w)?'Rouge':'Noir';recStat(gain);
        if(gain>0){sfx.win();add(gain);$('m1').textContent=`🎉 Tombé sur ${w} (${col}) ! Gagné +${gain*(admX2?2:1)} crédits`;$('m1').style.color="#2ecc71"}
        else{sfx.lose();$('m1').textContent=`Perdu ! Tombé sur ${w} (${col})`;$('m1').style.color="#e74c3c"}
    },4000);
};
function fl(ch){
    if(bz)return;if(cr<15){sfx.lose();$('m2').textContent="❌ 15 crédits requis !";$('m2').style.color="#e74c3c";return}
    add(-15);bz=1;sfx.chip();$('bp').disabled=$('bf').disabled=1;$('cn').classList.add('fl');$('m2').textContent="Lancer...";$('m2').style.color="";
    setTimeout(()=>{
        $('cn').classList.remove('fl');const r=Math.random()<.5?'PILE':'FACE';$('cn').textContent=r;bz=0;$('bp').disabled=$('bf').disabled=0;
        if(r===ch){sfx.win();sk=Math.min(sk+1,5);const g=20+(sk-1)*5;add(g);recStat(g);$('cm').textContent=sk>1?`🔥 Combot X${sk}${sk===5?' MAX':''}`:'';$('m2').textContent=`🎉 Gagné ! ${r} (+${g*(admX2?2:1)})`;$('m2').style.color="#2ecc71"}
        else{sfx.lose();sk=0;recStat(0);$('cm').textContent='';$('m2').textContent=`Perdu ! Tombé sur ${r}`;$('m2').style.color="#e74c3c"}
    },600);
}
$('bp').onclick=()=>fl('PILE');$('bf').onclick=()=>fl('FACE');
let dk=[],ph=[],dh=[],bjOn=0,bjBet=25,bjIns=0;
const sc=h=>{let s=0,a=0;h.forEach(k=>{if(k.v==='A'){a++;s+=11}else s+=['J','Q','K'].includes(k.v)?10:+k.v});while(s>21&&a>0){s-=10;a--}return s};
const isBJ=h=>h.length===2&&sc(h)===21;
const rnd=(h,id,hide=0,af=0)=>{
    const el=$(id);
    el.innerHTML=h.map((k,i)=>hide&&i===1?`<div class="pcard back ${i>=af?'deal-start':''}">ORVEX</div>`:`<div class="pcard ${['♥','♦'].includes(k.s)?'red':''} ${i>=af?'deal-start':''}">${k.v}${k.s}</div>`).join('');
    el.querySelectorAll('.deal-start').forEach((cd,idx)=>setTimeout(()=>{sfx.card();requestAnimationFrame(()=>cd.classList.remove('deal-start'))},idx*160+20));
};
document.querySelectorAll('.bchip').forEach(b=>b.onclick=()=>{if(!bjOn){sfx.chip();document.querySelectorAll('.bchip').forEach(e=>e.classList.remove('act'));b.classList.add('act');$('bj-bet').value=b.dataset.m;$('bj-new').textContent=`Distribuer (${b.dataset.m})`}});
$('bj-bet').oninput=()=>{if(parseInt($('bj-bet').value)>10000)$('bj-bet').value=10000;const v=Math.max(2,parseInt($('bj-bet').value)||2);document.querySelectorAll('.bchip').forEach(e=>e.classList.toggle('act',e.dataset.m===$('bj-bet').value));$('bj-new').textContent=`Distribuer (${v})`};
function bjEnd(txt,col,win){
    bjOn=0;$('bj-bet-bar').classList.remove('hid');$('bj-act-bar').classList.add('hid');
    rnd(dh,'d-cards',0,1);$('d-sc').textContent=sc(dh);
    let totW=win;if(bjIns>0&&isBJ(dh)){const ig=bjIns*3;totW+=ig;txt+=` • 🛡️ Assurance +${ig}`}
    if(totW>bjBet)sfx.win();else if(totW===0)sfx.lose();
    recStat(totW);$('m3').textContent=txt;$('m3').style.color=col;if(totW>0)add(totW);
}
$('bj-new').onclick=()=>{
    if(parseInt($('bj-bet').value)>10000)$('bj-bet').value=10000;
    const stk=parseInt($('bj-bet').value);
    if(isNaN(stk)||stk<2||stk>10000){$('m3').textContent="⚠️ Mise entre 2 et 10 000 crédits";$('m3').style.color="#e6b800";return}
    if(cr<stk){sfx.lose();$('m3').textContent=`❌ ${stk} crédits requis !`;$('m3').style.color="#e74c3c";return}
    add(-stk);bjBet=stk;bjIns=0;dk=[];['♠','♥','♦','♣'].forEach(s=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'].forEach(v=>dk.push({v,s})));
    dk.sort(()=>Math.random()-.5);ph=[dk.pop(),dk.pop()];dh=[dk.pop(),dk.pop()];bjOn=1;
    $('bj-bet-bar').classList.add('hid');$('bj-act-bar').classList.remove('hid');
    $('bj-dbl').classList.toggle('hid',cr<stk);
    const up=dh.at(0),showIns=up.v==='A'&&cr>=Math.floor(stk/2);
    $('bj-ins').classList.toggle('hid',!showIns);if(showIns)$('bj-ins').textContent=`Assurance (${Math.floor(stk/2)})`;
    rnd(ph,'p-cards',0,0);rnd(dh,'d-cards',1,0);$('p-sc').textContent=sc(ph);$('d-sc').textContent=sc([up]);
    $('m3').textContent=showIns?"As du croupier ! Assurance, Doubler, Tirer ou Rester ?":"Tirer, Rester ou Doubler ?";$('m3').style.color="";
    if(isBJ(ph)){
        if(isBJ(dh))bjEnd(`🤝 Double Blackjack ! Égalité (+${stk})`,"#f1c40f",stk);
        else{sfx.jackpot();const w=Math.floor(stk*2.5);bjEnd(`🎉 BLACKJACK NATUREL (3:2) ! +${w} crédits`,"#2ecc71",w)}
    }
};
$('bj-ins').onclick=()=>{
    const cost=Math.floor(bjBet/2);if(!bjOn||bjIns>0||cr<cost)return;
    sfx.chip();add(-cost);bjIns=cost;$('bj-ins').classList.add('hid');
    $('m3').textContent=`🛡️ Assurance prise (${cost} crédits). Tirer ou Rester ?`;$('m3').style.color="#00e5ff";
};
$('bj-hit').onclick=()=>{if(!bjOn)return;$('bj-dbl').classList.add('hid');$('bj-ins').classList.add('hid');ph.push(dk.pop());rnd(ph,'p-cards',0,ph.length-1);const p=sc(ph);$('p-sc').textContent=p;if(p>21)bjEnd(`💥 Dépassé (${p}) ! Vous perdez.`,"#e74c3c",0);else if(p===21)$('bj-stand').click()};
$('bj-dbl').onclick=()=>{if(!bjOn||ph.length!==2||cr<bjBet)return;sfx.chip();add(-bjBet);bjBet*=2;$('bj-dbl').classList.add('hid');$('bj-ins').classList.add('hid');ph.push(dk.pop());rnd(ph,'p-cards',0,2);const p=sc(ph);$('p-sc').textContent=p;if(p>21)bjEnd(`💥 Dépassé (${p}) après avoir doublé !`,"#e74c3c",0);else $('bj-stand').click()};
$('bj-stand').onclick=()=>{if(!bjOn)return;sfx.clk();while(sc(dh)<17)dh.push(dk.pop());const p=sc(ph),d=sc(dh),dBJ=isBJ(dh);if(dBJ)bjEnd(`🂡 Blackjack du croupier ! Perdu.`,"#e74c3c",0);else if(d>21||p>d)bjEnd(`🎉 Gagné ! ${p} contre ${d} (+${bjBet*2})`,"#2ecc71",bjBet*2);else if(p===d)bjEnd(`🤝 Égalité (${p}) ! Mise rendue (+${bjBet})`,"#f1c40f",bjBet);else bjEnd(`Perdu ! ${p} contre ${d}`,"#e74c3c",0)};
const syms=['🍒','🍋','🔔','💎','7️⃣'];
$('sl-btn').onclick=()=>{
    if(bz)return;if(cr<20){sfx.lose();$('m4').textContent="❌ 20 crédits requis !";$('m4').style.color="#e74c3c";return}
    add(-20);bz=1;sfx.chip();$('sl-btn').disabled=1;$('m4').textContent="Les rouleaux tournent...";$('m4').style.color="";
    const reels=[$('r1'),$('r2'),$('r3')];reels.forEach(r=>r.classList.add('spin'));
    const res=[0,1,2].map(()=>syms[Math.floor(Math.random()*syms.length)]),[s1,s2,s3]=res;
    const iv=setInterval(()=>{sfx.tick();reels.forEach(r=>{if(r.classList.contains('spin'))r.textContent=syms[Math.floor(Math.random()*syms.length)]})},90);
    [700,1150,1600].forEach((t,i)=>setTimeout(()=>{
        const rl=reels.at(i);rl.classList.remove('spin');rl.textContent=res.at(i);tone(300+i*120,.08,'triangle',.12);
        if(i===2){clearInterval(iv);bz=0;$('sl-btn').disabled=0;if(s1===s2&&s2===s3){sfx.jackpot();const g=s1==='7️⃣'?250:100;add(g);recStat(g);$('m4').textContent=`🎉 JACKPOT ${res.join('')} (+${g*(admX2?2:1)})`;$('m4').style.color="#2ecc71"}else if(s1===s2||s2===s3||s1===s3){sfx.win();add(30);recStat(30);$('m4').textContent=`✨ Paire ! (+${30*(admX2?2:1)} crédits)`;$('m4').style.color="#f1c40f"}else{sfx.lose();recStat(0);$('m4').textContent="Perdu ! Retentez votre chance";$('m4').style.color="#e74c3c"}}
    },t));
};
const horses=[{n:'Éclair',c:'#e74c3c'},{n:'Tonnerre',c:'#3498db'},{n:'Comète',c:'#2ecc71'},{n:'Tornade',c:'#f1c40f'},{n:'Ouragan',c:'#9b59b6'}];
let selH=0;$('hr-track').innerHTML=horses.map((h,i)=>`<div class="hr-lane ${i===0?'act':''}" data-h="${i}"><div class="hr-tag"><span class="hr-num" style="background:${h.c}">${i+1}</span>${h.n}</div><div class="hr-road"><span class="hr-fin">🏁</span><span class="hr-icon" id="hi-${i}">🐎</span></div></div>`).join('');
const updHr=()=>{const v=clampBet($('hr-bet'),1);$('hr-go').textContent=`Lancer la course (${v})`;$('m5').textContent=`Cheval choisi : #${selH+1} ${horses.at(selH).n} (Gain x4) • Mise : ${v} crédits`;$('m5').style.color=''};
document.querySelectorAll('.hr-lane').forEach(l=>l.onclick=()=>{if(!bz){sfx.clk();selH=+l.dataset.h;document.querySelectorAll('.hr-lane').forEach(e=>e.classList.toggle('act',+e.dataset.h===selH));updHr()}});
document.querySelectorAll('.hchip').forEach(b=>b.onclick=()=>{if(!bz){sfx.chip();document.querySelectorAll('.hchip').forEach(e=>e.classList.remove('act'));b.classList.add('act');$('hr-bet').value=b.dataset.m;updHr()}});
$('hr-bet').oninput=()=>{if(parseInt($('hr-bet').value)>10000)$('hr-bet').value=10000;document.querySelectorAll('.hchip').forEach(e=>e.classList.toggle('act',e.dataset.m===$('hr-bet').value));updHr()};
$('hr-go').onclick=()=>{
    if(bz)return;const stk=clampBet($('hr-bet'),1);if(cr<stk){sfx.lose();$('m5').textContent=`❌ ${stk} crédits requis !`;$('m5').style.color="#e74c3c";return}
    add(-stk);bz=1;sfx.chip();$('hr-go').disabled=1;$('m5').textContent="🐎 C'est parti ! La course est lancée...";$('m5').style.color="";
    const pos=[0,0,0,0,0];horses.forEach((_,i)=>$(`hi-${i}`).style.left='0%');let step=0;
    const iv=setInterval(()=>{
        step++;if(step%3===0)tone(160+(step%2)*50,.04,'triangle',.07);
        let win=-1;pos.forEach((p,i)=>{pos.splice(i,1,Math.min(88,p+Math.random()*3.2+0.6));$(`hi-${i}`).style.left=pos.at(i)+'%';if(pos.at(i)>=88&&win===-1)win=i});
        if(win!==-1){
            clearInterval(iv);bz=0;$('hr-go').disabled=0;const h=horses.at(win);
            if(win===selH){sfx.win();const g=stk*4;add(g);recStat(g);$('m5').textContent=`🎉 Victoire de #${win+1} ${h.n} ! +${g*(admX2?2:1)} crédits`;$('m5').style.color="#2ecc71"}
            else{sfx.lose();recStat(0);$('m5').textContent=`Perdu ! #${win+1} ${h.n} remporte la course`;$('m5').style.color="#e74c3c"}
        }
    },60);
};
let isEarly=localStorage.getItem('orvexEarlyShop')==='1',isAdm=localStorage.getItem('orvexAdmin')==='1';
function syncShop(on){
    isEarly=on;if(!on){tempCrown=false;tempSlot2=false}
    $('buy').textContent=crownOn()?'✅ Équipée':on?'Gratuit (Admin)':'500 Crédits';
    $('buy-slot').textContent=slot2On()?'✅ Débloqué':on?'Gratuit (Admin)':'100 000 Crédits';
    document.querySelector('.cr').innerHTML=`${crownOn()?'👑 ':''}Crédits : <span id="cr">${cr}</span>`;
    $('scol-1').classList.toggle('hid',!slot2On());if(!slot2On()){activeSlot=0;$('scol-0').classList.add('sel');$('scol-1').classList.remove('sel')}
    markBoard();updRl();
}
const syncAdm=ok=>{
    isAdm=ok;localStorage.setItem('orvexAdmin',ok?'1':'0');
    $('pin-box').classList.toggle('hid',ok);$('con-box').classList.toggle('hid',!ok);
    if(!ok){admX2=false;$('adm-x2').checked=false;if(isEarly){$('early-shop').checked=false;localStorage.setItem('orvexEarlyShop','0');syncShop(false)}}
};
syncAdm(isAdm);
$('adm-x2').onchange=e=>{sfx.clk();admX2=e.target.checked};
if($('early-shop')){$('early-shop').checked=isEarly;syncShop(isEarly);$('early-shop').onchange=e=>{sfx.clk();localStorage.setItem('orvexEarlyShop',e.target.checked?'1':'0');syncShop(e.target.checked)}}else syncShop(false);
$('bs').onclick=()=>{if(bz||!$('shop').classList.contains('hid'))return;sfx.clk();bz=1;$('fd').classList.add('on');setTimeout(()=>{bz=0;go('shop');$('fd').classList.remove('on')},3450)};
$('buy').onclick=()=>{if(crownOn()){$('ms').textContent="✅ Déjà équipée !";$('ms').style.color="#f1c40f";return}if(isEarly){sfx.win();tempCrown=true;syncShop(true);$('ms').textContent="✅ Couronne d'Or équipée (test Admin) !";$('ms').style.color="#2ecc71";return}if(cr<500){sfx.lose();$('ms').textContent=`❌ Manque ${500-cr} crédits !`;$('ms').style.color="#e74c3c";return}sfx.win();add(-500);hasCrown=true;localStorage.setItem('orvexCrown','1');syncShop(false);$('ms').textContent="✅ Couronne d'Or achetée !";$('ms').style.color="#2ecc71"};
$('buy-slot').onclick=()=>{if(slot2On()){$('ms').textContent="✅ Déjà débloqué !";$('ms').style.color="#f1c40f";return}if(isEarly){sfx.win();tempSlot2=true;syncShop(true);$('ms').textContent="✅ 2ème Case de Pari débloquée (test Admin) !";$('ms').style.color="#2ecc71";return}if(cr<100000){sfx.lose();$('ms').textContent=`❌ Manque ${100000-cr} crédits !`;$('ms').style.color="#e74c3c";return}sfx.win();add(-100000);hasSlot2=true;localStorage.setItem('orvexSlot2','1');syncShop(false);$('ms').textContent="✅ 2ème Case de Pari achetée !";$('ms').style.color="#2ecc71"};
const showStats=()=>{const rate=stData.p?Math.round((stData.w/stData.p)*100):0;$('stats-body').innerHTML=`<div>🎮 Parties jouées : <b>${stData.p}</b></div><div>🏆 Victoires : <b>${stData.w}</b> (${rate}%)</div><div>💰 Total gagné : <b>${stData.won} crd</b></div><div>🔥 Plus gros gain : <b>${stData.best} crd</b></div>`};
$('stats-btn').onclick=()=>{sfx.clk();showStats();$('stats-md').classList.add('act')};$('stats-cl').onclick=()=>{sfx.clk();$('stats-md').classList.remove('act')};
$('stats-rst').onclick=()=>{sfx.clk();stData={p:0,w:0,best:0,won:0};localStorage.setItem('orvexStats',JSON.stringify(stData));showStats()};
$('st').onclick=()=>{sfx.clk();$('md').classList.add('act')};$('cl').onclick=()=>{sfx.clk();$('md').classList.remove('act')};
$('th').onclick=()=>{sfx.clk();const l=document.body.classList.toggle('light');$('th').textContent=l?'🌙 Mode sombre':'☀️ Mode clair'};
$('cmd-btn').onclick=()=>{sfx.clk();$('cmd-md').classList.add('act');$('pin-in').value='';$('cmd-in').value='';$('pin-msg').textContent='';$('cmd-msg').textContent='';syncAdm(isAdm)};
$('pin-cl').onclick=$('cmd-cl').onclick=()=>{sfx.clk();$('cmd-md').classList.remove('act')};
$('adm-logout').onclick=()=>{sfx.clk();syncAdm(false);$('cmd-md').classList.remove('act')};
$('pin-ok').onclick=()=>{if($('pin-in').value==='1901'){sfx.win();syncAdm(true);$('pin-msg').textContent=''}else{sfx.lose();$('pin-msg').textContent='❌ Code incorrect'}};
$('cmd-run').onclick=()=>{
    const pts=$('cmd-in').value.trim().toLowerCase().split(' ').filter(Boolean),sl=String.fromCharCode(47),gCmd=sl+'give',rCmd=sl+'reset';
    if(pts.length===3&&pts[0]===gCmd&&pts[2]==='crd'&&parseInt(pts[1])>0){
        sfx.win();const amt=parseInt(pts[1]);add(amt);$('cmd-msg').textContent=`✅ +${amt*(admX2?2:1)} crédits ajoutés !`;$('cmd-msg').style.color='#2ecc71';$('cmd-in').value='';
    }else if(pts.length===2&&pts[0]===rCmd&&pts[1]==='crd'){
        sfx.clk();add(-cr);$('cmd-msg').textContent='✅ Crédits réinitialisés à 0 !';$('cmd-msg').style.color='#2ecc71';$('cmd-in').value='';
    }else{sfx.lose();$('cmd-msg').textContent=`❌ Ex: ${gCmd} 100 crd ou ${rCmd} crd`;$('cmd-msg').style.color='#e74c3c'}
};
