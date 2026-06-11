const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const demoBtn = $('#demoBtn');
const cssOut = $('#cssOut');
const htmlOut = $('#htmlOut');
const toast = $('#toast');
const storageKey = 'uiverse-button-generator-state';

const controls = {
  text: $('#text'),
  fontFamily: $('#fontFamily'),
  fontSize: $('#fontSize'),
  fontSizeVal: $('#fontSizeVal'),
  fontWeight: $('#fontWeight'),
  letterSpacing: $('#letterSpacing'),
  letterSpacingVal: $('#letterSpacingVal'),
  uppercase: $('#uppercase'),
  padY: $('#padY'),
  padYVal: $('#padYVal'),
  padX: $('#padX'),
  padXVal: $('#padXVal'),
  radius: $('#radius'),
  radiusVal: $('#radiusVal'),
  minWidth: $('#minWidth'),
  minWidthVal: $('#minWidthVal'),
  fillType: $('#fillType'),
  colorText: $('#colorText'),
  solidWrap: $('#solidWrap'),
  colorBg: $('#colorBg'),
  gradWrap: $('#gradWrap'),
  gradAngle: $('#gradAngle'),
  gradAngleVal: $('#gradAngleVal'),
  gradC1: $('#gradC1'),
  gradC2: $('#gradC2'),
  borderW: $('#borderW'),
  borderWVal: $('#borderWVal'),
  colorBorder: $('#colorBorder'),
  shY: $('#shY'),
  shYVal: $('#shYVal'),
  shBlur: $('#shBlur'),
  shBlurVal: $('#shBlurVal'),
  shAlpha: $('#shAlpha'),
  shAlphaVal: $('#shAlphaVal'),
  shColor: $('#shColor'),
  hoverBright: $('#hoverBright'),
  hoverBrightVal: $('#hoverBrightVal'),
  hoverY: $('#hoverY'),
  hoverYVal: $('#hoverYVal'),
  hoverScale: $('#hoverScale'),
  hoverScaleVal: $('#hoverScaleVal')
};

const defaultState = {
  text: 'Cuéntame tu proyecto',
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: 16,
  fontWeight: 700,
  letterSpacing: 0,
  uppercase: false,
  padY: 14,
  padX: 22,
  radius: 999,
  minWidth: 0,
  fillType: 'gradient',
  colorText: '#10131a',
  colorBg: '#f7bd46',
  gradAngle: 135,
  gradC1: '#f7bd46',
  gradC2: '#20b6ac',
  borderW: 1,
  colorBorder: '#10131a',
  shY: 14,
  shBlur: 32,
  shAlpha: 0.24,
  shColor: '#10131a',
  hoverBright: 104,
  hoverY: -2,
  hoverScale: 1
};

