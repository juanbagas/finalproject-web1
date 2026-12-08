const form = document.getElementById("regForm");
const rules = {
  firstName: v => !v ? "Nama depan wajib diisi." : v.length > 40 ? "Maksimal 40 karakter." : "",
  lastName:  v => !v ? "Nama belakang wajib diisi." : v.length > 40 ? "Maksimal 40 karakter." : "",
  nim:   v => !v ? "NIM wajib diisi." : !/^\d+$/.test(v) ? "NIM hanya boleh angka." : v.length > 7 ? "Maksimal 7 digit." : "",
  phone: v => !v ? "Nomor telepon wajib diisi." : !/^\d+$/.test(v) ? "Hanya boleh angka." : v.length > 15 ? "Maksimal 15 digit." : "",
  email: v => !v ? "Email wajib diisi." : !/^[A-Za-z0-9.]+@unai\.edu$/.test(v) ? "Gunakan email @unai.edu (bagian depan: huruf, angka, titik)." : "",
  password: v => {
    if (!v) return "Kata sandi wajib diisi.";
    if (v.length < 8 || v.length > 16) return "Panjang harus 8 sampai 16 karakter.";
    if (/[^A-Za-z0-9]/.test(v)) return "Tidak boleh ada simbol atau spasi.";
    if (!/[A-Z]/.test(v)) return "Harus ada huruf kapital.";
    if (!/[a-z]/.test(v)) return "Harus ada huruf kecil.";
    if (!/\d/.test(v)) return "Harus ada angka.";
    return "";
  }
};
function check(id) {
  const input = document.getElementById(id);
  const value = id === "password" ? input.value : input.value.trim();
  const msg = rules[id](value);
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
  if (ok) { alert("Registration Successful"); form.reset(); }
  else { const first = form.querySelector('[aria-invalid="true"]'); if (first) first.focus(); }
});
