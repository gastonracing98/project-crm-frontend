export function statusComponent (idStatus) {
    console.log(idStatus);
    const config = {
    1: { color: "gray", icon: '<span class="material-symbols-outlined">schedule</span>', text: "Pendiente" } ,
    2: { color: "green", icon: '<span class="material-symbols-outlined">check_circle</span>', text: "Aprobado" },
    3: { color: "red", icon: '<span class="material-symbols-outlined">cancel</span>', text: "Rechazado" },
    4: { color: "blue", icon: '<span class="material-symbols-outlined">visibility</span>', text: "Observado" },
  }; 

  const selection = config[idStatus];

    return `
    <p class="parrafo-status text-norelevant" >Estado</p>
    <span class="project-status" style="color: ${selection.color}; border: 1px solid ${selection.color}; padding: 4px; border-radius: 5px;">
      ${selection.icon} ${selection.text}
    </span>
  `;
}