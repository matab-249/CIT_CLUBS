document.getElementById("exploreBtn").onclick = function() {
  document.getElementById("clubsSection").classList.remove("hidden");
  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: "smooth"
  });
};

function showLink(url) {
  document.getElementById("registerBox").classList.remove("hidden");
  document.getElementById("registerLink").href = url;
}
