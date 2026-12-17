import { loadDraft, saveDraft, clearDraft } from './storage.js';

export const palettes = Object.freeze({
  botanic: Object.freeze({ title: 'Нежная ботаника', background: '#F6F2E9', text: '#303F35', accent: '#466B50', secondary: '#B9C9B3', decorative: '#E7C5C8' }),
  warm: Object.freeze({ title: 'Цветочное тепло', background: '#FFF3E8', text: '#49352F', accent: '#A34F40', secondary: '#EDB9A5', decorative: '#E9D7A5' }),
  dream: Object.freeze({ title: 'Цветочная мечта', background: '#F5F0F7', text: '#393143', accent: '#76518D', secondary: '#CEC0E0', decorative: '#DCE4C9' }),
  powder: Object.freeze({ title: 'Пудровый сад', background: '#FAF1F2', text: '#402E38', accent: '#8B4564', secondary: '#D4E1D2', decorative: '#E8BDCD' })
});
export const fonts = Object.freeze({
  lora: Object.freeze({ title: 'Lora', family: '"Lora", Georgia, serif', minWeight: 400, description: 'Элегантные заголовки' }),
  manrope: Object.freeze({ title: 'Manrope', family: '"Manrope", Arial, sans-serif', minWeight: 300, description: 'Современный интерфейс' }),
  montserrat: Object.freeze({ title: 'Montserrat', family: '"Montserrat", Arial, sans-serif', minWeight: 300, description: 'Геометрический гротеск' }),
  playfair: Object.freeze({ title: 'Playfair Display', family: '"Playfair Display", Georgia, serif', minWeight: 400, description: 'Акцентные заголовки' }),
  golos: Object.freeze({ title: 'Golos Text', family: '"Golos Text", Arial, sans-serif', minWeight: 400, description: 'Основной текст' }),
  cormorant: Object.freeze({ title: 'Cormorant Garamond', family: '"Cormorant Garamond", Georgia, serif', minWeight: 300, description: 'Постеры и открытки' })
});
export const layouts = Object.freeze({ card: 'Асимметричная', poster: 'Центрированная' });
export const defaults = Object.freeze({
  name: 'Лепесток', slogan: 'Дарите чувства, которые расцветают',
  audience: 'Женщины и мужчины 20–30 лет',
  goal: 'Векторные цветы, виртуальные букеты и праздничные открытки',
  character: 'Спокойный, мотивирующий, заботливый',
  paletteId: 'botanic', fontId: 'lora', fontSize: 32, fontWeight: 500,
  layoutId: 'card', previewText: 'Каждый лепесток имеет значение'
});
function normalize(data) {
  const result = { ...defaults };
  for (const key of ['name','slogan','audience','goal','character','previewText']) {
    if (typeof data[key] === 'string') result[key] = data[key];
  }
  for (const [key, options] of [['paletteId', palettes], ['fontId', fonts], ['layoutId', layouts]]) {
    if (Object.hasOwn(options, data[key])) result[key] = data[key];
  }
  if (Number.isFinite(data.fontSize)) result.fontSize = Math.round(Math.max(12, Math.min(80, data.fontSize)));
  if ([300,400,500,600,700].includes(data.fontWeight)) result.fontWeight = Math.max(fonts[result.fontId].minWeight, data.fontWeight);
  return result;
}
const loaded = loadDraft();
let current = normalize(loaded.data || {});
let status = loaded;
const listeners = new Set();
export function getState() { return { ...current }; }
export function getStorageStatus() { return { ...status }; }
export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function notify() { for (const listener of listeners) listener(getState(), getStorageStatus()); }
export function updateState(patch) {
  current = normalize({ ...current, ...patch });
  status = saveDraft(current);
  notify();
  return getState();
}
export function resetState() {
  current = { ...defaults };
  status = clearDraft();
  notify();
  return getState();
}