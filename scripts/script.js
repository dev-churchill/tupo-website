document.getElementById("year").textContent = new Date().getFullYear();
function unlock(name) {
  window.location.href = "https://wa.me/254711367728?text=" + encodeURIComponent("Hi TUPO, I want to unlock chat with " + name + " for KSh 100");
}
