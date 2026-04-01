const articles = [
  {
    title: "Sun'iy intellekt yordamida tibbiy tasvirlarni tahlil qilish",
    keywords: "sun'iy intellekt, tibbiyot, computer vision",
    author: "D. Karimov"
  },
  {
    title: "Ta'limda adaptiv platformalarning samaradorligi",
    keywords: "pedagogika, e-learning, analytics",
    author: "M. Yo'ldosheva"
  },
  {
    title: "Kichik biznesda raqamli transformatsiya strategiyalari",
    keywords: "iqtisodiyot, innovatsiya, biznes",
    author: "A. Rahmonov"
  }
];

const articleList = document.getElementById("articleList");
const searchInput = document.getElementById("searchInput");

function renderArticles(query = "") {
  const normalized = query.trim().toLowerCase();
  const filtered = articles.filter(({ title, keywords, author }) =>
    [title, keywords, author].some((value) => value.toLowerCase().includes(normalized))
  );

  articleList.innerHTML = filtered.length
    ? filtered
        .map(
          (item) => `
            <li>
              <strong>${item.title}</strong><br />
              <small>Muallif: ${item.author}</small><br />
              <small>Kalit so'zlar: ${item.keywords}</small>
            </li>
          `
        )
        .join("")
    : "<li>So'rov bo'yicha maqolalar topilmadi.</li>";
}

searchInput.addEventListener("input", (event) => {
  renderArticles(event.target.value);
});

const submissionForm = document.getElementById("submissionForm");
const formMessage = document.getElementById("formMessage");

submissionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(submissionForm);
  const title = formData.get("title");

  formMessage.textContent = `"${title}" maqolangiz qabul qilindi. Tahririyat siz bilan email orqali bog'lanadi.`;
  submissionForm.reset();
});

renderArticles();
