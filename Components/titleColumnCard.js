export function createTitleColumn() {
  const div = document.createElement("div");
  div.className = "card";
  div.id= "title";

  div.innerHTML = `
    <p><strong>Título</strong></p>
    <p><strong>Estado</strong></p>
    <p><strong>Descripción</strong> </p>
    <p><strong>Monto</strong></p>    
    <p><strong>Duración (días)</strong></p>
    <p><strong>Area</strong></p>
    <p><strong>Tipo de Proyecto</strong></p>
  `;

  return div;
}