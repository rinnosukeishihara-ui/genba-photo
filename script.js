const COLOR_THEMES = {
  green: {
    label: '緑',
    bg: '#14432a',
    border: '#d97706',
    line: 'rgba(255,255,255,0.75)',
    lblBg: 'rgba(0,0,0,0.22)',
    lblColor: '#fde68a',
    textColor: '#ffffff'
  },
  white: {
    label: '白',
    bg: '#ffffff',
    border: '#1e293b',
    line: '#334155',
    lblBg: '#e2e8f0',
    lblColor: '#0f172a',
    textColor: '#0f172a'
  },
  black: {
    label: '黒',
    bg: '#111827',
    border: '#ffffff',
    line: 'rgba(255,255,255,0.8)',
    lblBg: 'rgba(255,255,255,0.1)',
    lblColor: '#facc15',
    textColor: '#ffffff'
  },
  yellow: {
    label: '黄色',
    bg: '#facc15',
    border: '#1e293b',
    line: '#1e293b',
    lblBg: 'rgba(0,0,0,0.08)',
    lblColor: '#0f172a',
    textColor: '#0f172a'
  }
};

const BOARD_TEMPLATES = [
  {
    id: 'green_std',
    name: '1. 標準グリーン（定番）',
    desc: '深緑＋オレンジ枠の定番工事黒板',
    defaultColor: 'green',
    bgAlpha: 1,
    rows: [
      { key: 'project', label: '工事名' },
      { key: 'work', label: '工種・内容' },
      { key: 'place', label: '測点・場所' },
      { key: 'memo', label: '備考・メモ' },
      { key: 'date', label: '撮影日' },
      { key: 'company', label: '施工者' }
    ]
  },
  {
    id: 'black_classic',
    name: '2. シンプルブラック',
    desc: '黒背景に白線の視認性重視モデル',
    defaultColor: 'black',
    bgAlpha: 1,
    rows: [
      { key: 'project', label: '工事名' },
      { key: 'work', label: '内容' },
      { key: 'place', label: '場所' },
      { key: 'memo', label: '備考' },
      { key: 'date', label: '撮影日' },
      { key: 'company', label: '施工者' }
    ]
  },
  {
    id: 'white_board',
    name: '3. ホワイトボード（白基調）',
    desc: '白背景・黒文字で明るい場所でも見やすい',
    defaultColor: 'white',
    bgAlpha: 1,
    rows: [
      { key: 'project', label: '案件名' },
      { key: 'work', label: '作業内容' },
      { key: 'place', label: '箇所' },
      { key: 'memo', label: 'メモ' },
      { key: 'date', label: '日付' },
      { key: 'company', label: '担当' }
    ]
  },
  {
    id: 'survey_pro',
    name: '4. 測量・基準点特化',
    desc: '業務名・測点・観測状況向けの測量黒板',
    defaultColor: 'green',
    bgAlpha: 1,
    rows: [
      { key: 'project', label: '業務名' },
      { key: 'work', label: '測量種別' },
      { key: 'place', label: '測点番号' },
      { key: 'memo', label: '遠近・状況' },
      { key: 'date', label: '観測日' },
      { key: 'company', label: '測量業者' }
    ]
  },
  {
    id: 'before_after',
    name: '5. 施工前後（ビフォーアフター）',
    desc: '着工前・施工中・完了の比較記録向け',
    defaultColor: 'green',
    bgAlpha: 1,
    rows: [
      { key: 'project', label: '工事名' },
      { key: 'memo', label: '撮影区分' },
      { key: 'work', label: '工種' },
      { key: 'place', label: '施工箇所' },
      { key: 'date', label: '撮影日' }
    ]
  },
  {
    id: 'measure_red',
    name: '6. 寸法・検測用（注意強調）',
    desc: '配筋・出来形・寸法確認が目立つ構成',
    defaultColor: 'yellow',
    bgAlpha: 1,
    rows: [
      { key: 'project', label: '工事名' },
      { key: 'work', label: '検測項目' },
      { key: 'place', label: '測点' },
      { key: 'memo', label: '設計/実測' },
      { key: 'date', label: '検測日' },
      { key: 'company', label: '立会/施工' }
    ]
  },
  {
    id: 'compact_3',
    name: '7. コンパクト3行（最小限）',
    desc: '工事名・内容・場所の3行だけでスッキリ',
    defaultColor: 'green',
    bgAlpha: 1,
    rows: [
      { key: 'project', label: '工事名' },
      { key: 'work', label: '内容' },
      { key: 'place', label: '場所' }
    ]
  },
  {
    id: 'safety_patrol',
    name: '8. 安全・点検パトロール',
    desc: '点検箇所・状況・是正記録向け',
    defaultColor: 'yellow',
    bgAlpha: 1,
    rows: [
      { key: 'project', label: '現場名' },
      { key: 'place', label: '点検箇所' },
      { key: 'work', label: '点検項目' },
      { key: 'memo', label: '結果・指示' },
      { key: 'date', label: '点検日' },
      { key: 'company', label: '点検者' }
    ]
  },
  {
    id: 'detail_7',
    name: '9. 社内報告・詳細版',
    desc: '案件・項目・詳細メモを整理した報告書向け',
    defaultColor: 'white',
    bgAlpha: 1,
    rows: [
      { key: 'project', label: '案件名' },
      { key: 'work', label: '項目' },
      { key: 'place', label: '場所' },
      { key: 'memo', label: '詳細メモ' },
      { key: 'date', label: '撮影日' },
      { key: 'company', label: '会社名' }
    ]
  },
  {
    id: 'translucent_dark',
    name: '10. 半透明（風景透過）',
    desc: '背景が透けるため現場の被写体を隠さない',
    defaultColor: 'black',
    bgAlpha: 0.72,
    rows: [
      { key: 'project', label: '工事名' },
      { key: 'work', label: '内容' },
      { key: 'place', label: '場所' },
      { key: 'memo', label: '備考' },
      { key: 'date', label: '日付' }
    ]
  }
];

