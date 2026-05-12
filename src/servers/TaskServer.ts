import axios from "axios";

const BASE_URL = "http://localhost:3000/app";

export const api = axios.create({
    baseURL: BASE_URL, headers: {
        "Content-Type": "application/json",
    },
});


// Obtener todas las tareas

export const getTasks = async () => {
    const response = await api.get("/Tasks/listTasks",);
    return response.data;
};

// Obtener tareas por proyecto

export const getTasksByProject = async (projectId: number,) => {
    const response = await api.get(`/Tasks/listTasks/${projectId}`,);
    return response.data;
};

// Crear tarea 

export const createTask = async (task: any,) => {
    const response = await api.post("/Tasks/createTask", task,);
    return response.data;
};

// Actualizar tarea 

export const updateTask = async (id: number, task: any,) => {
    const response = await api.put(`/Tasks/updateTask/${id}`, task,);
    return response.data;
};

// Eliminar tarea

export const deleteTask = async (id: number,) => {
    const response = await api.delete(`/Tasks/deleteTask/${id}`,);
    return response.data;
};
