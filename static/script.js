const input = document.getElementById("chapaInput");
const plate = document.getElementById("plate");
const plateText = document.getElementById("plateText");
const form = document.getElementById("formChapa");
const status = document.getElementById("status");
const log = document.getElementById("log");

function formatPreview(value) {
  const clean = value.toUpperCase();
  const chars = clean.padEnd(7, "—").split("");
  return chars.join(" ");
}

input.addEventListener("input", () => {
  input.value = input.value.toUpperCase();
  plateText.textContent = input.value
    ? formatPreview(input.value)
    : "— — — — — — —";
  plate.classList.remove("is-valid", "is-invalid");
  status.textContent = "";
  status.className = "status";
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const chapa = input.value.trim();
  if (!chapa) return;

  const res = await fetch("/validar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chapa }),
  });
  const data = await res.json();

  plate.classList.remove("is-valid", "is-invalid");
  void plate.offsetWidth; // reinicia la animación aunque se repita el resultado
  plate.classList.add(data.valida ? "is-valid" : "is-invalid");

  status.textContent = data.valida ? "✔ CHAPA VÁLIDA" : "✘ CHAPA INVÁLIDA";
  status.className = "status " + (data.valida ? "valida" : "invalida");

  const item = document.createElement("li");
  const time = new Date().toLocaleTimeString("es-PY", { hour12: false });
  item.innerHTML = `
    <span>[${time}] ${data.chapa}</span>
    <span class="${data.valida ? "tag-valida" : "tag-invalida"}">${data.valida ? "VÁLIDA" : "INVÁLIDA"}</span>
  `;
  log.appendChild(item);
});