const presets = {
  product: {
    text: 'Cuéntame tu proyecto',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 16,
    fontWeight: 800,
    letterSpacing: 0,
    uppercase: false,
    padY: 14,
    padX: 22,
    radius: 999,
    minWidth: 0,
    fillType: 'gradient',
    colorText: '#10131a',
    colorBg: '#f7bd46',
    gradAngle: 135,
    gradC1: '#f7bd46',
    gradC2: '#20b6ac',
    borderW: 1,
    colorBorder: '#10131a',
    shY: 14,
    shBlur: 32,
    shAlpha: 0.24,
    shColor: '#10131a',
    hoverBright: 104,
    hoverY: -2,
    hoverScale: 1
  },
  checkout: {
    text: 'Finalizar compra',
    fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
    fontSize: 15,
    fontWeight: 800,
    letterSpacing: 0,
    uppercase: false,
    padY: 15,
    padX: 28,
    radius: 8,
    minWidth: 210,
    fillType: 'solid',
    colorText: '#ffffff',
    colorBg: '#10131a',
    gradAngle: 120,
    gradC1: '#10131a',
    gradC2: '#10131a',
    borderW: 1,
    colorBorder: '#10131a',
    shY: 16,
    shBlur: 28,
    shAlpha: 0.22,
    shColor: '#10131a',
    hoverBright: 112,
    hoverY: -2,
    hoverScale: 1
  },
  neon: {
    text: 'Iniciar ahora',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 15,
    fontWeight: 900,
    letterSpacing: 0.8,
    uppercase: true,
    padY: 13,
    padX: 24,
    radius: 999,
    minWidth: 0,
    fillType: 'solid',
    colorText: '#071316',
    colorBg: '#20f0d0',
    gradAngle: 90,
    gradC1: '#20f0d0',
    gradC2: '#20f0d0',
    borderW: 0,
    colorBorder: '#20f0d0',
    shY: 0,
    shBlur: 38,
    shAlpha: 0.58,
    shColor: '#20b6ac',
    hoverBright: 112,
    hoverY: 0,
    hoverScale: 1.04
  },
  ghost: {
    text: 'Ver detalles',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 15,
    fontWeight: 800,
    letterSpacing: 0,
    uppercase: false,
    padY: 12,
    padX: 18,
    radius: 999,
    minWidth: 0,
    fillType: 'outline',
    colorText: '#10131a',
    colorBg: '#ffffff',
    gradAngle: 90,
    gradC1: '#ffffff',
    gradC2: '#ffffff',
    borderW: 1,
    colorBorder: '#10131a',
    shY: 0,
    shBlur: 0,
    shAlpha: 0,
    shColor: '#10131a',
    hoverBright: 98,
    hoverY: -1,
    hoverScale: 1
  },
  editorial: {
    text: 'Leer caso',
    fontFamily: 'Georgia, serif',
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: 0.1,
    uppercase: false,
    padY: 13,
    padX: 22,
    radius: 8,
    minWidth: 0,
    fillType: 'gradient',
    colorText: '#fffaf0',
    colorBg: '#ef6b5a',
    gradAngle: 135,
    gradC1: '#ef6b5a',
    gradC2: '#10131a',
    borderW: 1,
    colorBorder: '#fffaf0',
    shY: 18,
    shBlur: 30,
    shAlpha: 0.28,
    shColor: '#10131a',
    hoverBright: 108,
    hoverY: -3,
    hoverScale: 1
  }
};

let state = loadState();
let previewState = 'normal';

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    return { ...defaultState, ...stored };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function bindControls() {
  const bind = (key, parser = (value) => value) => {
    const input = controls[key];
    input.addEventListener('input', () => {
      if (input.type === 'checkbox') {
        state[key] = input.checked;
      } else {
        state[key] = parser(input.value);
      }
      render();
    });
  };

  bind('text');
  bind('fontFamily');
  bind('fontSize', Number);
  bind('fontWeight', Number);
  bind('letterSpacing', Number);
  bind('uppercase');
  bind('padY', Number);
  bind('padX', Number);
  bind('radius', Number);
  bind('minWidth', Number);
  bind('fillType');
  bind('colorText');
  bind('colorBg');
  bind('gradAngle', Number);
  bind('gradC1');
  bind('gradC2');
  bind('borderW', Number);
  bind('colorBorder');
  bind('shY', Number);
  bind('shBlur', Number);
  bind('shAlpha', Number);
  bind('shColor');
  bind('hoverBright', Number);
  bind('hoverY', Number);
  bind('hoverScale', Number);

  $('#copyCSS').addEventListener('click', () => copy(cssOut.textContent, 'CSS copiado'));
  $('#copyCSSHeader').addEventListener('click', () => copy(cssOut.textContent, 'CSS copiado'));
  $('#copyHTML').addEventListener('click', () => copy(htmlOut.textContent, 'HTML copiado'));
  $('#btnRandom').addEventListener('click', randomize);
  $('[data-random-shortcut]').addEventListener('click', randomize);
  $('#btnReset').addEventListener('click', resetAll);
  $('#btnPreset').addEventListener('click', () => $('#dlgPresets').showModal());

  $('#dlgPresets').addEventListener('click', (event) => {
    const presetButton = event.target.closest('[data-preset]');
    const closeButton = event.target.closest('[data-close-dialog]');

    if (presetButton) {
      state = { ...state, ...presets[presetButton.dataset.preset] };
      $('#dlgPresets').close();
      render();
    }

    if (closeButton) {
      $('#dlgPresets').close();
    }
  });

  $$('[data-preview-state]').forEach((button) => {
    button.addEventListener('click', () => {
      previewState = button.dataset.previewState;
      $$('[data-preview-state]').forEach((item) => item.classList.toggle('is-active', item === button));
      render();
    });
  });

  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space' && !['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'].includes(event.target.tagName)) {
      event.preventDefault();
      randomize();
    }
  });
}

