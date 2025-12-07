

export async function getProjects({ title = "", status = "", applicant = "", approvalUser = "" } = {}) {
  const url = new URL("https://localhost:7096/api/Project");
  const params = { title, status, applicant, approvalUser };

  console.log(params);
  Object.entries(params).forEach(([key, value]) => {
    if (value) 
      url.searchParams.append(key, value);
  });

  const response = await fetch(url);
  if (!response.ok) 
    throw new Error("Error al obtener los proyectos");

  return await response.json();
}


export const getProjectById = async (idProject) => {
  const url = `https://localhost:7096/api/Project/${idProject}`;
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    if (!response.ok) {
      throw new Error(`Error al obtener el proyecto. Código: ${response.status}`);
    }
    const project = await response.json();    
    return project;
  } 
  catch (error) {
    console.error('Error en getProjectById:', error);
    return {
      success: false,
      error: error.message || 'Error de conexión',
      status: 0
    };
  }
};

export const createProject = async (projectData) => {
  const url = "https://localhost:7096/api/Project";
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
       
      },
      body: JSON.stringify({
        title: projectData.title,
        description: projectData.description,
        area: projectData.area,
        type: projectData.type,
        amount: projectData.amount,
        duration: projectData.duration,
        user: projectData.user
      })
    });

    if (response.status === 201) {
      const createdProject = await response.json();
      return {
        success: true,
        data: createdProject,
        status: response.status
      };
    }

    if (response.status === 400) {
      const errorData = await response.json();
      return {
        success: false,
        error: errorData.message || 'Datos inválidos',
        status: response.status
      };
    }

    if (!response.ok) {
      throw new Error(`Error HTTP! estado: ${response.status}`);
    }

  } 
  catch (error) {
    console.error('Error en createProject:', error);
    return {
      success: false,
      error: error.message || 'Error de conexión',
      status: 0
    };
  }
};

export async function sendProjectDecision(projectId, { id, user, status, observation }) {
  const response = await fetch(`https://localhost:7096/api/Project/${projectId}/decision`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      id, user, status, observation
    })
  });

  if (!response.ok) 
    throw new Error("No se pudo enviar la decisión");
  return await response.json();
}


export async function patchProject(id, data) {
  const response = await fetch(`https://localhost:7096/api/Project/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Error al editar el proyecto");
  return await response.json();
}