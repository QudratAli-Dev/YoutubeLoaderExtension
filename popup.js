const errorMsg = document.getElementById("errorMsg");
const input = document.getElementById("videoUrl");

// Utility function to open and show toast on new tab
function openModifiedLink(url) {
  const modifiedUrl = url.replace("youtube.com", "yout-ube.com");

  // Send a message to background to open new tab + inject script
  chrome.runtime.sendMessage({ action: "openModifiedTab", modifiedUrl });
}

// "Load Video" button
document.getElementById("loadVideo").addEventListener("click", () => {
  const urlText = input.value.trim();
  errorMsg.textContent = "";

  if (!urlText) {
    errorMsg.textContent = "Please paste a YouTube URL.";
    return;
  }

  try {
    const url = new URL(urlText);
    if (url.hostname.includes("youtube.com")) {
      openModifiedLink(url.href);
    } else {
      errorMsg.textContent = "Not a valid YouTube URL.";
    }
  } catch {
    errorMsg.textContent = "Invalid URL format.";
  }
});

// "Pick Current URL" button
document.getElementById("pickUrl").addEventListener("click", async () => {
  errorMsg.textContent = "";

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (tab && tab.url && tab.url.includes("youtube.com/watch")) {
    openModifiedLink(tab.url);
  } else {
    errorMsg.textContent = "Current tab is not a YouTube video.";
  }
});