function syncControls() {
  Object.entries(controls).forEach(([key, input]) => {
    if (!input || key.endsWith('Val') || key === 'solidWrap' || key === 'gradWrap') return;
    if (input.type === 'checkbox') {
      input.checked = Boolean(state[key]);
    } else {
      input.value = state[key];
    }
  });

  controls.fontSizeVal.textContent = `${state.fontSize}px`;
  controls.letterSpacingVal.textContent = `${state.letterSpacing}px`;
  controls.padYVal.textContent = `${state.padY}px`;
  controls.padXVal.textContent = `${state.padX}px`;
  controls.radiusVal.textContent = `${state.radius}px`;
  controls.minWidthVal.textContent = `${state.minWidth}px`;
  controls.gradAngleVal.textContent = `${state.gradAngle}deg`;
  controls.borderWVal.textContent = `${state.borderW}px`;
  controls.shYVal.textContent = `${state.shY}px`;
  controls.shBlurVal.textContent = `${state.shBlur}px`;
  controls.shAlphaVal.textContent = state.shAlpha.toFixed(2);
  controls.hoverBrightVal.textContent = `${state.hoverBright}%`;
  controls.hoverYVal.textContent = `${state.hoverY}px`;
  controls.hoverScaleVal.textContent = state.hoverScale.toFixed(2);

  const isGradient = state.fillType === 'gradient';
  const isSolid = state.fillType === 'solid';
  controls.gradWrap.classList.toggle('is-hidden', !isGradient);
  controls.solidWrap.classList.toggle('is-hidden', !isSolid);
}

function getBackground() {
  if (state.fillType === 'outline') return 'transparent';
  if (state.fillType === 'solid') return state.colorBg;
  return `linear-gradient(${state.gradAngle}deg, ${state.gradC1}, ${state.gradC2})`;
}

function getShadow(alpha = state.shAlpha, y = state.shY, blur = state.shBlur) {
  if (!Number(alpha) || !Number(blur)) return 'none';
  return `0 ${y}px ${blur}px rgba(${hexToRgb(state.shColor)}, ${alpha})`;
}

function getTransform(mode = previewState) {
  if (mode === 'hover') return `translateY(${state.hoverY}px) scale(${state.hoverScale})`;
  if (mode === 'active') return 'translateY(1px) scale(0.98)';
  return 'translateY(0) scale(1)';
}

function render() {
  syncControls();
  saveState();

  const text = state.uppercase ? state.text.toUpperCase() : state.text;
  const background = getBackground();
  const disabled = previewState === 'disabled';

  demoBtn.textContent = text || 'Botón';
  demoBtn.disabled = disabled;

  Object.assign(demoBtn.style, {
    fontFamily: state.fontFamily,
    fontSize: `${state.fontSize}px`,
    fontWeight: state.fontWeight,
    letterSpacing: `${state.letterSpacing}px`,
    textTransform: state.uppercase ? 'uppercase' : 'none',
    padding: `${state.padY}px ${state.padX}px`,
    minWidth: state.minWidth ? `${state.minWidth}px` : '0',
    borderRadius: `${state.radius}px`,
    color: state.colorText,
    background,
    border: `${state.borderW}px solid ${state.colorBorder}`,
    boxShadow: previewState === 'hover'
      ? getShadow(Math.min(state.shAlpha + 0.08, 1), state.shY + Math.abs(state.hoverY), state.shBlur + 8)
      : getShadow(),
    filter: previewState === 'hover' ? `brightness(${state.hoverBright / 100})` : 'brightness(1)',
    transform: getTransform(),
    opacity: disabled ? '.48' : '1',
    cursor: disabled ? 'not-allowed' : 'pointer'
  });

  cssOut.textContent = buildCSS(background);
  htmlOut.textContent = `<button class="btn-generated">${escapeHTML(text || 'Botón')}</button>`;
}

