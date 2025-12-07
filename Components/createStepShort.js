export function createStepDetails(step, stepNum) {
  const div = document.createElement('div');
  div.innerHTML = `
    
    <strong>Paso ${stepNum}</strong>: ${step.status.name} | <strong>Role: </strogn> ${step.approverRole.id} | <strong>ID: </strong>${step.id}<br>
    <button class="ver-mas">›</button>
    `;
  return div;
}

  
  
  
