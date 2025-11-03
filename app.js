// ====== Utilidades
const $ = (sel) => document.querySelector(sel);
const clamp = (n, a, b) => Math.min(Math.max(n, a), b);

// ====== Nodos
const demoBtn = $('#demoBtn');
const cssOut = $('#cssOut');
const htmlOut = $('#htmlOut');

// Controles
const ctrls = {
  text:        $('#text'),
  fontSize:    $('#fontSize'),
  fontSizeVal: $('#fontSizeVal'),
  fontWeight:  $('#fontWeight'),
  letterSpacing: $('#letterSpacing'),
  letterSpacingVal: $('#letterSpacingVal'),
  uppercase:   $('#uppercase'),

  padY:        $('#padY'),  padYVal: $('#padYVal'),
  padX:        $('#padX'),  padXVal: $('#padXVal'),
  radius:      $('#radius'), radiusVal: $('#radiusVal'),

  colorText:   $('#colorText'),
  colorBorder: $('#colorBorder'),

  fillType:    $('#fillType'),
  solidWrap:   $('#solidWrap'),
  colorBg:     $('#colorBg'),

  gradWrap:    $('#gradWrap'),
  gradAngle:   $('#gradAngle'), gradAngleVal: $('#gradAngleVal'),
  gradC1:      $('#gradC1'),
  gradC2:      $('#gradC2'),

  borderW:     $('#borderW'), borderWVal: $('#borderWVal'),

  shX:         $('#shX'), shXVal: $('#shXVal'),
  shY:         $('#shY'), shYVal: $('#shYVal'),
  shBlur:      $('#shBlur'), shBlurVal: $('#shBlurVal'),
  shSpread:    $('#shSpread'), shSpreadVal: $('#shSpreadVal'),
  shColor:     $('#shColor'),
  shAlpha:     $('#shAlpha'), shAlphaVal: $('#shAlphaVal'),

  hoverBright: $('#hoverBright'), hoverBrightVal: $('#hoverBrightVal'),
  hoverLift:   $('#hoverLift'),
};

const btnCopyCSS = $('#copyCSS');
const btnCopyHTML = $('#copyHTML');
const btnRandom = $('#btnRandom');
const btnReset  = $('#btnReset');
const btnPreset = $('#btnPreset');
const dlgPresets = $('#dlgPresets');

// ====== Estado
const state = {
  text: 'Haz clic aquí',
  fontSize: 18,
  fontWeight: 500,
  letterSpacing: 0.2,
  uppercase: false,

  padY: 14,
  padX: 24,
  radius: 999,

  colorText: '#ffffff',
  colorBorder: '#ffffff',

  fillType: 'gradient',
  colorBg: '#6a5acd',

  gradAngle: 45,
  gradC1: '#ff7a18',
  gradC2: '#af002d',

  borderW: 2,

  shX: 0, shY: 14, shBlur: 30, shSpread: 0, shColor: '#000000', shAlpha: 0.35,

  hoverBright: 110,
  hoverLift: true,
};

// ====== Presets
const PRESETS = {
  soft: {
    text: 'Comprar ahora',
    fontSize: 18, fontWeight: 600, letterSpacing: 0.2, uppercase: false,
    padY: 14, padX: 22, radius: 16,
    colorText: '#0c2532', colorBorder: '#ffffff',
    fillType: 'gradient', gradAngle: 45, gradC1: '#ffffff', gradC2: '#c6f4ff',
    colorBg: '#eaf6ff',
    borderW: 1,
    shX: 0, shY: 10, shBlur: 30, shSpread: 0, shColor: '#000000', shAlpha: 0.25,
    hoverBright: 105, hoverLift: true
  },
  neon: {
    text: 'Iniciar',
    fontSize: 18, fontWeight: 700, letterSpacing: 0.5, uppercase: true,
    padY: 14, padX: 24, radius: 999,
    colorText: '#0b1220', colorBorder: '#00ffd5',
    fillType: 'solid', colorBg: '#00ffd5',
    gradAngle: 45, gradC1: '#00ffd5', gradC2: '#00ffd5',
    borderW: 0,
    shX: 0, shY: 0, shBlur: 28, shSpread: 0, shColor: '#00ffd5', shAlpha: 0.5,
    hoverBright: 110, hoverLift: false
  },
  pill: {
    text: 'Descargar',
    fontSize: 17, fontWeight: 700, letterSpacing: 0.2, uppercase: false,
    padY: 12, padX: 24, radius: 999,
    colorText: '#ffffff', colorBorder: '#ffd59e',
    fillType: 'gradient', gradAngle: 35, gradC1: '#ff7a18', gradC2: '#f9a33f',
    colorBg: '#f9963f',
    borderW: 2,
    shX: 0, shY: 14, shBlur: 24, shSpread: 0, shColor: '#000000', shAlpha: 0.32,
    hoverBright: 112, hoverLift: true
  },
  ghost: {
    text: 'Más info',
    fontSize: 16, fontWeight: 600, letterSpacing: 0.2, uppercase: false,
    padY: 12, padX: 18, radius: 10,
    colorText: '#e9f3fa', colorBorder: '#e9f3fa',
    fillType: 'solid', colorBg: 'transparent',
    gradAngle: 0, gradC1: '#ffffff', gradC2: '#ffffff',
    borderW: 1,
    shX: 0, shY: 0, shBlur: 0, shSpread: 0, shColor: '#000000', shAlpha: 0.0,
    hoverBright: 110, hoverLift: false
  },
  flat: {
    text: 'Guardar',
    fontSize: 16, fontWeight: 700, letterSpacing: 0, uppercase: false,
    padY: 12, padX: 16, radius: 8,
    colorText: '#0b1e28', colorBorder: '#0b1e28',
    fillType: 'solid', colorBg: '#5bd1ff',
    gradAngle: 0, gradC1: '#5bd1ff', gradC2: '#5bd1ff',
    borderW: 0,
    shX: 0, shY: 6, shBlur: 12, shSpread: 0, shColor: '#000000', shAlpha: 0.18,
    hoverBright: 103, hoverLift: true
  },
};

