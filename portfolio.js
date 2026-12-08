const btns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll("#grid article");
btns.forEach(b => b.addEventListener("click", () => {
  const f = b.dataset.filter;
  cards.forEach(c => c.classList.toggle("hidden", f !== "all" && c.dataset.type !== f));
  btns.forEach(x => {
    const on = x === b;
    x.classList.toggle("bg-teal-600", on); x.classList.toggle("text-white", on);
    x.classList.toggle("border", !on);
  });
}));
