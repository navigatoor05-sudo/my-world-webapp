/* =================================
   MY WORLD — JAVASCRIPT
================================= */

/* 1. БОКОВОЕ ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК */
const navButtons = document.querySelectorAll('.nav-button');
const pages = document.querySelectorAll('.page');
const pageOrder = ['character', 'world', 'games'];
let currentPage = 'character';
let isAnimating = false;

function openPage(pageId) {
    if (isAnimating || pageId === currentPage) return;

    const oldPage = document.getElementById(currentPage);
    const newPage = document.getElementById(pageId);
    if (!oldPage || !newPage) return;

    const oldIndex = pageOrder.indexOf(currentPage);
    const newIndex = pageOrder.indexOf(pageId);
    if (oldIndex < 0 || newIndex < 0) return;

    isAnimating = true;
    const movingRight = newIndex > oldIndex;

    oldPage.classList.remove('active');
    oldPage.setAttribute('aria-hidden', 'true');
    oldPage.classList.add(movingRight ? 'exit-to-left' : 'exit-to-right');

    newPage.classList.add('active');
    newPage.setAttribute('aria-hidden', 'false');
    newPage.classList.add(movingRight ? 'enter-from-right' : 'enter-from-left');

    navButtons.forEach(button => {
        const selected = button.dataset.page === pageId;
        button.classList.toggle('active', selected);
        if (selected) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
    });

    currentPage = pageId;

    window.setTimeout(() => {
        oldPage.classList.remove('exit-to-left', 'exit-to-right');
        newPage.classList.remove('enter-from-right', 'enter-from-left');
        isAnimating = false;
    }, 700);
}

navButtons.forEach(button => {
    button.addEventListener('click', () => openPage(button.dataset.page));
});

/* 2. ПРОГРАММНЫЕ ПУЗЫРЬКИ */
const bubbleBackground = document.getElementById('bubbleBackground');
const bubbleCount = 34;

function createBubbles() {
    if (!bubbleBackground) return;

    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';

        const size = Math.random() * 24 + 9;
        const left = Math.random() * 100;
        const duration = Math.random() * 22 + 24;
        const drift = Math.random() * 54 - 27;
        const opacity = Math.random() * 0.16 + 0.22;
        const delay = Math.random() * -42;

        bubble.style.setProperty('--size', `${size}px`);
        bubble.style.setProperty('--left', `${left}%`);
        bubble.style.setProperty('--duration', `${duration}s`);
        bubble.style.setProperty('--drift', `${drift}px`);
        bubble.style.setProperty('--opacity', opacity);
        bubble.style.setProperty('--delay', `${delay}s`);

        bubbleBackground.appendChild(bubble);
    }
}

createBubbles();


/* 3. ПЕРЕКЛЮЧЕНИЕ СТРАН ВНУТРИ ВКЛАДКИ «МИР» */
const countryTabs = document.querySelectorAll('.country-tab');
const countryPanels = document.querySelectorAll('.country-panel');

countryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const countryId = tab.dataset.country;
        countryTabs.forEach(item => {
            const selected = item === tab;
            item.classList.toggle('active', selected);
            item.setAttribute('aria-selected', String(selected));
        });
        countryPanels.forEach(panel => {
            const selected = panel.id === `country-${countryId}`;
            panel.classList.toggle('active', selected);
            panel.hidden = !selected;
        });
    });
});


/* 4. MINI-GAMES: SHOPPING TEST */
const gameLauncher = document.getElementById('gameLauncher');
const shopGame = document.getElementById('shopGame');
const bubbleGame = document.getElementById('bubbleGame');
document.getElementById('openShopGame')?.addEventListener('click', () => { gameLauncher.hidden = true; shopGame.hidden = false; });
document.getElementById('openBubbleGame')?.addEventListener('click', () => { gameLauncher.hidden = true; bubbleGame.hidden = false; resizeBubbleCanvas(); });
document.querySelectorAll('[data-close-game]').forEach(btn => btn.addEventListener('click', () => { shopGame.hidden = true; bubbleGame.hidden = true; gameLauncher.hidden = false; stopBubbleGame(); }));

