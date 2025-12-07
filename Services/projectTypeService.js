
export async function getTypes() {
  const res = await fetch('https://localhost:7096/api/ProjectType');
  if (!res.ok) throw new Error('Error al cargar tipos');
  return res.json(); 
}