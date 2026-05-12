import axios from "axios";

const BASE_URL = "http://localhost:3000/app";

export const api = axios.create({
    baseURL: BASE_URL, headers: {
        "Content-Type": "application/json",
    },
});

// Obtener todos los proyectos 

export const getProjects = async () => {
    const response = await api.get("/Proyects/listProjects",);
    return response.data;
};

// Obtener proyecto por id 

export const getProjectById = async (id: number,) => {
    const response = await api.get(`/Proyects/getProject/${id}`,);
    return response.data;
};

// Crear proyecto

export const createProject = async (project: any,) => {
    const response = await api.post("/Proyects/createProject", project,);
    return response.data;
};

// Actualizar proyecto 

export const updateProject = async (id: number, project: any,) => {
    const response = await api.put(`/Proyects/updateProject/${id}`, project,);
    return response.data;
};

// Eliminar proyecto 

export const deleteProject = async (id: number,) => {
    const response = await api.delete(`/Proyects/deleteProject/${id}`,);
    return response.data;
};