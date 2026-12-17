export const STORAGE_KEY = 'brandbook-draft';
const failure = () => ({ok:false,data:null,message:'Хранилище недоступно. Изменения работают до закрытия или обновления страницы.'});
export function loadDraft() {
  let raw;
  try { raw = localStorage.getItem(STORAGE_KEY); } catch { return failure(); }
  if (raw === null) return {ok:true,data:null,message:''};
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid draft');
    return {ok:true,data,message:''};
  } catch {
    return {ok:false,data:null,message:'Черновик повреждён. Загружены демоданные. Следующее изменение попробует сохранить новый черновик.'};
  }
}
export function saveDraft(data) {
  try { localStorage.setItem(STORAGE_KEY,JSON.stringify(data)); return {ok:true,data:null,message:''}; } catch { return failure(); }
}
export function clearDraft() {
  try { localStorage.removeItem(STORAGE_KEY); return {ok:true,data:null,message:''}; } catch { return failure(); }
}