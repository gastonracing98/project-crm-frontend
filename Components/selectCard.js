export function createSelect({ id, label, options, valueKey = 'id', textKey = 'name' }) {
  const select = document.createElement('div');

  select.innerHTML = `
    ${label ? `<label for="${id}">${label}:</label>` : ''}
    <select name="${id}" id="${id}" required>
      <option value="">Seleccione un usuario</option>
      ${options.map(opt =>
        `<option value="${opt[valueKey]}" data-roleid="${opt.role?.id ?? ''}">${opt[textKey]}</option>`
      ).join('')}
    </select><br>
  `;

  return select;
}
