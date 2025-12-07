import { createProject } from '../Services/projectService.js';
import { getAreas } from '../Services/areaService.js';
import { getTypes } from '../Services/projectTypeService.js';
import { createSelect } from '../Components/selectCard.js';

export async function renderCreateProject(app) {
  app.innerHTML = `<h2>Crear Proyecto</h2>
  <div id="formContainer"></div>
  <div id="responseMessage"></div>`;
  const formContainer = document.getElementById('formContainer');

  const form = document.createElement('form');
  form.id = 'projectForm';

  form.innerHTML = `
    <label>Título: <input type="text" name="title" required /></label><br>
    <label>Descripción: <input type="text" name="description" required /></label><br>
    <label>Monto: <input type="number" name="amount" required /></label><br>
    <label>Duración: <input type="text" name="duration" required /></label><br>
  `;

  try {
    const [areas, types] = await Promise.all([getAreas(), getTypes()]);
    form.prepend(
      createSelect({ id: 'area', label: 'Área', options: areas }),
      createSelect({ id: 'type', label: 'Tipo', options: types })
    );
  } 
  catch (error) {
    formContainer.innerHTML = `<p style="color:red;">Error al cargar datos: ${error.message}</p>`;
    return;
  }
  
  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Crear';
  form.appendChild(button);

  formContainer.appendChild(form);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    console.log(data);


    data.user = parseInt(localStorage.getItem("userId"), 10)
    
    try {
      const result = await createProject(data);
      document.getElementById('responseMessage').innerHTML = `<p style="color:green;">Proyecto creado con ID: ${result.data.id}</p>`;
      form.reset();
      console.log(result); 

    }
    catch (error) {
      document.getElementById('responseMessage').innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
    }
  });
}