const HISTORY_KEY = 'simple_kokuban_history_v1';
let historyData = {
  labels: ['業務名', '工事名', '遠景', '近景'],
  valuesByLabel: {
    '撮影区分': ['遠景', '近景', '全景'],
    '遠近・状況': ['遠景', '近景', '観測状況'],
    '備考・メモ': ['遠景', '近景'],
    '備考': ['遠景', '近景'],
    '天候': ['晴', '曇', '雨']
  }
};

let projects = [];
let sortMode = 'updated';
let activeProjectId = null;
let lastScreenBeforeLedger = 'board';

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
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${y}/${m}/${day} ${hh}:${mm}`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[s]));
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.labels)) historyData.labels = parsed.labels;
      if (parsed.valuesByLabel && typeof parsed.valuesByLabel === 'object') {
        historyData.valuesByLabel = parsed.valuesByLabel;
      }
    }
  } catch (e) { console.error(e); }
}

function saveHistory() {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData));
}

function recordLabelHistory(label) {
  const trimmed = (label || '').trim();
  if (!trimmed) return;
  historyData.labels = [trimmed, ...historyData.labels.filter(l => l !== trimmed)].slice(0, 12);
  saveHistory();
}

function recordValueHistory(label, val) {
  const lbl = (label || '').trim();
  const v = (val || '').trim();
  if (!lbl || !v) return;
  if (!historyData.valuesByLabel[lbl]) historyData.valuesByLabel[lbl] = [];
  historyData.valuesByLabel[lbl] = [v, ...historyData.valuesByLabel[lbl].filter(item => item !== v)].slice(0, 8);
  saveHistory();
}

function renderRecentLabels() {
  const area = document.getElementById('recent-labels-area');
  const wrap = document.getElementById('recent-labels-chips');
  if (!historyData.labels.length) {
    area.style.display = 'none';
    return;
  }
  area.style.display = 'block';
  wrap.innerHTML = historyData.labels.map(lbl => `
    <button type="button" class="chip" onclick="quickAddRow('${escapeHtml(lbl).replace(/'/g, "\\'")}')">＋ ${escapeHtml(lbl)}</button>
  `).join('');
}

function getTemplateById(id) {
  return BOARD_TEMPLATES.find(t => t.id === id) || BOARD_TEMPLATES[0];
}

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
    const tpl = getTemplateById(p.board.templateId);
    p.board.customRows = buildRowsFromTemplate(p, tpl);
  }
}

function getEffectiveStyle(p) {
  const tpl = getTemplateById(p.board.templateId);
  const colorKey = p.board.color || tpl.defaultColor || 'green';
  const theme = COLOR_THEMES[colorKey] || COLOR_THEMES.green;
  return { tpl, colorKey, theme, bgAlpha: tpl.bgAlpha ?? 1 };
}

/* IndexedDB（写真保存用） */
function initDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('SimpleKokubanDB_v1', 1);
    req.onupgradeneeded = (e) => {
      const database = e.target.result;
      if (!database.objectStoreNames.contains('photos')) {
        const store = database.createObjectStore('photos', { keyPath: 'id' });
        store.createIndex('projectId', 'projectId', { unique: false });
      }
    };
    req.onsuccess = (e) => { db = e.target.result; resolve(); };
    req.onerror = (e) => reject(e);
  });
}

function getPhotosByProject(projectId) {
  return new Promise((resolve) => {
    const tx = db.transaction('photos', 'readonly');
    const store = tx.objectStore('photos');
    const idx = store.index('projectId');
    const req = idx.getAll(projectId);
    req.onsuccess = () => {
      const list = (req.result || []).sort((a, b) => b.createdAt - a.createdAt);
      resolve(list);
    };
  });
}

function savePhotoDB(photo) {
  return new Promise((resolve) => {
    const tx = db.transaction('photos', 'readwrite');
    tx.objectStore('photos').put(photo).onsuccess = () => resolve();
  });
}

function deletePhotoDB(id) {
  return new Promise((resolve) => {
    const tx = db.transaction('photos', 'readwrite');
    tx.objectStore('photos').delete(id).onsuccess = () => resolve();
  });
}

function deletePhotosByProjectDB(projectId) {
  return new Promise((resolve) => {
    const tx = db.transaction('photos', 'readwrite');
    const store = tx.objectStore('photos');
    const idx = store.index('projectId');
    const req = idx.getAllKeys(projectId);
    req.onsuccess = () => {
      (req.result || []).forEach(k => store.delete(k));
      resolve();
    };
  });
}

/* 画面1：工事一覧 */
function loadProjects() {
  try {
    const raw = localStorage.getItem('simple_kokuban_projects_v1');
    if (raw) {
      projects = JSON.parse(raw);
    } else {
      const now = Date.now();
      projects = [{
        id: 'proj_' + now,
        name: 'サンプル工事（〇〇現場）',
        createdAt: now,
        updatedAt: now,
        photoCount: 0,
        board: {
          templateId: 'green_std',
          color: 'green',
          work: '現況確認',
          place: 'No.1',
          memo: '遠景',
          date: todayStr(),
          company: '',
          width: 235
        }
      }];
      ensureProjectCustomRows(projects[0]);
      saveProjects();
    }
    const savedSort = localStorage.getItem('simple_kokuban_sort_v1');
    if (savedSort) {
      sortMode = savedSort;
      document.getElementById('sort-select').value = sortMode;
    }
  } catch (e) { console.error(e); }
}

function saveProjects() {
  localStorage.setItem('simple_kokuban_projects_v1', JSON.stringify(projects));
}

function changeSort(mode) {
  sortMode = mode;
  localStorage.setItem('simple_kokuban_sort_v1', mode);
  renderProjectList();
}

function renderProjectList() {
  const sorted = [...projects];
  if (sortMode === 'updated') {
    sorted.sort((a, b) => b.updatedAt - a.updatedAt);
  } else if (sortMode === 'created') {
    sorted.sort((a, b) => b.createdAt - a.createdAt);
  } else if (sortMode === 'name') {
    sorted.sort((a, b) => a.name.localeCompare(b.name, 'ja'));
  }

  const container = document.getElementById('project-list');
  if (sorted.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        工事がまだ登録されていません。<br>
        右下の「＋ 新しい工事」ボタンから追加してください。
      </div>
    `;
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

