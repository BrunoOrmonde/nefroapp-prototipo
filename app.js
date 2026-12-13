/* NefroApp · protótipo navegável (HTML, CSS e JavaScript puros, sem servidor).
   Dados fictícios guardados apenas no navegador (localStorage). */
'use strict';

/* ---------- ícones (traço) ---------- */
const P = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .7 3.5 2.4 3.5 5.2"/>',
  bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  drop:'<path d="M12 3c-3.5 4.6-6 8.2-6 11.2a6 6 0 0 0 12 0C18 11.2 15.5 7.6 12 3z" fill="currentColor" stroke="none"/>',
  dropo:'<path d="M12 3c-3.5 4.6-6 8.2-6 11.2a6 6 0 0 0 12 0C18 11.2 15.5 7.6 12 3z"/>',
  food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1.5-2.5 4-2.5 7H17V3zM17 10v11"/>',
  walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 3 3v4M9 12l2-4 3 2 2 3M11 8l-3 1-1 3"/>',
  pulse:'<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  right:'<path d="m9 6 6 6-6 6"/>', left:'<path d="m15 6-6 6 6 6"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>', plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  check:'<path d="m5 12 5 5 9-10"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  idcard:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M7.5 17c.8-2 2.5-3 4.5-3s3.7 1 4.5 3"/>',
  hosp:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 8v8M8 12h8"/>',
  badge:'<path d="m12 2 2.4 2.2 3.2-.4.8 3.1 2.8 1.6-1.2 3 1.2 3-2.8 1.6-.8 3.1-3.2-.4L12 22l-2.4-2.2-3.2.4-.8-3.1L2.8 15.5l1.2-3-1.2-3 2.8-1.6.8-3.1 3.2.4z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M12 11v5M9.5 13.5h5"/>',
  logout:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 8l-4 4 4 4M6 12h10"/>',
  target:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  warn:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  cup:'<path d="M5 8h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 9h2a2 2 0 0 1 0 4h-2M8 3v2M11 3v2"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>', trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', glass:'<path d="M6 3h12l-1.5 17a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1z"/><path d="M6.5 9h11"/>',
};
const ic = (n, cls='icon') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- dados de referência (ilustrativos) ---------- */
const FOODS = [
  {id:'maca', name:'Maçã', group:'Frutas', kcal:56, k:107, p:9, na:1, prot:0.3, carb:15.2, cls:'Recomendado', tip:'Boa opção de fruta para o lanche, com pouco potássio.'},
  {id:'arroz', name:'Arroz branco cozido', group:'Cereais', kcal:128, k:29, p:18, na:1, prot:2.5, carb:28.1, cls:'Moderado', tip:'Base das refeições. Prefira sem sal adicionado e controle a porção.'},
  {id:'banana', name:'Banana', group:'Frutas', kcal:98, k:358, p:22, na:1, prot:1.3, carb:26.0, cls:'Restrito', tip:'A banana é uma das frutas com mais potássio. Prefira porções pequenas e espaçadas.'},
  {id:'abacaxi', name:'Abacaxi', group:'Frutas', kcal:48, k:131, p:9, na:1, prot:0.9, carb:12.3, cls:'Recomendado', tip:'Fruta com pouco potássio. Lembre que frutas suculentas também têm água.'},
  {id:'laranja', name:'Laranja', group:'Frutas', kcal:37, k:163, p:20, na:1, prot:1.0, carb:8.9, cls:'Moderado', tip:'Prefira a fruta em gomos ao suco, que concentra potássio e conta como líquido.'},
  {id:'feijao', name:'Feijão carioca cozido', group:'Leguminosas', kcal:76, k:255, p:87, na:2, prot:4.8, carb:13.6, cls:'Restrito', tip:'Deixar o feijão de molho e trocar a água antes de cozinhar ajuda a reduzir o potássio.'},
  {id:'batata', name:'Batata cozida', group:'Tubérculos', kcal:52, k:161, p:21, na:2, prot:1.2, carb:11.9, cls:'Moderado', tip:'Cozinhar em bastante água e descartar a água reduz parte do potássio.'},
  {id:'chuchu', name:'Chuchu cozido', group:'Hortaliças', kcal:19, k:98, p:13, na:1, prot:0.4, carb:4.8, cls:'Recomendado', tip:'Hortaliça leve, com pouco potássio.'},
  {id:'pao', name:'Pão francês', group:'Cereais', kcal:300, k:142, p:95, na:648, prot:8.0, carb:58.6, cls:'Moderado', tip:'Tem bastante sódio. Evite acompanhar com embutidos.'},
  {id:'tomate', name:'Tomate', group:'Hortaliças', kcal:15, k:222, p:20, na:1, prot:1.1, carb:3.1, cls:'Moderado', tip:'Use em pequena quantidade, como tempero.'},
];
const DRINKS = [
  {name:'Água', cls:'Recomendado', note:'Conta na meta de líquidos. Distribua ao longo do dia.'},
  {name:'Café', cls:'Moderado', note:'Conta como líquido. Prefira xícaras pequenas.'},
  {name:'Suco de laranja', cls:'Restrito', note:'Concentra potássio e conta como líquido.'},
  {name:'Leite', cls:'Moderado', note:'Tem fósforo e potássio. Conta como líquido.'},
  {name:'Refrigerante de cola', cls:'Restrito', note:'Tem fósforo adicionado e açúcar. Conta como líquido.'},
  {name:'Água de coco', cls:'Restrito', note:'Rica em potássio. Evite, salvo orientação da equipe.'},
];
const ACTS = [
  {name:'Caminhada', cls:'Recomendado', note:'Leve a moderada, nos dias sem diálise ou após descanso.'},
  {name:'Alongamento', cls:'Recomendado', note:'Pode ser feito todos os dias. Poupe o braço da fístula.'},
  {name:'Bicicleta ergométrica', cls:'Moderado', note:'Comece com 10 minutos e aumente aos poucos.'},
  {name:'Musculação com carga', cls:'Restrito', note:'Só com liberação da equipe. Nunca com o braço da fístula.'},
];
const CLS = {Recomendado:['green','#16A34A'], Moderado:['amber','#B45309'], Restrito:['red','#DC2626']};

