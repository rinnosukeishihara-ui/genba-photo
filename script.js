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
let lastScreenBeforeLedger = 'board';
let pendingPhotoObj = null;
let orientationLock = localStorage.getItem('simple_kokuban_orient_v1') || 'auto';

let db = null;
let currentPhotos = [];
let stream = null;
let facingMode = 'environment';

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
}

function cycleOrientationLock() {
  const order = ['auto', 'portrait', 'landscape'];
  orientationLock = order[(order.indexOf(orientationLock) + 1) % order.length];
  localStorage.setItem('simple_kokuban_orient_v1', orientationLock);
  updateOrientationUI();
  const labels = { auto: '自動回転', portrait: '縦固定', landscape: '横固定（黒板も横向き）' };
  toast(`カメラの向き：${labels[orientationLock]}`);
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
  updatePhotoCountUI();
  renderCustomRowsEditor();
  renderRecentLabels();
  syncBlackboardPreview();
  document.getElementById('list-screen').style.display = 'none';
  document.getElementById('camera-screen').style.display = 'none';
  document.getElementById('ledger-screen').style.display = 'none';
  document.getElementById('board-screen').style.display = 'flex';
  window.scrollTo(0, 0);
}

function renderCustomRowsEditor() {
  const p = getActiveProject();
  if (!p) return;
  const rows = p.board.customRows || [];
  document.getElementById('custom-rows-editor').innerHTML = rows.map((row, idx) => {
    const valHistory = historyData.valuesByLabel[(row.label || '').trim()] || [];
    const historyHtml = valHistory.length ? `<div class="row-history-wrap"><span class="history-label">🕒 最近の入力:</span>${valHistory.map(v => `<button type="button" class="history-chip" onclick="applyHistoryValue(${idx}, '${escapeHtml(v).replace(/'/g, "\\'")}')">${escapeHtml(v)}</button>`).join('')}</div>` : '';
    return `
      <div class="row-editor-item">
        <div class="row-editor-head">
          <span class="row-order-num">${idx + 1}</span>
          <input type="text" class="row-label-input" value="${escapeHtml(row.label)}" placeholder="項目名" oninput="updateRowLabel(${idx}, this.value)" onblur="commitRowLabelHistory(${idx})">
          <button type="button" class="row-ctrl-btn" ${idx === 0 ? 'disabled' : ''} onclick="moveRow(${idx}, -1)">↑</button>
          <button type="button" class="row-ctrl-btn" ${idx === rows.length - 1 ? 'disabled' : ''} onclick="moveRow(${idx}, 1)">↓</button>
          <button type="button" class="row-ctrl-btn del" onclick="removeRow(${idx})">✕</button>
        </div>
        <input type="text" class="row-val-input" value="${escapeHtml(row.value)}" placeholder="${escapeHtml(row.label)} の内容を入力..." oninput="updateRowValue(${idx}, this.value)" onblur="commitRowValueHistory(${idx})">
        ${historyHtml}
      </div>
    `;
  }).join('');
}

function updateRowLabel(idx, val) { const p = getActiveProject(); if (!p || !p.board.customRows[idx]) return; p.board.customRows[idx].label = val; touchProjectUpdated(); syncBlackboardPreview(); }
function commitRowLabelHistory(idx) { const p = getActiveProject(); if (!p || !p.board.customRows[idx]) return; recordLabelHistory(p.board.customRows[idx].label); renderRecentLabels(); }
function updateRowValue(idx, val) { const p = getActiveProject(); if (!p || !p.board.customRows[idx]) return; p.board.customRows[idx].value = val; if (p.board.customRows[idx].key === 'project') p.name = val; touchProjectUpdated(); syncBlackboardPreview(); }
function commitRowValueHistory(idx) { const p = getActiveProject(); if (!p || !p.board.customRows[idx]) return; recordValueHistory(p.board.customRows[idx].label, p.board.customRows[idx].value); renderCustomRowsEditor(); }
function applyHistoryValue(idx, val) { const p = getActiveProject(); if (!p || !p.board.customRows[idx]) return; p.board.customRows[idx].value = val; if (p.board.customRows[idx].key === 'project') p.name = val; recordValueHistory(p.board.customRows[idx].label, val); touchProjectUpdated(); renderCustomRowsEditor(); syncBlackboardPreview(); }