function closeModal(id) {
  document.getElementById(id).style.display = 'none';
}

function createProject() {
  const input = document.getElementById('new-project-name');
  const name = input.value.trim();
  if (!name) {
    toast('工事名を入力してください');
    return;
  }
  const now = Date.now();
  const newProj = {
    id: 'proj_' + now,
    name,
    createdAt: now,
    updatedAt: now,
    photoCount: 0,
    board: {
      templateId: 'green_std',
      color: 'green',
      work: '現況確認',
      place: 'No.1',
      memo: '遠景',
      date: todayStr(),
      company: '',
      width: 235
    }
  };
  ensureProjectCustomRows(newProj);
  projects.push(newProj);
  saveProjects();
  closeModal('new-project-modal');
  openProject(newProj.id);
}

async function deleteProject(id) {
  const target = projects.find(p => p.id === id);
  if (!target) return;
  if (!confirm(`「${target.name}」と保存された写真を削除しますか？`)) return;
  projects = projects.filter(p => p.id !== id);
  saveProjects();
  await deletePhotosByProjectDB(id);
  renderProjectList();
  toast('工事を削除しました');
}

/* 画面2：黒板確認・編集 */
function getActiveProject() {
  return projects.find(p => p.id === activeProjectId);
}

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
  const wrap = document.getElementById('custom-rows-editor');

  wrap.innerHTML = rows.map((row, idx) => {
    const valHistory = historyData.valuesByLabel[(row.label || '').trim()] || [];
    const historyHtml = valHistory.length > 0 ? `
      <div class="row-history-wrap">
        <span class="history-label">🕒 最近の入力:</span>
        ${valHistory.map(v => `
          <button type="button" class="history-chip" onclick="applyHistoryValue(${idx}, '${escapeHtml(v).replace(/'/g, "\\'")}')">${escapeHtml(v)}</button>
        `).join('')}
      </div>
    ` : '';

    return `
      <div class="row-editor-item">
        <div class="row-editor-head">
          <span class="row-order-num">${idx + 1}</span>
          <input type="text" class="row-label-input" value="${escapeHtml(row.label)}" placeholder="項目名" oninput="updateRowLabel(${idx}, this.value)" onblur="commitRowLabelHistory(${idx})">
          <button type="button" class="row-ctrl-btn" title="上へ" ${idx === 0 ? 'disabled' : ''} onclick="moveRow(${idx}, -1)">↑</button>
          <button type="button" class="row-ctrl-btn" title="下へ" ${idx === rows.length - 1 ? 'disabled' : ''} onclick="moveRow(${idx}, 1)">↓</button>
          <button type="button" class="row-ctrl-btn del" title="削除" onclick="removeRow(${idx})">✕</button>
        </div>
        <input type="text" class="row-val-input" value="${escapeHtml(row.value)}" placeholder="${escapeHtml(row.label)} の内容を入力..." oninput="updateRowValue(${idx}, this.value)" onblur="commitRowValueHistory(${idx})">
        ${historyHtml}
      </div>
    `;
  }).join('');
}

