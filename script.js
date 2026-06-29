/* ── PARTICLE BG ── */
(function(){
  const c = document.getElementById('bg');
  const ctx = c.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = c.width = window.innerWidth;
    H = c.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for(let i=0;i<60;i++) particles.push({
    x: Math.random()*2000, y: Math.random()*2000,
    vx: (Math.random()-0.5)*0.3, vy: (Math.random()-0.5)*0.3,
    r: Math.random()*1.5+0.3, a: Math.random()
  });

  function draw() {
    ctx.clearRect(0,0,W,H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if(p.x<0) p.x=W; if(p.x>W) p.x=0;
      if(p.y<0) p.y=H; if(p.y>H) p.y=0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(0,212,255,${p.a*0.4})`;
      ctx.fill();
    });
    // connect nearby
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<120){
          ctx.beginPath();
          ctx.moveTo(particles[i].x,particles[i].y);
          ctx.lineTo(particles[j].x,particles[j].y);
          ctx.strokeStyle=`rgba(0,212,255,${0.06*(1-d/120)})`;
          ctx.lineWidth=0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── BUILD SEGMENTS ── */
const segContainer = document.getElementById('segments');
for(let i=0;i<10;i++){
  const s = document.createElement('div');
  s.className = 'seg'; s.id = `seg-${i}`;
  segContainer.appendChild(s);
}

/* ── GAUGE ── */
const CIRC = 2 * Math.PI * 30; // ~188.5
const ARC_FRACTION = 0.75; // 270 deg of full circle
const gaugeArc = document.getElementById('gaugeArc');
gaugeArc.style.strokeDasharray = CIRC * ARC_FRACTION;
gaugeArc.style.strokeDashoffset = CIRC * ARC_FRACTION;

function setGauge(score) {
  const pct = score / 10;
  const used = CIRC * ARC_FRACTION * (1 - pct);
  gaugeArc.style.strokeDashoffset = used;
}

/* ── CONTROLS ── */
const input = document.getElementById('pwInput');
const toggleBtn = document.getElementById('toggleBtn');
const clearBtn = document.getElementById('clearBtn');
const copyInputBtn = document.getElementById('copyInputBtn');
let visible = false;

toggleBtn.addEventListener('click', () => {
  visible = !visible;
  input.type = visible ? 'text' : 'password';
  toggleBtn.textContent = visible ? '🙈' : '👁';
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  input.dispatchEvent(new Event('input'));
  input.focus();
});

copyInputBtn.addEventListener('click', () => {
  if(!input.value) return;
  navigator.clipboard.writeText(input.value).then(() => {
    showToast('Copied password to clipboard!');
  });
});

/* ── ANALYSE ── */
function analyse(pw) {
  const len = pw.length;
  const hasUpper = /[A-Z]/.test(pw);
  const hasLower = /[a-z]/.test(pw);
  const hasNum   = /[0-9]/.test(pw);
  const hasSym   = /[^A-Za-z0-9]/.test(pw);
  const hasRep   = /(.)\1{2,}/.test(pw);
  const hasSeq   = /(abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz|012|123|234|345|456|567|678|789)/i.test(pw);

  let pool = 0;
  if(hasLower) pool+=26; if(hasUpper) pool+=26;
  if(hasNum) pool+=10;   if(hasSym) pool+=32;
  if(pool===0) pool=1;
  const entropy = Math.round(len * Math.log2(pool));

  let score = 0;
  if(len>=8)  score+=2;
  if(len>=12) score+=1;
  if(len>=16) score+=1;
  if(hasUpper) score+=1; if(hasLower) score+=1;
  if(hasNum)   score+=1; if(hasSym)   score+=2;
  if(!hasRep)  score+=0.5; if(!hasSeq) score+=0.5;
  score = Math.min(10, Math.round(score));
  if(len===0) score=0;

  const guesses = Math.pow(pool,len);
  const seconds = guesses/1e9/2;
  function fmtTime(s){
    if(!isFinite(s)||s<=0) return 'instantly';
    if(s<1) return 'instantly';
    if(s<60) return `${Math.round(s)}s`;
    if(s<3600) return `${Math.round(s/60)} min`;
    if(s<86400) return `${Math.round(s/3600)} hrs`;
    if(s<31536000) return `${Math.round(s/86400)} days`;
    if(s<3.154e9) return `${Math.round(s/31536000)} yrs`;
    if(s<3.154e12) return `${(s/31536000/1000).toFixed(1)}K yrs`;
    if(s<3.154e15) return `${(s/31536000/1e6).toFixed(1)}M yrs`;
    return '1B+ years';
  }

  const tips = [
    'Add uppercase letters for more security.',
    'Mix in numbers to increase entropy.',
    'Add symbols like !@#$ to dramatically increase strength.',
    'Use 16+ characters for maximum protection.',
    'Avoid common patterns like "123" or "abc".',
    'Avoid repeating characters like "aaa".',
    'Great start! Add more variety.',
    'Very strong — consider adding symbols.',
    'Excellent! Near-perfect password.',
    'Maximum strength achieved! 🔐',
  ];

  let tip = '';
  if(len===0) tip = 'Enter a password to begin analysis.';
  else if(!hasLower && !hasUpper) tip = 'Start with some letters.';
  else if(score<=2) tip = tips[0];
  else if(!hasNum) tip = tips[1];
  else if(!hasSym) tip = tips[2];
  else if(len<16) tip = tips[3];
  else if(hasSeq) tip = tips[4];
  else if(hasRep) tip = tips[5];
  else tip = tips[Math.min(score, 9)];

  return {len,hasUpper,hasLower,hasNum,hasSym,hasRep,hasSeq,entropy,score,crackTime:fmtTime(seconds),tip};
}

const WORDS = ['NONE','CRITICAL','CRITICAL','WEAK','WEAK','FAIR','FAIR','GOOD','GOOD','STRONG','MAXIMUM'];
const COLORS = ['#2d4a62','#ff1744','#ff1744','#ff8c00','#ff8c00','#ffd700','#ffd700','#00ff88','#00ff88','#00d4ff','#00fff7'];
const SEG_CLS = ['','c1','c1','c2','c2','c3','c3','c4','c4','c5','c5'];

function updateScoreColor(score) {
  document.documentElement.style.setProperty('--score-color', COLORS[score]);
}

input.addEventListener('input', () => {
  const pw = input.value;
  const r = analyse(pw);

  updateScoreColor(r.score);

  // Gauge
  setGauge(r.score);
  document.getElementById('gaugeNum').textContent = r.score;

  // Strength word
  document.getElementById('strengthWord').textContent = WORDS[r.score];
  document.getElementById('strengthTip').textContent = r.tip;

  // Segments
  for(let i=0;i<10;i++){
    const seg = document.getElementById(`seg-${i}`);
    const lit = i < r.score;
    seg.className = 'seg' + (lit ? ` lit ${SEG_CLS[r.score]}` : '');
  }

  // Metrics
  const up=(pw.match(/[A-Z]/g)||[]).length;
  const nu=(pw.match(/[0-9]/g)||[]).length;
  const sy=(pw.match(/[^A-Za-z0-9]/g)||[]).length;

  function setM(id,vid,ok,val){
    document.getElementById(id).className='metric'+(ok?' pass':'');
    document.getElementById(vid).textContent=val;
  }
  setM('m-length','mv-length',r.len>=8, r.len||'0');
  setM('m-upper','mv-upper',r.hasUpper, r.hasUpper?up:'—');
  setM('m-number','mv-number',r.hasNum, r.hasNum?nu:'—');
  setM('m-special','mv-special',r.hasSym, r.hasSym?sy:'—');

  // Checks
  function setC(id,ok){
    document.getElementById(id).className='check'+(ok?' ok':'');
  }
  setC('c-len',   r.len>=8);
  setC('c-upper', r.hasUpper);
  setC('c-lower', r.hasLower);
  setC('c-num',   r.hasNum);
  setC('c-sym',   r.hasSym);
  setC('c-long',  r.len>=16);
  setC('c-rep',   !r.hasRep);
  setC('c-seq',   !r.hasSeq);

  // Stats
  const eEl = document.getElementById('entropy');
  eEl.textContent = pw.length ? `${r.entropy} bits` : '— bits';
  eEl.style.color = pw.length ? COLORS[r.score] : 'var(--cyan)';

  const cEl = document.getElementById('crackTime');
  cEl.textContent = pw.length ? r.crackTime : '—';
  cEl.style.color = pw.length ? COLORS[r.score] : 'var(--text)';
});

/* ── PASSWORD GENERATOR ── */
const CHARS = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  nums:  '0123456789',
  syms:  '!@#$%^&*()-_=+[]{}|;:,.<>?'
};

const genLengthSlider = document.getElementById('genLengthSlider');
const genLengthVal = document.getElementById('genLengthVal');

genLengthSlider.addEventListener('input', (e) => {
  genLengthVal.textContent = e.target.value;
});

function generatePassword(){
  const len = parseInt(genLengthSlider.value) || 20;
  const incUpper = document.getElementById('optUpper').checked;
  const incLower = document.getElementById('optLower').checked;
  const incNums  = document.getElementById('optNums').checked;
  const incSyms  = document.getElementById('optSyms').checked;

  let pool = '';
  let guaranteed = [];

  if(incUpper) { pool += CHARS.upper; guaranteed.push(CHARS.upper[Math.floor(Math.random()*CHARS.upper.length)]); }
  if(incLower) { pool += CHARS.lower; guaranteed.push(CHARS.lower[Math.floor(Math.random()*CHARS.lower.length)]); }
  if(incNums)  { pool += CHARS.nums;  guaranteed.push(CHARS.nums[Math.floor(Math.random()*CHARS.nums.length)]); }
  if(incSyms)  { pool += CHARS.syms;  guaranteed.push(CHARS.syms[Math.floor(Math.random()*CHARS.syms.length)]); }

  if(pool === '') {
    showToast('Select at least one character set!');
    return 'Select an option';
  }

  let pw = guaranteed.join('');
  for(let i = guaranteed.length; i < len; i++) {
    pw += pool[Math.floor(Math.random() * pool.length)];
  }
  return pw.split('').sort(() => Math.random() - 0.5).join('');
}

let currentGenPw = '';

document.getElementById('genBtn').addEventListener('click', () => {
  currentGenPw = generatePassword();
  document.getElementById('genOut').textContent = currentGenPw;
  document.getElementById('copyBtn').textContent = '⎘ Copy';
  document.getElementById('copyBtn').className = 'copy-btn';
});

document.getElementById('genOut').addEventListener('click', () => {
  if(currentGenPw && currentGenPw !== 'Select an option'){
    input.value = currentGenPw;
    input.type = 'text';
    visible = true;
    toggleBtn.textContent = '🙈';
    input.dispatchEvent(new Event('input'));
    showToast('Password applied!');
  }
});

document.getElementById('copyBtn').addEventListener('click', () => {
  if(!currentGenPw || currentGenPw === 'Select an option') return;
  navigator.clipboard.writeText(currentGenPw).then(() => {
    document.getElementById('copyBtn').textContent = '✓ Copied';
    document.getElementById('copyBtn').className = 'copy-btn copied';
    showToast('Copied to clipboard!');
    setTimeout(()=>{
      document.getElementById('copyBtn').textContent='⎘ Copy';
      document.getElementById('copyBtn').className='copy-btn';
    },2000);
  });
});

/* ── TOAST ── */
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 2000);
}
