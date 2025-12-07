export function renderSidebar() {
  const sidebar = document.getElementById("sidebar");
  const header = document.querySelector("#header");

  if (!sidebar || !header) return;

  // Evitá duplicar el botón
  if (!document.getElementById("toggleSidebar")) {
    const buttonHTML = `<button id="toggleSidebar" class="toggle-btn">☰</button>`;
    header.insertAdjacentHTML("afterbegin", buttonHTML);
  }

  // Evitá duplicar contenido del sidebar
  if (sidebar.innerHTML.trim() === "") {
    sidebar.innerHTML = `
      <h3>Menú</h3>
      <button onclick="location.hash = '#/'">Ver proyectos</button>
      <button onclick="location.hash = '#/proyectos/nuevo'">Nuevo proyecto</button>
      <button onclick="location.hash = '#/aprobar'">Aprobar</button>
    `;
  }
}