function updateRowLabel(idx, val) {
  const p = getActiveProject();
  if (!p || !p.board.customRows[idx]) return;
  p.board.customRows[idx].label = val;
  touchProjectUpdated();
  syncBlackboardPreview();
}

function commitRowLabelHistory(idx) {
  const p = getActiveProject();
  if (!p || !p.board.customRows[idx]) return;
  recordLabelHistory(p.board.customRows[idx].label);
  renderRecentLabels();
}

function updateRowValue(idx, val) {
  const p = getActiveProject();
  if (!p || !p.board.customRows[idx]) return;
  p.board.customRows[idx].value = val;
  if (p.board.customRows[idx].key === 'project') p.name = val;
  touchProjectUpdated();
  syncBlackboardPreview();
}

function commitRowValueHistory(idx) {
  const p = getActiveProject();
  if (!p || !p.board.customRows[idx]) return;
  const row = p.board.customRows[idx];
  recordValueHistory(row.label, row.value);
  renderCustomRowsEditor();
}

function applyHistoryValue(idx, val) {
  const p = getActiveProject();
  if (!p || !p.board.customRows[idx]) return;
  const row = p.board.customRows[idx];
  row.value = val;
  if (row.key === 'project') p.name = val;
  recordValueHistory(row.label, val);
  touchProjectUpdated();
  renderCustomRowsEditor();
  syncBlackboardPreview();
}

function moveRow(idx, dir) {
  const p = getActiveProject();
  if (!p) return;
  const rows = p.board.customRows;
  const target = idx + dir;
  if (target < 0 || target >= rows.length) return;
  const temp = rows[idx];
  rows[idx] = rows[target];
  rows[target] = temp;
  touchProjectUpdated();
  renderCustomRowsEditor();
  syncBlackboardPreview();
}

function removeRow(idx) {
  const p = getActiveProject();
  if (!p) return;
  if (p.board.customRows.length <= 1) {
    toast('最低1行は必要です');
    return;
  }
  p.board.customRows.splice(idx, 1);
  touchProjectUpdated();
  renderCustomRowsEditor();
  syncBlackboardPreview();
}

function addCustomRowFromInput() {
  const input = document.getElementById('new-row-label');
  const label = input.value.trim();
  if (!label) {
    toast('追加する項目名を入力してください');
    return;
  }
  quickAddRow(label);
  input.value = '';
}

function quickAddRow(label) {
  const p = getActiveProject();
  if (!p) return;
  const defaultValue = label.includes('日') ? todayStr() : '';
  p.board.customRows.push({
    id: 'row_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
    key: 'custom',
    label,
    value: defaultValue
  });
  recordLabelHistory(label);
  touchProjectUpdated();
  renderCustomRowsEditor();
  renderRecentLabels();
  syncBlackboardPreview();
  toast(`「${label}」を追加しました`);
}

