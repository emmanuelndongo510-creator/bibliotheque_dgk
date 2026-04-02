const search = document.getElementById("search");
const category = document.getElementById("category");
const cards = document.querySelectorAll(".pdf-card");

function filterDocuments() {
  let searchValue = search.value.toLowerCase();
  let categoryValue = category.value;

  cards.forEach(function(card) {
    let text = card.textContent.toLowerCase();
    let cardCategory = card.getAttribute("data-category");

    let matchSearch = text.includes(searchValue);
    let matchCategory = categoryValue === "all" || cardCategory === categoryValue;

    if (matchSearch && matchCategory) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

search.addEventListener("keyup", filterDocuments);
category.addEventListener("change", filterDocuments);

function uploadPDF() {
  const fileInput = document.getElementById("upload");
  const nameInput = document.getElementById("docName");

  let file = fileInput.files[0];
  let name = nameInput.value;

  if (!file || !name) {
    alert("Veuillez remplir tous les champs");
    return;
  }

  let url = URL.createObjectURL(file);

  let card = document.createElement("div");
  card.classList.add("pdf-card");

  card.innerHTML = `
    <h3>📄 ${name}</h3>
    <p><strong>Nouveau document</strong></p>
    <div class="buttons">
      <a href="${url}" target="_blank">📖 Lire</a>
      <a href="${url}" download>⬇️ Télécharger</a>
      <button onclick="previewPDF('${url}')">👁️ Aperçu</button>
    </div>
  `;

  document.querySelector(".pdf-list").appendChild(card);

  fileInput.value = "";
  nameInput.value = "";
}

function previewPDF(url) {
  document.getElementById("preview").src = url;
}