// ====== Enlazar controles
function bindInputs(){
  const bindRange = (id, key, outId, transform = v => +v) => {
    const input = ctrls[id], out = ctrls[outId];
    input.addEventListener('input', () => {
      state[key] = transform(input.value);
      out.textContent = input.type === 'range' && key !== 'hoverBright'
        ? input.value
        : (key === 'hoverBright' ? `${input.value}%` : input.value);
      render();
    });
  };

  ctrls.text.addEventListener('input', () => { state.text = ctrls.text.value; render(); });
  ctrls.uppercase.addEventListener('change', () => { state.uppercase = ctrls.uppercase.checked; render(); });
  ctrls.fontWeight.addEventListener('change', () => { state.fontWeight = +ctrls.fontWeight.value; render(); });

  bindRange('fontSize', 'fontSize', 'fontSizeVal', v => +v);
  bindRange('letterSpacing', 'letterSpacing', 'letterSpacingVal', v => +v);
  bindRange('padY', 'padY', 'padYVal', v => +v);
  bindRange('padX', 'padX', 'padXVal', v => +v);
  bindRange('radius', 'radius', 'radiusVal', v => +v);
  bindRange('borderW', 'borderW', 'borderWVal', v => +v);

  ctrls.colorText.addEventListener('input', () => { state.colorText = ctrls.colorText.value; render(); });
  ctrls.colorBorder.addEventListener('input', () => { state.colorBorder = ctrls.colorBorder.value; render(); });

  ctrls.fillType.addEventListener('change', () => {
    state.fillType = ctrls.fillType.value;
    toggleFillUI();
    render();
  });
  ctrls.colorBg.addEventListener('input', () => { state.colorBg = ctrls.colorBg.value; render(); });

  bindRange('gradAngle', 'gradAngle', 'gradAngleVal', v => +v);
  ctrls.gradC1.addEventListener('input', () => { state.gradC1 = ctrls.gradC1.value; render(); });
  ctrls.gradC2.addEventListener('input', () => { state.gradC2 = ctrls.gradC2.value; render(); });

  bindRange('shX', 'shX', 'shXVal', v => +v);
  bindRange('shY', 'shY', 'shYVal', v => +v);
  bindRange('shBlur', 'shBlur', 'shBlurVal', v => +v);
  bindRange('shSpread', 'shSpread', 'shSpreadVal', v => +v);
  ctrls.shColor.addEventListener('input', () => { state.shColor = ctrls.shColor.value; render(); });
  ctrls.shAlpha.addEventListener('input', () => {
    state.shAlpha = +ctrls.shAlpha.value;
    ctrls.shAlphaVal.textContent = state.shAlpha.toFixed(2);
    render();
  });

  bindRange('hoverBright', 'hoverBright', 'hoverBrightVal', v => +v);
  ctrls.hoverLift.addEventListener('change', () => { state.hoverLift = ctrls.hoverLift.checked; render(); });

  // Acciones
  btnCopyCSS.addEventListener('click', () => copy(cssOut.textContent));
  btnCopyHTML.addEventListener('click', () => copy(htmlOut.textContent));
  btnRandom.addEventListener('click', randomize);
  btnReset.addEventListener('click', resetAll);

  // Presets dialog
  btnPreset.addEventListener('click', () => dlgPresets.showModal());
  dlgPresets.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-preset]');
    if(btn){
      applyPreset(btn.dataset.preset);
      dlgPresets.close();
    }
  });

  // Tecla espacio = aleatorio
  window.addEventListener('keydown', (e)=>{
    if(e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA'){
      e.preventDefault();
      randomize();
    }
  });
}