function changeBoardColor(colorKey) {
  const p = getActiveProject();
  if (!p) return;
  p.board.color = colorKey;
  touchProjectUpdated();
  syncBlackboardPreview();
  const theme = COLOR_THEMES[colorKey];
  if (theme) toast(`背景色を「${theme.label}」に変更しました`);
}

function applyCamBoardSize(widthPx) {
  const camBoard = document.getElementById('cam-board');
  camBoard.style.width = widthPx + 'px';
  const fontSize = Math.max(8, Math.min(20, Math.round(widthPx * 0.047)));
  camBoard.style.fontSize = fontSize + 'px';
}

function syncBlackboardPreview() {
  const p = getActiveProject();
  if (!p) return;
  ensureProjectCustomRows(p);
  const { tpl, colorKey, theme, bgAlpha } = getEffectiveStyle(p);
  const bgColor = hexToRgba(theme.bg, bgAlpha);
  const rows = p.board.customRows;

  document.getElementById('current-tpl-label').textContent = `種類: ${tpl.name}（${rows.length}行）`;

  document.querySelectorAll('.color-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.color === colorKey);
  });

  const prevBox = document.getElementById('preview-board-box');
  prevBox.style.background = bgColor;
  prevBox.style.border = `4px solid ${theme.border}`;
  prevBox.style.color = theme.textColor;

  document.getElementById('preview-board-table').innerHTML = rows.map(r => `
    <tr>
      <td class="lbl" style="border:1px solid ${theme.line}; background:${theme.lblBg}; color:${theme.lblColor};">
        ${escapeHtml(r.label || ' ')}
      </td>
      <td class="val" style="border:1px solid ${theme.line}; color:${theme.textColor};">
        ${escapeHtml(r.value || ' ')}
      </td>
    </tr>
  `).join('');

  const camBoard = document.getElementById('cam-board');
  camBoard.style.background = bgColor;
  camBoard.style.border = `3px solid ${theme.border}`;
  camBoard.style.color = theme.textColor;
  applyCamBoardSize(p.board.width || 235);

  document.getElementById('cam-board-table').innerHTML = rows.map(r => `
    <tr>
      <td class="lbl" style="border:1px solid ${theme.line}; background:${theme.lblBg}; color:${theme.lblColor};">
        ${escapeHtml(r.label || ' ')}
      </td>
      <td style="border:1px solid ${theme.line}; color:${theme.textColor}; font-weight:700;">
        ${escapeHtml(r.value || ' ')}
      </td>
    </tr>
  `).join('');
}

function openTemplateSheet() {
  const p = getActiveProject();
  if (!p) return;
  const currentId = p.board.templateId || 'green_std';
  const grid = document.getElementById('template-grid');

  grid.innerHTML = BOARD_TEMPLATES.map(tpl => {
    const isSelected = tpl.id === currentId;
    const theme = COLOR_THEMES[tpl.defaultColor] || COLOR_THEMES.green;
    const miniRows = tpl.rows.slice(0, 3).map(r =>
      `<div class="tpl-mini-row"><span>${escapeHtml(r.label)}</span><span>〇〇</span></div>`
    ).join('');

    return `
      <div class="tpl-card ${isSelected ? 'active' : ''}" onclick="selectTemplate('${tpl.id}')">
        <div class="tpl-mini-board" style="background:${hexToRgba(theme.bg, tpl.bgAlpha)}; border:2px solid ${theme.border}; color:${theme.textColor};">
          ${miniRows}
        </div>
        <div class="tpl-name">${isSelected ? '✅ ' : ''}${escapeHtml(tpl.name)}</div>
        <div class="tpl-desc">${escapeHtml(tpl.desc)}</div>
      </div>
    `;
  }).join('');

  document.getElementById('template-sheet').style.display = 'flex';
}

function selectTemplate(tplId) {
  const p = getActiveProject();
  if (!p) return;
  const tpl = getTemplateById(tplId);
  p.board.templateId = tplId;
  if (tpl.defaultColor) p.board.color = tpl.defaultColor;
  p.board.customRows = buildRowsFromTemplate(p, tpl);
  touchProjectUpdated();
  renderCustomRowsEditor();
  syncBlackboardPreview();
  closeSheet('template-sheet');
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
  if (p && p.board.customRows) {
    p.board.customRows.forEach(r => {
      recordLabelHistory(r.label);
      recordValueHistory(r.label, r.value);
    });
  }
  syncBlackboardPreview();
  document.getElementById('board-screen').style.display = 'none';
  document.getElementById('ledger-screen').style.display = 'none';
  document.getElementById('camera-screen').style.display = 'flex';
  await startCamera();
}

