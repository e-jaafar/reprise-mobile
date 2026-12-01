const form = document.querySelector("#fiche");
const type = form.elements.type;
const subject = form.elements.sujet;
const model = form.elements.modele;
const detail = form.elements.detail;
const result = document.querySelector("#resultat");
const summary = document.querySelector("#resume");
const download = document.querySelector("#telecharger");
const status = document.querySelector("#statut");
const repairOptions = Array.from(subject.options).slice(1).map(option => option.value);
const shoppingLinks = document.querySelectorAll("[data-shopping]");
const shoppingOptions = Array.from(shoppingLinks, link => link.dataset.shopping);

function setRequest(kind, choice = "") {
  const shopping = kind === "Disponibilité";
  const options = shopping ? shoppingOptions : repairOptions;

  type.value = kind;
  subject.replaceChildren(new Option("Choisir", ""), ...options.map(value => new Option(value)));
  subject.value = choice;
  document.querySelector("#sujet-label").textContent = shopping ? "Gamme recherchée" : "Intervention";
  document.querySelector("#detail-label").textContent = shopping ? "Vos critères" : "Que se passe-t-il ?";
  document.querySelector("#modele-facultatif").hidden = !shopping;
  model.required = !shopping;
  model.setCustomValidity("");
  model.placeholder = shopping ? "Ex. Galaxy S24" : "Ex. iPhone 13";
  detail.placeholder = shopping ? "Ex. 128 Go, couleur indifférente." : "Ex. L’écran ne répond plus depuis une chute.";
  result.hidden = true;
}

type.addEventListener("change", () => setRequest(type.value));
setRequest(type.value);

for (const link of document.querySelectorAll("[data-repair], [data-shopping]")) {
  link.addEventListener("click", event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;

    const { repair, shopping } = link.dataset;
    setRequest(repair ? "Réparation" : "Disponibilité", repair ?? shopping);
    model.focus({ preventScroll: true });
  });
}

form.addEventListener("input", () => {
  model.setCustomValidity("");
  result.hidden = true;
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const shopping = type.value === "Disponibilité";
  const modelName = model.value.trim();

  if (!shopping && !modelName) {
    model.setCustomValidity("Indiquez la marque et le modèle de votre téléphone.");
    model.reportValidity();
    return;
  }

  summary.value = [
    "REPRISE MOBILE · FICHE DE DÉMONSTRATION",
    `Demande : ${type.value}`,
    `${shopping ? "Gamme" : "Intervention"} : ${subject.value}`,
    modelName && `Appareil : ${modelName}`,
    detail.value.trim() && `Détails : ${detail.value.trim()}`
  ].filter(Boolean).join("\n");

  if (download.href.startsWith("blob:")) URL.revokeObjectURL(download.href);
  download.href = URL.createObjectURL(new Blob([summary.value + "\n"], { type: "text/plain;charset=utf-8" }));
  download.download = "fiche-reprise-mobile.txt";
  status.textContent = "";
  result.hidden = false;
  document.querySelector("#resultat-titre").focus();
});

document.querySelector("#copier").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(summary.value);
    status.textContent = "Fiche copiée.";
  } catch {
    summary.focus();
    summary.select();
    status.textContent = "Le texte est sélectionné. Copiez-le avec votre clavier.";
  }
});

form.querySelector('button[type="submit"]').disabled = false;
