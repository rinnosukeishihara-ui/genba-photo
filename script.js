<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>シンプル現場黒板</title>
  <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="現場黒板">
  <meta name="theme-color" content="#090d16">
  <link rel="stylesheet" href="style.css?v=37">
  <style>
    /* 読み込み直後やキャッシュ時でも他画面が一瞬も出ないようにする安全設定 */
    #board-screen,
    #camera-screen,
    #new-project-modal,
    #template-sheet,
    #gallery-sheet,
    #photo-viewer,
    #capture-confirm-overlay {
      display: none;
    }
  </style>
</head>
<body>

<div id="flash"></div>
<div id="toast"></div>

<!-- 画面1：工事一覧 -->
<div id="list-screen">
  <div class="app-header">
    <div class="header-title">📋 工事一覧</div>
    <select class="sort-select" id="sort-select" onchange="changeSort(this.value)">
      <option value="updated">並べ替え: 更新順</option>
      <option value="created">並べ替え: 登録時間順</option>
      <option value="name">並べ替え: 工事の名前順</option>
    </select>
  </div>
  <div class="project-list" id="project-list"></div>
  <button class="fab-add" onclick="openNewProjectModal()">＋ 新しい工事</button>
</div>

<!-- 新しい工事追加モーダル -->
<div class="modal-backdrop" id="new-project-modal" onclick="closeModal('new-project-modal')">
  <div class="modal-card" onclick="event.stopPropagation()">
    <div class="sheet-head">
      <strong style="font-size:16px;">＋ 新しい工事を追加</strong>
      <button class="pill-btn" onclick="closeModal('new-project-modal')">✕</button>
    </div>
    <div class="field">
      <label>工事名（案件名）</label>
      <input type="text" id="new-project-name" placeholder="例: 〇〇邸 外構工事 / 〇〇地区測量">
    </div>
    <button class="pill-btn accent" style="width:100%; padding:12px; font-size:14px;" onclick="createProject()">追加して黒板を開く</button>
  </div>
</div>

<!-- 画面2：黒板編集 -->
<div id="board-screen">
  <div class="app-header">
    <button class="pill-btn" onclick="goToList()">← 一覧</button>
    <div class="header-title">📝 黒板の編集</div>
    <button class="pill-btn" onclick="openGallerySheet()" id="board-photo-count-btn">写真 0</button>
  </div>

  <div class="board-container">
    <div class="template-bar">
      <div class="current-tpl-badge" id="current-tpl-label">種類: 1. 標準グリーン（定番）</div>
      <button class="btn-change-board" onclick="openTemplateSheet()">🎨 黒板変更</button>
    </div>

    <div class="color-bar">
      <span class="color-bar-label">背景色</span>
      <div class="color-options">
        <button type="button" class="color-btn" data-color="green" onclick="changeBoardColor('green')"><span class="color-dot" style="background:#14432a;"></span>緑</button>
        <button type="button" class="color-btn" data-color="white" onclick="changeBoardColor('white')"><span class="color-dot" style="background:#ffffff;"></span>白</button>
        <button type="button" class="color-btn" data-color="black" onclick="changeBoardColor('black')"><span class="color-dot" style="background:#111827;"></span>黒</button>
        <button type="button" class="color-btn" data-color="yellow" onclick="changeBoardColor('yellow')"><span class="color-dot" style="background:#facc15;"></span>黄色</button>
      </div>
    </div>

    <div class="blackboard-box" id="preview-board-box">
      <table id="preview-board-table"></table>
    </div>

    <div class="edit-card">
      <div class="edit-section-title"><span>✏️ 黒板の項目・順番を編集（横線自動）</span></div>
      <div id="custom-rows-editor"></div>

      <div class="add-row-box">
        <div class="add-row-title">＋ 新しい項目を黒板に追加</div>
        <div class="add-row-input-wrap">
          <input type="text" id="new-row-label" placeholder="例: 天候、立会者、設計値、実測値...">
          <button type="button" class="btn-add-row" onclick="addCustomRowFromInput()">＋ 追加</button>
        </div>
        <div class="chips">
          <button type="button" class="chip featured" onclick="quickAddRow('業務名')">＋ 業務名</button>
          <button type="button" class="chip featured" onclick="quickAddRow('工事名')">＋ 工事名</button>
          <button type="button" class="chip featured" onclick="quickAddRow('遠景')">＋ 遠景</button>
          <button type="button" class="chip featured" onclick="quickAddRow('近景')">＋ 近景</button>
          <button type="button" class="chip" onclick="quickAddRow('工種')">＋ 工種</button>
          <button type="button" class="chip" onclick="quickAddRow('測点')">＋ 測点</button>
          <button type="button" class="chip" onclick="quickAddRow('撮影区分')">＋ 撮影区分</button>
          <button type="button" class="chip" onclick="quickAddRow('天候')">＋ 天候</button>
          <button type="button" class="chip" onclick="quickAddRow('立会者')">＋ 立会者</button>
          <button type="button" class="chip" onclick="quickAddRow('設計値')">＋ 設計値</button>
          <button type="button" class="chip" onclick="quickAddRow('実測値')">＋ 実測値</button>
          <button type="button" class="chip" onclick="quickAddRow('備考')">＋ 備考</button>
          <button type="button" class="chip" onclick="quickAddRow('撮影日')">＋ 撮影日</button>
          <button type="button" class="chip" onclick="quickAddRow('施工者')">＋ 施工者</button>
        </div>
        <div id="recent-labels-area" style="display:none;">
          <div class="add-row-sub-title">🕒 最近使った項目</div>
          <div class="chips" id="recent-labels-chips"></div>
        </div>
      </div>
    </div>
  </div>

  <div class="bottom-action-bar">
    <button class="btn-primary-full" onclick="goToCamera()">📷 この黒板でカメラ撮影へ</button>
  </div>