const products = [
 {id:'yogurt',name:'Ягодный йогурт',price:5,country:'aero'},
 {id:'tea',name:'Зелёный чай',price:49,country:'zen'},
 {id:'bread',name:'Чёрный хлеб',price:10,country:'metro'},
 {id:'stew',name:'Грибное рагу',price:25,country:'metro'},
 {id:'tofu',name:'Тофу',price:25,country:'zen'},
 {id:'vegetables',name:'Овощи',price:285,country:'aero'}
];
const cart = Object.fromEntries(products.map(p => [p.id,0]));
const basketItems = document.getElementById('basketItems');
const basketTotal = document.getElementById('basketTotal');
const buyProducts = document.getElementById('buyProducts');
const purchaseResult = document.getElementById('purchaseResult');
function renderCart(){
 let total=0, count=0; basketItems.innerHTML='';
 products.forEach(p=>{ const qty=cart[p.id]; const output=document.querySelector(`[data-quantity="${p.id}"]`); if(output) output.textContent=qty; if(qty>0){ count+=qty; total+=qty*p.price; const chip=document.createElement('span'); chip.className='basket-chip'; chip.textContent=`${p.name} × ${qty}`; basketItems.appendChild(chip); } });
 if(!count) basketItems.innerHTML='<p class="basket-empty">Пока ничего не выбрано</p>';
 basketTotal.textContent=`${total} ¥`; buyProducts.disabled=count===0;
}
document.querySelectorAll('.product-card [data-change]').forEach(btn=>btn.addEventListener('click',()=>{
 const id=btn.closest('.product-card').dataset.product; cart[id]=Math.max(0,Math.min(50,cart[id]+Number(btn.dataset.change))); renderCart();
}));
function getPurchaseResult(){ const scores={aero:0,metro:0,zen:0}; products.forEach(p=>scores[p.country]+=cart[p.id]); const max=Math.max(...Object.values(scores)); const winners=Object.keys(scores).filter(k=>scores[k]===max); const winner=winners[Math.floor(Math.random()*winners.length)]; return {aero:['Frutiger Aero','Твои покупки тяготеют к свежести, природе и ярким продуктам.'],metro:['Frutiger Metro','Твой выбор ближе к сытной, практичной еде и строгому городскому укладу.'],zen:['Frutiger Zen','Твой выбор отражает интерес к спокойствию и сбалансированному питанию.']}[winner]; }
buyProducts.addEventListener('click',()=>{ if(buyProducts.disabled)return; buyProducts.disabled=true; buyProducts.classList.add('loading'); buyProducts.textContent='Обрабатываем покупки…'; window.setTimeout(()=>{ const [country,description]=getPurchaseResult(); document.getElementById('resultCountry').textContent=country; document.getElementById('resultDescription').textContent=description; purchaseResult.hidden=false; buyProducts.hidden=true; purchaseResult.scrollIntoView({behavior:'smooth',block:'center'}); },1100); });
document.getElementById('resetShop').addEventListener('click',()=>{ products.forEach(p=>cart[p.id]=0); renderCart(); purchaseResult.hidden=true; buyProducts.hidden=false; buyProducts.textContent='Купить'; buyProducts.classList.remove('loading'); });
renderCart();