function buildCSS(background) {
  const minWidth = state.minWidth ? `\n  min-width: ${state.minWidth}px;` : '';
  const uppercase = state.uppercase ? '\n  text-transform: uppercase;' : '';

  return `.btn-generated {
  display: inline-flex;
  align-items: center;
  justify-content: center;${minWidth}
  padding: ${state.padY}px ${state.padX}px;
  border: ${state.borderW}px solid ${state.colorBorder};
  border-radius: ${state.radius}px;
  background: ${background};
  color: ${state.colorText};
  box-shadow: ${getShadow()};
  font-family: ${state.fontFamily};
  font-size: ${state.fontSize}px;
  font-weight: ${state.fontWeight};
  letter-spacing: ${state.letterSpacing}px;${uppercase}
  line-height: 1;
  cursor: pointer;
  transition: transform .2s ease, filter .2s ease, box-shadow .25s ease, opacity .2s ease;
}

.btn-generated:hover {
  filter: brightness(${state.hoverBright / 100});
  transform: translateY(${state.hoverY}px) scale(${state.hoverScale});
  box-shadow: ${getShadow(Math.min(state.shAlpha + 0.08, 1), state.shY + Math.abs(state.hoverY), state.shBlur + 8)};
}

.btn-generated:active {
  transform: translateY(1px) scale(0.98);
}

.btn-generated:disabled {
  cursor: not-allowed;
  opacity: .48;
}`.trim();
}

function randomize() {
  const colors = ['#f7bd46', '#20b6ac', '#ef6b5a', '#5b8def', '#10131a', '#fffaf0'];
  const pick = (items) => items[Math.floor(Math.random() * items.length)];

  state = {
    ...state,
    text: pick(['Empezar ahora', 'Reservar plaza', 'Guardar cambios', 'Ver proyecto', 'Descargar CSS']),
    fontFamily: pick([
      'Inter, system-ui, sans-serif',
      "'Plus Jakarta Sans', Inter, sans-serif",
      'Georgia, serif'
    ]),
    fontSize: random(14, 22),
    fontWeight: pick([600, 700, 800, 900]),
    letterSpacing: Number((Math.random() * 0.8).toFixed(1)),
    uppercase: Math.random() > 0.62,
    padY: random(10, 18),
    padX: random(18, 34),
    radius: pick([6, 8, 12, 16, 999]),
    minWidth: pick([0, 140, 180, 220]),
    fillType: pick(['solid', 'gradient', 'gradient', 'outline']),
    colorText: pick(['#10131a', '#fffaf0', '#ffffff']),
    colorBg: pick(colors),
    gradAngle: random(0, 360),
    gradC1: pick(colors),
    gradC2: pick(colors),
    borderW: pick([0, 1, 1, 2]),
    colorBorder: pick(['#10131a', '#fffaf0', '#ffffff', '#20b6ac']),
    shY: random(6, 24),
    shBlur: random(16, 44),
    shAlpha: Number((0.14 + Math.random() * 0.24).toFixed(2)),
    shColor: '#10131a',
    hoverBright: random(98, 116),
    hoverY: pick([-4, -3, -2, -1, 0]),
    hoverScale: Number((1 + Math.random() * 0.05).toFixed(2))
  };

  render();
  showToast('Botón aleatorio generado');
}

function resetAll() {
  state = { ...defaultState };
  previewState = 'normal';
  $$('[data-preview-state]').forEach((item) => {
    item.classList.toggle('is-active', item.dataset.previewState === 'normal');
  });
  render();
  showToast('Valores reiniciados');
}

async function copy(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(message);
  } catch {
    showToast('No se pudo copiar');
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1700);
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((char) => char + char).join('') : clean;
  const value = parseInt(full, 16);
  return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

bindControls();
render();
