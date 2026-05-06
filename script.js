function toggleTerminal() {
  const terminal = document.getElementById("terminal");
  const btn = document.querySelector(".terminal-btn");


  if (terminal.style.display === "none") {
    terminal.style.display = "block";
    btn.textContent = "Mischief managed!";
  } else {
    terminal.style.display = "none";
    btn.textContent = "I solemnly swear, that I am up to no good.";
  }
}