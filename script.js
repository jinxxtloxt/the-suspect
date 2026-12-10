const screens = [...document.querySelectorAll(".screen")];

function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.toggle("active", screen.id === id);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.go));
});

document.getElementById("yes").addEventListener("click", () => {
  showScreen("verdict");
});

document.getElementById("no").addEventListener("click", () => {
  const error = document.getElementById("error");
  error.textContent = "خطای ۴۰۳ | پاسخ نامعتبر است. دوباره تلاش کن.";
  error.classList.remove("shake");
  void error.offsetWidth;
  error.classList.add("shake");
});

document.querySelectorAll(".choose-penalty").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("finalPenalty").textContent = button.dataset.penalty;
    showScreen("final");
  });
});

document.getElementById("restart").addEventListener("click", () => {
  document.getElementById("error").textContent = "";
  showScreen("home");
});
