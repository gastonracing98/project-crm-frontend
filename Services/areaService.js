
export async function getAreas() {
  const res = await fetch('https://localhost:7096/api/Area');
  if (!res.ok) throw new Error('Error al cargar áreas');
  return res.json();
}