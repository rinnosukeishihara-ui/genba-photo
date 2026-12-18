const COLOR_THEMES = {
  green: { label: '緑', bg: '#14432a', border: '#d97706', line: 'rgba(255,255,255,0.75)', lblBg: 'rgba(0,0,0,0.22)', lblColor: '#fde68a', textColor: '#ffffff' },
  white: { label: '白', bg: '#ffffff', border: '#1e293b', line: '#334155', lblBg: '#e2e8f0', lblColor: '#0f172a', textColor: '#0f172a' },
  black: { label: '黒', bg: '#111827', border: '#ffffff', line: 'rgba(255,255,255,0.8)', lblBg: 'rgba(255,255,255,0.1)', lblColor: '#facc15', textColor: '#ffffff' },
  yellow: { label: '黄色', bg: '#facc15', border: '#1e293b', line: '#1e293b', lblBg: 'rgba(0,0,0,0.08)', lblColor: '#0f172a', textColor: '#0f172a' }
};

const BOARD_TEMPLATES = [
  { id: 'green_std', name: '1. 標準グリーン（定番）', desc: '深緑＋オレンジ枠の定番工事黒板', defaultColor: 'green', bgAlpha: 1, rows: [{ key: 'project', label: '工事名' }, { key: 'work', label: '工種・内容' }, { key: 'place', label: '測点・場所' }, { key: 'memo', label: '備考・メモ' }, { key: 'date', label: '撮影日' }, { key: 'company', label: '施工者' }] },
  { id: 'black_classic', name: '2. シンプルブラック', desc: '黒背景に白線の視認性重視モデル', defaultColor: 'black', bgAlpha: 1, rows: [{ key: 'project', label: '工事名' }, { key: 'work', label: '内容' }, { key: 'place', label: '場所' }, { key: 'memo', label: '備考' }, { key: 'date', label: '撮影日' }, { key: 'company', label: '施工者' }] },
  { id: 'white_board', name: '3. ホワイトボード（白基調）', desc: '白背景・黒文字で明るい場所でも見やすい', defaultColor: 'white', bgAlpha: 1, rows: [{ key: 'project', label: '案件名' }, { key: 'work', label: '作業内容' }, { key: 'place', label: '箇所' }, { key: 'memo', label: 'メモ' }, { key: 'date', label: '日付' }, { key: 'company', label: '担当' }] },
  { id: 'survey_pro', name: '4. 測量・基準点特化', desc: '業務名・測点・観測状況向けの測量黒板', defaultColor: 'green', bgAlpha: 1, rows: [{ key: 'project', label: '業務名' }, { key: 'work', label: '測量種別' }, { key: 'place', label: '測点番号' }, { key: 'memo', label: '遠近・状況' }, { key: 'date', label: '観測日' }, { key: 'company', label: '測量業者' }] },
  { id: 'before_after', name: '5. 施工前後（ビフォーアフター）', desc: '着工前・施工中・完了の比較記録向け', defaultColor: 'green', bgAlpha: 1, rows: [{ key: 'project', label: '工事名' }, { key: 'memo', label: '撮影区分' }, { key: 'work', label: '工種' }, { key: 'place', label: '施工箇所' }, { key: 'date', label: '撮影日' }] },
  { id: 'measure_red', name: '6. 寸法・検測用（注意強調）', desc: '配筋・出来形・寸法確認が目立つ構成', defaultColor: 'yellow', bgAlpha: 1, rows: [{ key: 'project', label: '工事名' }, { key: 'work', label: '検測項目' }, { key: 'place', label: '測点' }, { key: 'memo', label: '設計/実測' }, { key: 'date', label: '検測日' }, { key: 'company', label: '立会/施工' }] },
  { id: 'compact_3', name: '7. コンパクト3行（最小限）', desc: '工事名・内容・場所の3行だけでスッキリ', defaultColor: 'green', bgAlpha: 1, rows: [{ key: 'project', label: '工事名' }, { key: 'work', label: '内容' }, { key: 'place', label: '場所' }] },
  { id: 'safety_patrol', name: '8. 安全・点検パトロール', desc: '点検箇所・状況・是正記録向け', defaultColor: 'yellow', bgAlpha: 1, rows: [{ key: 'project', label: '現場名' }, { key: 'place', label: '点検箇所' }, { key: 'work', label: '点検項目' }, { key: 'memo', label: '結果・指示' }, { key: 'date', label: '点検日' }, { key: 'company', label: '点検者' }] },
  { id: 'detail_7', name: '9. 社内報告・詳細版', desc: '案件・項目・詳細メモを整理した報告書向け', defaultColor: 'white', bgAlpha: 1, rows: [{ key: 'project', label: '案件名' }, { key: 'work', label: '項目' }, { key: 'place', label: '場所' }, { key: 'memo', label: '詳細メモ' }, { key: 'date', label: '撮影日' }, { key: 'company', label: '会社名' }] },
  { id: 'translucent_dark', name: '10. 半透明（風景透過）', desc: '背景が透けるため現場の被写体を隠さない', defaultColor: 'black', bgAlpha: 0.72, rows: [{ key: 'project', label: '工事名' }, { key: 'work', label: '内容' }, { key: 'place', label: '場所' }, { key: 'memo', label: '備考' }, { key: 'date', label: '日付' }] }
];

