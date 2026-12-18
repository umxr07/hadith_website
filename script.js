const ITEMS_PER_PAGE = 10;
let currentPage = 1;

const list = document.getElementById("hadith-list");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");
const pageCount = document.getElementById("page-count");
const pageNumbers = document.getElementById("page-numbers");
const languageInputs = [...document.querySelectorAll(".language-toggle input")];

function selectedLanguages() {
  return languageInputs.filter(input => input.checked).map(input => input.value);
}

function translationBlock(label, text, className = "", direction = "ltr") {
  if (!text) return "";
  return `
    <section class="translation" dir="${direction}">
      <h3 class="translation-label">${label}</h3>
      <p class="${className}">${text}</p>
    </section>`;
}

function createCard(hadith) {
  const languages = selectedLanguages();
  const blocks = [];

  if (languages.includes("arabic")) blocks.push(translationBlock("ARABIC", hadith.arabic, "arabic-text", "rtl"));
  if (languages.includes("english")) blocks.push(translationBlock("ENGLISH", hadith.english));
  if (languages.includes("romanUrdu")) blocks.push(translationBlock("ROMAN URDU", hadith.romanUrdu, "roman-text"));
  if (languages.includes("urdu")) blocks.push(translationBlock("اردو", hadith.urdu, "urdu-text", "rtl"));

  return `
    <article class="hadith-card">
      <div class="card-top">
        <span class="hadith-number">HADITH ${String(hadith.id).padStart(2, "0")}</span>
        <span class="reference">${hadith.source}</span>
      </div>
      <p class="narrator">${hadith.narrator}</p>
      <p class="prophetic-intro">Rasulullah ﷺ ne farmaya:</p>
      ${blocks.length ? blocks.join("") : '<p class="empty-state">Select at least one language to read the Hadith.</p>'}
      <div class="card-footer">
        <span class="grade">${hadith.grade}</span>
        <a class="source-link" href="${hadith.url}" target="_blank" rel="noopener noreferrer">View source ↗</a>
      </div>
    </article>`;
}

function render() {
  const totalPages = Math.max(1, Math.ceil(hadiths.length / ITEMS_PER_PAGE));
  currentPage = Math.min(currentPage, totalPages);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleHadiths = hadiths.slice(start, start + ITEMS_PER_PAGE);

  list.innerHTML = visibleHadiths.length
    ? visibleHadiths.map(createCard).join("")
    : '<div class="empty-state">No Hadith entries have been added yet.</div>';

  pageCount.textContent = `Page ${currentPage} of ${totalPages}`;
  previousButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === totalPages;

  pageNumbers.innerHTML = Array.from({ length: totalPages }, (_, index) => {
    const page = index + 1;
    return `<button class="page-number ${page === currentPage ? "active" : ""}" data-page="${page}" aria-label="Go to page ${page}" ${page === currentPage ? 'aria-current="page"' : ""}>${page}</button>`;
  }).join("");

  pageNumbers.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      currentPage = Number(button.dataset.page);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

previousButton.addEventListener("click", () => {
  if (currentPage > 1) currentPage--;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

nextButton.addEventListener("click", () => {
  const totalPages = Math.ceil(hadiths.length / ITEMS_PER_PAGE);
  if (currentPage < totalPages) currentPage++;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

languageInputs.forEach(input => input.addEventListener("change", render));

render();