/* ---------- armazenamento ---------- */
const KEY = 'nefroapp-aval-v2';
const ACCESS_USER = 'avaliador';
const ACCESS_HASH = 'd6464f1e68b52bc87b07f44ca922ecd4eef924b5b17ea018357ce4f9ed397f97';
async function sha256(t){ const b=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''); }
const H = 3600e3, DAY = 24*H;
function startOfDay(t){ const d=new Date(t); d.setHours(0,0,0,0); return d.getTime(); }
function seed(){
  const now = Date.now(), d0 = startOfDay(now);
  const mk = (id,name,mod,lim,week,todayMl,last) => {
    const recs=[];
    week.forEach((ml,i)=>{ if(!ml) return; const day=d0-(6-i)*DAY; if(i===6) return;
      recs.push({id:id+'w'+i, type:'liquido', ts:day+15*H, title:'Líquido', detail:'Água', ml}); });
    if(todayMl) recs.push({id:id+'t', type:'liquido', ts:now-last, title:'Líquido', detail:'Água', ml:todayMl});
    return {id,name,modality:mod,unit:'HUPES-01',limits:lim,teamUpdate:null,records:recs};
  };
  const L = {liq:500,k:2000,p:1000,na:2000};
  const pts = {
    maria: mk('maria','Maria Silva','Hemodiálise',{...L},[420,480,620,300,690,500,0],720,2*H),
    joao:  mk('joao','João Pereira','Diálise peritoneal',{...L, liq:800},[700,650,760,720,610,700,0],400,5*H),
    ana:   mk('ana','Ana Costa','Hemodiálise',{...L},[450,380,520,470,0,0,0],0,0),
    carlos:mk('carlos','Carlos Souza','Hemodiálise',{...L, liq:600},[560,540,590,510,580,600,0],350,1*H),
    jose:  mk('jose','José Santos','Hemodiálise',{...L, p:800},[400,460,520,380,450,480,0],0,0),
  };
  pts.maria.records.push({id:'m2',type:'refeicao',ts:now-3*H,title:'Refeição · Almoço',detail:'Arroz, feijão, frango',meal:'Almoço'});
  pts.maria.records.push({id:'m3',type:'sintoma',ts:now-DAY,title:'Sintoma · Inchaço',detail:'Intensidade leve',level:3});
  pts.ana.records = pts.ana.records.filter(r=>r.ts<d0-DAY);
  const j = pts.jose.records;
  j.push({id:'j1',type:'liquido',ts:Math.max(d0+9*H, now-2*H),title:'Líquido',detail:'Água',ml:200});
  j.push({id:'j2',type:'refeicao',ts:Math.max(d0+8*H, now-3*H),title:'Refeição · Almoço',detail:'Arroz, feijão e frango',meal:'Almoço'});
  j.push({id:'j3',type:'sintoma',ts:Math.max(d0+7*H, now-5*H),title:'Sintoma · Cansaço',detail:'Nível 2 de 10, leve',level:2});
  return {
    users:[
      {email:'avaliador#paciente', role:'paciente', name:'José Santos', pid:'jose'},
      {email:'avaliador#profissional', role:'profissional', name:'Ana Enfermeira', coren:'123456-ENF'},
    ],
    patients:pts, session:null, seededAt:now,
  };
}
let S;
function load(){ try{ const t=localStorage.getItem(KEY); if(t) return JSON.parse(t);}catch(e){} return null; }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
S = load() || seed(); save();

