import { renderProjects } from './Views/homeView.js';
import { renderCreateProject } from './Views/createProjectView.js';
import { setupProjectEvents } from './Views/projectList.js';
import { renderSidebar } from './Components/sidebar.js';
import { renderApprovalView } from "./Views/approvalView.js";
import { buttonLogOut } from './Components/buttonLogOut.js';
import { renderLogIn } from './Views/logInView.js';

function router() {
  console.log("ROUTER");
  const route = location.hash || '#/';
  const header = document.getElementById("header");
  const app = document.getElementById('app');
  const body = document.getElementById('body');
  console.log("Router ejecutado. Ruta:", route);

  if (!app || !header) {
    console.warn("Elemento #app o #header no encontrado");
    return;
  }

  app.innerHTML = ''; // Limpiar vista principal

  const userId = localStorage.getItem("userId");

  // 🔐 Proteger todas las rutas excepto login
  if (!userId && route !== "#/logIn") {
    location.hash = "#/logIn";
    return;
  }
      // 👤 Si está logueado, pero entra a #/logIn manualmente, redirigir a home
  if (userId && route === "#/logIn") {
    location.hash = "#/";
    return;
  }

  // 💡 Mostrar layout si está logueado
  if (userId) {
    header.classList.remove("hidden");
    document.getElementById("layout")?.classList.remove("hidden");
  }


  switch (route) {
    case '#/':
      renderProjects(app, header);
      break;
    case '#/logIn':
      renderLogIn(body);
      break;
    case '#/proyectos/nuevo':
      renderCreateProject(app);
      break;
    case "#/aprobar":
      renderApprovalView(app);
      break;
    default:
      app.innerHTML = '<h2>404 - Página no encontrada</h2>';
  }
}


// Separado: listeners de layout
function setupLayoutEvents() {
  console.log("SETUP");
  const toggleBtn = document.getElementById("toggleSidebar");
  const sidebar = document.getElementById("sidebar");
  const layout = document.getElementById("layout");
  const logo = document.querySelector('.logo-user');

  if (toggleBtn && sidebar && layout) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("hidden");
      layout.classList.toggle("sidebar-visible");
    });
  }

  if (logo) {
  logo.addEventListener('click', () => {
    console.log("entrooooo");
  let existingBtn = document.getElementById('button-logOut');

  if (existingBtn) {
    existingBtn.classList.toggle('oculto');
  } else {
    const logoutBtn = buttonLogOut(); // crea el botón
    logo.appendChild(logoutBtn);      // lo inserta
    logoutBtn.addEventListener("click", () => {
      localStorage.clear();
      console.log("Sesión cerrada");
      location.hash = '#/logIn';
    });
  }
})
  }
 
}

function initApp() {
  console.log("INIT");
  const userId = localStorage.getItem("idUser");
  const sidebar = document.getElementById("sidebar");
  if (sidebar) renderSidebar();
  setupLayoutEvents();
  setupProjectEvents();
 if (!userId) {
  console.log("NO ESTÁS LOGEADO");
  
  location.hash = "#/logIn"; // Redirige al login
  
} /*else {
  // Ya está logueado
  console.log("LOGEADO");
  const sidebar = document.getElementById("sidebar");
  if (sidebar) renderSidebar();
  setupLayoutEvents();
  setupProjectEvents();
}*/
  console.log("aNTES DEL ROUTER");

  router(); // Renderizar según la ruta
  
}

console.log("ADDEVENT");
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(initApp, 0); // Esperá al render completo
});
window.addEventListener('hashchange', router);