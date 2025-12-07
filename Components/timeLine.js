export function timeLine(/*idStatus*/){
    const div = document.createElement('div');
    div.className = "time-line";
    div.innerHTML = `
        <div class="linea"></div>
        <div class="circulo"></div>
        <div class="linea"></div>
    `;
    return div;
}