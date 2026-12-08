// Skala nilai UNAI: [batas bawah, huruf, poin]
const scale = [
  [96,"A",4.00],[90,"A-",3.67],[86,"B+",3.33],[80,"B",3.00],
  [76,"B-",2.67],[70,"C+",2.33],[65,"C",2.00],[60,"C-",1.67],
  [55,"D+",1.33],[50,"D",1.00],[0,"F",0.00]
];
const $ = id => document.getElementById(id);
const form = $("gradeForm"), feedback = $("feedback"), historyList = $("historyList");

function convert(avg) {
  const rounded = Math.round(avg);
  return scale.find(s => rounded >= s[0]);
}
function setError(id, msg) {
  document.querySelector('.err[data-for="' + id + '"]').textContent = msg;
  $(id).classList.toggle("border-red-500", !!msg);
  $(id).classList.toggle("border-stone-300", !msg);
}
function showFeedback(msg, ok) {
  feedback.textContent = msg;
  feedback.className = "text-sm rounded-lg px-3 py-2 " + (ok ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800");
}
function validate() {
  let valid = true;
  const name = $("name").value.trim(), nim = $("nim").value.trim();
  if (!name) { setError("name", "Nama wajib diisi."); valid = false; } else setError("name", "");
  if (!nim) { setError("nim", "NIM wajib diisi."); valid = false; }
  else if (!/^\d+$/.test(nim)) { setError("nim", "NIM hanya boleh angka."); valid = false; }
  else setError("nim", "");
  ["t1","t2","t3"].forEach(id => {
    const raw = $(id).value.trim(), v = Number(raw);
    if (raw === "") { setError(id, "Wajib diisi."); valid = false; }
    else if (isNaN(v) || v < 0 || v > 100) { setError(id, "Harus 0 sampai 100."); valid = false; }
    else setError(id, "");
  });
  return valid;
}
function updateHistoryEmpty() {
  $("emptyHistory").classList.toggle("hidden", historyList.children.length > 0);
}

form.addEventListener("submit", e => {
  e.preventDefault();
  if (!validate()) { showFeedback("Perhitungan gagal. Periksa kolom yang ditandai merah.", false); return; }
  const name = $("name").value.trim(), nim = $("nim").value.trim();
  const avg = (Number($("t1").value) + Number($("t2").value) + Number($("t3").value)) / 3;
  const [, letter, point] = convert(avg);

  $("rName").textContent = name;
  $("rNim").textContent = nim;
  $("rAvg").textContent = avg.toFixed(2);
  $("rLetter").textContent = letter;
  $("rPoint").textContent = point.toFixed(2);
  $("emptyMsg").classList.add("hidden");
  $("report").classList.remove("hidden");

  const li = document.createElement("li");
  li.className = "flex flex-wrap justify-between gap-2 p-3 rounded-lg bg-stone-100 dark:bg-slate-700";
  const left = document.createElement("span");
  left.textContent = name + " (" + nim + ")";
  const right = document.createElement("span");
  right.className = "font-semibold";
  right.textContent = avg.toFixed(2) + " | " + letter + " | " + point.toFixed(2);
  li.append(left, right);
  historyList.prepend(li);
  updateHistoryEmpty();
  showFeedback("Perhitungan berhasil.", true);
});

$("resetBtn").addEventListener("click", () => {
  form.reset();
  ["name","nim","t1","t2","t3"].forEach(id => setError(id, ""));
  feedback.className = "hidden";
  $("report").classList.add("hidden");
  $("emptyMsg").classList.remove("hidden");
});
$("clearHistory").addEventListener("click", () => { historyList.innerHTML = ""; updateHistoryEmpty(); });

// Tabel referensi konversi (dibuat otomatis dari array scale)
(function () {
  const body = $("scaleBody");
  if (!body) return;
  scale.forEach((s, i) => {
    const upper = i === 0 ? 100 : scale[i - 1][0] - 1;
    const tr = document.createElement("tr");
    tr.className = "border-t border-stone-200 dark:border-slate-700";
    [s[0] + " - " + upper, s[1], s[2].toFixed(2)].forEach(t => {
      const td = document.createElement("td");
      td.className = "py-1 pr-4";
      td.textContent = t;
      tr.append(td);
    });
    body.append(tr);
  });
})();
