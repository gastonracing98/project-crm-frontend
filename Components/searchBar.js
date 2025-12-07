export function renderSearchBar(onSearch) {
  const form = document.createElement('form');
  form.classList.add('search-bar');
  form.innerHTML = `
    <input type="text" placeholder="Buscar por título..." id="searchInput" />
    <button type="submit">Buscar</button>
  `;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = form.querySelector("#searchInput").value.trim();
    onSearch(query);
  });
 
  return form;
}
