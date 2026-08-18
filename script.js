const pages = ['dashboard','analyze','processing','history','reports','agents','settings','help'];
const labels = {dashboard:'Dashboard', analyze:'Analyze CV', processing:'AI Processing', results:'Analysis Report', history:'Analysis History', reports:'Reports', agents:'AI Agents', settings:'Settings', help:'Help'};

function goPage(name){
  document.querySelectorAll('.page').forEach(p=>p.style.display='none');
  const el = document.getElementById('page-'+name);
  if(el) el.style.display='block';
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const navBtn = document.querySelector('.nav-item[data-page="'+name+'"]');
  if(navBtn) navBtn.classList.add('active');
  document.getElementById('crumbLabel').textContent = labels[name] || name;
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo(0,0);
}

document.querySelectorAll('.nav-item[data-page]').forEach(btn=>{
  btn.addEventListener('click', ()=> goPage(btn.dataset.page));
});

document.getElementById('hamburger').addEventListener('click', ()=>{
  document.getElementById('sidebar').classList.toggle('open');
});

function simulateUpload(){
  document.getElementById('fileCard').style.display='flex';
  document.querySelector('.dropzone').style.display='none';
  let w=0;
  const fill=document.getElementById('progFill');
  const t=setInterval(()=>{ w+=8; fill.style.width=Math.min(w,100)+'%'; if(w>=100) clearInterval(t); },40);
}
function resetUpload(){
  document.getElementById('fileCard').style.display='none';
  document.querySelector('.dropzone').style.display='block';
  document.getElementById('progFill').style.width='0%';
}

function toggleAgent(head){
  head.parentElement.classList.toggle('open');
}

function startProcessing(){
  goPage('processing');
  // reset states
  ['stat1','stat2','stat3','stat4'].forEach(id=>{
    const el = document.getElementById(id);
    el.className = 'status-badge';
    el.style.background = '#F0F1F6'; el.style.color = 'var(--muted)';
    el.innerHTML = 'Waiting';
  });
  document.getElementById('stat1').className='status-badge status-processing';
  document.getElementById('stat1').innerHTML='<span class="spinner"></span> Analyzing';
  ['fdot1','fdot2','fdot3','fdot4'].forEach((id,i)=>{
    const d=document.getElementById(id);
    d.className='flow-dot'+(i===0?' active':'');
    d.textContent = i<3 ? (i+1) : '◆';
  });
  document.getElementById('fline1').className='flow-line';
  document.getElementById('fline2').className='flow-line';
  document.getElementById('fline3').className='flow-line';

  const seq = [
    ()=>{ complete(1); activate(2); },
    ()=>{ complete(2); activate(3); },
    ()=>{ complete(3); activate(4); },
    ()=>{ complete(4); setTimeout(()=>goPage('results'), 650); }
  ];
  seq.forEach((fn,i)=> setTimeout(fn, 1000*(i+1)));
}
function complete(n){
  const s = document.getElementById('stat'+n);
  s.className='status-badge status-completed'; s.innerHTML='✓ Completed';
  const d = document.getElementById('fdot'+n);
  d.className='flow-dot done'; d.textContent='✓';
  if(n<4){ document.getElementById('fline'+n).className='flow-line done'; }
}
function activate(n){
  const s = document.getElementById('stat'+n);
  s.className='status-badge status-processing'; s.innerHTML='<span class="spinner"></span> Analyzing';
  const d = document.getElementById('fdot'+n);
  d.className='flow-dot active';
}
