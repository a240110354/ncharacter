/* Legacy preview — Stage 3 (Image): real portrait generation, lock, and PNG exports.
   Depends on assets/app.js (window.NCLegacyPreview state). No sample/placeholder
   images are ever substituted for real generation results. */

(function () {
  'use strict';

  var GEN_URL = '/api/generate';
  var MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

  var els = {};
  var currentPortrait = null;   // data URL of the real generated/uploaded portrait

  /* ---------- helpers ---------- */

  function app() { return window.NCLegacyPreview; }

  function setStatus(message, isError) {
    if (!els.status) return;
    els.status.textContent = message || '';
    els.status.classList.toggle('hint-error', !!isError);
  }

  function dataUrlToBlob(dataUrl) {
    var parts = dataUrl.split(',');
    var mime = (parts[0].match(/data:([^;]+)/) || [])[1] || 'image/png';
    var bin = atob(parts[1]);
    var buf = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    return new Blob([buf], { type: mime });
  }

  function triggerDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function profilePrompt() {
    var text = app() ? app().getProfileText() : '';
    return 'Character portrait illustration. ' +
      'Faithfully match every stated field; omit fields marked "not stated".\n' + text;
  }

  function refreshButtons() {
    var hasImage = !!currentPortrait;
    els.downloadPortrait.disabled = !hasImage;
    els.downloadCard.disabled = !hasImage;
    els.generate.disabled = els.generate.dataset.busy === '1';
    var locked = isLocked();
    els.generate.textContent = locked ? 'Standard image locked — unlock to regenerate' : 'Generate portrait';
  }

  /* ---------- state (portrait + lock) ---------- */

  function persist() {
    var s = app() && app().getState();
    if (!s) return;
    s.portraitRef = currentPortrait;
    s.lockFlags = s.lockFlags || {};
    s.lockFlags.standard = isLocked();
    /* app.js saves on its own interactions; force a save by touching nothing else. */
    try { localStorage.setItem('nc-legacy-preview-v1', JSON.stringify(s)); } catch (e) { /* full/unavailable */ }
  }

  function isLocked() {
    var s = app() && app().getState();
    return !!(s && s.lockFlags && s.lockFlags.standard && s.portraitRef);
  }

  /* ---------- generation ---------- */

  function onGenerate() {
    if (isLocked()) {
      setStatus('The standard character image is locked. Unlock it (Lock button) before regenerating so your edits can affect the output.', true);
      return;
    }
    if (!app() || !app().getProfileText()) {
      setStatus('No profile available. Extract and edit a profile in Stage 2 first.', true);
      return;
    }
    els.generate.dataset.busy = '1';
    els.generate.disabled = true;
    setStatus('Generating portrait from your profile…', false);

    fetch(GEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: profilePrompt() })
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (body) {
        return { status: res.status, body: body };
      });
    }).then(function (r) {
      els.generate.dataset.busy = '';
      if (r.status === 200 && r.body && r.body.image && /^data:image\//.test(r.body.image)) {
        currentPortrait = r.body.image;
        renderPortrait();
        persist();
        refreshButtons();
        setStatus('Portrait generated from your current profile. Edits to the profile change the next generation while unlocked.', false);
      } else if (r.status === 429 || (r.body && r.body.error === 'quota_exhausted')) {
        setStatus('Generation quota used up. You can still edit the profile manually, upload an image, and export the character card.', true);
      } else {
        setStatus('Portrait generation failed. Please try again; manual upload and export remain available.', true);
      }
    }).catch(function () {
      els.generate.dataset.busy = '';
      setStatus('Portrait generation failed (network error). Please try again; manual upload and export remain available.', true);
    }).then(refreshButtons);
  }

  /* ---------- render ---------- */

  function renderPortrait() {
    if (!currentPortrait) {
      els.area.innerHTML = '<p class="hint">No portrait yet. Generate one from your profile or upload an image.</p>';
      return;
    }
    els.area.innerHTML = '';
    var img = document.createElement('img');
    img.src = currentPortrait;
    img.alt = 'Generated character portrait';
    img.className = 'portrait-image';
    els.area.appendChild(img);
    var lockBtn = document.createElement('button');
    lockBtn.type = 'button';
    lockBtn.className = 'btn';
    lockBtn.textContent = isLocked() ? 'Unlock standard image' : 'Lock as standard image';
    lockBtn.addEventListener('click', function () {
      var s = app().getState();
      s.lockFlags = s.lockFlags || {};
      s.lockFlags.standard = !isLocked();
      persist();
      refreshButtons();
      lockBtn.textContent = isLocked() ? 'Unlock standard image' : 'Lock as standard image';
      setStatus(isLocked()
        ? 'Standard image locked for this character; it persists across edits and reloads.'
        : 'Standard image unlocked; regeneration will follow your current profile.', false);
    });
    els.area.appendChild(lockBtn);
  }

  /* ---------- manual upload (always available) ---------- */

  function onUploadFile(file) {
    if (!file) return;
    if (file.size > MAX_UPLOAD_BYTES) {
      setStatus('Uploaded image exceeds the 8 MB limit.', true);
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      currentPortrait = String(reader.result);
      renderPortrait();
      persist();
      refreshButtons();
      setStatus('Image uploaded. You can export the portrait and character card.', false);
    };
    reader.onerror = function () {
      setStatus('Could not read the uploaded file. Please try again.', true);
    };
    reader.readAsDataURL(file);
  }

  /* ---------- PNG character card ---------- */

  function loadImg(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = reject;
      img.src = src;
    });
  }

  function drawCard(canvas, img) {
    var ctx = canvas.getContext('2d');
    var W = 900, H = 1272;
    canvas.width = W; canvas.height = H;
    ctx.fillStyle = '#FDFBF4';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#E4DCCB';
    ctx.strokeRect(16, 16, W - 32, H - 32);
    var imgH = 520, imgW = 520;
    var ix = (W - imgW) / 2;
    ctx.drawImage(img, ix, 64, imgW, imgH);
    ctx.fillStyle = '#B5442E';
    ctx.fillRect(ix, 64 + imgH + 16, imgW, 4);
    ctx.fillStyle = '#2B2620';
    ctx.font = '32px Georgia, serif';
    var y = 64 + imgH + 80;
    var s = app() && app().getState();
    if (s && s.profile && s.profile.fields) {
      s.profile.fields.forEach(function (f) {
        if (y > H - 40) return;
        ctx.fillStyle = '#6B6357';
        ctx.font = '22px Georgia, serif';
        ctx.fillText(f.name, 64, y);
        y += 28;
        ctx.fillStyle = '#2B2620';
        ctx.font = '24px Georgia, serif';
        var value = f.value || 'not stated';
        ctx.fillText(value.slice(0, 60), 64, y);
        y += 30;
        if (f.kind === 'quote' && f.quote) {
          ctx.fillStyle = '#6B6357';
          ctx.font = 'italic 18px Georgia, serif';
          ctx.fillText('Quote: “' + f.quote.slice(0, 70) + '”', 64, y);
          y += 26;
        } else if (f.kind === 'inference' && f.value) {
          ctx.fillStyle = '#6B6357';
          ctx.font = 'italic 18px Georgia, serif';
          ctx.fillText('(inferred — not quoted verbatim)', 64, y);
          y += 26;
        }
        y += 8;
      });
    }
  }

  function onDownloadCard() {
    if (!currentPortrait) {
      setStatus('No portrait to export yet. Generate or upload an image first.', true);
      return;
    }
    loadImg(currentPortrait).then(function (img) {
      var canvas = document.createElement('canvas');
      drawCard(canvas, img);
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          if (blob) triggerDownload(blob, 'character-card.png');
          else setStatus('Could not export the character card. Please try again.', true);
        }, 'image/png');
      } else {
        var dataUrl = canvas.toDataURL('image/png');
        triggerDownload(dataUrlToBlob(dataUrl), 'character-card.png');
      }
    }).catch(function () {
      setStatus('Could not load the portrait for export. Please try again.', true);
    });
  }

  function onDownloadPortrait() {
    if (!currentPortrait) {
      setStatus('No portrait to download yet. Generate or upload an image first.', true);
      return;
    }
    try {
      triggerDownload(dataUrlToBlob(currentPortrait), 'portrait.png');
    } catch (e) {
      setStatus('Could not download the portrait. Please try again.', true);
    }
  }

  /* ---------- init ---------- */

  function init() {
    els.area = document.getElementById('portrait-area');
    els.status = document.getElementById('image-status');
    els.generate = document.getElementById('generate-btn');
    els.upload = document.getElementById('upload-btn');
    els.downloadPortrait = document.getElementById('download-portrait-btn');
    els.downloadCard = document.getElementById('download-card-btn');
    els.file = document.getElementById('portrait-file-input');
    if (!els.area || !els.generate) return;

    var s = app() && app().getState();
    if (s && s.portraitRef) currentPortrait = s.portraitRef;

    renderPortrait();
    refreshButtons();

    els.generate.addEventListener('click', onGenerate);
    els.downloadPortrait.addEventListener('click', onDownloadPortrait);
    els.downloadCard.addEventListener('click', onDownloadCard);
    els.upload.addEventListener('click', function () { els.file.click(); });
    els.file.addEventListener('change', function () {
      onUploadFile(els.file.files && els.file.files[0]);
      els.file.value = '';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
