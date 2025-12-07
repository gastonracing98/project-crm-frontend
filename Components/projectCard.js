export function createProjectCard(project) {
  const div = document.createElement("div");
  div.className = "card";
  div.dataset.id = project.id; // Agrega el ID como data attribute
  div.style.cursor = "pointer"; // Cambia el cursor para indicar que es clickeable

  div.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.status}</p>
    <p>${project.description}</p>
    <p>${project.amount}</p>    
    <p>${project.duration}</p>
    <p>${project.area}</p>
    <p>${project.type}</p>
  `;

  return div;
}