export function createApprovalCard(project, step) {
  const card = document.createElement("div");
  card.classList.add("approval-card");

  card.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <label>Duración: <input type="number" value="${project.duration}" class="duration-edit"></label><br>
    <label>Título: <input type="text" value="${project.title}" class="title-edit"></label><br>
    <label>Descripción: <input type="text" value="${project.description}" class="desc-edit"></label><br>
    <button class="save-edit" data-pid="${project.id}">Guardar Edición</button>
    <button class="approve-btn" data-stepid="${step.id}" data-pid="${project.id}">Aprobar</button>
    <button class="reject-btn" data-stepid="${step.id}" data-pid="${project.id}">Rechazar</button>
    <button class="observe-btn" data-stepid="${step.id}" data-pid="${project.id}">Observar</button>
  `;
  return card;
}
