
export async function getStatus() {
  const res = await fetch('https://localhost:7096/api/ApprovalStatus');
  if (!res.ok) throw new Error('Error al cargar Estados');
  return res.json(); 
}