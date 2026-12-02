const btn = document.getElementById("orderBtn");
const msg = document.getElementById("msg");
let count = 0;

btn.addEventListener("click", () => {
  count++;
  msg.textContent = `Added ${count} cupcake(s) to your order!`;
});