const HISTORY_KEY = 'simple_kokuban_history_v1';
let historyData = {
  labels: ['業務名', '工事名', '遠景', '近景'],
  valuesByLabel: { '撮影区分': ['遠景', '近景', '全景'], '遠近・状況': ['遠景', '近景', '観測状況'], '備考・メモ': ['遠景', '近景'], '備考': ['遠景', '近景'], '天候': ['晴', '曇', '雨'] }
};

let projects = [];
let sortMode = 'updated';
let activeProjectId = null;
let pendingPhotoObj = null;
let orientationLock = localStorage.getItem('simple_kokuban_orient_v1') || 'auto';

let db = null;
let currentPhotos = [];
let stream = null;
let facingMode = 'environment';
let currentZoom = 1;

/* iPhone / iPad 判定 */
function isIOSDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

/* モバイル端末（iPhone / Android）で共有シートが使えるか判定 */
function canUseShareSheet() {
  return Boolean(navigator.share && navigator.canShare);
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(el._t);
  el._t = setTimeout(() => el.style.display = 'none', 2000);
}

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`;
}

function formatDateTime(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  return `rgba(${parseInt(clean.substring(0, 2), 16)}, ${parseInt(clean.substring(2, 4), 16)}, ${parseInt(clean.substring(4, 6), 16)}, ${alpha})`;
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.labels)) historyData.labels = parsed.labels;
      if (parsed.valuesByLabel && typeof parsed.valuesByLabel === 'object') historyData.valuesByLabel = parsed.valuesByLabel;
    }
  } catch (e) {}
}

function saveHistory() { localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData)); }

function recordLabelHistory(label) {
  const t = (label || '').trim();
  if (!t) return;
  historyData.labels = [t, ...historyData.labels.filter(l => l !== t)].slice(0, 12);
  saveHistory();
}

function recordValueHistory(label, val) {
  const lbl = (label || '').trim(), v = (val || '').trim();
  if (!lbl || !v) return;
  if (!historyData.valuesByLabel[lbl]) historyData.valuesByLabel[lbl] = [];
  historyData.valuesByLabel[lbl] = [v, ...historyData.valuesByLabel[lbl].filter(i => i !== v)].slice(0, 8);
  saveHistory();
}

function renderRecentLabels() {
  const area = document.getElementById('recent-labels-area');
  const wrap = document.getElementById('recent-labels-chips');
  if (!historyData.labels.length) { area.style.display = 'none'; return; }
  area.style.display = 'block';
  wrap.innerHTML = historyData.labels.map(lbl => `<button type="button" class="chip" onclick="quickAddRow('${escapeHtml(lbl).replace(/'/g, "\\'")}')">＋ ${escapeHtml(lbl)}</button>`).join('');
}

function getTemplateById(id) { return BOARD_TEMPLATES.find(t => t.id === id) || BOARD_TEMPLATES[0]; }

