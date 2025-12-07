import { getProjects, getProjectById, patchProject, sendProjectDecision } from "../Services/projectService.js";
import { createApprovalCard } from "../Components/approvalCard.js";

export async function renderApprovalView(container) {
  container.innerHTML = ""; // Siempre limpiar el contenedor
  container.innerHTML += "<h2>Proyectos para Aprobar</h2>";  
  const userId = parseInt(localStorage.getItem("userId"), 10);
const roleId = parseInt(localStorage.getItem("roleId"), 10);

  const filteredProjects = await getProjects({ approvalUser: userId });
  const detailedProjects = await Promise.all(filteredProjects.map(p => getProjectById(p.id)));

  console.log("ya traje los datos ");
    console.log(filteredProjects);    

    const approvable = detailedProjects.flatMap(p =>
        p.steps.filter(s=> (s.status.id == 1 || s.status.id == 4 )&& s.approverRole.id == roleId)
        .map(s => ({ step: s, project: p })) // 💡 incluís el proyecto

    );
    console.log(detailedProjects);
    console.log(detailedProjects[0].steps);

    
   console.log(approvable);
   console.log("sdasdadadada");

   console.log(userId);
   console.log(roleId);

  if (approvable.length === 0) {
    container.innerHTML += "<p>No hay proyectos para aprobar.</p>";
    return;
  }

  approvable.forEach(({ step, project }) => {
    const card = createApprovalCard(project, step);
    container.appendChild(card);
  });

if (!container.hasListener) {
  container.addEventListener("click", async (e) => {
    const pid = e.target.dataset.pid;
    const stepId = e.target.dataset.stepid;
    console.log(pid);
    if (e.target.classList.contains("save-edit")) {
      const parent = e.target.closest(".approval-card");
      const title = parent.querySelector(".title-edit").value;
      const desc = parent.querySelector(".desc-edit").value;
      const duration = parent.querySelector(".duration-edit").value;

      try {
        await patchProject(pid, { title, description: desc, duration });
        alert("Proyecto actualizado");
      } catch (err) {
        alert("Error al actualizar: " + err.message);
      }
    }

    if (["approve-btn", "reject-btn", "observe-btn"].some(cls => e.target.classList.contains(cls))) {
      
      let status = "";
      if (e.target.classList.contains("approve-btn")) status = "2";
      if (e.target.classList.contains("reject-btn")) status = "3";
      if (e.target.classList.contains("observe-btn")) status = "4";

      const obs = prompt("Ingrese una observación:");
          console.log(pid);

      try {
        await sendProjectDecision(pid, {
          id: stepId,
          user: userId,
          status,
          observation: obs
        });
        alert("Decisión enviada");
        container.innerHTML = "";
        await renderApprovalView(container); // Recarga limpia

      } catch (err) {
        alert("Error al enviar decisión: " + err.message);
      }
    }
  });

  container.hasListener = true; // Marcar que ya tiene listener
}

}