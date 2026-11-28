/**
 * [INPUT]: 依赖配对数据、可选的观察结论数据以及页面中标记好的控件
 * [OUTPUT]: 提供按原图和光影切换、组别深链、键盘切换及原尺寸大图查看
 * [POS]: 独立静态对比页交互入口，不触发网络查询
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

(() => {
  "use strict";
  const data = window.COMPARISON_DATA;
  if (!data?.samples?.length || !data?.templates?.length) {
    document.querySelector("#unavailable").hidden = false;
    return;
  }

  const get = id => document.getElementById(id);
  const formatHash = (sample, light) => "#" + new URLSearchParams({ sample, light });
  const sampleStrip = get("sample-strip");
  const lightStrip = get("light-strip");
  const sampleButtons = [];
  const lightButtons = [];
  let current;
  let zoomSource = null;

  const cards = [...document.querySelectorAll("[data-image]")].map(figure => ({
    figure, key: figure.dataset.image, title: figure.querySelector("h3").textContent,
    frame: figure.querySelector("button"),
    img: figure.querySelector("img"),
    dimensions: figure.querySelector(".dimensions"),
  }));

  function addSelection(container, controls, entry, selectedAction, image) {
    const button = document.createElement("button");
    const label = document.createElement("span");
    button.type = "button";
    button.className = image ? "sample-button" : "light-button";
    button.setAttribute("aria-pressed", "false");
    button.tabIndex = -1;
    button.title = entry.name;
    label.textContent = image ? `${entry.id} ${entry.name}` : entry.name;
    if (image) {
      const thumb = document.createElement("img");
      thumb.src = image.thumb || image.src;
      thumb.alt = "";
      thumb.decoding = "async";
      button.append(thumb);
    }
    button.append(label);
    button.addEventListener("click", () => selectedAction(entry.id));
    controls.push({ button, id: entry.id });
    container.append(button);
  }

  // 同一个控件组通过方向键切换，Tab 可移到下一个组。
  function bindRovingKeys(container, controls, select) {
    container.addEventListener("keydown", event => {
      const active = controls.findIndex(({ button }) => button === event.target);
      if (active < 0) return;
      const last = controls.length - 1;
      const destinations = {
        ArrowLeft: (active + last) % controls.length,
        ArrowRight: (active + 1) % controls.length,
        Home: 0,
        End: last,
      };
      const target = controls[destinations[event.key]];
      if (!target) return;
      event.preventDefault();
      select(target.id);
      target.button.focus();
    });
  }

  function markSelected(controls, selected) {
    for (const { id, button } of controls) {
      const active = id === selected;
      button.tabIndex = active ? 0 : -1;
      button.setAttribute("aria-pressed", String(active));
    }
  }

  function revealSelectedSample() {
    const button = sampleStrip.querySelector('[aria-pressed="true"]');
    if (!button || sampleStrip.scrollWidth <= sampleStrip.clientWidth) return;
    const stripBounds = sampleStrip.getBoundingClientRect();
    const buttonBounds = button.getBoundingClientRect();
    const rightOverflow = buttonBounds.right - stripBounds.right + 4;
    const leftOverflow = buttonBounds.left - stripBounds.left - 4;
    if (rightOverflow > 0) sampleStrip.scrollLeft += rightOverflow;
    else if (leftOverflow < 0) sampleStrip.scrollLeft += leftOverflow;
  }

  function showAsset(card, asset, sample, template) {
    card.asset = asset;
    if (asset?.src) {
      card.img.src = asset.src;
      card.img.alt = `${sample.name} · ${card.key === "original" ? "原图" : `${template.name} · ${card.title}`}`;
    } else {
      card.img.removeAttribute("src");
      card.img.alt = "图片暂不可用";
    }
    card.frame.disabled = !asset?.src;
    card.dimensions.textContent = asset?.width && asset?.height ? `${asset.width} × ${asset.height}` : "";
  }

  function select(sampleId, templateId, updateHash = true) {
    const sample = data.samples.find(entry => entry.id === sampleId) ?? data.samples[0];
    const template = data.templates.find(entry => entry.id === templateId) ?? data.templates[0];
    if (current?.sample.id === sample.id && current?.template.id === template.id) return;
    current = { sample, template };
    const pair = sample.pairs[template.id];
    const height = image => image?.width > 0 && image?.height > 0 ? image.height / image.width : 2 / 3;
    const resultHeight = Math.max(height(pair?.left), height(pair?.right));
    const originalHeight = height(sample.original);
    const images = get("images");
    images.style.setProperty("--comparison-ratio", `1 / ${Math.max(resultHeight, originalHeight)}`);
    images.style.setProperty("--fit-ratio", `1 / ${resultHeight}`);
    images.style.setProperty("--original-ratio", `1 / ${originalHeight}`);
    markSelected(sampleButtons, sample.id);
    markSelected(lightButtons, template.id);
    revealSelectedSample();
    get("sample-name").textContent = sample.name;
    get("case-detail").textContent = `样本 ${sample.id} / ${data.samples.length} · ${template.name}`;
    get("selection-announcement").textContent = `${sample.name}，${template.name}`;
    for (const card of cards) showAsset(card, card.key === "original" ? sample.original : pair?.[card.key], sample, template);
    if (updateHash) {
      const hash = formatHash(sample.id, template.id);
      if (window.location.hash === hash) return;
      try { window.history.pushState(null, "", hash); }
      catch { window.location.hash = hash; }
    }
  }

  function fromHash() {
    const params = new URLSearchParams(window.location.hash.slice(1));
    if (current && window.location.hash && !params.has("sample") && !params.has("light")) return;
    select(params.get("sample"), params.get("light"), false);
  }

  const selectSample = id => select(id, current?.template.id);
  const selectLight = id => select(current?.sample.id, id);
  for (const sample of data.samples) addSelection(sampleStrip, sampleButtons, sample, selectSample, sample.original);
  for (const template of data.templates) addSelection(lightStrip, lightButtons, template, selectLight);
  bindRovingKeys(sampleStrip, sampleButtons, selectSample);
  bindRovingKeys(lightStrip, lightButtons, selectLight);
  window.addEventListener("hashchange", fromHash);
  window.addEventListener("popstate", fromHash);
  fromHash();
  const pairCount = data.samples.reduce((sum, sample) => sum + Object.keys(sample.pairs).length, 0);
  get("scope").textContent = `${data.samples.length} 张原图 · ${data.templates.length} 种光影 · ${pairCount} 对结果`;
  if (data.testTime) get("scope").append(` · ${data.testTime.split(" ")[0]}`);
  get("explorer").hidden = false;
  revealSelectedSample();

  const viewer = get("viewer");
  const enlarged = get("viewer-image");
  const viewerMedia = get("viewer-media");
  const zoom = get("viewer-zoom");

  function setZoom(active) {
    zoom.setAttribute("aria-pressed", String(active));
    viewerMedia.dataset.zoom = String(active);
    if (!active) viewerMedia.scrollTo(0, 0);
  }

  for (const card of cards) {
    card.frame.addEventListener("click", () => {
      if (!card.asset?.src) return;
      zoomSource = card.frame;
      get("viewer-heading").textContent = card.title;
      get("viewer-caption").textContent = card.img.alt;
      enlarged.src = card.asset.fullSrc || card.asset.src;
      enlarged.alt = card.img.alt;
      setZoom(false);
      viewer.showModal();
    });
  }
  get("viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("close", () => {
    enlarged.removeAttribute("src");
    zoomSource?.focus({ preventScroll: true });
  });
  zoom.addEventListener("click", () => setZoom(zoom.getAttribute("aria-pressed") === "false"));

  const review = window.COMPARISON_REVIEW;
  const sections = Array.isArray(review) ? review : review?.sections;
  if (!Array.isArray(sections) || !sections.length) return;
  if (review.intro) {
    get("review-intro").textContent = review.intro;
    get("review-intro").hidden = false;
  }
  for (const section of sections) {
    const panel = document.createElement("article");
    panel.className = "review-panel";
    const title = document.createElement("h3");
    title.textContent = section.title;
    const summary = document.createElement("p");
    summary.textContent = section.summary;
    panel.append(title, summary);
    if (section.examples?.length) {
      const links = document.createElement("ul");
      links.className = "review-examples";
      for (const example of section.examples) {
        const row = document.createElement("li");
        const link = document.createElement("a");
        link.className = "link";
        link.href = formatHash(example.sampleId, example.templateId);
        link.textContent = example.label;
        link.addEventListener("click", event => {
          if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
          event.preventDefault();
          select(example.sampleId, example.templateId);
          const title = get("sample-name");
          title.tabIndex = -1;
          title.focus({ preventScroll: true });
          get("comparison").scrollIntoView({ block: "start" });
        });
        row.append(link);
        links.append(row);
      }
      panel.append(links);
    }
    get("review-sections").append(panel);
  }
  get("review").hidden = false;
  const reviewNav = get("review-nav");
  reviewNav.hidden = false;
  reviewNav.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    get("review-heading").focus({ preventScroll: true });
    get("review").scrollIntoView({ block: "start" });
  });
})();