/* ---------- utilidades ---------- */
const me = () => S.users.find(u=>u.email===S.session);
const myPatient = () => { const u=me(); return u && u.pid ? S.patients[u.pid] : null; };
const today = () => startOfDay(Date.now());
const sameDay = (a,b) => startOfDay(a)===startOfDay(b);
const hhmm = t => new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const dateLong = () => { const s=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}); return s.charAt(0).toUpperCase()+s.slice(1); };
const greet = () => { const h=new Date().getHours(); return h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'; };
const liqDay = (p,day) => p.records.filter(r=>r.type==='liquido'&&sameDay(r.ts,day)).reduce((a,r)=>a+r.ml,0);
const ago = t => { const d=Date.now()-t; if(d<H) return 'há '+Math.max(1,Math.round(d/60e3))+' min'; if(sameDay(t,Date.now())) return 'há '+Math.round(d/H)+'h'; if(sameDay(t,Date.now()-DAY)) return 'ontem'; return new Date(t).toLocaleDateString('pt-BR'); };
const first = n => n.split(' ')[0];
const initials = n => n.replace(/\(.*\)/,'').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const levelWord = n => n===0?'sem sintoma':n<=3?'leve':n<=6?'moderado':'intenso';
const levelColor = n => ['#16A34A','#22C55E','#65A30D','#84CC16','#CA8A04','#EAB308','#F59E0B','#F97316','#EA580C','#DC2626','#B91C1C'][n];
function status(p){
  const t=today(), recs=p.records.filter(r=>sameDay(r.ts,t));
  const liq=liqDay(p,t);
  if(liq>p.limits.liq) return {att:true, text:'Líquidos acima do limite', color:'#F59E0B'};
  const sev=recs.find(r=>r.type==='sintoma'&&r.level>=7);
  if(sev) return {att:true, text:'Sintoma intenso registrado', color:'#F59E0B'};
  if(!recs.length) return {att:true, text:'Sem registro hoje', color:'#F59E0B'};
  return {att:false, text:'Dentro dos limites hoje', color:'#16A34A'};
}
const lastTs = p => p.records.reduce((m,r)=>Math.max(m,r.ts),0);

/* ---------- roteamento ---------- */
const ui = {diaryView:'dia', diaryFilter:'todos', infoCat:'alimentos', infoFilter:'Todos', q:'', pq:'', pfilter:'Todos', sheet:null, toast:null};
const go = h => { location.hash = h; };
window.addEventListener('hashchange', render);
const app = document.getElementById('app');
let toastTimer;
function toast(msg){ ui.toast=msg; render(); clearTimeout(toastTimer); toastTimer=setTimeout(()=>{ui.toast=null; render();}, 2800); }

function render(){
  const r = (location.hash||'#/').slice(2).split('/');
  const u = me();
  let html='';
  if(!u){
    if(r[0]==='login') html=screenLogin(r[1]==='profissional'?'profissional':'paciente');
    else if(r[0]==='cadastro') html=screenSignup(r[1]==='profissional'?'profissional':'paciente');
    else html=screenWelcome();
  } else if(u.role==='paciente'){
    const p=myPatient();
    const tab = ({inicio:'inicio',diario:'diario',info:'info',alimento:'info',urina:'info',perfil:'perfil'})[r[0]]||'inicio';
    let body;
    if(r[0]==='diario') body=screenDiary(p);
    else if(r[0]==='info') body=screenInfo();
    else if(r[0]==='alimento') body=screenFood(r[1]);
    else if(r[0]==='urina') body=screenUrine();
    else if(r[0]==='perfil') body=screenProfile(p,u);
    else body=screenHome(p);
    html=`<div class="screen">${body}</div>`+tabbar([['inicio','home','Início'],['diario','book','Diário'],['info','info','Informações'],['perfil','user','Perfil']],tab);
  } else {
    const tab = ({pacientes:'pacientes',paciente:'pacientes',limites:'pacientes',alertas:'alertas',perfil:'perfil'})[r[0]]||'pacientes';
    let body;
    if(r[0]==='paciente') body=screenProfPatient(r[1]);
    else if(r[0]==='limites') body=screenLimits(r[1]);
    else if(r[0]==='alertas') body=screenAlerts();
    else if(r[0]==='perfil') body=screenProfProfile(u);
    else body=screenPatients();
    html=`<div class="screen">${body}</div>`+tabbar([['pacientes','users','Pacientes'],['alertas','bell','Alertas'],['perfil','user','Perfil']],tab);
  }
  if(ui.sheet) html+=renderSheet();
  if(ui.toast) html+=`<div class="toast" role="status">${esc(ui.toast)}</div>`;
  const sc = app.querySelector('.screen'), keep = sc && ui._keepScroll ? sc.scrollTop : 0;
  app.innerHTML=html;
  if(keep){ const s2=app.querySelector('.screen'); if(s2) s2.scrollTop=keep; }
  ui._keepScroll=false;
  bind();
}
function tabbar(items,on){
  return `<nav class="tabbar">${items.map(([k,i,l])=>`<button class="tab ${k===on?'on':''}" data-go="#/${k}">${ic(i)}<span>${l}</span></button>`).join('')}</nav>`;
}
function bind(){
  app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  app.querySelectorAll('[data-act]').forEach(b=>b.onclick=e=>ACT[b.dataset.act](b.dataset.arg, b, e));
  app.querySelectorAll('[data-input]').forEach(i=>i.oninput=()=>ACT[i.dataset.input](i.value, i));
}

/* ---------- telas: acesso ---------- */
function screenWelcome(){
  return `<div class="screen center" style="padding:24px">
    <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
      <div style="width:72px;height:72px;border-radius:18px;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center">${ic('drop','icon').replace('class="icon"','style="width:36px;height:36px"')}</div>
      <div class="h1 mt16">NefroApp</div>
      <p class="sub mt8" style="font-size:18px">Líquidos e nutrição na doença renal crônica.</p>
    </div>
    <div>
      <div class="h3 mb16" style="font-size:19px">Como você vai usar?</div>
      <button class="choice" data-go="#/login/paciente"><span class="ib">${ic('user')}</span><span class="grow">Sou paciente</span>${ic('right')}</button>
      <button class="choice" data-go="#/login/profissional"><span class="ib">${ic('brief')}</span><span class="grow">Sou profissional</span>${ic('right')}</button>
      <p class="small center-text mt24">Protótipo de pesquisa · UERJ</p>
    </div></div>`;
}
function screenLogin(role){
  return `<div class="screen">
    <button class="back" data-go="#/">${ic('left')} Entrar</button>
    <span class="pill">${ic(role==='paciente'?'user':'brief','icon')} ${role==='paciente'?'Paciente':'Profissional'}</span>
    <div class="h1 mt16 mb16" style="font-size:26px">Bem-vindo de volta</div>
    <div id="lerr"></div>
    <div class="field"><label for="em">Usuário</label><div class="input">${ic('user')}<input id="em" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Seu usuário"></div></div>
    <div class="field"><label for="pw">Senha</label><div class="input">${ic('lock')}<input id="pw" type="password" autocomplete="current-password" placeholder="Sua senha"><button data-act="togglePw" aria-label="Mostrar senha">${ic('eye')}</button></div>
      <div style="text-align:right" class="mt8"><button class="link" data-act="forgot">Esqueci minha senha</button></div></div>
    <button class="btn primary mt16" data-act="login" data-arg="${role}">Entrar</button>
    <p class="center-text mt16 sub">Não tem conta? <button class="link" data-go="#/cadastro/${role}">Criar conta</button></p>
    <div class="demo"><b>Acesso restrito</b><br>Versão de avaliação do protótipo. Use o usuário e a senha fornecidos pelo pesquisador.</div>
  </div>`;
}
function screenSignup(role){
  return `<div class="screen">
    <button class="back" data-go="#/login/${role}">${ic('left')} Criar conta</button>
    <span class="pill">${ic(role==='paciente'?'user':'brief')} ${role==='paciente'?'Paciente':'Profissional'}</span>
    <div class="h1 mt16 mb16" style="font-size:26px">Crie a sua conta</div>
    <div id="serr"></div>
    <div class="field"><label for="nm">Nome completo</label><div class="input">${ic('idcard')}<input id="nm" placeholder="Como quer ser chamado"></div></div>
    <div class="field"><label for="em">E-mail</label><div class="input">${ic('mail')}<input id="em" type="email" placeholder="voce@exemplo.com"></div></div>
    ${role==='paciente'
      ? `<div class="field"><label for="cu">Código da unidade (opcional)</label><div class="input">${ic('hosp')}<input id="cu" placeholder="Ex.: HUPES-01"></div><div class="hint">Informado pela sua unidade.</div></div>`
      : `<div class="field"><label for="cu">Registro no COREN</label><div class="input">${ic('badge')}<input id="cu" placeholder="Ex.: 123456-ENF"></div></div>`}
    <div class="field"><label for="pw">Senha</label><div class="input">${ic('lock')}<input id="pw" type="password" placeholder="Ao menos 8 caracteres"></div></div>
    <div class="field"><label for="pw2">Confirmar senha</label><div class="input">${ic('lock')}<input id="pw2" type="password" placeholder="Repita a senha"></div></div>
    <label class="check"><input type="checkbox" id="tc" data-input="terms"> Aceito os termos e a privacidade.</label>
    <button class="btn primary" id="sbtn" disabled data-act="signup" data-arg="${role}">Criar conta</button>
    <p class="center-text mt16 sub">Já tem conta? <button class="link" data-go="#/login/${role}">Entrar</button></p>
    <p class="foot-note center-text">Cadastro desativado na versão de avaliação.</p>
  </div>`;
}

/* ---------- telas: paciente ---------- */
function ring(consumed, limit){
  const r=84, c=2*Math.PI*r, frac=Math.min(consumed/limit,1);
  const col = consumed>limit?'#DC2626':consumed>=0.8*limit?'#F59E0B':'#16A34A';
  return `<div class="ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="16"/>
    ${consumed>0?`<circle cx="100" cy="100" r="${r}" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${c*frac} ${c}"/>`:''}</svg>
    <div class="val"><span class="big">${consumed} ml</span><span class="sub">de ${limit} ml</span></div></div>`;
}
function liquidMsg(consumed, limit){
  const rest=limit-consumed;
  if(consumed>limit) return ['#DC2626',`Você passou ${-rest} ml da sua meta. Evite novos líquidos hoje e avise a equipe se sentir inchaço ou falta de ar.`];
  if(consumed>=0.8*limit) return ['#B45309',`Atenção: faltam só ${rest} ml para a sua meta de hoje.`];
  return ['#2563EB',`Você está no caminho certo, ainda pode tomar ${rest} ml`];
}
function recItem(r, withTag=true){
  const map={liquido:['c-blue','drop','tg-blue'],refeicao:['c-amber','food','tg-amber'],atividade:['c-green','walk','tg-green'],sintoma:['c-orange','pulse','tg-orange']}[r.type];
  const tag = r.type==='liquido'?r.ml+' ml':r.type==='refeicao'?(r.meal||'Refeição'):r.type==='atividade'?(r.minutes+' min'):levelWord(r.level);
  const title = r.type==='liquido'?r.detail:r.title.replace(/^.*· /,'');
  const sub = r.type==='liquido'?r.ml+' ml':r.detail;
  return `<div class="item"><span class="ico ${map[0]}">${ic(map[1])}</span><div class="grow"><b>${esc(title)}</b><div class="small">${esc(sub)}</div>${withTag?`<span class="tag ${map[2]}">${esc(tag[0].toUpperCase()+tag.slice(1))}</span>`:''}</div><span class="small">${hhmm(r.ts)}</span></div>`;
}
function screenHome(p){
  const t=today(), c=liqDay(p,t), [mc,msg]=liquidMsg(c,p.limits.liq);
  const recs=p.records.filter(r=>sameDay(r.ts,t)).sort((a,b)=>b.ts-a.ts);
  const upd = p.teamUpdate && !p.teamUpdate.seen ? `<div class="alert al-blue">${ic('info')}<div class="grow"><b>Seus limites foram atualizados pela equipe.</b><br>Confira no Perfil. <button class="link" data-act="seenUpdate">Entendi</button></div></div>`:'';
  return `<div class="small">${dateLong()}</div><div class="h2 mb16" style="font-size:24px">${greet()}, ${esc(first(p.name))}!</div>${upd}
  <div class="card"><div class="row between"><span class="h3">Controle de líquidos</span><button class="link row" style="gap:4px" data-act="openSheet" data-arg="meta">${ic('target')} Meta: ${p.limits.liq} ml</button></div>
    ${ring(c,p.limits.liq)}<p class="msg" style="color:${mc}">${msg}</p></div>
  <div class="grid2">
    <button class="tile t-blue" data-act="openSheet" data-arg="liquido">${ic('drop')}Líquido</button>
    <button class="tile t-amber" data-act="openSheet" data-arg="refeicao">${ic('food')}Refeição</button>
    <button class="tile t-green" data-act="openSheet" data-arg="atividade">${ic('walk')}Atividade</button>
    <button class="tile t-orange" data-act="openSheet" data-arg="sintoma">${ic('pulse')}Sintoma</button>
  </div>
  <div class="card"><div class="row between"><span class="h3 row" style="gap:8px">${ic('clock')} Atividades de hoje</span><button class="link" data-go="#/diario">Ver todas (${recs.length})</button></div>
    ${recs.length?recs.slice(0,3).map(r=>recItem(r,false)).join(''):'<p class="empty">Nenhuma atividade registrada ainda hoje.</p>'}</div>`;
}
function screenDiary(p){
  const t=today();
  let inner='';
  if(ui.diaryView==='dia'){
    const F=[['todos','Todos',''],['liquido','Líquido','blue'],['refeicao','Refeição','amber'],['atividade','Atividade','green'],['sintoma','Sintoma','orange']];
    const recs=p.records.filter(r=>sameDay(r.ts,t)&&(ui.diaryFilter==='todos'||r.type===ui.diaryFilter)).sort((a,b)=>b.ts-a.ts);
    inner=`<div class="card"><span class="h3">Registros de hoje</span>
      <div class="chips">${F.map(([k,l,c])=>`<button class="chip ${c} ${ui.diaryFilter===k?'on':''}" data-act="diaryFilter" data-arg="${k}">${l}</button>`).join('')}</div>
      ${recs.length?recs.map(r=>recItem(r)).join(''):'<p class="empty">Nenhum registro nesta categoria hoje.</p>'}</div>`;
  } else {
    const days=[...Array(7)].map((_,i)=>t-(6-i)*DAY);
    const vals=days.map(d=>liqDay(p,d)), max=Math.max(p.limits.liq*1.4,...vals);
    const wd=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
    const meals=p.records.filter(r=>r.type==='refeicao'&&r.ts>=days[0]).length;
    const sym=p.records.filter(r=>r.type==='sintoma'&&r.ts>=days[0]);
    const over=vals.filter(v=>v>p.limits.liq).length;
    inner=`<div class="card"><span class="h3">Líquidos nos últimos 7 dias</span><div class="small">Meta: ${p.limits.liq} ml por dia</div>
      <div class="bar-chart"><div class="limit-line" style="bottom:${p.limits.liq/max*100}%"><em>${p.limits.liq}</em></div>
      ${vals.map((v,i)=>`<div class="b"><span style="height:${Math.max(v/max*100,2)}%;background:${v>p.limits.liq?'#F59E0B':'#2563EB'}" title="${v} ml"></span>${wd[new Date(days[i]).getDay()]}</div>`).join('')}</div>
      <div class="row mt8 small" style="gap:16px"><span class="row" style="gap:6px"><i class="dot" style="background:#2563EB"></i>dentro da meta</span><span class="row" style="gap:6px"><i class="dot" style="background:#F59E0B"></i>acima da meta</span></div></div>
      <div class="card"><span class="h3">Resumo da semana</span>
      <div class="kv"><span>Dias acima da meta</span><b>${over} de 7</b></div>
      <div class="kv"><span>Refeições registradas</span><b>${meals}</b></div>
      <div class="kv"><span>Sintomas registrados</span><b>${sym.length}</b></div></div>`;
  }
  return `<div class="small">${dateLong()}</div><div class="h1 mb16">Diário</div>
    <div class="seg"><button class="${ui.diaryView==='dia'?'on':''}" data-act="diaryView" data-arg="dia">Dia</button><button class="${ui.diaryView==='semana'?'on':''}" data-act="diaryView" data-arg="semana">Semana</button></div>${inner}`;
}
function screenInfo(){
  const cats=[['alimentos','food','Alimentos'],['bebidas','cup','Bebidas'],['atividades','walk','Atividades']];
  const src = ui.infoCat==='alimentos'?FOODS:ui.infoCat==='bebidas'?DRINKS:ACTS;
  const q=ui.q.trim().toLowerCase();
  const list=src.filter(x=>(ui.infoFilter==='Todos'||x.cls===ui.infoFilter)&&(!q||x.name.toLowerCase().includes(q)));
  const label={alimentos:'alimentos do guia',bebidas:'bebidas do guia',atividades:'atividades do guia'}[ui.infoCat];
  return `<div class="h1">Informações</div><p class="sub mb16">Consulte alimentos, bebidas e atividades</p>
  <button class="card row" style="width:100%;text-align:left" data-go="#/urina"><span class="ico c-amber">${ic('glass')}</span><span class="grow"><b>Cor da urina</b><br><span class="small">O que cada cor pode indicar</span></span>${ic('right')}</button>
  <div class="card">
    <div class="row" style="gap:8px">${cats.map(([k,i,l])=>`<button class="grow" data-act="infoCat" data-arg="${k}" style="border:1.5px solid ${ui.infoCat===k?'#F59E0B':'#E2E8F0'};background:${ui.infoCat===k?'#FFFBEB':'#fff'};color:${ui.infoCat===k?'#B45309':'inherit'};border-radius:12px;min-height:70px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-weight:600;font-size:15px">${ic(i)}${l}</button>`).join('')}</div>
    <div class="input mt16">${ic('search')}<input placeholder="Buscar" value="${esc(ui.q)}" data-input="search" aria-label="Buscar"></div>
    <div class="chips">${['Todos','Recomendado','Moderado','Restrito'].map(f=>`<button class="chip ${ui.infoFilter===f?'on':''}" data-act="infoFilter" data-arg="${f}">${f}</button>`).join('')}</div>
    <p class="small">Buscando em todos os ${label}. ${list.length} resultado${list.length===1?'':'s'}.</p>
  </div>
  ${list.map(x=>{ const [cn,col]=CLS[x.cls];
    const sub = ui.infoCat==='alimentos'?`${x.group}, potássio ${x.k} mg`:x.note;
    const inner=`<i class="dot" style="background:${col}"></i><div class="grow"><b>${esc(x.name)}</b><div class="small">${esc(sub)}</div></div><span class="tag tg-${cn}">${x.cls}</span>`;
    return ui.infoCat==='alimentos'?`<button class="card row" style="width:100%;text-align:left;padding:14px" data-go="#/alimento/${x.id}">${inner}${ic('right')}</button>`:`<div class="card row" style="padding:14px">${inner}</div>`; }).join('')}
  <p class="foot-note">Valores ilustrativos do protótipo, por 100 g. A base final será conferida com a tabela de composição de alimentos adotada no estudo.</p>`;
}
function screenFood(id){
  const f=FOODS.find(x=>x.id===id)||FOODS[0]; const [cn]=CLS[f.cls];
  const al = f.cls==='Restrito'?'al-red':f.cls==='Moderado'?'al-amber':'al-green';
  const rec = {Restrito:'Consuma com moderação e combine a quantidade com a sua equipe.',Moderado:'Pode consumir em porções controladas.',Recomendado:'Pode fazer parte do dia a dia, nas porções combinadas.'}[f.cls];
  return `<button class="back" data-go="#/info">${ic('left')} Informações</button>
  <div class="small" style="letter-spacing:1px;font-weight:700">${esc(f.group.toUpperCase())}</div><div class="h1 mb16">${esc(f.name)}</div>
  <div class="alert ${al}">${ic('badge')}<div><b>${f.cls}</b><br>${rec}</div></div>
  <div class="alert al-amber">${ic('bulb')}<div>${esc(f.tip)}</div></div>
  <div class="card"><div class="row between mb8"><span class="h3">Informações nutricionais</span><span class="small">por 100 g</span></div>
    <div class="nutri"><div><b>${f.kcal} kcal</b><span class="small">Calorias</span></div><div><b>${f.k} mg</b><span class="small">Potássio</span></div>
    <div><b>${f.p} mg</b><span class="small">Fósforo</span></div><div><b>${f.na} mg</b><span class="small">Sódio</span></div>
    <div><b>${String(f.prot).replace('.',',')} g</b><span class="small">Proteína</span></div><div><b>${String(f.carb).replace('.',',')} g</b><span class="small">Carboidrato</span></div></div></div>
  <div class="card"><span class="h3">O que cada um faz no seu corpo</span>
    <div class="kv" style="display:block"><div class="row between"><b>Potássio</b><b>${f.k} mg</b></div><div class="small">Comanda a força dos músculos e as batidas do coração. Em excesso, altera o ritmo cardíaco.</div></div>
    <div class="kv" style="display:block"><div class="row between"><b>Fósforo</b><b>${f.p} mg</b></div><div class="small">Em excesso, enfraquece os ossos e dá coceira na pele.</div></div>
    <div class="kv" style="display:block"><div class="row between"><b>Sódio</b><b>${f.na} mg</b></div><div class="small">É o sal. Aumenta a sede e faz reter líquido entre as sessões.</div></div></div>
  <div class="alert al-amber">${ic('info')}<div>Estes valores servem de orientação geral. Quem define a sua quantidade é a equipe que acompanha o tratamento.</div></div>
  <p class="foot-note">Valores ilustrativos do protótipo, a conferir com a tabela de composição de alimentos adotada no estudo.</p>`;
}
function screenUrine(){
  const A=[['Transparente','#EEF2F6','Excesso','amber'],['Amarelo palha','#F5F0D2','Normal','green'],['Amarelo claro','#EDE59A','Normal','green'],['Amarelo escuro','#EBD93B','Pouco líquido','amber'],['Âmbar ou mel','#D19B23','Desidratado','red']];
  const B=[['Com espuma','#C9D22E','Pode ser proteína na urina'],['Laranja','#F08A24','Pouco líquido, alimentos ou fígado'],['Rosada ou avermelhada','#E36464','Alimentos, infecção ou sangue'],['Acastanhada','#6B3F1D','Desidratação grave ou fígado'],['Azulada ou esverdeada','#3FAE6A','Remédios, alimentos ou infecção']];
  return `<button class="back" data-go="#/info">${ic('left')} Cor da urina</button>
  <div class="alert al-blue">${ic('info')}<div>Para quem ainda urina. Se você não urina mais, siga apenas a sua meta de líquidos.</div></div>
  <div class="card"><span class="h3">Hidratação</span><div class="small">Siga sempre a sua meta de líquidos.</div>
    <div class="grad mt8" style="background:linear-gradient(90deg,#E2E8F0,#F5F0D2,#EBD93B,#D19B23)"></div><div class="row between small mt8"><span>Mais líquido</span><span>Menos líquido</span></div>
    ${A.map(([n,c,t,k])=>`<div class="urine"><span class="cc" style="background:${c}"></span><b class="grow">${n}</b><span class="tag tg-${k}">${t}</span></div>`).join('')}</div>
  <div class="card"><span class="h3">Fique atento</span><div class="small">Se durar mais de um dia, avise a sua equipe.</div>
    ${B.map(([n,c,t])=>`<div class="urine"><span class="cc" style="background:${c}"></span><div class="grow"><b>${n}</b><div class="small">${t}</div></div></div>`).join('')}</div>`;
}
function screenProfile(p,u){
  const upd = p.teamUpdate ? `<div class="alert al-blue">${ic('info')}<div>Limites atualizados pela equipe em ${new Date(p.teamUpdate.ts).toLocaleDateString('pt-BR')}.</div></div>`:'';
  return `<div class="h1 mb16">Perfil</div>
  <div class="card center-text"><div class="avatar">${initials(p.name)}</div><b style="font-size:18px">${esc(p.name)}</b><div class="small">${esc(p.modality)} · unidade ${esc(p.unit)}</div></div>
  ${upd}
  <div class="card"><span class="h3">Meus limites diários</span>
    <div class="kv"><span>Líquidos</span><b style="color:var(--blue)">${p.limits.liq} ml</b></div>
    <div class="kv"><span>Potássio</span><b>${p.limits.k} mg</b></div>
    <div class="kv"><span>Fósforo</span><b>${p.limits.p} mg</b></div>
    <div class="kv"><span>Sódio</span><b>${p.limits.na} mg</b></div></div>
  <div class="card"><span class="h3">Minha equipe</span><div class="kv"><span>Enfermeira responsável</span><b>Ana Enfermeira</b></div></div>
  <button class="btn outline" data-act="logout">${ic('logout')} Sair da conta</button>
  <button class="btn ghost mt8" data-act="reset">${ic('trash')} Apagar dados da demonstração</button>`;
}

/* ---------- telas: profissional ---------- */
function screenPatients(){
  const all=Object.values(S.patients).sort((a,b)=>status(b).att-status(a).att||lastTs(b)-lastTs(a));
  const q=ui.pq.trim().toLowerCase();
  const list=all.filter(p=>(ui.pfilter==='Todos'||(ui.pfilter==='Atenção')===status(p).att)&&(!q||p.name.toLowerCase().includes(q)));
  const att=all.filter(p=>status(p).att).length;
  return `<div class="h1">Meus pacientes</div><p class="sub mb16">${all.length} pessoas no seu cuidado</p>
  <div class="input mb8">${ic('search')}<input placeholder="Buscar paciente" value="${esc(ui.pq)}" data-input="psearch" aria-label="Buscar paciente"></div>
  <div class="chips">${['Todos','Atenção','Em dia'].map(f=>`<button class="chip ${ui.pfilter===f?'on':''}" data-act="pfilter" data-arg="${f}">${f}</button>`).join('')}</div>
  <div class="grid2"><div class="card" style="margin:0"><div class="row" style="gap:6px"><i class="dot" style="background:#16A34A"></i><b style="font-size:26px">${all.length-att}</b></div><span class="small">em dia</span></div>
    <div class="card" style="margin:0"><div class="row" style="gap:6px"><i class="dot" style="background:#F59E0B"></i><b style="font-size:26px">${att}</b></div><span class="small">em atenção</span></div></div>
  ${list.map(p=>{ const s=status(p), lt=lastTs(p);
    return `<button class="card row" style="width:100%;text-align:left" data-go="#/paciente/${p.id}"><span class="av">${initials(p.name)}</span><div class="grow"><b>${esc(p.name)}</b><div class="small">${esc(p.modality)} · ${lt?ago(lt):'sem registros'}</div><div class="row small" style="gap:6px;color:${s.att?'#B45309':'#15803D'}"><i class="dot" style="background:${s.color}"></i>${s.text}</div></div>${ic('right')}</button>`; }).join('')||'<p class="empty">Nenhum paciente encontrado.</p>'}`;
}
function screenProfPatient(id){
  const p=S.patients[id]; if(!p) return screenPatients();
  const s=status(p), t=today(), days=[...Array(7)].map((_,i)=>t-(6-i)*DAY), vals=days.map(d=>liqDay(p,d));
  const max=Math.max(p.limits.liq*1.4,...vals), wd=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  const recs=[...p.records].sort((a,b)=>b.ts-a.ts).slice(0,6);
  return `<button class="back" data-go="#/pacientes">${ic('left')} ${esc(p.name)}</button>
  <div class="card row"><span class="av" style="width:52px;height:52px">${initials(p.name)}</span><div class="grow"><b style="font-size:18px">${esc(p.name)}</b><div class="small">${esc(p.modality)} · unidade ${esc(p.unit)}</div></div>
    <span class="tag ${s.att?'tg-amber':'tg-green'}">${s.att?'Atenção':'Em dia'}</span></div>
  <div class="card"><span class="h3">Líquidos nos últimos 7 dias</span><div class="small">Limite prescrito: ${p.limits.liq} ml por dia</div>
    <div class="bar-chart"><div class="limit-line" style="bottom:${p.limits.liq/max*100}%"><em>${p.limits.liq}</em></div>
    ${vals.map((v,i)=>`<div class="b"><span style="height:${Math.max(v/max*100,2)}%;background:${v>p.limits.liq?'#F59E0B':'#2563EB'}" title="${v} ml"></span>${wd[new Date(days[i]).getDay()]}</div>`).join('')}</div>
    <div class="row mt8 small" style="gap:16px"><span class="row" style="gap:6px"><i class="dot" style="background:#2563EB"></i>dentro do limite</span><span class="row" style="gap:6px"><i class="dot" style="background:#F59E0B"></i>acima do limite</span></div></div>
  <div class="card"><div class="row between"><span class="h3">Limites prescritos</span><button class="link row" style="gap:4px" data-go="#/limites/${p.id}">${ic('edit')} Ajustar</button></div>
    <div class="kv"><span>Líquidos</span><b>${p.limits.liq} ml</b></div><div class="kv"><span>Potássio</span><b>${p.limits.k} mg</b></div>
    <div class="kv"><span>Fósforo</span><b>${p.limits.p} mg</b></div><div class="kv"><span>Sódio</span><b>${p.limits.na} mg</b></div></div>
  <div class="card"><span class="h3">Registros recentes</span>
    ${recs.map(r=>{ const m={liquido:['c-blue','dropo'],refeicao:['c-amber','food'],atividade:['c-green','walk'],sintoma:['c-orange','pulse']}[r.type];
      const title = r.type==='liquido'?`Líquido · ${r.ml} ml`:r.title; const sub = r.type==='liquido'?r.detail:r.detail;
      return `<div class="item"><span class="ico ${m[0]}">${ic(m[1])}</span><div class="grow"><b>${esc(title)}</b><div class="small">${esc(sub)}</div></div><span class="small">${ago(r.ts)}</span></div>`; }).join('')||'<p class="empty">Sem registros.</p>'}</div>`;
}
let draftLimits=null;
function screenLimits(id){
  const p=S.patients[id]; if(!p) return screenPatients();
  if(!draftLimits||draftLimits.id!==id) draftLimits={id,...p.limits};
  const L=[['liq','Líquidos (por dia)','ml',50],['k','Potássio (por dia)','mg',100],['p','Fósforo (por dia)','mg',100],['na','Sódio (por dia)','mg',100]];
  return `<button class="back" data-act="cancelLimits" data-arg="${id}">${ic('left')} Ajustar limites</button><div class="small mb16">${esc(p.name)} · ${esc(p.modality)}</div>
  ${L.map(([k,l,u,st])=>`<div class="field"><label>${l}</label><div class="input" style="justify-content:space-between;padding:6px"><button class="x" style="border-radius:10px;width:44px;height:44px" data-act="lim" data-arg="${k}:-${st}" aria-label="Diminuir">${ic('minus')}</button><b style="font-size:20px">${draftLimits[k]} ${u}</b><button class="x" style="border-radius:10px;width:44px;height:44px;color:var(--blue)" data-act="lim" data-arg="${k}:${st}" aria-label="Aumentar">${ic('plus')}</button></div></div>`).join('')}
  <div class="alert al-blue mt16">${ic('info')}<div>As mudanças passam a valer no próximo acesso do paciente, que recebe um aviso de que os limites foram atualizados pela equipe.</div></div>
  <div class="row mt16"><button class="btn ghost" style="flex:0 0 38%" data-act="cancelLimits" data-arg="${id}">${ic('x')} Cancelar</button><button class="btn primary" data-act="saveLimits" data-arg="${id}">${ic('check')} Salvar limites</button></div>`;
}
function screenAlerts(){
  const list=Object.values(S.patients).map(p=>({p,s:status(p)})).filter(x=>x.s.att);
  return `<div class="h1">Alertas</div><p class="sub mb16">Pacientes que pedem atenção hoje</p>
  ${list.map(({p,s})=>`<button class="card row" style="width:100%;text-align:left" data-go="#/paciente/${p.id}"><span class="ico c-amber">${ic('warn')}</span><div class="grow"><b>${esc(p.name)}</b><div class="small">${s.text}${s.text.startsWith('Líquidos')?` · ${liqDay(p,today())} de ${p.limits.liq} ml`:''}</div></div>${ic('right')}</button>`).join('')||'<p class="empty">Nenhum alerta no momento.</p>'}
  <p class="foot-note">No aplicativo final, os alertas também chegarão como notificação no celular do profissional.</p>`;
}
function screenProfProfile(u){
  return `<div class="h1 mb16">Perfil</div>
  <div class="card center-text"><div class="avatar">${initials(u.name)}</div><b style="font-size:18px">${esc(u.name)}</b><div class="small">Enfermagem · COREN ${esc(u.coren||'não informado')}</div></div>
  <div class="card"><span class="h3">Unidade</span><div class="kv"><span>Serviço</span><b>Hemodiálise · HUPES-01</b></div><div class="kv"><span>Pacientes vinculados</span><b>${Object.keys(S.patients).length}</b></div></div>
  <button class="btn outline" data-act="logout">${ic('logout')} Sair da conta</button>
  <button class="btn ghost mt8" data-act="reset">${ic('trash')} Apagar dados da demonstração</button>`;
}

/* ---------- folhas de registro ---------- */
function openSheet(kind){
  const p=myPatient();
  ui.sheet={kind, step:1, type:'Água', ml:150, meal:null, foods:[], note:'', act:null, minutes:20, intensity:'Leve', level:3, symptoms:[], goal:p?p.limits.liq:500};
  render();
}
function sheetFrame(title, color, body, foot, steps){
  const prog = steps ? `<div class="prog">${[1,2].map(i=>`<i style="background:${i<=ui.sheet.step?color:'#E2E8F0'}"></i>`).join('')}</div><div class="small">Etapa ${ui.sheet.step} de 2</div>` : `<div class="prog"><i style="background:${color}"></i></div>`;
  return `<div class="sheet-bg" data-act="closeSheetBg"><div class="sheet" role="dialog" aria-label="${esc(title)}"><div class="sh-head"><div class="row between"><span class="h2">${title}</span><button class="x" data-act="closeSheet" aria-label="Fechar">${ic('x')}</button></div>${prog}</div>
    <div class="sh-body">${body}</div><div class="sh-foot">${foot}</div></div></div>`;
}
function renderSheet(){
  const sh=ui.sheet, p=myPatient();
  const cancel=`<button class="btn ghost" data-act="closeSheet">${ic('x')} Cancelar</button>`;
  if(sh.kind==='liquido'){
    const c=liqDay(p,today()), rest=p.limits.liq-c;
    const body=`<div class="alert al-blue" style="display:block;text-align:center">Hoje você já tomou<br><b style="font-size:22px;color:var(--blue)">${c} ml de ${p.limits.liq} ml</b><br><b>${rest>=0?`Ainda pode tomar ${rest} ml`:`Você passou ${-rest} ml da meta`}</b></div>
      <b>Tipo de líquido</b><div class="chips">${['Água','Café','Suco','Chá','Refrigerante','Leite','Sopa','Outro'].map(t=>`<button class="chip blue ${sh.type===t?'on':''}" data-act="sh" data-arg="type:${t}">${t}</button>`).join('')}</div>
      <b>Quanto você tomou</b><div class="stepper"><button data-act="sh" data-arg="mlstep:-50" aria-label="Menos">${ic('minus')}</button><div><div class="n">${sh.ml}</div><div class="small center-text">ml</div></div><button data-act="sh" data-arg="mlstep:50" aria-label="Mais">${ic('plus')}</button></div>
      <div class="chips" style="justify-content:space-between">${[100,150,200,250].map(v=>`<button class="chip blue ${sh.ml===v?'on':''}" data-act="sh" data-arg="ml:${v}">${v} ml</button>`).join('')}</div>
      <p class="small">Conte também sopa, gelatina, café, a água dos remédios e o gelo. Um copo americano tem cerca de 200 ml.</p>`;
    return sheetFrame('Registrar líquido','#2563EB',body,cancel+`<button class="btn primary" data-act="saveLiquid">${ic('check')} Salvar</button>`);
  }
  if(sh.kind==='refeicao'){
    if(sh.step===1){
      const M=[['Café da manhã','cup'],['Almoço','food'],['Lanche','bulb'],['Jantar','target']];
      const body=`<b>Qual refeição você fez</b><div class="big4 mt8">${M.map(([m,i])=>`<button class="${sh.meal===m?'on':''}" data-act="sh" data-arg="meal:${m}">${ic(i)}${m}</button>`).join('')}</div>`;
      return sheetFrame('Registrar refeição','#F59E0B',body,cancel+`<button class="btn amber" ${sh.meal?'':'disabled style="opacity:.5"'} data-act="sh" data-arg="step:2">Continuar ${ic('right')}</button>`,true);
    }
    const body=`<b>O que você comeu?</b><p class="small">Toque nos alimentos ou escreva do seu jeito.</p>
      <div class="chips">${FOODS.map(f=>`<button class="chip amber ${sh.foods.includes(f.name)?'on':''}" data-act="sh" data-arg="food:${f.name}">${f.name}</button>`).join('')}</div>
      <div class="input"><input placeholder="Outros alimentos" value="${esc(sh.note)}" data-input="shNote"></div>
      ${sh.foods.some(n=>(FOODS.find(f=>f.name===n)||{}).cls==='Restrito')?`<div class="alert al-amber mt16">${ic('warn')}<div>Você marcou um alimento restrito. Tudo bem registrar: isso ajuda a equipe a orientar você.</div></div>`:''}`;
    return sheetFrame(sh.meal,'#F59E0B',body,`<button class="btn ghost" data-act="sh" data-arg="step:1">${ic('left')} Voltar</button><button class="btn amber" data-act="saveMeal">${ic('check')} Salvar</button>`,true);
  }
  if(sh.kind==='atividade'){
    if(sh.step===1){
      const A=[['Caminhada','walk'],['Alongamento','user'],['Bicicleta','target'],['Outra','pulse']];
      const body=`<b>Qual atividade você fez</b><div class="big4 g mt8">${A.map(([a,i])=>`<button class="${sh.act===a?'on':''}" data-act="sh" data-arg="act:${a}">${ic(i)}${a}</button>`).join('')}</div>`;
      return sheetFrame('Registrar atividade','#16A34A',body,cancel+`<button class="btn green" ${sh.act?'':'disabled style="opacity:.5"'} data-act="sh" data-arg="step:2">Continuar ${ic('right')}</button>`,true);
    }
    const I=[['Leve','Dá pra conversar sem esforço'],['Moderada','Dá pra falar frases curtas'],['Intensa','Fico ofegante, sem conversa']];
    const body=`<b>Duração</b><div class="stepper"><button data-act="sh" data-arg="minstep:-5" aria-label="Menos">${ic('minus')}</button><div><div class="n">${sh.minutes}</div><div class="small center-text">minutos</div></div><button data-act="sh" data-arg="minstep:5" aria-label="Mais">${ic('plus')}</button></div>
      <div class="chips">${[10,15,20,30,45,60].map(v=>`<button class="chip green ${sh.minutes===v?'on':''}" data-act="sh" data-arg="min:${v}">${v} min</button>`).join('')}</div>
      <b>Intensidade</b><div class="mt8">${I.map(([n,d])=>`<button class="opt ${sh.intensity===n?'on':''}" data-act="sh" data-arg="int:${n}"><b>${n}</b><span class="small">${d}</span></button>`).join('')}</div>
      <div class="alert al-amber">${ic('warn')}<div>Se sentir falta de ar, tontura ou dor no peito, pare e avise a equipe. Nunca faça força com o braço da fístula.</div></div>`;
    return sheetFrame(sh.act,'#16A34A',body,`<button class="btn ghost" data-act="sh" data-arg="step:1">${ic('left')} Voltar</button><button class="btn green" data-act="saveAct">${ic('check')} Salvar</button>`,true);
  }
  if(sh.kind==='sintoma'){
    const SY=['Inchaço','Cansaço','Náusea','Tontura','Falta de ar','Dor de cabeça','Cãibra','Coceira','Outro'];
    const body=`<p class="h3 center-text">Como você está se sentindo?</p>
      <div class="grad mt8"></div>
      <div class="scale">${[...Array(11)].map((_,i)=>`<button class="${sh.level===i?'on':''}" style="${sh.level===i?`background:${levelColor(i)}`:''}" data-act="sh" data-arg="level:${i}">${i}</button>`).join('')}</div>
      <p class="center-text" style="font-weight:700;color:${levelColor(sh.level)}">${sh.level} de 10, ${levelWord(sh.level)}</p>
      <b class="mt16" style="display:block">Sintomas presentes</b>
      <div class="chips">${SY.map(s=>`<button class="chip orange ${sh.symptoms.includes(s)?'on':''}" data-act="sh" data-arg="sym:${s}">${s}</button>`).join('')}</div>
      ${sh.symptoms.includes('Outro')?`<div class="input"><input placeholder="Escreva do seu jeito" value="${esc(sh.note)}" data-input="shNote"></div>`:''}
      <p class="small mt8">Pode marcar mais de um. Se nenhum servir, use Outro e escreva do seu jeito.</p>
      ${sh.level>=7||sh.symptoms.includes('Falta de ar')?`<div class="alert al-red mt8">${ic('warn')}<div>Sintoma forte ou falta de ar: procure a sua unidade ou o serviço de urgência. Este registro também aparece para a equipe.</div></div>`:''}`;
    return sheetFrame('Registrar sintoma','#F97316',body,cancel+`<button class="btn orange" data-act="saveSym">${ic('check')} Salvar</button>`);
  }
  if(sh.kind==='meta'){
    const body=`<p class="small">Defina quanto líquido você pode tomar por dia</p>
      <div class="stepper"><button data-act="sh" data-arg="goalstep:-50" aria-label="Menos">${ic('minus')}</button><div><div class="n">${sh.goal}</div><div class="small center-text">ml por dia</div></div><button data-act="sh" data-arg="goalstep:50" aria-label="Mais">${ic('plus')}</button></div>
      <div class="chips">${[400,500,600,700,800,1000].map(v=>`<button class="chip blue ${sh.goal===v?'on':''}" data-act="sh" data-arg="goal:${v}">${v} ml</button>`).join('')}</div>
      <p class="small">Este valor costuma ser definido pela equipe de saúde e considera o seu peso seco e o volume de urina que você ainda produz.</p>`;
    return sheetFrame('Meta de líquidos','#2563EB',body,cancel+`<button class="btn primary" data-act="saveGoal">${ic('check')} Salvar</button>`);
  }
  return '';
}
function addRecord(r){ const p=myPatient(); p.records.push({id:'r'+Date.now(), ts:Date.now(), ...r}); save(); ui.sheet=null; }

/* ---------- ações ---------- */
const val = id => (document.getElementById(id)||{}).value||'';
const ACT = {
  togglePw(){ const i=document.getElementById('pw'); i.type=i.type==='password'?'text':'password'; },
  forgot(){ toast('Solicite o acesso ao pesquisador responsável.'); },
  async login(role){
    const user=val('em').trim().toLowerCase(), pass=val('pw');
    const err=m=>{ document.getElementById('lerr').innerHTML=`<div class="err">${m}</div>`; };
    if(!window.crypto||!crypto.subtle) return err('Abra o protótipo pelo endereço https para entrar.');
    const h=await sha256(pass);
    if(user!==ACCESS_USER||h!==ACCESS_HASH) return err('Usuário ou senha incorretos.');
    const u=S.users.find(x=>x.email===ACCESS_USER+'#'+role);
    S.session=u.email; save(); go(role==='paciente'?'#/inicio':'#/pacientes'); render();
  },
  terms(){ document.getElementById('sbtn').disabled=!document.getElementById('tc').checked; },
  signup(){
    document.getElementById('serr').innerHTML='<div class="err">O cadastro está desativado nesta versão de avaliação. Use o acesso fornecido pelo pesquisador.</div>';
    document.querySelector('.screen').scrollTop=0;
  },
  logout(){ S.session=null; save(); ui.sheet=null; go('#/'); render(); },
  reset(){ if(!window.confirm('Apagar todos os registros desta demonstração e voltar aos dados iniciais?')) return; S=seed(); save(); ui.sheet=null; go('#/'); render(); },
  seenUpdate(){ const p=myPatient(); p.teamUpdate.seen=true; save(); render(); },
  openSheet(kind){ openSheet(kind); },
  closeSheet(){ ui.sheet=null; render(); },
  closeSheetBg(_,el,e){ if(e.target===el){ ui.sheet=null; render(); } },
  sh(arg){
    const [k,v]=arg.split(/:(.*)/s), sh=ui.sheet; const n=Number(v);
    if(k==='type') sh.type=v; else if(k==='ml') sh.ml=n; else if(k==='mlstep') sh.ml=Math.max(50,Math.min(1000,sh.ml+n));
    else if(k==='meal') sh.meal=v; else if(k==='step') sh.step=n; else if(k==='food') sh.foods=sh.foods.includes(v)?sh.foods.filter(x=>x!==v):[...sh.foods,v];
    else if(k==='act') sh.act=v; else if(k==='min') sh.minutes=n; else if(k==='minstep') sh.minutes=Math.max(5,Math.min(180,sh.minutes+n));
    else if(k==='int') sh.intensity=v; else if(k==='level') sh.level=n; else if(k==='sym') sh.symptoms=sh.symptoms.includes(v)?sh.symptoms.filter(x=>x!==v):[...sh.symptoms,v];
    else if(k==='goal') sh.goal=n; else if(k==='goalstep') sh.goal=Math.max(200,Math.min(2000,sh.goal+n));
    const b=app.querySelector('.sh-body'), top=b?b.scrollTop:0; render(); const b2=app.querySelector('.sh-body'); if(b2) b2.scrollTop=top;
  },
  shNote(v){ ui.sheet.note=v; },
  saveLiquid(){ const sh=ui.sheet; addRecord({type:'liquido',title:'Líquido',detail:sh.type,ml:sh.ml}); render();
    const p=myPatient(), c=liqDay(p,today()); toast(c>p.limits.liq?`${sh.ml} ml registrados. Você passou da meta de hoje.`:`${sh.ml} ml registrados.`); },
  saveMeal(){ const sh=ui.sheet; const items=[...sh.foods, ...(sh.note.trim()?[sh.note.trim()]:[])];
    addRecord({type:'refeicao',title:'Refeição · '+sh.meal,detail:items.join(', ')||'Sem detalhes',meal:sh.meal}); render(); toast('Refeição registrada.'); },
  saveAct(){ const sh=ui.sheet; addRecord({type:'atividade',title:'Atividade · '+sh.act,detail:`${sh.minutes} min, intensidade ${sh.intensity.toLowerCase()}`,minutes:sh.minutes}); render(); toast('Atividade registrada.'); },
  saveSym(){ const sh=ui.sheet; const list=sh.symptoms.map(s=>s==='Outro'&&sh.note.trim()?sh.note.trim():s);
    addRecord({type:'sintoma',title:'Sintoma · '+(list[0]||'Bem-estar'),detail:`Nível ${sh.level} de 10, ${levelWord(sh.level)}${list.length>1?' · '+list.slice(1).join(', '):''}`,level:sh.level}); render(); toast('Sintoma registrado.'); },
  saveGoal(){ const p=myPatient(); p.limits.liq=ui.sheet.goal; save(); ui.sheet=null; render(); toast('Meta atualizada.'); },
  diaryFilter(k){ ui.diaryFilter=k; ui._keepScroll=true; render(); },
  diaryView(k){ ui.diaryView=k; render(); },
  infoCat(k){ ui.infoCat=k; ui.infoFilter='Todos'; ui._keepScroll=true; render(); },
  infoFilter(k){ ui.infoFilter=k; ui._keepScroll=true; render(); },
  search(v,el){ ui.q=v; const pos=el.selectionStart; ui._keepScroll=true; render(); const i=app.querySelector('[data-input="search"]'); i.focus(); i.setSelectionRange(pos,pos); },
  psearch(v,el){ ui.pq=v; const pos=el.selectionStart; ui._keepScroll=true; render(); const i=app.querySelector('[data-input="psearch"]'); i.focus(); i.setSelectionRange(pos,pos); },
  pfilter(k){ ui.pfilter=k; ui._keepScroll=true; render(); },
  lim(arg){ const [k,d]=arg.split(':'); draftLimits[k]=Math.max(0,draftLimits[k]+Number(d)); ui._keepScroll=true; render(); },
  cancelLimits(id){ draftLimits=null; go('#/paciente/'+id); },
  saveLimits(id){ const p=S.patients[id]; const {liq,k,p:ph,na}=draftLimits; p.limits={liq,k,p:ph,na}; p.teamUpdate={ts:Date.now(),seen:false}; draftLimits=null; save(); go('#/paciente/'+id); toast('Limites salvos. O paciente será avisado no próximo acesso.'); },
};

/* início */
if(!location.hash){ const u=me(); location.hash = !u ? '#/' : u.role==='paciente' ? '#/inicio' : '#/pacientes'; }
render();
