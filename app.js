(function () {
  const I18N = {
    en: {
      navPreview: 'Live Preview',
      navFreeTool: 'Free PNG Card Tool',
      navFeatures: 'Features',
      navPricing: 'Pricing',
      navPrivacy: 'Privacy',
      heroBadge: '100% LOCAL · ZERO CLOUD · ONE-TIME PURCHASE',
      heroTitle: 'Export AI Chats in One Click — Without Uploading a Single Prompt.',
      heroLead: 'Cherry-pick exact turns from ChatGPT, Claude, Gemini & DeepSeek. Auto-redact secrets locally and export to clean Markdown, High-DPI PNG share cards, Print PDF, or single-file Searchable HTML.',
      ctaPro: 'Get SayFolio Pro — $9.90 Lifetime',
      ctaInstall: 'Install Browser Extension',
      trust1: 'ChatGPT · Claude · Gemini · DeepSeek',
      trust2: 'Offline ECDSA License',
      trust3: 'No Subscription Ever',
      demoRedactLabel: 'Redact Secrets',
      featHeading: 'Built for Power Users Who Own Their Knowledge',
      f1Title: 'Cherry-Pick Exact Q&A Turns',
      f1Desc: 'Skip broken retries and side tangents. Check only the turns that matter—or filter by AI answers / prompts in one click.',
      f2Title: 'Markdown, PNG, PDF & HTML',
      f2Desc: 'Preserves fenced code blocks with language tags, Markdown tables, headings, and KaTeX LaTeX formulas across every export format.',
      f3Title: 'Auto-Redact Secrets Locally',
      f3Desc: 'One checkbox masks API keys (sk-...), GitHub tokens, emails, and local paths before you share screenshots or commit notes.',
      f4Title: 'Obsidian YAML Frontmatter',
      f4Desc: 'Automatically attaches clean YAML frontmatter (title, platform, source URL, date, tags) for instant drop-in to your Obsidian vault.',
      f5Title: 'Searchable Single-File HTML',
      f5Desc: 'Exports an offline HTML knowledge file with live keyword filter, sidebar outline, Dark/Light switch, and Copy buttons on every code block.',
      f6Title: 'True Offline ECDSA Licensing',
      f6Desc: 'No account signup, no tracking, no license server that can shut down. Your Pro key verifies cryptographically inside your browser.',
      priceHeading: 'Simple, Honest Pricing — Zero Subscriptions',
      tierFree: 'Free Forever',
      freeSub: 'Everything you need for daily Markdown exports.',
      fp1: 'ChatGPT, Claude, Gemini & DeepSeek extraction',
      fp2: 'Selective turn picker (up to 25 turns/export)',
      fp3: '1-click Copy & Download clean Markdown',
      fp4: 'Minimal Paper editorial preview',
      fp5: '100% local & zero cloud servers',
      btnFreeStart: 'Start Free',
      tierPro: 'Pro Lifetime',
      proSub: 'Pay once. Unlock every format offline forever.',
      pp1: 'Unlimited turns & unlimited local archive',
      pp2: 'High-DPI 2x Shareable Long PNG Cards (4 themes)',
      pp3: 'Branded Print PDF with zero watermark',
      pp4: 'Standalone Searchable HTML Archive',
      pp5: 'Obsidian YAML + Local Secret Redaction',
      pp6: 'Instant offline ECDSA key delivery',
      btnBuyGlobal: 'Buy Global ($9.90 · Gumroad)',
      btnBuyCn: '中国区买断 (¥29 · 爱发电)',
      installTitle: 'Ready to Own Your AI Conversations?',
      installDesc: 'Works on Microsoft Edge, Google Chrome, Brave, and Arc (Manifest V3). Pro buyers receive instant offline activation key + direct install guide.',
      btnTryWebTool: 'Try Free Online Chat Card & Redactor Tool',
      siblingLink: 'Also try StepFolio — Local Visual SOP Recorder',
    },
    zh: {
      navPreview: '效果预览',
      navFreeTool: '免费长图脱敏工具',
      navFeatures: '核心功能',
      navPricing: '买断定价',
      navPrivacy: '隐私承诺',
      heroBadge: '100% 本地离线 · 零云端上传 · 永久买断',
      heroTitle: '一键本地导出 AI 对话——你的提示词永不离开电脑。',
      heroLead: '精准勾选 ChatGPT、Claude、Gemini 与 DeepSeek 的任意问答轮次，本地自动脱敏密钥与邮箱，一键导出纯净 Markdown、高清分享长图 PNG、无水印 PDF 或离线可搜索单文件 HTML。',
      ctaPro: '永久买断专业版 — ¥29 / $9.90',
      ctaInstall: '安装浏览器扩展',
      trust1: '支持 ChatGPT · Claude · Gemini · DeepSeek',
      trust2: 'ECDSA 离线加密授权',
      trust3: '绝无按月订阅费',
      demoRedactLabel: '本地自动脱敏',
      featHeading: '为真正掌控知识资产的重度 AI 用户而生',
      f1Title: '自由勾选要导出的问答轮次',
      f1Desc: '自动剔除无用闲聊与报错重试。支持单轮勾选，或一键切换「仅看 AI 回答 / 仅看提问」。',
      f2Title: '四合一离线导出引擎',
      f2Desc: '完整保留代码块语言标注、Markdown 表格、多级标题与 KaTeX 数学公式，无需任何云端转码。',
      f3Title: '本地敏感信息自动脱敏',
      f3Desc: '勾选即刻在本地隐藏 API 密钥（sk-...）、GitHub Token、邮箱地址与本机路径，发截图或写文档零泄露。',
      f4Title: '一键附带 Obsidian YAML 头',
      f4Desc: '自动写入标题、来源链接、平台、导出日期与标签，拖进 Obsidian 知识库开箱即用。',
      f5Title: '离线可搜索单文件 HTML',
      f5Desc: '导出零 CDN 依赖的单文件归档：自带全文实时搜索、左侧目录跳转、深浅色切换与代码块一键复制。',
      f6Title: '真正的离线 ECDSA 永久授权',
      f6Desc: '无需注册账号、无服务器验证依赖、无数据埋点。专业版激活码在浏览器内纯数学校验，永久可用。',
      priceHeading: '透明买断价——拒绝一切订阅收割',
      tierFree: '永久免费版',
      freeSub: '满足日常 Markdown 提取与归档需求。',
      fp1: '支持 ChatGPT / Claude / Gemini / DeepSeek 提取',
      fp2: '精准勾选问答轮次（单次最多 25 轮）',
      fp3: '一键复制或下载纯净 Markdown (.md)',
      fp4: '极简纸白排版实时预览',
      fp5: '100% 本地运行，零数据上传',
      btnFreeStart: '免费开始',
      tierPro: '专业版永久买断',
      proSub: '一次付费，永久离线解锁全部导出格式与主题。',
      pp1: '不限导出轮次与本地归档对话数量',
      pp2: '高清 2 倍视网膜分享长图 PNG（4 套主题）',
      pp3: '无水印排版打印 / 另存 PDF',
      pp4: '离线可搜索单文件 HTML 知识库',
      pp5: 'Obsidian YAML 属性头 + 本地密钥自动脱敏',
      pp6: '付款即发离线 ECDSA 永久激活码',
      btnBuyGlobal: '海外买断 ($9.90 · Gumroad)',
      btnBuyCn: '中国区买断 (¥29 · 爱发电)',
      installTitle: '现在就开始沉淀你的高价值 AI 对话',
      installDesc: '支持 Microsoft Edge、Google Chrome、Brave 与 Arc（Manifest V3）。购买专业版后立得离线激活码与完整上手指引。',
      btnTryWebTool: '免安装试用：免费 AI 对话长图与脱敏工具',
      siblingLink: '同系列免费/买断工具：StepFolio（步册）本地可视化 SOP 录制器',
    },
  };

  let lang = (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  let activeFmt = 'card';

  const langBtn = document.getElementById('langBtn');
  const demoRedact = document.getElementById('demoRedact');
  const demoOutput = document.getElementById('demoOutput');
  const tabs = Array.from(document.querySelectorAll('.dtab'));

  function renderDemo() {
    const redacted = demoRedact && demoRedact.checked;
    const keyVal = redacted ? '[REDACTED_API_KEY]' : 'sk-proj-9f8e7d6c5b4a3210abcdef123456';
    const mailVal = redacted ? '[REDACTED_EMAIL]' : 'alex@studio.dev';

    if (activeFmt === 'md') {
      demoOutput.innerHTML = `<pre class="demo-pre">---
title: "Zero-Server Extension Architecture"
platform: claude
exported: 2026-12-12
tags: [ai-chat, claude]
---

# Zero-Server Extension Architecture

## 1. You
My key is \`${keyVal}\` and email is ${mailVal}. How do I verify licenses offline?

## 2. Assistant (CLAUDE)
Use WebCrypto **ECDSA P-256** against an embedded public JWK — 0ms server latency.</pre>`;
    } else if (activeFmt === 'html') {
      demoOutput.innerHTML = `<pre class="demo-pre">&lt;!-- Standalone Searchable HTML (Zero CDN) --&gt;
&lt;input id="sfSearch" placeholder="Filter turns live..." /&gt;
&lt;button onclick="document.body.classList.toggle('dark')"&gt;Dark / Light&lt;/button&gt;
&lt;article class="turn user"&gt;
  Prompt (${mailVal}): Key = ${keyVal}
&lt;/article&gt;
&lt;div class="sf-code-wrap"&gt;
  &lt;button onclick="sfCopyCode(this)"&gt;Copy&lt;/button&gt;
  &lt;pre&gt;crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'}, ...)&lt;/pre&gt;
&lt;/div&gt;</pre>`;
    } else {
      demoOutput.innerHTML = `<div class="demo-paper">
        <div class="dp-meta">SAYFOLIO · CLAUDE · 2X RETINA PNG CARD</div>
        <div class="dp-q"><strong>#1 YOU</strong><br>Contact: <code>${mailVal}</code> · Key: <code>${keyVal}</code><br>How can I verify Pro licenses 100% offline?</div>
        <div class="dp-a"><strong>#2 ASSISTANT</strong><br>Embed only your ECDSA P-256 public JWK and verify via WebCrypto:<pre>const ok = await crypto.subtle.verify(
  { name: "ECDSA", hash: "SHA-256" },
  publicKey, signatureBytes, payloadBytes
);</pre></div>
      </div>`;
    }
  }

  function applyLang() {
    const pack = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (pack[key]) el.textContent = pack[key];
    });
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    renderDemo();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'zh' ? 'en' : 'zh';
      applyLang();
    });
  }
  if (demoRedact) demoRedact.addEventListener('change', renderDemo);
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');
      activeFmt = btn.getAttribute('data-fmt') || 'card';
      renderDemo();
    });
  });

  applyLang();
})();