function backToBoardEdit() {
  stopCamera();
  renderCustomRowsEditor();
  renderRecentLabels();
  document.getElementById('camera-screen').style.display = 'none';
  document.getElementById('ledger-screen').style.display = 'none';
  document.getElementById('board-screen').style.display = 'flex';
}

function stopCamera() {
  if (stream) {
    stream.getTracks().forEach(t => t.stop());
    stream = null;
  }
}

async function startCamera() {
  stopCamera();
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode, width: { ideal: 1920 }, height: { ideal: 1080 } },
      audio: false
    });
    document.getElementById('video').srcObject = stream;
  } catch (e) {
    alert('カメラを起動できませんでした。ブラウザのカメラ許可設定をご確認ください。');
  }
}

function flipCamera() {
  facingMode = facingMode === 'environment' ? 'user' : 'environment';
  startCamera();
}

/* 黒板の移動＆サイズ変更 */
(function setupMoveAndResize() {
  const board = document.getElementById('cam-board');
  const handle = document.getElementById('resize-handle');
  const vp = document.getElementById('viewport');

  let mode = null;
  let startX = 0, startY = 0;
  let origLeft = 0, origTop = 0, origWidth = 235;
  let pinchStartDist = 0, pinchStartWidth = 235;

  function getTouchDist(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  function clampWidth(w) {
    const vpWidth = vp.getBoundingClientRect().width || window.innerWidth;
    return Math.round(Math.max(135, Math.min(Math.max(240, vpWidth - 20), w)));
  }

  function saveWidthToProject(w) {
    const p = getActiveProject();
    if (p) {
      p.board.width = w;
      saveProjects();
    }
  }

  function keepInsideViewport() {
    const v = vp.getBoundingClientRect();
    const b = board.getBoundingClientRect();
    let curL = parseFloat(board.style.left) || (b.left - v.left);
    let curT = parseFloat(board.style.top) || (b.top - v.top);
    curL = Math.max(4, Math.min(v.width - b.width - 4, curL));
    curT = Math.max(4, Math.min(v.height - b.height - 4, curT));
    board.style.left = curL + 'px';
    board.style.top = curT + 'px';
  }

  handle.addEventListener('touchstart', (e) => {
    e.stopPropagation();
    mode = 'resize';
    startX = e.touches[0].clientX;
    origWidth = board.getBoundingClientRect().width;
  }, { passive: true });

  handle.addEventListener('mousedown', (e) => {
    e.stopPropagation();
    mode = 'resize';
    startX = e.clientX;
    origWidth = board.getBoundingClientRect().width;
  });

  board.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      mode = 'pinch';
      pinchStartDist = getTouchDist(e.touches[0], e.touches[1]);
      pinchStartWidth = board.getBoundingClientRect().width;
    } else if (e.touches.length === 1 && mode !== 'resize') {
      mode = 'drag';
      const b = board.getBoundingClientRect();
      const v = vp.getBoundingClientRect();
      origLeft = b.left - v.left;
      origTop = b.top - v.top;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!mode) return;
    if (mode === 'pinch' && e.touches.length === 2) {
      const dist = getTouchDist(e.touches[0], e.touches[1]);
      if (pinchStartDist > 0) {
        applyCamBoardSize(clampWidth(pinchStartWidth * (dist / pinchStartDist)));
        keepInsideViewport();
      }
    } else if (mode === 'resize' && e.touches.length === 1) {
      applyCamBoardSize(clampWidth(origWidth + (e.touches[0].clientX - startX)));
      keepInsideViewport();
    } else if (mode === 'drag' && e.touches.length === 1) {
      const b = board.getBoundingClientRect();
      const v = vp.getBoundingClientRect();
      board.style.left = Math.max(4, Math.min(v.width - b.width - 4, origLeft + (e.touches[0].clientX - startX))) + 'px';
      board.style.top = Math.max(4, Math.min(v.height - b.height - 4, origTop + (e.touches[0].clientY - startY))) + 'px';
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    if (mode === 'pinch' || mode === 'resize') {
      saveWidthToProject(Math.round(board.getBoundingClientRect().width));
    }
    mode = null;
  });

  board.addEventListener('mousedown', (e) => {
    if (e.target === handle) return;
    mode = 'drag';
    const b = board.getBoundingClientRect();
    const v = vp.getBoundingClientRect();
    origLeft = b.left - v.left;
    origTop = b.top - v.top;
    startX = e.clientX;
    startY = e.clientY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!mode) return;
    if (mode === 'resize') {
      applyCamBoardSize(clampWidth(origWidth + (e.clientX - startX)));
      keepInsideViewport();
    } else if (mode === 'drag') {
      const b = board.getBoundingClientRect();
      const v = vp.getBoundingClientRect();
      board.style.left = Math.max(4, Math.min(v.width - b.width - 4, origLeft + (e.clientX - startX))) + 'px';
      board.style.top = Math.max(4, Math.min(v.height - b.height - 4, origTop + (e.clientY - startY))) + 'px';
    }
  });

  window.addEventListener('mouseup', () => {
    if (mode === 'resize') {
      saveWidthToProject(Math.round(board.getBoundingClientRect().width));
    }
    mode = null;
  });
})();

