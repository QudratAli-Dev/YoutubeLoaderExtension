(function showToastOnPage() {
  const toast = document.createElement("div");
  toast.textContent = "✅ Video loaded via YouTube Loader!";
  
  // Centered positioning
  toast.style.position = "fixed";
  toast.style.top = "50%";
  toast.style.left = "50%";
  toast.style.transform = "translate(-50%, -50%)";
  toast.style.background = "#4CAF50";
  toast.style.color = "#fff";
  toast.style.padding = "16px 24px";
  toast.style.borderRadius = "8px";
  toast.style.fontSize = "16px";
  toast.style.fontWeight = "500";
  toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
  toast.style.zIndex = "999999";
  toast.style.opacity = "0";
  toast.style.transition = "opacity 0.8s ease";
  toast.style.textAlign = "center";
  toast.style.maxWidth = "80%";
  toast.style.lineHeight = "1.5";
  toast.style.pointerEvents = "none"; // Prevent blocking clicks

  document.body.appendChild(toast);

  // Fade in
  setTimeout(() => (toast.style.opacity = "1"), 100);

  // Keep visible for 5s, then fade out
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 800);
  }, 15000);
})();
