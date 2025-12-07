import { getUsers } from "../Services/userService.js";
import { createSelect } from "../Components/selectCard.js";

export async function renderLogIn(body) {
 
  const createLogInView = document.createElement("div");
  createLogInView.id = "login-view";
  body.appendChild(createLogInView);
  
  const loginView = document.getElementById("login-view");
  const layout = document.getElementById("layout");
  const header = document.getElementById("header");

  //login_view.classList.add("hidden");
  layout.classList.add("hidden");
  header.classList.add("hidden");
  loginView.innerHTML = `
    <div id="login-card">
      <div id="logo-inicioSesion"><img src="../Assets/crm-logo.png" alt="Logo crm"><p>Inicia Sesión</p></div>
      <div id="formContainer"></div>
      <div id="responseMessage"></div>
    </div>
  `;
  const formContainer = document.getElementById("formContainer");
  const form = document.createElement("form");
  form.id = "userForm";

  try {
    const [users] = await Promise.all([getUsers()]);
    form.prepend(createSelect({ id: "user", options: users }));
  } catch (error) {
    formContainer.innerHTML = `<p style="color:red;">Error al cargar datos: ${error.message}</p>`;
    return;
  }

  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Ingresar";
  form.appendChild(button);
  formContainer.appendChild(form);

  // ✅ Esperar un "tick" para que el DOM esté listo
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const select = document.getElementById("user");
  const selectedOption = select.options[select.selectedIndex];

  const userId = selectedOption.value;
  const roleId = selectedOption.dataset.roleid;

  localStorage.setItem("userId", userId);
  localStorage.setItem("roleId", roleId);

  loginView.classList.add("hidden");
  header.classList.remove("hidden");
  layout.classList.remove("hidden");
  loginView.innerHTML = "";
  location.hash = "#/";
});
}