/* 撮影＆保存 */
async function takePhoto() {
  const video = document.getElementById('video');
  const p = getActiveProject();
  if (!video.videoWidth || !p) return;

  const flash = document.getElementById('flash');
  flash.style.opacity = '0.85';
  setTimeout(() => flash.style.opacity = '0', 120);

  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  drawBoardOnCanvas(ctx, canvas.width, canvas.height, p);

  const url = canvas.toDataURL('image/jpeg', 0.9);
  const filename = `${todayStr().replace(/\//g, '')}_${currentPhotos.length + 1}.jpg`;
  const rowsSnapshot = (p.board.customRows || []).map(r => ({ label: r.label, value: r.value }));
  const photoObj = {
    id: 'photo_' + Date.now(),
    projectId: p.id,
    url,
    filename,
    rows: rowsSnapshot,
    createdAt: Date.now()
  };

  await savePhotoDB(photoObj);
  currentPhotos.unshift(photoObj);
  touchProjectUpdated();
  updatePhotoCountUI();
  toast('📸 撮影・保存しました');
}

function drawBoardOnCanvas(ctx, cw, ch, p) {
  const vp = document.getElementById('viewport').getBoundingClientRect();
  const b = document.getElementById('cam-board').getBoundingClientRect();
  const { theme, bgAlpha } = getEffectiveStyle(p);
  const rows = p.board.customRows || [];

  const bx = ((b.left - vp.left) / vp.width) * cw;
  const by = ((b.top - vp.top) / vp.height) * ch;
  const bw = (b.width / vp.width) * cw;
  const bh = (b.height / vp.height) * ch;

  ctx.save();
  ctx.fillStyle = hexToRgba(theme.bg, bgAlpha);
  ctx.fillRect(bx, by, bw, bh);
  ctx.lineWidth = Math.max(4, bw * 0.015);
  ctx.strokeStyle = theme.border;
  ctx.strokeRect(bx, by, bw, bh);

  if (rows.length > 0) {
    const rh = bh / rows.length;
    const lw = bw * 0.28;
    const fs = Math.max(12, Math.floor(rh * 0.44));
    ctx.font = `bold ${fs}px sans-serif`;
    ctx.textBaseline = 'middle';

    rows.forEach((r, i) => {
      const y = by + i * rh;

      ctx.fillStyle = theme.lblBg;
      ctx.fillRect(bx, y, lw, rh);

      ctx.strokeStyle = theme.line;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, y, bw, rh);
      ctx.beginPath();
      ctx.moveTo(bx + lw, y);
      ctx.lineTo(bx + lw, y + rh);
      ctx.stroke();

      ctx.fillStyle = theme.lblColor;
      ctx.fillText(r.label || '', bx + 8, y + rh / 2, lw - 12);

      ctx.fillStyle = theme.textColor;
      ctx.fillText(r.value || '', bx + lw + 8, y + rh / 2, bw - lw - 14);
    });
  }
  ctx.restore();
}

