import { getProjects } from "../Services/projectService.js";
import { createProjectCard } from "../Components/projectCard.js";

export async function renderProjects(container) {
  container.innerHTML = '<h2>Proyectos</h2> <div id="project-list" class="grid"></div>'; //container es el main id="app"

  const listContainer = container.querySelector('#project-list');

  try {
    const projects = await getProjects();
    projects.forEach(project => {
      const card = createProjectCard(project); 
      listContainer.appendChild(card);
    });
  } 
  catch (error) {
    listContainer.innerHTML = `<p class="error">Error al cargar los proyectos: ${error.message}</p>`;
  }
}