function toggleFillUI(){
  const isSolid = state.fillType === 'solid';
  ctrls.solidWrap.style.display = isSolid ? 'grid' : 'none';
  ctrls.gradWrap.style.display  = isSolid ? 'none' : 'block';
  ctrls.colorBorder.parentElement.style.display = (state.fillType === 'solid' && state.colorBg === 'transparent') ? 'none' : 'grid';
}

// ====== Render
function render(){
  // 1) Texto
  const content = state.uppercase ? state.text.toUpperCase() : state.text;
  demoBtn.textContent = content;

  // 2) Background
  const background = (state.fillType === 'solid')
    ? (state.colorBg === 'transparent' ? 'transparent' : state.colorBg)
    : `linear-gradient(${state.gradAngle}deg, ${state.gradC1}, ${state.gradC2})`;

  // 3) Box-shadow rgba
  const rgba = hexToRgba(state.shColor, state.shAlpha);

  // 4) Aplicar estilos directos para la demo
  Object.assign(demoBtn.style, {
    padding: `${state.padY}px ${state.padX}px`,
    fontSize: `${state.fontSize}px`,
    fontWeight: state.fontWeight,
    letterSpacing: `${state.letterSpacing}px`,
    color: state.colorText,
    background,
    border: `${state.borderW}px solid ${state.colorBorder}`,
    borderRadius: `${state.radius}px`,
    boxShadow: `${state.shX}px ${state.shY}px ${state.shBlur}px ${state.shSpread}px ${rgba}`,
    textTransform: state.uppercase ? 'uppercase' : 'none'
  });

  // 5) Reglas CSS exportables
  const className = '.btn-generated';
  const css = `${className} {
  padding: ${state.padY}px ${state.padX}px;
  font-size: ${state.fontSize}px;
  font-weight: ${state.fontWeight};
  letter-spacing: ${state.letterSpacing}px;
  color: ${state.colorText};
  background: ${background};
  border: ${state.borderW}px solid ${state.colorBorder};
  border-radius: ${state.radius}px;
  box-shadow: ${state.shX}px ${state.shY}px ${state.shBlur}px ${state.shSpread}px ${rgba};
  cursor: pointer;
  transition: transform .2s ease, filter .2s ease, box-shadow .25s ease;
}

${className}:hover {
  filter: brightness(${state.hoverBright / 100});
  ${state.hoverLift ? 'transform: translateY(-2px);' : ''}
}

${className}:active {
  transform: translateY(0);
}
`.trim();

  cssOut.textContent = css;
  htmlOut.textContent = `<button class="btn-generated">${escapeHTML(content)}</button>`;
}

