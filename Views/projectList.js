import { getProjectById } from '../Services/projectService.js';
import { createProjectDetail } from '../Components/createProjectDetail.js';



export function setupProjectEvents() {
  const projectCards = document.querySelectorAll('.card:not(#title)');
  
  projectCards.forEach(card => {
    card.addEventListener('click', async (e) => {
      // Evitar que se active si se hace clic en elementos interactivos hijos
      if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
        return;
      }


      // Si ya está expandido, contraerlo
      if (card.classList.contains('expanded')) {
        const details = card.nextElementSibling;
        if (details && details.classList.contains('project-details')) {
          details.remove();
        }
        card.classList.remove('expanded');
        return;
      }
      
      try {
        const projectId = card.dataset.id;
        const result = await getProjectById(projectId);
        console.log("pasoooooooooooooo");
        console.log(result);

        // Crear el componente de detalles
        const detailComponent = createProjectDetail(result);
        
        detailComponent.className = 'project-details'; // Usamos la clase existente
        
        // Inserta después de la tarjeta
        card.insertAdjacentElement('afterend', detailComponent);
        card.classList.add('expanded');

        // Manejar clic para cerrar
        const closeHandler = () => {
          detailComponent.remove();
          card.classList.remove('expanded');
          document.removeEventListener('click', outsideClickHandler);
        };
        const outsideClickHandler = (e) => {
          if (!card.contains(e.target) && !detailComponent.contains(e.target)) {
            closeHandler();
          }
        };
        document.addEventListener('click', outsideClickHandler);
      }
      catch (error){
        console.error('Error al mostrar detalles:', error);
        // Mostrar mensaje de error al usuario
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = 'Error al cargar los detalles del proyecto';
        card.insertAdjacentElement('afterend', errorDiv);
        setTimeout(() => errorDiv.remove(), 3000);
      }
    });
  });
}