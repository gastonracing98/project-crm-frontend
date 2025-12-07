import { getUsers } from "../Services/userService.js";
import { getStatus } from "../Services/statusService.js";

export function renderFiltersPanel(onFilterChange) {
  const container = document.createElement("div");
  container.classList.add("filters-panel");

  const statusSelect = document.createElement("select");
  const creatorSelect = document.createElement("select");
  const approverSelect = document.createElement("select");

  getStatus().then(statuses => {
          statusSelect.innerHTML = `<option value="">Estado: Todos</option>`;

    statuses.forEach(s => {

      const option = document.createElement("option");
      option.value = s.id;
      option.textContent = s.name;
      statusSelect.appendChild(option);
    });
  });

 getUsers().then(users => {
  creatorSelect.innerHTML = `<option value="">Creador: Todos</option>`;
  approverSelect.innerHTML = `<option value="">Aprobador: Todos</option>`;
    users.forEach(u => {
      
      const optionCreator = document.createElement("option");
      optionCreator.value = u.id;
      optionCreator.textContent = u.name;
      creatorSelect.appendChild(optionCreator);

      const optionApprover = document.createElement("option");
      optionApprover.value = u.id;
      optionApprover.textContent = u.name;
      approverSelect.appendChild(optionApprover);
    });
  });

  [statusSelect, creatorSelect, approverSelect].forEach(select => {
    select.addEventListener("change", () => {
      onFilterChange({
        status: statusSelect.value,
        applicant: creatorSelect.value,
        approvalUser: approverSelect.value
      });
    });
  });
  container.append(statusSelect, creatorSelect, approverSelect);
  return container;
}