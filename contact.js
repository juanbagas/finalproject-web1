const form = document.getElementById("contactForm");
const statusBox = document.getElementById("cStatus");
const rules = {
  cName: v => !v ? "Nama wajib diisi." : "",
  cEmail: v => !v ? "Email wajib diisi." : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Format email tidak valid." : "",
  cMsg: v => !v ? "Pesan wajib diisi." : v.length < 10 ? "Pesan minimal 10 karakter." : ""
};
function check(id) {
  const input = document.getElementById(id);
  const msg = rules[id](input.value.trim());
  document.querySelector('.err[data-for="' + id + '"]').textContent = msg;
  input.classList.toggle("border-red-500", !!msg);
  input.classList.toggle("border-stone-300", !msg);
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  return !msg;
}
Object.keys(rules).forEach(id => document.getElementById(id).addEventListener("blur", () => check(id)));
form.addEventListener("submit", e => {
  e.preventDefault();
  let ok = true;
  Object.keys(rules).forEach(id => { if (!check(id)) ok = false; });
  if (!ok) { statusBox.classList.add("hidden"); return; }
  statusBox.textContent = "Terima kasih, " + document.getElementById("cName").value.trim() + "! Pesan Anda sudah diterima (demo, tidak dikirim ke server).";
  statusBox.classList.remove("hidden");
  form.reset();
});