// ====== Helpers
function hexToRgba(hex, alpha=1){
  const h = hex.replace('#','');
  const bigint = parseInt(h.length===3 ? h.split('').map(c=>c+c).join('') : h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
function copy(text){
  navigator.clipboard.writeText(text).then(()=>{
    flash('¡Copiado!');
  }).catch(()=>{ flash('No se pudo copiar'); });
}
function flash(msg){
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(()=>{ el.classList.add('show'); }, 10);
  setTimeout(()=>{ el.classList.remove('show'); }, 1300);
  setTimeout(()=>{ el.remove(); }, 1700);
}
function randomColor(){
  const h = Math.floor(Math.random()*360);
  const s = 60 + Math.random()*30;
  const l = 50 + Math.random()*10;
  return hslToHex(h,s,l);
}
function hslToHex(h,s,l){
  s/=100; l/=100;
  const k = n => (n + h/30) % 12;
  const a = s * Math.min(l,1-l);
  const f = n => l - a * Math.max(-1, Math.min(k(n)-3, Math.min(9-k(n),1)));
  const to = x => Math.round(255*x).toString(16).padStart(2,'0');
  return `#${to(f(0))}${to(f(8))}${to(f(4))}`;
}
function randomize(){
  state.text = ['Continuar','Descargar','Enviar','Probar','Empezar'][Math.floor(Math.random()*5)];
  state.fontSize = Math.floor(Math.random()*16)+14;
  state.fontWeight = [500,600,700][Math.floor(Math.random()*3)];
  state.letterSpacing = +(Math.random()*0.6).toFixed(1);
  state.uppercase = Math.random() > .6;

  state.padY = Math.floor(Math.random()*16)+10;
  state.padX = Math.floor(Math.random()*26)+14;
  state.radius = [8,10,12,16,20,999][Math.floor(Math.random()*6)];

  state.colorText = Math.random()>.5 ? '#0b1e28' : '#ffffff';
  state.colorBorder = Math.random()>.5 ? '#ffffff' : randomColor();

  state.fillType = Math.random()>.4 ? 'gradient' : 'solid';
  state.colorBg = randomColor();
  state.gradAngle = Math.floor(Math.random()*360);
  state.gradC1 = randomColor();
  state.gradC2 = randomColor();

  state.borderW = Math.floor(Math.random()*4);

  state.shX = Math.floor(Math.random()*7)-3;
  state.shY = Math.floor(Math.random()*18)+6;
  state.shBlur = Math.floor(Math.random()*36)+12;
  state.shSpread = Math.floor(Math.random()*6)-2;
  state.shColor = '#000000';
  state.shAlpha = +(0.2 + Math.random()*0.3).toFixed(2);

  state.hoverBright = Math.floor(Math.random()*30)+100;
  state.hoverLift = Math.random()>.4;

  // Emparejar UI con estado
  syncUI();
  render();
}
function resetAll(){
  Object.assign(state, {
    text: 'Haz clic aquí',
    fontSize: 18, fontWeight: 500, letterSpacing: 0.2, uppercase: false,
    padY: 14, padX: 24, radius: 999,
    colorText: '#ffffff', colorBorder: '#ffffff',
    fillType: 'gradient', colorBg: '#6a5acd',
    gradAngle: 45, gradC1: '#ff7a18', gradC2: '#af002d',
    borderW: 2,
    shX: 0, shY: 14, shBlur: 30, shSpread: 0, shColor: '#000000', shAlpha: 0.35,
    hoverBright: 110, hoverLift: true
  });
  syncUI(); render();
}
function applyPreset(name){
  if(!PRESETS[name]) return;
  Object.assign(state, PRESETS[name]);
  syncUI(); render();
}
function syncUI(){
  // Volcar estado en inputs
  ctrls.text.value = state.text;
  ctrls.fontSize.value = state.fontSize; ctrls.fontSizeVal.textContent = state.fontSize;
  ctrls.fontWeight.value = state.fontWeight;
  ctrls.letterSpacing.value = state.letterSpacing; ctrls.letterSpacingVal.textContent = state.letterSpacing;
  ctrls.uppercase.checked = state.uppercase;

  ctrls.padY.value = state.padY; ctrls.padYVal.textContent = state.padY;
  ctrls.padX.value = state.padX; ctrls.padXVal.textContent = state.padX;
  ctrls.radius.value = state.radius; ctrls.radiusVal.textContent = state.radius;

  ctrls.colorText.value = toHexSafe(state.colorText);
  ctrls.colorBorder.value = toHexSafe(state.colorBorder);
  ctrls.fillType.value = state.fillType;
  ctrls.colorBg.value = toHexSafe(state.colorBg);

  ctrls.gradAngle.value = state.gradAngle; ctrls.gradAngleVal.textContent = state.gradAngle;
  ctrls.gradC1.value = toHexSafe(state.gradC1);
  ctrls.gradC2.value = toHexSafe(state.gradC2);

  ctrls.borderW.value = state.borderW; ctrls.borderWVal.textContent = state.borderW;

  ctrls.shX.value = state.shX; ctrls.shXVal.textContent = state.shX;
  ctrls.shY.value = state.shY; ctrls.shYVal.textContent = state.shY;
  ctrls.shBlur.value = state.shBlur; ctrls.shBlurVal.textContent = state.shBlur;
  ctrls.shSpread.value = state.shSpread; ctrls.shSpreadVal.textContent = state.shSpread;
  ctrls.shColor.value = toHexSafe(state.shColor);
  ctrls.shAlpha.value = state.shAlpha; ctrls.shAlphaVal.textContent = state.shAlpha.toFixed(2);

  ctrls.hoverBright.value = state.hoverBright; ctrls.hoverBrightVal.textContent = `${state.hoverBright}%`;
  ctrls.hoverLift.checked = state.hoverLift;

  toggleFillUI();
}
function toHexSafe(val){
  // Permite 'transparent'
  if(val === 'transparent') return '#000000';
  return val;
}
function escapeHTML(s){
  return s.replace(/[&<>"']/g, m => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[m]));
}

// ====== Toaster styles (inline para simplicidad)
const styleToast = document.createElement('style');
styleToast.textContent = `
.toast{
  position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%) translateY(10px);
  background: #0b2533; color: #e9f3fa; border: 1px solid rgba(255,255,255,.12);
  padding: 10px 14px; border-radius: 10px; opacity: 0; transition: .25s; z-index: 10;
  box-shadow: 0 10px 24px rgba(0,0,0,.35);
}
.toast.show{opacity:1; transform: translateX(-50%) translateY(0)}
`;
document.head.appendChild(styleToast);

// ====== Inicio
bindInputs();
syncUI();
render();