function moveRow(idx, dir) {
  const p = getActiveProject(); if (!p) return;
  const rows = p.board.customRows, target = idx + dir;
  if (target < 0 || target >= rows.length) return;
  [rows[idx], rows[target]] = [rows[target], rows[idx]];
  touchProjectUpdated(); renderCustomRowsEditor(); syncBlackboardPreview();
}

function removeRow(idx) {
  const p = getActiveProject(); if (!p) return;
  if (p.board.customRows.length <= 1) { toast('最低1行は必要です'); return; }
  p.board.customRows.splice(idx, 1);
  touchProjectUpdated(); renderCustomRowsEditor(); syncBlackboardPreview();
}

function addCustomRowFromInput() {
  const input = document.getElementById('new-row-label');
  const label = input.value.trim();
  if (!label) { toast('追加する項目名を入力してください'); return; }
  quickAddRow(label); input.value = '';
}

function quickAddRow(label) {
  const p = getActiveProject(); if (!p) return;
  p.board.customRows.push({ id: 'row_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), key: 'custom', label, value: label.includes('日') ? todayStr() : '' });
  recordLabelHistory(label); touchProjectUpdated(); renderCustomRowsEditor(); renderRecentLabels(); syncBlackboardPreview();
  toast(`「${label}」を追加しました`);
}

function changeBoardColor(colorKey) {
  const p = getActiveProject(); if (!p) return;
  p.board.color = colorKey; touchProjectUpdated(); syncBlackboardPreview();
  if (COLOR_THEMES[colorKey]) toast(`背景色を「${COLOR_THEMES[colorKey].label}」に変更しました`);
}

function applyCamBoardSize(widthPx) {
  const camBoard = document.getElementById('cam-board');
  camBoard.style.width = widthPx + 'px';
  camBoard.style.fontSize = Math.max(8, Math.min(20, Math.round(widthPx * 0.047))) + 'px';
}

function syncBlackboardPreview() {
  const p = getActiveProject(); if (!p) return;
  ensureProjectCustomRows(p);
  const { tpl, colorKey, theme, bgAlpha } = getEffectiveStyle(p);
  const bgColor = hexToRgba(theme.bg, bgAlpha);
  const rows = p.board.customRows;

  document.getElementById('current-tpl-label').textContent = `種類: ${tpl.name}（${rows.length}行）`;
  document.querySelectorAll('.color-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.color === colorKey));

  const prevBox = document.getElementById('preview-board-box');
  prevBox.style.background = bgColor; prevBox.style.border = `4px solid ${theme.border}`; prevBox.style.color = theme.textColor;
  document.getElementById('preview-board-table').innerHTML = rows.map(r => `<tr><td class="lbl" style="border:1px solid ${theme.line}; background:${theme.lblBg}; color:${theme.lblColor};">${escapeHtml(r.label || ' ')}</td><td class="val" style="border:1px solid ${theme.line}; color:${theme.textColor};">${escapeHtml(r.value || ' ')}</td></tr>`).join('');

  const camBoard = document.getElementById('cam-board');
  camBoard.style.background = bgColor; camBoard.style.border = `3px solid ${theme.border}`; camBoard.style.color = theme.textColor;
  applyCamBoardSize(p.board.width || 235);
  document.getElementById('cam-board-table').innerHTML = rows.map(r => `<tr><td class="lbl" style="border:1px solid ${theme.line}; background:${theme.lblBg}; color:${theme.lblColor};">${escapeHtml(r.label || ' ')}</td><td style="border:1px solid ${theme.line}; color:${theme.textColor}; font-weight:700;">${escapeHtml(r.value || ' ')}</td></tr>`).join('');
}

function openTemplateSheet() {
  const p = getActiveProject(); if (!p) return;
  const currentId = p.board.templateId || 'green_std';
  document.getElementById('template-grid').innerHTML = BOARD_TEMPLATES.map(tpl => {
    const isSelected = tpl.id === currentId;
    const theme = COLOR_THEMES[tpl.defaultColor] || COLOR_THEMES.green;
    return `
      <div class="tpl-card ${isSelected ? 'active' : ''}" onclick="selectTemplate('${tpl.id}')">
        <div class="tpl-mini-board" style="background:${hexToRgba(theme.bg, tpl.bgAlpha)}; border:2px solid ${theme.border}; color:${theme.textColor};">
          ${tpl.rows.slice(0, 3).map(r => `<div class="tpl-mini-row"><span>${escapeHtml(r.label)}</span><span>〇〇</span></div>`).join('')}
        </div>
        <div class="tpl-name">${isSelected ? '✅ ' : ''}${escapeHtml(tpl.name)}</div>
        <div class="tpl-desc">${escapeHtml(tpl.desc)}</div>
      </div>
    `;
  }).join('');
  document.getElementById('template-sheet').style.display = 'flex';
}

function selectTemplate(tplId) {
  const p = getActiveProject(); if (!p) return;
  const tpl = getTemplateById(tplId);
  p.board.templateId = tplId;
  if (tpl.defaultColor) p.board.color = tpl.defaultColor;
  p.board.customRows = buildRowsFromTemplate(p, tpl);
  touchProjectUpdated(); renderCustomRowsEditor(); syncBlackboardPreview(); closeSheet('template-sheet');
  toast(`「${tpl.name}」の項目セットを反映しました`);
}

function goToList() {
  stopCamera();
  document.getElementById('board-screen').style.display = 'none';
  document.getElementById('camera-screen').style.display = 'none';
  document.getElementById('ledger-screen').style.display = 'none';
  document.getElementById('list-screen').style.display = 'flex';
  renderProjectList();
}

/* 画面3：カメラ撮影 */
async function goToCamera() {
  const p = getActiveProject();
  if (p && p.board.customRows) p.board.customRows.forEach(r => { recordLabelHistory(r.label); recordValueHistory(r.label, r.value); });
  pendingPhotoObj = null;
  document.getElementById('capture-confirm-overlay').style.display = 'none';
  document.getElementById('cam-bottom-bar').style.display = 'flex';
  syncBlackboardPreview();
  updateOrientationUI();
  document.getElementById('board-screen').style.display = 'none';
  document.getElementById('ledger-screen').style.display = 'none';
  document.getElementById('camera-screen').style.display = 'flex';
  await startCamera();
}

function backToBoardEdit() {
  stopCamera(); pendingPhotoObj = null;
  document.getElementById('capture-confirm-overlay').style.display = 'none';
  document.getElementById('cam-bottom-bar').style.display = 'flex';
  renderCustomRowsEditor(); renderRecentLabels();
  document.getElementById('camera-screen').style.display = 'none';
  document.getElementById('ledger-screen').style.display = 'none';
  document.getElementById('board-screen').style.display = 'flex';
}

function stopCamera() { if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } }

async function startCamera() {
  stopCamera();
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
    document.getElementById('video').srcObject = stream;
  } catch (e) { alert('カメラを起動できませんでした。ブラウザのカメラ許可設定をご確認ください。'); }
}

function flipCamera() { facingMode = facingMode === 'environment' ? 'user' : 'environment'; startCamera(); }

/* 四隅リサイズ ＋ 1本指移動 ＋ 2本指ピンチ */
(function setupMoveAndResize() {
  const board = document.getElementById('cam-board');
  const handles = document.querySelectorAll('.resize-handle');
  const vp = document.getElementById('viewport');

  let mode = null, corner = null;
  let startX = 0, startY = 0;
  let origLeft = 0, origTop = 0, origWidth = 235, origRight = 0, origBottom = 0;
  let pinchStartDist = 0, pinchStartWidth = 235;

  function getTouchDist(t1, t2) { return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY); }
  function clampWidth(w) { const vw = vp.getBoundingClientRect().width || window.innerWidth; return Math.round(Math.max(130, Math.min(Math.max(240, vw - 16), w))); }
  function saveWidthToProject(w) { const p = getActiveProject(); if (p) { p.board.width = w; saveProjects(); } }

  function beginResize(c, cx, cy) {
    mode = 'resize'; corner = c; startX = cx; startY = cy;
    const b = board.getBoundingClientRect(), v = vp.getBoundingClientRect();
    origLeft = b.left - v.left; origTop = b.top - v.top; origWidth = b.width;
    origRight = origLeft + b.width; origBottom = origTop + b.height;
  }

  function applyResize(cx) {
    const dx = cx - startX;
    let nextW = origWidth;
    if (corner === 'se' || corner === 'ne') nextW = clampWidth(origWidth + dx);
    else if (corner === 'sw' || corner === 'nw') nextW = clampWidth(origWidth - dx);

    applyCamBoardSize(nextW);
    const v = vp.getBoundingClientRect(), newB = board.getBoundingClientRect();
    let newLeft = origLeft, newTop = origTop;
    if (corner === 'sw' || corner === 'nw') newLeft = origRight - nextW;
    if (corner === 'ne' || corner === 'nw') newTop = origBottom - newB.height;
    board.style.left = Math.max(4, Math.min(v.width - newB.width - 4, newLeft)) + 'px';
    board.style.top = Math.max(4, Math.min(v.height - newB.height - 4, newTop)) + 'px';
  }

  handles.forEach(h => {
    h.addEventListener('touchstart', (e) => { e.stopPropagation(); beginResize(h.dataset.corner, e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    h.addEventListener('mousedown', (e) => { e.stopPropagation(); beginResize(h.dataset.corner, e.clientX, e.clientY); });
  });

  board.addEventListener('touchstart', (e) => {
    if (e.target.classList.contains('resize-handle')) return;
    if (e.touches.length === 2) {
      mode = 'pinch'; pinchStartDist = getTouchDist(e.touches[0], e.touches[1]); pinchStartWidth = board.getBoundingClientRect().width;
    } else if (e.touches.length === 1 && mode !== 'resize') {
      mode = 'drag';
      const b = board.getBoundingClientRect(), v = vp.getBoundingClientRect();
      origLeft = b.left - v.left; origTop = b.top - v.top; startX = e.touches[0].clientX; startY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!mode) return;
    if (mode === 'pinch' && e.touches.length === 2) {
      const dist = getTouchDist(e.touches[0], e.touches[1]);
      if (pinchStartDist > 0) applyCamBoardSize(clampWidth(pinchStartWidth * (dist / pinchStartDist)));
    } else if (mode === 'resize' && e.touches.length === 1) {
      applyResize(e.touches[0].clientX);
    } else if (mode === 'drag' && e.touches.length === 1) {
      const b = board.getBoundingClientRect(), v = vp.getBoundingClientRect();
      board.style.left = Math.max(4, Math.min(v.width - b.width - 4, origLeft + (e.touches[0].clientX - startX))) + 'px';
      board.style.top = Math.max(4, Math.min(v.height - b.height - 4, origTop + (e.touches[0].clientY - startY))) + 'px';
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    if (mode === 'pinch' || mode === 'resize') saveWidthToProject(Math.round(board.getBoundingClientRect().width));
    mode = null; corner = null;
  });

  board.addEventListener('mousedown', (e) => {
    if (e.target.classList.contains('resize-handle')) return;
    mode = 'drag';
    const b = board.getBoundingClientRect(), v = vp.getBoundingClientRect();
    origLeft = b.left - v.left; origTop = b.top - v.top; startX = e.clientX; startY = e.clientY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!mode) return;
    if (mode === 'resize') applyResize(e.clientX);
    else if (mode === 'drag') {
      const b = board.getBoundingClientRect(), v = vp.getBoundingClientRect();
      board.style.left = Math.max(4, Math.min(v.width - b.width - 4, origLeft + (e.clientX - startX))) + 'px';
      board.style.top = Math.max(4, Math.min(v.height - b.height - 4, origTop + (e.clientY - startY))) + 'px';
    }
  });

  window.addEventListener('mouseup', () => {
    if (mode === 'resize') saveWidthToProject(Math.round(board.getBoundingClientRect().width));
    mode = null; corner = null;
  });
})();

/* 撮影 → 確認プレビュー（保存 / 再撮影） */
function takePhoto() {
  const video = document.getElementById('video');
  const p = getActiveProject();
  if (!video.videoWidth || !p) return;

  const flash = document.getElementById('flash');
  flash.style.opacity = '0.85';
  setTimeout(() => flash.style.opacity = '0', 120);

  const vw = video.videoWidth, vh = video.videoHeight;
  const rotateToLandscape = (orientationLock === 'landscape' && vh > vw);

  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = vw; baseCanvas.height = vh;
  const bctx = baseCanvas.getContext('2d');
  bctx.drawImage(video, 0, 0, vw, vh);
  drawBoardOnCanvas(bctx, vw, vh, p, orientationLock === 'landscape' ? 90 : 0);

  let finalCanvas = baseCanvas;
  if (rotateToLandscape) {
    finalCanvas = document.createElement('canvas');
    finalCanvas.width = vh; finalCanvas.height = vw;
    const fctx = finalCanvas.getContext('2d');
    fctx.translate(vh / 2, vw / 2);
    fctx.rotate(-Math.PI / 2);
    fctx.drawImage(baseCanvas, -vw / 2, -vh / 2);
  }

  const url = finalCanvas.toDataURL('image/jpeg', 0.9);
  const filename = `${todayStr().replace(/\//g, '')}_${currentPhotos.length + 1}.jpg`;
  const rowsSnapshot = (p.board.customRows || []).map(r => ({ label: r.label, value: r.value }));

  pendingPhotoObj = { id: 'photo_' + Date.now(), projectId: p.id, url, filename, rows: rowsSnapshot, createdAt: Date.now() };
  document.getElementById('confirm-preview-img').src = url;
  document.getElementById('capture-confirm-overlay').style.display = 'flex';
  document.getElementById('cam-bottom-bar').style.display = 'none';
}

function retakePhoto() {
  pendingPhotoObj = null;
  document.getElementById('capture-confirm-overlay').style.display = 'none';
  document.getElementById('cam-bottom-bar').style.display = 'flex';
}

async function confirmSavePhoto() {
  if (!pendingPhotoObj) return;
  await savePhotoDB(pendingPhotoObj);
  currentPhotos.unshift(pendingPhotoObj);
  pendingPhotoObj = null;
  touchProjectUpdated();
  updatePhotoCountUI();
  document.getElementById('capture-confirm-overlay').style.display = 'none';
  document.getElementById('cam-bottom-bar').style.display = 'flex';
  toast('✅ 写真を保存しました');
}

function drawBoardOnCanvas(ctx, cw, ch, p, rotDeg = 0) {
  const vp = document.getElementById('viewport').getBoundingClientRect();
  const b = document.getElementById('cam-board').getBoundingClientRect();
  const { theme, bgAlpha } = getEffectiveStyle(p);
  const rows = p.board.customRows || [];

  const centerX = ((b.left - vp.left + b.width / 2) / vp.width) * cw;
  const centerY = ((b.top - vp.top + b.height / 2) / vp.height) * ch;
  const rawW = (rotDeg === 90 ? b.height : b.width);
  const rawH = (rotDeg === 90 ? b.width : b.height);
  const bw = (rawW / vp.width) * cw;
  const bh = (rawH / vp.height) * ch;

  ctx.save();
  ctx.translate(centerX, centerY);
  if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
  const bx = -bw / 2, by = -bh / 2;

  ctx.fillStyle = hexToRgba(theme.bg, bgAlpha);
  ctx.fillRect(bx, by, bw, bh);
  ctx.lineWidth = Math.max(4, bw * 0.015);
  ctx.strokeStyle = theme.border;
  ctx.strokeRect(bx, by, bw, bh);

  if (rows.length > 0) {
    const rh = bh / rows.length;
    const lw = bw * 0.28;
    ctx.font = `bold ${Math.max(12, Math.floor(rh * 0.44))}px sans-serif`;
    ctx.textBaseline = 'middle';
    rows.forEach((r, i) => {
      const y = by + i * rh;
      ctx.fillStyle = theme.lblBg; ctx.fillRect(bx, y, lw, rh);
      ctx.strokeStyle = theme.line; ctx.lineWidth = 1.5; ctx.strokeRect(bx, y, bw, rh);
      ctx.beginPath(); ctx.moveTo(bx + lw, y); ctx.lineTo(bx + lw, y + rh); ctx.stroke();
      ctx.fillStyle = theme.lblColor; ctx.fillText(r.label || '', bx + 8, y + rh / 2, lw - 12);
      ctx.fillStyle = theme.textColor; ctx.fillText(r.value || '', bx + lw + 8, y + rh / 2, bw - lw - 14);
    });
  }
  ctx.restore();
}

/* 画面4：A4写真台帳プレビュー */
function openLedgerScreen() {
  const p = getActiveProject(); if (!p) return;
  if (!currentPhotos.length) { toast('台帳に載せる写真がまだありません'); return; }
  lastScreenBeforeLedger = document.getElementById('camera-screen').style.display === 'flex' ? 'camera' : 'board';
  stopCamera();

  const orderedPhotos = [...currentPhotos].sort((a, b) => a.createdAt - b.createdAt);
  const perPage = 3, totalPages = Math.ceil(orderedPhotos.length / perPage);
  let pagesHtml = '';
  for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
    const slice = orderedPhotos.slice(pageIdx * perPage, (pageIdx + 1) * perPage);
    const rowsHtml = slice.map((photo, localIdx) => {
      const no = pageIdx * perPage + localIdx + 1;
      const metaRows = (photo.rows && photo.rows.length) ? photo.rows : (p.board.customRows || []).map(r => ({ label: r.label, value: r.value }));
      return `<div class="ledger-row"><div class="ledger-photo-cell"><img src="${photo.url}"></div><div class="ledger-info-cell"><table class="ledger-info-table"><tr><th>写真番号</th><td>No.${no}</td></tr>${metaRows.map(mr => `<tr><th>${escapeHtml(mr.label || '項目')}</th><td>${escapeHtml(mr.value || '')}</td></tr>`).join('')}<tr><th>撮影日時</th><td>${formatDateTime(photo.createdAt)}</td></tr></table></div></div>`;
    }).join('');
    pagesHtml += `<div class="a4-page"><div class="a4-header"><div><div class="a4-title">写真台帳</div><div class="a4-project-name">工事・業務名：${escapeHtml(p.name)}</div></div><div class="a4-page-meta">作成日：${todayStr()}<br>ページ：${pageIdx + 1} / ${totalPages}</div></div>${rowsHtml}</div>`;
  }
  document.getElementById('ledger-pages-container').innerHTML = pagesHtml;
  document.getElementById('list-screen').style.display = 'none';
  document.getElementById('board-screen').style.display = 'none';
  document.getElementById('camera-screen').style.display = 'none';
  document.getElementById('ledger-screen').style.display = 'flex';
  window.scrollTo(0, 0);
}

function closeLedgerScreen() {
  document.getElementById('ledger-screen').style.display = 'none';
  if (lastScreenBeforeLedger === 'camera') goToCamera();
  else document.getElementById('board-screen').style.display = 'flex';
}

/* A4写真台帳をJPG画像として生成・保存（1ページ3枚） */
async function downloadLedgerAsJpg() {
  const p = getActiveProject(); if (!p) return;
  if (!currentPhotos.length) { toast('台帳に載せる写真がまだありません'); return; }
  toast('JPG画像を生成中...');

  const orderedPhotos = [...currentPhotos].sort((a, b) => a.createdAt - b.createdAt);
  const perPage = 3, totalPages = Math.ceil(orderedPhotos.length / perPage);
  const W = 1240, H = 1754, pad = 64;

  const loadImg = (src) => new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

  for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 34px sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText('写真台帳', pad, pad);

    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(`工事・業務名：${p.name || ''}`, pad, pad + 48);

    ctx.font = '18px sans-serif';
    ctx.fillStyle = '#334155';
    ctx.textAlign = 'right';
    ctx.fillText(`作成日：${todayStr()}`, W - pad, pad + 12);
    ctx.fillText(`ページ：${pageIdx + 1} / ${totalPages}`, W - pad, pad + 42);
    ctx.textAlign = 'left';

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pad, pad + 88);
    ctx.lineTo(W - pad, pad + 88);
    ctx.stroke();

    const slice = orderedPhotos.slice(pageIdx * perPage, (pageIdx + 1) * perPage);
    const startY = pad + 112;
    const gap = 24;
    const rowH = Math.floor(((H - startY - pad) - gap * (perPage - 1)) / perPage);
    const photoW = Math.floor((W - pad * 2) * 0.6);
    const infoX = pad + photoW;
    const infoW = (W - pad * 2) - photoW;

    for (let i = 0; i < slice.length; i++) {
      const photo = slice[i];
      const no = pageIdx * perPage + i + 1;
      const y = startY + i * (rowH + gap);

      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(pad, y, W - pad * 2, rowH);

      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(pad + 1, y + 1, photoW - 2, rowH - 2);

      const img = await loadImg(photo.url);
      if (img) {
        const innerPad = 10;
        const scale = Math.min((photoW - innerPad * 2) / img.width, (rowH - innerPad * 2) / img.height);
        const dw = img.width * scale, dh = img.height * scale;
        ctx.drawImage(img, pad + (photoW - dw) / 2, y + (rowH - dh) / 2, dw, dh);
      }

      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(infoX, y);
      ctx.lineTo(infoX, y + rowH);
      ctx.stroke();

      const metaRows = [
        { label: '写真番号', value: `No.${no}` },
        ...((photo.rows && photo.rows.length) ? photo.rows : (p.board.customRows || []).map(r => ({ label: r.label, value: r.value }))),
        { label: '撮影日時', value: formatDateTime(photo.createdAt) }
      ];

      const cellH = rowH / metaRows.length;
      const lblW = Math.floor(infoW * 0.34);

      metaRows.forEach((mr, rIdx) => {
        const ry = y + rIdx * cellH;
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(infoX + 1, ry, lblW - 1, cellH);

        if (rIdx > 0) {
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(infoX, ry);
          ctx.lineTo(infoX + infoW, ry);
          ctx.stroke();
        }

        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(infoX + lblW, ry);
        ctx.lineTo(infoX + lblW, ry + cellH);
        ctx.stroke();

        const fs = Math.min(20, Math.max(13, Math.floor(cellH * 0.34)));
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#0f172a';
        ctx.font = `bold ${fs}px sans-serif`;
        ctx.fillText(mr.label || '', infoX + 10, ry + cellH / 2, lblW - 16);

        ctx.font = `${fs}px sans-serif`;
        ctx.fillText(mr.value || '', infoX + lblW + 10, ry + cellH / 2, infoW - lblW - 18);
      });
    }

    const url = canvas.toDataURL('image/jpeg', 0.92);
    const a = document.createElement('a');
    a.href = url;
    const safeName = (p.name || 'daicho').replace(/[\\/:*?"<>|]/g, '_');
    a.download = `${safeName}_台帳_p${pageIdx + 1}.jpg`;
    a.click();

    if (pageIdx < totalPages - 1) await new Promise(r => setTimeout(r, 400));
  }

  toast(`台帳JPG（${totalPages}枚）を保存しました`);
}

function updatePhotoCountUI() {
  document.getElementById('board-photo-count-btn').textContent = `写真 ${currentPhotos.length}`;
  const btn = document.getElementById('thumb-btn');
  btn.innerHTML = currentPhotos.length ? `<img src="${currentPhotos[0].url}"><span class="thumb-badge">${currentPhotos.length}</span>` : '<span>写真 0</span>';
}

function openGallerySheet() {
  document.getElementById('gallery-title').textContent = `📷 この工事の写真 (${currentPhotos.length}枚)`;
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = currentPhotos.length ? currentPhotos.map((p, i) => `<div class="g-card"><img src="${p.url}"><div class="g-actions"><button onclick="saveOne(${i})">⬇️ 保存</button><button style="color:#f87171;" onclick="delOne(${i})">削除</button></div></div>`).join('') : '<div style="grid-column:1/-1; text-align:center; padding:30px; color:#94a3b8;">まだ写真がありません</div>';
  document.getElementById('gallery-sheet').style.display = 'flex';
}

function closeSheet(id) { document.getElementById(id).style.display = 'none'; }
function saveOne(idx) { const p = currentPhotos[idx], a = document.createElement('a'); a.href = p.url; a.download = p.filename; a.click(); }
function downloadAllPhotos() { if (!currentPhotos.length) return; currentPhotos.forEach((p, i) => setTimeout(() => saveOne(i), i * 350)); toast(`${currentPhotos.length}枚を順次保存します`); }
async function delOne(idx) { await deletePhotoDB(currentPhotos[idx].id); currentPhotos.splice(idx, 1); touchProjectUpdated(); updatePhotoCountUI(); openGallerySheet(); }

(async function init() { loadHistory(); await initDB(); loadProjects(); renderProjectList(); })();