/* 画面4：A4写真台帳プレビュー・印刷 */
function openLedgerScreen() {
  const p = getActiveProject();
  if (!p) return;
  if (currentPhotos.length === 0) {
    toast('台帳に載せる写真がまだありません');
    return;
  }

  lastScreenBeforeLedger = document.getElementById('camera-screen').style.display === 'flex' ? 'camera' : 'board';
  stopCamera();

  const orderedPhotos = [...currentPhotos].sort((a, b) => a.createdAt - b.createdAt);
  const perPage = 3;
  const totalPages = Math.ceil(orderedPhotos.length / perPage);
  const container = document.getElementById('ledger-pages-container');

  let pagesHtml = '';
  for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
    const slice = orderedPhotos.slice(pageIdx * perPage, (pageIdx + 1) * perPage);
    const rowsHtml = slice.map((photo, localIdx) => {
      const no = pageIdx * perPage + localIdx + 1;
      const metaRows = (photo.rows && photo.rows.length > 0)
        ? photo.rows
        : (p.board.customRows || []).map(r => ({ label: r.label, value: r.value }));

      return `
        <div class="ledger-row">
          <div class="ledger-photo-cell">
            <img src="${photo.url}" alt="写真${no}">
          </div>
          <div class="ledger-info-cell">
            <table class="ledger-info-table">
              <tr>
                <th>写真番号</th>
                <td>No.${no}</td>
              </tr>
              ${metaRows.map(mr => `
                <tr>
                  <th>${escapeHtml(mr.label || '項目')}</th>
                  <td>${escapeHtml(mr.value || '')}</td>
                </tr>
              `).join('')}
              <tr>
                <th>撮影日時</th>
                <td>${formatDateTime(photo.createdAt)}</td>
              </tr>
            </table>
          </div>
        </div>
      `;
    }).join('');

    pagesHtml += `
      <div class="a4-page">
        <div class="a4-header">
          <div>
            <div class="a4-title">写真台帳</div>
            <div class="a4-project-name">工事・業務名：${escapeHtml(p.name)}</div>
          </div>
          <div class="a4-page-meta">
            作成日：${todayStr()}<br>
            ページ：${pageIdx + 1} / ${totalPages}
          </div>
        </div>
        ${rowsHtml}
      </div>
    `;
  }

  container.innerHTML = pagesHtml;

  document.getElementById('list-screen').style.display = 'none';
  document.getElementById('board-screen').style.display = 'none';
  document.getElementById('camera-screen').style.display = 'none';
  document.getElementById('ledger-screen').style.display = 'flex';
  window.scrollTo(0, 0);
}

function closeLedgerScreen() {
  document.getElementById('ledger-screen').style.display = 'none';
  if (lastScreenBeforeLedger === 'camera') {
    goToCamera();
  } else {
    document.getElementById('board-screen').style.display = 'flex';
  }
}

function updatePhotoCountUI() {
  document.getElementById('board-photo-count-btn').textContent = `写真 ${currentPhotos.length}`;
  const btn = document.getElementById('thumb-btn');
  if (currentPhotos.length === 0) {
    btn.innerHTML = '<span>写真 0</span>';
  } else {
    btn.innerHTML = `<img src="${currentPhotos[0].url}"><span class="thumb-badge">${currentPhotos.length}</span>`;
  }
}

function openGallerySheet() {
  document.getElementById('gallery-title').textContent = `📷 この工事の写真 (${currentPhotos.length}枚)`;
  const grid = document.getElementById('gallery-grid');
  if (currentPhotos.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:30px; color:#94a3b8;">まだ写真がありません</div>';
  } else {
    grid.innerHTML = currentPhotos.map((p, i) => `
      <div class="g-card">
        <img src="${p.url}">
        <div class="g-actions">
          <button onclick="saveOne(${i})">⬇️ 保存</button>
          <button style="color:#f87171;" onclick="delOne(${i})">削除</button>
        </div>
      </div>
    `).join('');
  }
  document.getElementById('gallery-sheet').style.display = 'flex';
}

function closeSheet(id) {
  document.getElementById(id).style.display = 'none';
}

function saveOne(idx) {
  const p = currentPhotos[idx];
  const a = document.createElement('a');
  a.href = p.url;
  a.download = p.filename;
  a.click();
}

function downloadAllPhotos() {
  if (!currentPhotos.length) return;
  currentPhotos.forEach((p, i) => {
    setTimeout(() => {
      const a = document.createElement('a');
      a.href = p.url;
      a.download = p.filename;
      a.click();
    }, i * 350);
  });
  toast(`${currentPhotos.length}枚を順次保存します`);
}

async function delOne(idx) {
  const target = currentPhotos[idx];
  await deletePhotoDB(target.id);
  currentPhotos.splice(idx, 1);
  touchProjectUpdated();
  updatePhotoCountUI();
  openGallerySheet();
}

/* 初期化 */
(async function init() {
  loadHistory();
  await initDB();
  loadProjects();
  renderProjectList();
})();
