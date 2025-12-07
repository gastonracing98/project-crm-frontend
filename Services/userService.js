
export async function getUsers() {
  const res = await fetch('https://localhost:7096/api/User');
  if (!res.ok) throw new Error('Error al cargar usuarios');
  return res.json(); 
}