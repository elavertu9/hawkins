// Share button on recipe and cocktail pages: sends the page's link. On a phone
// through its share sheet (Messages, AirDrop...), elsewhere by copying the link.
// Classified recipes never load this file, so their button stays hidden.
(() => {
  const button = document.querySelector("[data-share]");
  if (!button) return;
  const label = button.querySelector("[data-share-label]");
  let timer;

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (_) { /* ignore */ }
      area.remove();
      return ok;
    }
  };

  const say = (text) => {
    label.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = "Share"; }, 2000);
  };

  button.hidden = false;
  button.addEventListener("click", async () => {
    // The plain page link, without ?method= or a #step.
    const url = location.origin + location.pathname;
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share({ title: button.dataset.shareTitle, url }); } catch (_) { /* cancelled */ }
      return;
    }
    say((await copyText(url)) ? "Link copied" : "Couldn't copy");
  });
})();
