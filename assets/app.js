/* Legacy preview app — Stage 1 (Text) → Stage 2 (Profile).
   Stage 3 (Image) wiring is handled by a follow-up task. */

(function () {
  'use strict';

  var STORAGE_KEY = 'nc-legacy-preview-v1';
  var MAX_CHARS = 20000;

  /* ---------- State ---------- */

  var state = {
    version: 1,
    text: '',
    profile: null,       // { fields: [ {name, kind:'quote'|'inference', value, quote, offsets:[start,end], missing} ] }
    stage: 'text',       // 'text' | 'profile' | 'image'
    lockFlags: {},
    portraitRef: null
  };

  /* ---------- Persistence (guarded) ---------- */

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* Storage unavailable or full — session continues without persistence. */
    }
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return false;
      state.text = typeof parsed.text === 'string' ? parsed.text : '';
      state.profile = Array.isArray(parsed.profile && parsed.profile.fields)
        ? parsed.profile
        : null;
      state.stage = ['text', 'profile', 'image'].indexOf(parsed.stage) !== -1 ? parsed.stage : 'text';
      state.lockFlags = parsed.lockFlags && typeof parsed.lockFlags === 'object' ? parsed.lockFlags : {};
      state.portraitRef = parsed.portraitRef || null;
      return true;
    } catch (e) {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e2) { /* ignore */ }
      return false;
    }
  }

  /* ---------- DOM helpers ---------- */

  function $(id) { return document.getElementById(id); }

  function setStatus(el, message, isError) {
    if (!el) return;
    el.textContent = message || '';
    el.classList.toggle('hint-error', !!isError);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Stage switching ---------- */

  function showStage(name) {
    state.stage = name;
    var stages = { text: 'stage-text', profile: 'stage-profile', image: 'stage-image' };
    var tabs = { text: 'stage-tab-text', profile: 'stage-tab-profile', image: 'stage-tab-image' };
    Object.keys(stages).forEach(function (key) {
      var el = $(stages[key]);
      var tab = $(tabs[key]);
      if (el) el.classList.toggle('is-hidden', key !== name);
      if (tab) tab.classList.toggle('is-active', key === name);
    });
    saveState();
  }

  /* ---------- Extraction ---------- */

  /* Each entry: name, kind ('quote' = verbatim basis, 'inference' = derived),
     probe: regex/string to locate in the text; build: how to derive the value. */
  var QUOTE_SPECS = [
    { name: 'Name', probe: /(?:named|called)\s+([\p{L}\p{N}'’\-]{1,40})/u, group: 1 },
    { name: 'Age', probe: /(?:aged?|years old)\s+(\d{1,3})/u, group: 1 },
    { name: 'Appearance — hair', probe: /((?:long|short|curly|straight|dark|light|black|brown|blond(?:e)?|red|grey|gray|silver|white)[\w\s]{0,20}?hair)/u, group: 1 },
    { name: 'Appearance — eyes', probe: /((?:dark|light|bright|pale|deep|stormy|green|blue|brown|grey|gray|black|hazel|amber)[\w\s]{0,10}?eyes)/u, group: 1 },
    { name: 'Appearance — build', probe: /((?:tall|short|slim|slender|thin|stout|muscular|stocky|broad-shouldered|frail|lanky)[\w\s]{0,15}?)/u, group: 1 },
    { name: 'Clothing', probe: /(?:wore|wearing|dressed in)\s+([^.,;\n]{3,60})/u, group: 1 }
  ];

  var INFERENCE_SPECS = [
    { name: 'Apparent gender', probe: /\b(he|she)\b/i, map: { he: 'male (inferred)', she: 'female (inferred)' } },
    { name: 'Era / setting', probe: null } /* left as not stated unless explicit markers exist */
  ];

  function findOffsets(text, index, length) {
    return [index, index + length];
  }

  function extractProfile(text) {
    var fields = [];

    QUOTE_SPECS.forEach(function (spec) {
      var m = text.match(spec.probe);
      var missing = !m;
      var value = '';
      var offsets = null;
      var quote = '';
      if (m) {
        var full = m[0];
        var group = spec.group !== undefined ? (m[spec.group] || '') : full;
        if (group) {
          value = group.trim();
          var gi = m.index + full.indexOf(group);
          offsets = findOffsets(text, gi, group.length);
          quote = full.trim();
        } else {
          missing = true;
        }
      }
      if (missing) {
        fields.push({ name: spec.name, kind: 'quote', value: '', quote: '', offsets: null, missing: true });
      } else {
        fields.push({ name: spec.name, kind: 'quote', value: value, quote: quote, offsets: offsets, missing: false });
      }
    });

    INFERENCE_SPECS.forEach(function (spec) {
      var value = '';
      var missing = true;
      if (spec.probe) {
        var m = text.match(spec.probe);
        if (m && spec.map && spec.map[m[1].toLowerCase()]) {
          value = spec.map[m[1].toLowerCase()];
          missing = false;
        }
      }
      fields.push({ name: spec.name, kind: 'inference', value: missing ? '' : value, quote: '', offsets: null, missing: missing });
    });

    return { fields: fields };
  }

  /* ---------- Stage 1: text input & validation ---------- */

  var sourceText, sourceStatus, extractBtn;

  function validateSource() {
    var raw = sourceText.value;
    var truncated = false;
    if (raw.length > MAX_CHARS) {
      raw = raw.slice(0, MAX_CHARS);
      truncated = true;
      sourceText.value = raw;
    }
    state.text = raw;

    if (raw.length === 0) {
      extractBtn.disabled = true;
      setStatus(sourceStatus, 'Please paste some text before extracting a profile.', true);
    } else if (truncated) {
      extractBtn.disabled = false;
      setStatus(sourceStatus, 'Input exceeded the ' + MAX_CHARS.toLocaleString() + '-character limit and was truncated to that length.', true);
    } else {
      extractBtn.disabled = false;
      setStatus(sourceStatus, raw.length.toLocaleString() + ' characters ready for extraction.', false);
    }
    saveState();
  }

  function onExtract() {
    var raw = sourceText.value;
    if (!raw || !raw.trim()) {
      setStatus(sourceStatus, 'Please paste some text before extracting a profile.', true);
      return;
    }
    if (raw.length > MAX_CHARS) {
      setStatus(sourceStatus, 'Input exceeded the ' + MAX_CHARS.toLocaleString() + '-character limit and was truncated to that length.', true);
      return;
    }
    state.text = raw;
    state.profile = extractProfile(raw);
    renderProfile();
    showStage('profile');
  }

  /* ---------- Stage 2: editable profile ---------- */

  var profileFields;

  function renderProfile() {
    if (!profileFields) return;
    if (!state.profile || !state.profile.fields || state.profile.fields.length === 0) {
      profileFields.innerHTML = '<p class="hint">No profile extracted yet. Paste text in Stage 1 and click “Extract profile”.</p>';
      return;
    }
    var html = '';
    state.profile.fields.forEach(function (field, i) {
      var provenance;
      if (field.kind === 'quote') {
        if (field.missing) {
          provenance = '<span class="provenance provenance-missing">not stated in your text</span>';
        } else if (field.quote) {
          provenance = '<span class="provenance">Quote' +
            (field.offsets ? ' (chars ' + field.offsets[0] + '–' + field.offsets[1] + ')' : '') +
            ': “' + escapeHtml(field.quote) + '”</span>';
        } else {
          provenance = '<span class="provenance">Quote-backed</span>';
        }
      } else {
        provenance = '<span class="provenance provenance-inferred">inferred — not quoted verbatim</span>';
      }
      html += '<div class="profile-field" data-index="' + i + '">' +
        '<label class="profile-label" for="pf-' + i + '">' + escapeHtml(field.name) + '</label>' +
        '<input type="text" class="input-text profile-input" id="pf-' + i + '" data-index="' + i + '" ' +
        'value="' + escapeHtml(field.value) + '" placeholder="' +
        (field.missing ? 'not stated' : '') + '">' +
        '<p class="hint profile-prov">' + provenance + '</p>' +
        '</div>';
    });
    html += '<p class="hint">Edit any field above; the portrait stage will follow your edits. Fields marked “not stated” are left empty on purpose — nothing is invented.</p>';
    profileFields.innerHTML = html;

    var inputs = profileFields.querySelectorAll('.profile-input');
    Array.prototype.forEach.call(inputs, function (input) {
      input.addEventListener('input', function () {
        var idx = parseInt(input.getAttribute('data-index'), 10);
        if (state.profile && state.profile.fields[idx]) {
          state.profile.fields[idx].value = input.value;
          /* A manually entered value overrides “not stated”; provenance keeps its origin. */
          if (input.value) state.profile.fields[idx].missing = false;
          else if (state.profile.fields[idx].kind === 'quote' && !state.profile.fields[idx].quote) {
            state.profile.fields[idx].missing = true;
          }
          saveState();
        }
      });
    });
  }

  function fieldSummaryText() {
    if (!state.profile) return '';
    return state.profile.fields.map(function (f) {
      return f.name + ': ' + (f.value || 'not stated');
    }).join('\n');
  }

  window.NCLegacyPreview = {
    getState: function () { return state; },
    getProfileText: fieldSummaryText,
    showStage: showStage
  };

  /* ---------- Init ---------- */

  function init() {
    sourceText = $('source-text');
    sourceStatus = $('source-text-status');
    extractBtn = $('extract-btn');
    profileFields = $('profile-fields');

    if (!sourceText || !extractBtn) return;

    var restored = loadState();
    if (restored) {
      sourceText.value = state.text;
      validateSourceSilent();
      renderProfile();
      showStage(state.stage);
    } else {
      showStage('text');
      validateSource();
    }

    sourceText.addEventListener('input', validateSource);
    extractBtn.addEventListener('click', onExtract);

    /* Refresh recovery must survive changes while the tab is in background. */
    window.addEventListener('beforeunload', saveState);
  }

  function validateSourceSilent() {
    if (state.text.length > MAX_CHARS) {
      state.text = state.text.slice(0, MAX_CHARS);
      sourceText.value = state.text;
      setStatus(sourceStatus, 'Saved text exceeded the ' + MAX_CHARS.toLocaleString() + '-character limit and was truncated.', true);
    } else if (state.text.length === 0) {
      extractBtn.disabled = true;
      setStatus(sourceStatus, 'Please paste some text before extracting a profile.', true);
    } else {
      extractBtn.disabled = false;
      setStatus(sourceStatus, state.text.length.toLocaleString() + ' characters restored.', false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
