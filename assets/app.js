// 首页互动工作区（演示）：手动输入 / 使用示例 / 演示提取 / 查看档案。
// 本环境仅做流程演示，提取结果由本地演示逻辑填充，非真实生成。

(function () {
  'use strict';

  const EXAMPLE_TEXT =
    '一位 28 岁的南方小城侦探，沉默寡言，总在深夜翻旧案卷。' +
    '她表面随和，内心执拗，十年前妹妹失踪后再没回过老家。' +
    '口头禅是「案子不会自己开口，但人会」。';

  const descriptionInput = document.getElementById('character-description');
  const extractButton = document.getElementById('extract-button');
  const exampleButton = document.getElementById('example-button');
  const inputStatus = document.getElementById('input-status');
  const profileResult = document.getElementById('profile-result');
  const profileList = document.getElementById('profile-list');

  // 演示占位字段：明确标注非真实生成，不冒充完整提取能力。
  const DEMO_PLACEHOLDER_FIELDS = [
    { term: '姓名 / 年龄', detail: '演示占位 · 未真实生成' },
    { term: '性格特质', detail: '演示占位 · 未真实生成' },
    { term: '背景故事', detail: '演示占位 · 未真实生成' },
    { term: '核心目标', detail: '演示占位 · 未真实生成' },
    { term: '口头禅', detail: '演示占位 · 未真实生成' }
  ];

  function setStatus(message, isError) {
    inputStatus.textContent = message || '';
    inputStatus.classList.toggle('is-error', Boolean(isError));
  }

  function summarize(text) {
    const compact = text.trim().replace(/\s+/g, ' ');
    return compact.length <= 60 ? compact : compact.slice(0, 60) + '…';
  }

  function renderProfile(text) {
    profileList.textContent = '';
    const entries = [{ term: '描述摘要', detail: summarize(text) }].concat(DEMO_PLACEHOLDER_FIELDS);
    for (const entry of entries) {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const detail = document.createElement('dd');
      term.textContent = entry.term;
      detail.textContent = entry.detail;
      row.appendChild(term);
      row.appendChild(detail);
      profileList.appendChild(row);
    }
    profileResult.hidden = false;
  }

  exampleButton.addEventListener('click', () => {
    descriptionInput.value = EXAMPLE_TEXT;
    setStatus('已填充示例文案（演示数据），可直接点击「提取角色档案」。', false);
    descriptionInput.focus();
  });

  extractButton.addEventListener('click', () => {
    const text = descriptionInput.value.trim();
    if (!text) {
      setStatus('请先在输入框填写角色描述，或点击「使用示例」填充演示文案。', true);
      descriptionInput.focus();
      return;
    }

    const originalLabel = extractButton.textContent;
    extractButton.disabled = true;
    extractButton.textContent = '提取中…（演示）';
    setStatus('正在执行演示提取：本地占位逻辑，非真实生成。', false);

    window.setTimeout(() => {
      renderProfile(text);
      extractButton.disabled = false;
      extractButton.textContent = originalLabel;
      setStatus('演示提取完成：结果为演示占位，非真实生成。', false);
      profileResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 600);
  });
})();
