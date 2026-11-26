const dropdownList = document.querySelector(".finder-dropdown-list");
const dropdownButton = document.getElementById("finder-dropdown-button");
const resultCard = document.querySelector(".finder-result");
const finderButton = document.querySelector(".finder-button");
const dropdownListItems = document.querySelectorAll(
  ".finder-dropdown-list-item",
);

let lang = undefined;

async function fetchingData(lang) {
  const api = `https://api.github.com/search/repositories?q=${lang}`;
  try {
    const res = await fetch(api);
    if (!res.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await res.json();
    return result;
  } catch (err) {
    console.error(err.message);
  }
}

dropdownButton.addEventListener("click", () => {
  dropdownList.classList.toggle("hidden");
});

async function findRepository(value) {
  lang = value;
  dropdownButton.textContent = value;
  const data = await fetchingData(value);
  const randomIndex = Math.floor(Math.random() * data.items.length);
  const {
    full_name,
    description,
    language,
    forks_count,
    open_issues,
    stargazers_count,
    ...other
  } = data.items[randomIndex];
  dropdownList.classList.add("hidden");
  createCard({
    full_name,
    description,
    stargazers_count,
    language,
    forks_count,
    open_issues,
  });
}

dropdownListItems.forEach((itemList) => {
  itemList.addEventListener("click", async () => {
    const selectedValue = itemList.dataset.lang;
    await findRepository(selectedValue);
    finderButton.textContent = "Refresh";
  });
});

finderButton.addEventListener("click", async () => {
  await findRepository(lang);
  finderButton.textContent = "Refresh";
});

function createCard(data) {
  resultCard.innerHTML = "";
  resultCard.innerHTML = `
    <div class="finder-result-card">
        <h4 class="finder-result-card-title">${data.full_name}</h4>
        <p class="finder-result-card-desc">
            ${data.description}
        </p>
        <div class="finder-result-card-details">
            <p class="finder-result-card-item">${data.language}</p>
            <p class="finder-result-card-item">${data.stargazers_count}</p>
            <p class="finder-result-card-item">${data.forks_count}</p>
            <p class="finder-result-card-item">${data.open_issues}</p>
        </div>
    </div>
  `;
}

async function init() {
  const data = await fetchingData("javascript");

  console.log(data);
}

init();