function buildRowsFromTemplate(p, tpl) {
  return tpl.rows.map((r, idx) => ({
    id: `row_${r.key}_${idx}`,
    key: r.key,
    label: r.label,
    value: r.key === 'project' ? (p.name || '') : (p.board[r.key] || (r.key === 'date' ? todayStr() : ''))
  }));
}

function ensureProjectCustomRows(p) {
  if (!p.board.customRows || !Array.isArray(p.board.customRows) || p.board.customRows.length === 0) {
    p.board.customRows = buildRowsFromTemplate(p, getTemplateById(p.board.templateId));
  }
}

function getEffectiveStyle(p) {
  const tpl = getTemplateById(p.board.templateId);
  const colorKey = p.board.color || tpl.defaultColor || 'green';
  return { tpl, colorKey, theme: COLOR_THEMES[colorKey] || COLOR_THEMES.green, bgAlpha: tpl.bgAlpha ?? 1 };
}

/* 回転ロック */
function updateOrientationUI() {
  const btn = document.getElementById('orient-btn');
  const board = document.getElementById('cam-board');
  if (!btn || !board) return;
  btn.classList.remove('locked');
  board.classList.remove('rot-90', 'rot-neg90');

  if (orientationLock === 'auto') {
    btn.textContent = '🔄 自動';
  } else if (orientationLock === 'portrait') {
    btn.textContent = '🔒 縦固定';
    btn.classList.add('locked');
  } else if (orientationLock === 'landscape') {
    btn.textContent = '🔒 横固定';
    btn.classList.add('locked');
    board.classList.add('rot-90');
  }
  if (window.__clampCamBoard) setTimeout(window.__clampCamBoard, 220);
}

function cycleOrientationLock() {
  const order = ['auto', 'portrait', 'landscape'];
  orientationLock = order[(order.indexOf(orientationLock) + 1) % order.length];
  localStorage.setItem('simple_kokuban_orient_v1', orientationLock);
  updateOrientationUI();
  const labels = { auto: '自動回転', portrait: '縦固定', landscape: '横固定（黒板も横向き）' };
  toast(`カメラの向き：${labels[orientationLock]}`);
}

/* ズーム */
function setZoom(level) {
  currentZoom = level;
  const video = document.getElementById('video');
  if (video) {
    video.style.transform = `scale(${currentZoom})`;
  }
  document.querySelectorAll('#zoom-bar .zoom-btn[data-zoom]').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.zoom) === level);
  });
}

/* IndexedDB */
function initDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('SimpleKokubanDB_v1', 1);
    req.onupgradeneeded = (e) => {
      const database = e.target.result;
      if (!database.objectStoreNames.contains('photos')) {
        database.createObjectStore('photos', { keyPath: 'id' }).createIndex('projectId', 'projectId', { unique: false });
      }
    };
    req.onsuccess = (e) => { db = e.target.result; resolve(); };
    req.onerror = (e) => reject(e);
  });
}

function getPhotosByProject(projectId) {
  return new Promise((resolve) => {
    const req = db.transaction('photos', 'readonly').objectStore('photos').index('projectId').getAll(projectId);
    req.onsuccess = () => resolve((req.result || []).sort((a, b) => b.createdAt - a.createdAt));
  });
}

function savePhotoDB(photo) {
  return new Promise((resolve) => { db.transaction('photos', 'readwrite').objectStore('photos').put(photo).onsuccess = () => resolve(); });
}

function deletePhotoDB(id) {
  return new Promise((resolve) => { db.transaction('photos', 'readwrite').objectStore('photos').delete(id).onsuccess = () => resolve(); });
}

function deletePhotosByProjectDB(projectId) {
  return new Promise((resolve) => {
    const store = db.transaction('photos', 'readwrite').objectStore('photos');
    const req = store.index('projectId').getAllKeys(projectId);
    req.onsuccess = () => { (req.result || []).forEach(k => store.delete(k)); resolve(); };
  });
}

