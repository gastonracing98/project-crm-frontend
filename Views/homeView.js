import { getProjectById, getProjects } from "../Services/projectService.js";
import { createProjectCard } from "../Components/projectCard.js";
import { createTitleColumn } from "../Components/titleColumnCard.js";
import { setupProjectEvents } from './projectList.js';
import { renderSearchBar } from "../Components/searchBar.js";
import {renderFiltersPanel} from "../Components/filterPanel.js"
import { buttonLogOut } from "../Components/buttonLogOut.js"; 

export function renderHome(container) {
  container.innerHTML = `
    <section>
      <h2>Bienvenido al CRM</h2>
      <p>Selecciona una sección desde el menú.</p>
    </section>
  `;
}

export async function renderProjects(container, header) {
  const loginView = document.getElementById("login-view");
  if(loginView){
    loginView.remove();
  }
  

  container.innerHTML = '<h2>Proyectos</h2><div id="table-project"></div>';

  const searchState = { title: "", status: "", applicant: "", approvalUser: "" };
  const table_project = document.getElementById('table-project');

  // Crear y agregar filtros
  const filtersPanel = renderFiltersPanel(async (filters) => {
    Object.assign(searchState, filters);
    const projects = await getProjects(searchState);
    renderProjectResults(projects);
  });

  const filtersDiv = document.createElement("div");
  filtersDiv.classList.add("filters-container");
  filtersDiv.appendChild(filtersPanel);
  table_project.appendChild(filtersDiv);

  // Crear y agregar barra de búsqueda
  const searchBar = renderSearchBar(async (title) => {
    searchState.title = title;
    const projects = await getProjects(searchState);
    renderProjectResults(projects);
  });

  const searchHeader = document.getElementById('search-header');
  if (searchHeader) {
    searchHeader.innerHTML = '';
    searchHeader.appendChild(searchBar);
  }

  // Crear y agregar contenedor de proyectos
  const project_list = document.createElement('div');
  project_list.id = "project-list";
  project_list.classList.add("grid");
  table_project.appendChild(project_list);

  // Función para renderizar resultados
  function renderProjectResults(projects) {
    project_list.innerHTML = '';
    project_list.appendChild(createTitleColumn());

    if (projects.length === 0) {
      project_list.innerHTML = "<p>No se encontraron proyectos.</p>";
      return;
    }

    projects.forEach(p => {
      const card = createProjectCard(p);
      project_list.appendChild(card);
    });
    setupProjectEvents();
  }

  // Obtener y mostrar los proyectos iniciales
  const projects = await getProjects();
  renderProjectResults(projects);

  // Botón de logout (logo arriba)
  const logo = document.querySelector('.logo-user');
  if (logo && !document.getElementById('button-logOut')) {
    const logoutBtn = buttonLogOut();
    logo.appendChild(logoutBtn);

    logoutBtn.addEventListener("click", () => {
      localStorage.clear();
      location.hash = "#/logIn";
    });
  }

  // Asegurar que si ya existe el botón, funcione igual
  const existingBtn = document.getElementById('button-logOut');
  if (existingBtn) {
    existingBtn.addEventListener("click", () => {
      localStorage.clear();
      location.hash = '#/logIn';
    });
  }
}