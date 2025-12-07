export const buttonLogOut  = () =>{
    const div = document.createElement('div');
    div.innerHTML = `
        <button id="button-logOut"><i class="fa-solid fa-right-from-bracket"></i> Cerrar sesión</button>
    `;

    return div;
};



