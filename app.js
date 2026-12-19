'use strict';
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const config = window.PORTFOLIO;
  $('#age').textContent = config.age;
  $$('.whatsapp').forEach(a => { a.href = config.whatsapp; a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  const security = $('#security-link');
  if (/^https:\/\//i.test(config.cybersecurityUrl)) { security.href = config.cybersecurityUrl; security.target = '_blank'; security.rel = 'noopener noreferrer'; $('#security-note').hidden = true; }
  else { security.removeAttribute('href'); security.setAttribute('aria-disabled', 'true'); $('#security-note').textContent = 'ENDEREÇO DO PORTFÓLIO DE CYBERSECURITY AINDA NÃO CONFIGURADO.'; }
  const make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text != null) el.textContent = text; return el; };
  config.skills.forEach((skill, i) => { const card = make('article'); card.append(make('span', '', `0${i + 1} / ESPECIALIDADE`), make('h3', '', skill.title), make('p', '', skill.items)); $('#skill-grid').append(card); });
  const demos = [
    {name:'Interface web',description:'Uma interface configurável para experimentar texto, cor, tema e organização.',problem:'Explorar como decisões de interface alteram uma experiência digital.',technologies:'HTML, CSS e JavaScript',learning:'Relação entre parâmetros e apresentação.',url:'#demo-web',demo:'web'},
    {name:'LED com Arduino',description:'Uma simulação de código que controla uma luz virtual.',problem:'Ilustrar a relação entre instruções e uma ação física.',technologies:'Arduino e simulação no navegador',learning:'Saídas digitais e intervalos.',url:'#demo-arduino',demo:'arduino'},
    {name:'ESP32 conectado',description:'Sensores e controle de dispositivo em uma dashboard simulada.',problem:'Demonstrar a integração entre interface web e dispositivos.',technologies:'ESP32, IoT e interface web',learning:'Comunicação e visualização de dados.',url:'#demo-iot',demo:'iot'}
  ];
  [...config.projects, ...demos].forEach(project => { const card = make('article','project'); card.append(make('small','',project.demo ? 'DEMONSTRAÇÃO CONCEITUAL' : (project.type || 'PROJETO')),make('h3','',project.name),make('p','',project.description),make('p','',`Problema: ${project.problem || 'A detalhar.'}`),make('p','',`Tecnologias: ${project.technologies || 'A detalhar.'}`),make('p','',`Aprendizados: ${project.learning || 'A detalhar.'}`)); if(project.image){const image=make('img');image.src=project.image;image.alt=project.imageAlt||`Imagem de ${project.name}`;image.loading='lazy';image.style.cssText='width:100%;height:auto;margin:10px 0';card.append(image);} if(project.url){const a=make('a','','EXPLORAR ↗');a.href=project.url;if(project.demo)a.addEventListener('click',()=>selectDemo(project.demo));card.append(a);} if(project.repository){const a=make('a','',' REPOSITÓRIO ↗');a.href=project.repository;a.target='_blank';a.rel='noopener noreferrer';card.append(a);} $('#project-grid').append(card); });
  const menu=$('.menu'), nav=$('#nav'); menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);}); nav.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}});
  function selectDemo(name){ $$('[data-demo]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.demo===name))); $$('.demo-panel').forEach(p=>p.hidden=p.id!==`demo-${name}`); }
  $$('[data-demo]').forEach(button=>button.addEventListener('click',()=>selectDemo(button.dataset.demo)));
  $$('.lab-tabs [role=tab]').forEach((button,index,tabs)=>button.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[next].focus();selectDemo(tabs[next].dataset.demo);}));
  const inputs=['#web-text','#web-color','#web-theme','#web-layout','#web-motion'];
  function updateWeb(){const label=$('#web-text').value||'Seu botão';const color=$('#web-color').value;const preview=$('#web-preview');$('#preview-button').textContent=label+' ↗';$('#preview-button').style.backgroundColor=color;preview.classList.toggle('dark',$('#web-theme').value==='dark');preview.classList.toggle('centered',$('#web-layout').value==='centered');preview.classList.toggle('moving',$('#web-motion').checked);}
  inputs.forEach(s=>$(s).addEventListener('input',updateWeb));updateWeb();
  let blinking=false, timer=null, ledOn=false;
  function updateArduino(){const speed=Number($('#blink-speed').value);$('#arduino-code').textContent=`void setup() {\n    pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n    digitalWrite(13, HIGH);\n    delay(${speed});\n    digitalWrite(13, LOW);\n    delay(${speed});\n}`;if(blinking)startBlink();}
  function startBlink(){clearInterval(timer);ledOn=true;$('#led').classList.add('on');timer=setInterval(()=>{ledOn=!ledOn;$('#led').classList.toggle('on',ledOn);},Number($('#blink-speed').value));}
  $('#blink-speed').addEventListener('change',updateArduino);$('#blink-run').addEventListener('click',()=>{blinking=!blinking;$('#blink-run').textContent=blinking?'Parar simulação ■':'Executar simulação ▶';$('#blink-status').textContent=blinking?'SIMULAÇÃO EM EXECUÇÃO':'SIMULAÇÃO PARADA';if(blinking)startBlink();else{clearInterval(timer);$('#led').classList.remove('on');}});updateArduino();
  $('#iot-toggle').addEventListener('click',e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',String(on));e.currentTarget.textContent=on?'Desligar dispositivo ↗':'Ligar dispositivo ↗';$('#device-status').textContent=on?'ON':'OFF';});
  // Leituras locais e explicitamente simuladas, sem coleta ou conexão com dispositivos.
  const readings=[23.2,23.7,23.5,24.0,23.8,24.3,24.1,24.4,24.0,24.2,24.2];
  const measure=make('button','measure-button','Gerar nova leitura simulada ↻');measure.type='button';
  $('.iot-chart').append(measure);
  measure.addEventListener('click',()=>{const next=Math.max(20,Math.min(29,readings[readings.length-1]+(Math.random()-.5)*1.4));readings.push(next);readings.shift();$('#temp').textContent=next.toFixed(1)+'°';$('#humidity').textContent=Math.round(58+(24.2-next)*2)+'%';$('.iot-chart polyline').setAttribute('points',readings.map((n,i)=>`${i*40},${Math.round(72-(n-20)*10)}`).join(' '));});
  const previewMode=make('button','preview-mode','Ver em formato de celular ▯');previewMode.type='button';previewMode.setAttribute('aria-pressed','false');$('#web-preview').before(previewMode);
  previewMode.addEventListener('click',()=>{const active=previewMode.getAttribute('aria-pressed')!=='true';previewMode.setAttribute('aria-pressed',String(active));previewMode.textContent=active?'Ver em formato amplo ▭':'Ver em formato de celular ▯';$('#web-preview').classList.toggle('phone-preview',active);});
  $('#preview-button').addEventListener('click',()=>{const preview=$('#web-preview');let message=preview.querySelector('.preview-feedback');if(!message){message=make('p','preview-feedback','Interação demonstrativa: o botão respondeu ao clique.');message.setAttribute('role','status');preview.append(message);}else message.hidden=!message.hidden;});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduced.matches && 'IntersectionObserver' in window) { const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.08});$$('.section-heading, .service-card, .story-grid, .embedded-grid, .skill-grid article, .steps article').forEach(el=>{el.classList.add('reveal-on-scroll');observer.observe(el);});document.documentElement.classList.add('js-reveal'); }
  // Rede de pontos inspirada no outro portfólio: reage ao toque sem impedir a rolagem.
  const canvas = $('#network');
  if (!reduced.matches) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let width, height, spacing, frame = 0;
      const pointer = {x: 0, y: 0, active: false};
      function resize() {
        width = innerWidth; height = innerHeight;
        const ratio = Math.min(devicePixelRatio || 1, 2);
        canvas.width = width * ratio; canvas.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        spacing = Math.max(width < 600 ? 92 : 108, Math.sqrt(width * height / 160));
      }
      function random(x, y, seed) { const value = Math.sin(x*127.1+y*311.7+seed*74.7)*43758.5453; return value-Math.floor(value); }
      function draw(time = performance.now()) {
        ctx.clearRect(0, 0, width, height);
        const points = [], top = scrollY;
        const firstRow = Math.floor(top / spacing) - 2, lastRow = Math.ceil((top + height) / spacing) + 2;
        const lastColumn = Math.ceil(width / spacing) + 1;
        for (let row = firstRow; row <= lastRow; row++) for (let column = -1; column <= lastColumn; column++) {
          const a=random(column,row,1), b=random(column,row,2), phase=random(column,row,3)*Math.PI*2;
          let x=column*spacing+(a-.5)*spacing*.6+Math.sin(time*.0003+phase)*5;
          let y=row*spacing+(b-.5)*spacing*.6-top+Math.cos(time*.0003+phase)*5;
          const distance=pointer.active ? Math.hypot(x-pointer.x,y-pointer.y) : Infinity;
          if(distance<170 && distance>1){const force=(1-distance/170)*26;x+=(x-pointer.x)/distance*force;y+=(y-pointer.y)/distance*force;}
          points.push({x,y,distance,row});
        }
        points.forEach((p,i)=>{
          ctx.fillStyle=p.distance<170?'rgba(197,255,81,.8)':'rgba(197,255,81,.35)';ctx.beginPath();ctx.arc(p.x,p.y,p.distance<170?2:1.2,0,Math.PI*2);ctx.fill();
          if(p.distance<170){ctx.strokeStyle=`rgba(197,255,81,${(1-p.distance/170)*.52})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(pointer.x,pointer.y);ctx.lineTo(p.x,p.y);ctx.stroke();}
          for(let j=i+1;j<points.length;j++){const q=points[j];if(q.row-p.row>Math.ceil((182+spacing*.6)/spacing))break;const dx=p.x-q.x,dy=p.y-q.y;if(Math.abs(dx)>130||Math.abs(dy)>130)continue;const d=Math.hypot(dx,dy);if(d<130){const active=Math.min(p.distance,q.distance)<180;ctx.strokeStyle=`rgba(181,255,127,${(1-d/130)*(active?.42:.13)})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}
        });
        frame=requestAnimationFrame(draw);
      }
      const update=(x,y)=>{pointer.x=x;pointer.y=y;pointer.active=true;};
      addEventListener('pointermove',event=>{if(event.pointerType!=='touch')update(event.clientX,event.clientY);},{passive:true});
      addEventListener('pointerout',event=>{if(!event.relatedTarget)pointer.active=false;},{passive:true});
      addEventListener('touchstart',event=>{const touch=event.touches[0];if(touch)update(touch.clientX,touch.clientY);},{passive:true});
      addEventListener('touchmove',event=>{const touch=event.touches[0];if(touch)update(touch.clientX,touch.clientY);},{passive:true});
      addEventListener('touchend',()=>{pointer.active=false;},{passive:true});
      addEventListener('touchcancel',()=>{pointer.active=false;},{passive:true});
      addEventListener('resize',resize,{passive:true});
      document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else if(!frame)draw();});
      resize();draw();
    }
  }
})();