</div>

<!-- テンプレート選択シート -->
<div class="sheet" id="template-sheet" onclick="closeSheet('template-sheet')">
  <div class="sheet-body" onclick="event.stopPropagation()">
    <div class="sheet-head">
      <strong style="font-size:16px;">🎨 黒板テンプレートを選択（全10種）</strong>
      <button class="pill-btn" onclick="closeSheet('template-sheet')">閉じる</button>
    </div>
    <div class="tpl-grid" id="template-grid"></div>
  </div>
</div>

<!-- 画面3：カメラ撮影画面 -->
<div id="camera-screen">
  <div class="app-header">
    <button class="pill-btn" onclick="backToBoardEdit()">← 編集</button>
    <div style="display:flex; gap:5px; align-items:center;">
      <button type="button" class="pill-btn orient-btn" id="orient-btn" onclick="cycleOrientationLock()">🔄 自動</button>
      <button type="button" class="pill-btn" onclick="flipCamera()">反転</button>
    </div>
  </div>

  <div class="viewport" id="viewport">
    <video id="video" autoplay playsinline muted></video>

    <div id="cam-board">
      <table id="cam-board-table"></table>
      <div class="resize-handle" data-corner="nw">↖</div>
      <div class="resize-handle" data-corner="ne">↗</div>
      <div class="resize-handle" data-corner="sw">↙</div>
      <div class="resize-handle" data-corner="se">↘</div>
    </div>

    <!-- ズームバー -->
    <div class="zoom-bar" id="zoom-bar">
      <button type="button" class="zoom-btn active" data-zoom="1" onclick="setZoom(1)">1x</button>
      <button type="button" class="zoom-btn" data-zoom="2" onclick="setZoom(2)">2x</button>
      <button type="button" class="zoom-btn" data-zoom="3" onclick="setZoom(3)">3x</button>
    </div>

    <div id="capture-confirm-overlay">
      <img id="confirm-preview-img" src="" alt="撮影確認">
      <div class="confirm-bar">
        <button type="button" class="confirm-btn retake" onclick="retakePhoto()">🔄 再撮影</button>
        <button type="button" class="confirm-btn save" onclick="confirmSavePhoto()">✅ 保存</button>
      </div>
    </div>
  </div>

  <div class="cam-bottom-bar" id="cam-bottom-bar">
    <div class="thumb-btn" onclick="openGallerySheet()" id="thumb-btn"><span>写真 0</span></div>
    <button class="shutter" onclick="takePhoto()" aria-label="シャッター"></button>
    <button class="pill-btn accent" onclick="backToBoardEdit()">✏️ 文字</button>
  </div>
</div>

<!-- 撮影済み一覧シート -->
<div class="sheet" id="gallery-sheet" onclick="closeSheet('gallery-sheet')">
  <div class="sheet-body" onclick="event.stopPropagation()">
    <div class="sheet-head">
      <strong id="gallery-title">📷 この工事の写真 (0枚)</strong>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button class="pill-btn accent" onclick="smartSaveAll()">📥 すべて保存</button>
        <button class="pill-btn" onclick="closeSheet('gallery-sheet')">閉じる</button>
      </div>
    </div>
    <div class="gallery-grid" id="gallery-grid"></div>
  </div>
</div>

<!-- 写真拡大プレビュー -->
<div id="photo-viewer" onclick="closePhotoViewer()">
  <button type="button" class="viewer-close" onclick="closePhotoViewer()">✕ 閉じる</button>
  <img id="viewer-img" src="" alt="拡大写真" onclick="event.stopPropagation()">
</div>

<script src="script.js?v=37"></script>
</body>
</html>
