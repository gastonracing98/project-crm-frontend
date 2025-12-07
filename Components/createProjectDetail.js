import { createStepDetails } from "../Components/createStepShort.js";
import {statusComponent} from "../Components/statusComponent.js";
import {userInfo} from "../Components/userInfo.js";
import { timeLine } from "./timeLine.js";

export function createProjectDetail(project) {
  console.log(project);
  // Función para manejar valores nulos/undefined
  const safeValue = (value, defaultValue = 'No especificado') => {
    return value ?? defaultValue;
  };

  // Función para manejar objetos anidados
  const safeNestedValue = (obj, prop, defaultValue = 'No especificado') => {
    return obj?.[prop] ?? defaultValue;
  };
  const detailDiv = document.createElement('div');
  detailDiv.className = 'detalle-proyecto';
  detailDiv.innerHTML = `
    <div id="project-detail">
      <h2>${safeValue(project.title)}</h2>
      <p class="project-price"><strong></strong> $${safeValue(project.amount, 0).toLocaleString()}</p>
      <p class="project-description"><span class="material-symbols-outlined">description</span><strong>Descripción:</strong> ${safeValue(project.description)}</p>
      <p class="project-area"><span class="material-symbols-outlined">assignment</span><strong>Área:</strong> ${safeNestedValue(project.area, 'name')}</p>
      <p class= "project-type"><span class="material-symbols-outlined">work</span><strong>Tipo:</strong> ${safeNestedValue(project.type, 'name')}</p>
      <p class= "project-duration"><span class="material-symbols-outlined">calendar_month</span><strong>Duración:</strong> ${safeValue(project.duration, 0)} días</p>
      <p class= "project-budget text-norelevant">Presupuesto</p>
      ${statusComponent(safeNestedValue(project.status, 'id'))}
    </div>
  `;
  const userInfoDiv = userInfo(project.user);
  detailDiv.appendChild(userInfoDiv);

  // Crear contenedor de pasos solo si existen
  if (Array.isArray(project.steps) && project.steps.length > 0) {
    const stepsContainer = document.createElement('div');
    stepsContainer.className = "steps-container";

    const stepsTitle = document.createElement("h4");
    stepsTitle.textContent = "Pasos del proyecto:";
    stepsContainer.appendChild(stepsTitle);


    const statusSteps = document.createElement("div");
    statusSteps.className ="status-steps";


    project.steps.forEach((step, i) => {
      // Asegurar que el step tenga la estructura correcta
      const normalizedStep = {
        name: step.name || `Paso ${i + 1}`,
        status: step.status || 'Pendiente',
        ...step
      };
      const stepDiv = createStepDetails(normalizedStep, i + 1);
      
      statusSteps.appendChild(stepDiv);
      statusSteps.appendChild(timeLine());
    });
    stepsContainer.appendChild(statusSteps);
    detailDiv.appendChild(stepsContainer);

  } 
  else{
    const noSteps = document.createElement('p');
    noSteps.textContent = "No hay pasos definidos para este proyecto";
    detailDiv.appendChild(noSteps);
  }
  return detailDiv;
}