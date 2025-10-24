chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "openModifiedTab") {
    chrome.tabs.create({ url: message.modifiedUrl }, (tab) => {
      // Once the tab finishes loading, inject the toast script
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["content.js"]
      });
    });
  }
});
