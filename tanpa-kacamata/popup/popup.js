const enabledBox = document.getElementById("enabled");
const siteBox = document.getElementById("site");

async function init() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const site = tab.url ? new URL(tab.url).hostname : "";
  const { enabled = true, excluded = [] } =
    await chrome.storage.sync.get(["enabled", "excluded"]);

  enabledBox.checked = enabled;
  siteBox.checked = !excluded.includes(site);

  enabledBox.onchange = () =>
    chrome.storage.sync.set({ enabled: enabledBox.checked });

  siteBox.onchange = async () => {
    const { excluded = [] } = await chrome.storage.sync.get("excluded");
    const lain = excluded.filter((s) => s !== site);
    chrome.storage.sync.set({ excluded: siteBox.checked ? lain : [...lain, site] });
  };
}
init();