/* 画面1：工事一覧 */
function loadProjects() {
  try {
    const raw = localStorage.getItem('simple_kokuban_projects_v1');
    if (raw) { projects = JSON.parse(raw); } else {
      const now = Date.now();
      projects = [{ id: 'proj_' + now, name: 'サンプル工事（〇〇現場）', createdAt: now, updatedAt: now, photoCount: 0, board: { templateId: 'green_std', color: 'green', work: '現況確認', place: 'No.1', memo: '遠景', date: todayStr(), company: '', width: 235 } }];
      ensureProjectCustomRows(projects[0]);
      saveProjects();
    }
    const savedSort = localStorage.getItem('simple_kokuban_sort_v1');
    if (savedSort) { sortMode = savedSort; document.getElementById('sort-select').value = sortMode; }
  } catch (e) {}
}

function saveProjects() { localStorage.setItem('simple_kokuban_projects_v1', JSON.stringify(projects)); }

function changeSort(mode) { sortMode = mode; localStorage.setItem('simple_kokuban_sort_v1', mode); renderProjectList(); }

function renderProjectList() {
  const sorted = [...projects];
  if (sortMode === 'updated') sorted.sort((a, b) => b.updatedAt - a.updatedAt);
  else if (sortMode === 'created') sorted.sort((a, b) => b.createdAt - a.createdAt);
  else if (sortMode === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name, 'ja'));

  const container = document.getElementById('project-list');
  if (!sorted.length) {
    container.innerHTML = `<div class="empty-box">工事がまだ登録されていません。<br>右下の「＋ 新しい工事」ボタンから追加してください。</div>`;
    return;
  }
  container.innerHTML = sorted.map(p => `
    <div class="project-card" onclick="openProject('${p.id}')">
      <div class="project-info">
        <div class="project-updated">最終更新: ${formatDateTime(p.updatedAt)}</div>
        <div class="project-name">${escapeHtml(p.name)}</div>
        <div class="project-sub">登録日時: ${formatDateTime(p.createdAt)} ／ 写真 ${p.photoCount || 0}枚</div>
      </div>
      <button class="project-del-btn" onclick="event.stopPropagation(); deleteProject('${p.id}')">削除</button>
    </div>
  `).join('');
}

function openNewProjectModal() {
  document.getElementById('new-project-name').value = '';
  document.getElementById('new-project-modal').style.display = 'flex';
  setTimeout(() => document.getElementById('new-project-name').focus(), 100);
}

function closeModal(id) { document.getElementById(id).style.display = 'none'; }

function createProject() {
  const name = document.getElementById('new-project-name').value.trim();
  if (!name) { toast('工事名を入力してください'); return; }
  const now = Date.now();
  const newProj = { id: 'proj_' + now, name, createdAt: now, updatedAt: now, photoCount: 0, board: { templateId: 'green_std', color: 'green', work: '現況確認', place: 'No.1', memo: '遠景', date: todayStr(), company: '', width: 235 } };
  ensureProjectCustomRows(newProj);
  projects.push(newProj);
  saveProjects();
  closeModal('new-project-modal');
  openProject(newProj.id);
}

async function deleteProject(id) {
  const target = projects.find(p => p.id === id);
  if (!target || !confirm(`「${target.name}」と保存された写真を削除しますか？`)) return;
  projects = projects.filter(p => p.id !== id);
  saveProjects();
  await deletePhotosByProjectDB(id);
  renderProjectList();
  toast('工事を削除しました');
}

/* 画面2：黒板編集 */
function getActiveProject() { return projects.find(p => p.id === activeProjectId); }

function touchProjectUpdated() {
  const p = getActiveProject();
  if (!p) return;
  p.updatedAt = Date.now();
  p.photoCount = currentPhotos.length;
  saveProjects();
}

async function openProject(id) {
  activeProjectId = id;
  const p = getActiveProject();
  if (!p) return;
  if (!p.board.templateId) p.board.templateId = 'green_std';
  if (!p.board.color) p.board.color = 'green';
  if (!p.board.width) p.board.width = 235;
  ensureProjectCustomRows(p);
  currentPhotos = await getPhotosByProject(id);
  updatePhotoCount
