export function userInfo(user){
    console.log("paso por user infor");
    console.log(user);
    const div = document.createElement('div');
    div.className = "user-info";
    div.innerHTML = `
        <p class = "subtitle">Solicitado por</p>
        <p class = "name-user">${user.name}</p>
        <p class= "text-relevant">${user.role.name}</p>
        <p class="text-norelevant">Email:</p>
        <p class="text-relevant">${user.email}</p>
    `;

return div;
}