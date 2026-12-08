let count = 0;

document.getElementById("btn").addEventListener("click", () => {
  count++;
  document.getElementById("count").textContent = count + "번 눌렀어요";
});

document.getElementById("date").textContent = document.lastModified;
