const cameraInput = document.getElementById('cameraInput');
const captureBtn = document.getElementById('captureBtn');
const shareBtn = document.getElementById('shareBtn');
const previewGrid = document.getElementById('previewGrid');

// 撮った写真を一時保存する配列
let capturedPhotos = [];

// 「写真を撮る」ボタンでカメラを起動
captureBtn.addEventListener('click', () => {
  cameraInput.click();
});

// 撮影されたときの処理
cameraInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    const now = new Date();
    const fileName = `genba_${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}.jpg`;

    capturedPhotos.push({ dataUrl, fileName });
    renderPreviews();
  };
  reader.readAsDataURL(file);

  // 同じファイル名でも連続撮影できるようにリセット
  cameraInput.value = '';
});

// プレビュー表示の更新
function renderPreviews() {
  previewGrid.innerHTML = '';
  capturedPhotos.forEach((photo) => {
    const div = document.createElement('div');
    div.className = 'preview-item';
    const img = document.createElement('img');
    img.src = photo.dataUrl;
    div.appendChild(img);
    previewGrid.appendChild(div);
  });

  shareBtn.textContent = `OneDriveへまとめて送る (${capturedPhotos.length}枚)`;
  shareBtn.disabled = capturedPhotos.length === 0;
}

// 「OneDriveへまとめて送る」ボタン
shareBtn.addEventListener('click', async () => {
  if (capturedPhotos.length === 0) return;

  try {
    const files = await Promise.all(
      capturedPhotos.map(async (photo) => {
        const res = await fetch(photo.dataUrl);
        const blob = await res.blob();
        return new File([blob], photo.fileName, { type: 'image/jpeg' });
      })
    );

    if (navigator.canShare && navigator.canShare({ files })) {
      await navigator.share({
        files: files,
        title: '現場写真'
      });
    } else {
      alert('この端末・ブラウザは複数ファイルの直接共有に対応していません。');
    }
  } catch (err) {
    if (err.name !== 'AbortError') {
      console.error('共有エラー:', err);
      alert('共有中にエラーが発生しました。');
    }
  }
});