/* 5. FLAPPY BUBBLE: пузырёк всплывает сам, удержание опускает его */
const canvas=document.getElementById('bubbleCanvas'); const ctx=canvas?.getContext('2d');
let bubbleRunning=false, bubbleFrame=0, bubbleY=210, bubbleVy=-1.05, pipes=[], bubbleScore=0, bubbleLast=0, bubbleDown=false, bubbleBest=Number(localStorage.getItem('mwBubbleBest')||0);
const bestEl=document.getElementById('bubbleBest'); if(bestEl)bestEl.textContent=bubbleBest;
function resizeBubbleCanvas(){
    if (!canvas) return;
    // Canvas keeps its intrinsic 12:7 ratio, so the bubble remains a true circle.
    canvas.style.height = 'auto';
}
function drawBubble(){ if(!ctx)return; const w=canvas.width,h=canvas.height; ctx.clearRect(0,0,w,h); ctx.fillStyle='rgba(180,220,255,.035)'; for(let i=0;i<8;i++){ctx.beginPath();ctx.arc((i*107+35)%w,(i*71+30)%h,2,0,Math.PI*2);ctx.fill();}
 ctx.fillStyle='#55206c'; ctx.strokeStyle='rgba(220,242,255,.4)'; ctx.lineWidth=2;
 pipes.forEach(p=>{ctx.fillRect(p.x,0,64,p.top);ctx.fillRect(p.x,p.top+p.gap,64,h-(p.top+p.gap));ctx.strokeRect(p.x,0,64,p.top);ctx.strokeRect(p.x,p.top+p.gap,64,h-(p.top+p.gap));});
 const g=ctx.createRadialGradient(330-7,bubbleY-8,2,330,bubbleY,19);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.35,'rgba(190,239,255,.78)');g.addColorStop(1,'rgba(105,190,235,.16)');ctx.beginPath();ctx.arc(330,bubbleY,18,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(225,248,255,.8)';ctx.lineWidth=1.5;ctx.stroke(); }
function resetBubble(){bubbleY=210;bubbleVy=-1.05;pipes=[];bubbleScore=0;bubbleLast=0;document.getElementById('bubbleScore').textContent='0';for(let i=0;i<3;i++)pipes.push({x:760+i*270,top:75+Math.random()*150,gap:150,passed:false});}
function stopBubbleGame(){bubbleRunning=false;cancelAnimationFrame(bubbleFrame);bubbleDown=false;}
function endBubbleGame(){stopBubbleGame();if(bubbleScore>bubbleBest){bubbleBest=bubbleScore;localStorage.setItem('mwBubbleBest',String(bubbleBest));bestEl.textContent=bubbleBest;}document.getElementById('startBubbleGame').textContent='Ещё раз';drawBubble();}
function loopBubble(){if(!bubbleRunning)return;const now=performance.now();const dt=Math.min(2,(now-bubbleLast)/16.67||1);bubbleLast=now; bubbleVy += bubbleDown ? .42 : -.055;
 bubbleVy=Math.max(-2.8,Math.min(5.2,bubbleVy)); bubbleY+=bubbleVy*dt;
 pipes.forEach(p=>{p.x-=2.2*dt;if(!p.passed&&p.x+64<330){p.passed=true;bubbleScore++;document.getElementById('bubbleScore').textContent=bubbleScore;}if(330+18>p.x&&330-18<p.x+64&&(bubbleY-18<p.top||bubbleY+18>p.top+p.gap))endBubbleGame();});
 pipes=pipes.filter(p=>p.x>-70);if(pipes.length<3){const last=pipes[pipes.length-1];pipes.push({x:(last?last.x:720)+270,top:75+Math.random()*150,gap:150,passed:false});}
 if(bubbleY<18||bubbleY>402)endBubbleGame();drawBubble();if(bubbleRunning)bubbleFrame=requestAnimationFrame(loopBubble); }
function startBubble(){stopBubbleGame();resetBubble();bubbleRunning=true;bubbleLast=performance.now();document.getElementById('startBubbleGame').textContent='Полёт идёт…';loopBubble();}
function setBubbleDown(value){bubbleDown=value;}
canvas?.addEventListener('pointerdown',e=>{e.preventDefault();setBubbleDown(true);}); window.addEventListener('pointerup',()=>setBubbleDown(false)); canvas?.addEventListener('pointercancel',()=>setBubbleDown(false));
document.getElementById('startBubbleGame')?.addEventListener('click',startBubble);drawBubble();
