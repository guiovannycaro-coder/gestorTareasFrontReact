import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteTask, getTasks, createTask, updateTask } from "../servers/TaskServer";
import { getProjects } from "../servers/ProjectsServer";
import type { Project } from "../models/Project";

export interface Task {
    task_id: number;
    project_id: number;
    title: string;
    status: string;
    priority: string;
    due_date: string;
}

export default function Task() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);

    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    const [openCreateModal, setOpenCreateModal] = useState(false);
    const [openEditModal, setOpenEditModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);

    // Create States
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [newTaskStatus, setNewTaskStatus] = useState("BACKLOG");
    const [newTaskPriority, setNewTaskPriority] = useState("LOW");
    const [newTaskDueDate, setNewTaskDueDate] = useState("");
    const [newTaskProjectId, setNewTaskProjectId] = useState<number | "">("");

    // Edit States
    const [editTaskTitle, setEditTaskTitle] = useState("");
    const [editTaskStatus, setEditTaskStatus] = useState("");
    const [editTaskPriority, setEditTaskPriority] = useState("");
    const [editTaskDueDate, setEditTaskDueDate] = useState("");
    const [editTaskProjectId, setEditTaskProjectId] = useState<number | "">("");

    useEffect(() => {
        loadTasks();
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            const data = await getProjects();
            setProjects(data);
        } catch (error) {
            console.error("Error loading projects:", error);
        }
    };

    const loadTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleCreate = () => {
        setOpenCreateModal(true);
    };

    const handleEdit = (task: Task) => {
        setSelectedTask(task);
        setEditTaskTitle(task.title);
        setEditTaskStatus(task.status);
        setEditTaskPriority(task.priority);
        setEditTaskDueDate(task.due_date ? task.due_date.split('T')[0] : "");
        setEditTaskProjectId(task.project_id);
        setOpenEditModal(true);
    };

    const handleDelete = (task: Task) => {
        setSelectedTask(task);
        setOpenDeleteModal(true);
    };

    const confirmDelete = async () => {
        try {
            if (selectedTask) {
                await deleteTask(selectedTask.task_id);
                await loadTasks();
                setOpenDeleteModal(false);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleSaveNewTask = async () => {
        try {
            await createTask({
                project_id: Number(newTaskProjectId),
                title: newTaskTitle,
                status: newTaskStatus,
                priority: newTaskPriority,
                due_date: newTaskDueDate
            });
            setNewTaskTitle("");
            setNewTaskStatus("BACKLOG");
            setNewTaskPriority("LOW");
            setNewTaskDueDate("");
            setNewTaskProjectId("");
            setOpenCreateModal(false);
            loadTasks();
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpdateTask = async () => {
        try {
            if (selectedTask) {
                await updateTask(selectedTask.task_id, {
                    project_id: Number(editTaskProjectId),
                    title: editTaskTitle,
                    status: editTaskStatus,
                    priority: editTaskPriority,
                    due_date: editTaskDueDate
                });
                setOpenEditModal(false);
                loadTasks();
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="p-0">
            {/* Header Navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm mb-4 px-4" style={{ height: "70px" }}>
                <div className="container-fluid">
                    <span className="navbar-brand fw-bold fs-3">
                        <i className="fa-solid fa-list-check text-white me-2"></i>Gestor de Tareas
                    </span>
                    <div className="d-flex">
                        <Link to="/" className="btn btn-outline-light btn-lg">
                            <i className="fa-solid fa-house me-1"></i>Inicio
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="container-fluid px-4 pb-4">
                {/* Main Action Bar */}
            <div className="d-flex justify-content-end mb-3">
                <button onClick={handleCreate} className="btn btn-primary fw-bold shadow-sm">
                    <i className="fa-solid fa-plus me-2"></i>Nueva Tarea
                </button>
            </div>

            <div className="card shadow-sm border-0">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover table-striped align-middle m-0">
                            <thead className="table-dark">
                                <tr>
                                    <th className="ps-4">ID</th>
                                    <th>Proyecto ID</th>
                                    <th>Título</th>
                                    <th>Estado</th>
                                    <th>Prioridad</th>
                                    <th>Fecha límite</th>
                                    <th className="text-center">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tasks.map((task, index) => {
                                    // Status Badge Color
                                    let statusBadge = "bg-secondary";
                                    if (task.status === "DONE") statusBadge = "bg-success";
                                    else if (task.status === "IN_PROGRESS") statusBadge = "bg-info text-dark";
                                    else if (task.status === "BACKLOG") statusBadge = "bg-warning text-dark";

                                    // Priority Badge Color
                                    let priorityBadge = "bg-secondary";
                                    if (task.priority === "HIGH") priorityBadge = "bg-danger";
                                    else if (task.priority === "MEDIUM") priorityBadge = "bg-warning text-dark";
                                    else if (task.priority === "LOW") priorityBadge = "bg-info text-dark";

                                    return (
                                        <tr key={task.task_id || index}>
                                            <td className="ps-4 fw-bold">{task.task_id}</td>
                                            <td><span className="badge bg-light text-dark border"><i className="fa-solid fa-folder me-1 text-primary"></i>{task.project_id}</span></td>
                                            <td className="fw-semibold">{task.title}</td>
                                            <td><span className={`badge ${statusBadge}`}>{task.status}</span></td>
                                            <td><span className={`badge ${priorityBadge}`}>{task.priority}</span></td>
                                            <td className="text-muted"><i className="fa-regular fa-calendar me-1"></i>{task.due_date ? task.due_date.split('T')[0] : ""}</td>
                                            <td className="text-center">
                                                <button onClick={() => handleEdit(task)} className="btn btn-warning btn-sm me-2 text-white fw-bold shadow-sm">
                                                    <i className="fa-solid fa-pen-to-square me-1"></i>Editar
                                                </button>
                                                <button onClick={() => handleDelete(task)} className="btn btn-danger btn-sm fw-bold shadow-sm">
                                                    <i className="fa-solid fa-trash me-1"></i>Eliminar
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {tasks.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="text-center py-4 text-muted">
                                            <i className="fa-solid fa-tasks fa-2x mb-2 d-block opacity-50"></i>
                                            No hay tareas registradas.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* CREATE MODAL */}
            {openCreateModal && (
                <div className="modal d-block" tabIndex={-1} style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content shadow">
                            <div className="modal-header bg-primary text-white border-0">
                                <h5 className="modal-title fw-bold"><i className="fa-solid fa-file-circle-plus me-2"></i>Nueva Tarea</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setOpenCreateModal(false)}></button>
                            </div>
                            <div className="modal-body p-4">
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-secondary">Proyecto Asociado</label>
                                    <select className="form-select" value={newTaskProjectId} onChange={(e) => setNewTaskProjectId(e.target.value ? Number(e.target.value) : "")}>
                                        <option value="">-- Selecciona un proyecto --</option>
                                        {projects.map((project) => (
                                            <option key={project.pro_id} value={project.pro_id}>
                                                {project.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-secondary">Título</label>
                                    <input type="text" className="form-control" value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} />
                                </div>
                                <div className="row mb-3">
                                    <div className="col">
                                        <label className="form-label fw-bold text-secondary">Estado</label>
                                        <select className="form-select" value={newTaskStatus} onChange={(e) => setNewTaskStatus(e.target.value)}>
                                            <option value="BACKLOG">Backlog</option>
                                            <option value="IN_PROGRESS">En Progreso</option>
                                            <option value="DONE">Done</option>
                                        </select>
                                    </div>
                                    <div className="col">
                                        <label className="form-label fw-bold text-secondary">Prioridad</label>
                                        <select className="form-select" value={newTaskPriority} onChange={(e) => setNewTaskPriority(e.target.value)}>
                                            <option value="LOW">Baja</option>
                                            <option value="MEDIUM">Media</option>
                                            <option value="HIGH">Alta</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-secondary">Fecha límite</label>
                                    <input type="date" className="form-control" value={newTaskDueDate} onChange={(e) => setNewTaskDueDate(e.target.value)} />
                                </div>
                            </div>
                            <div className="modal-footer border-0 bg-light">
                                <button type="button" className="btn btn-outline-secondary fw-bold" onClick={() => setOpenCreateModal(false)}>Cancelar</button>
                                <button type="button" className="btn btn-primary fw-bold" onClick={handleSaveNewTask}>
                                    <i className="fa-solid fa-save me-2"></i>Guardar Tarea
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* EDIT MODAL */}
            {openEditModal && selectedTask && (
                <div className="modal d-block" tabIndex={-1} style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content shadow">
                            <div className="modal-header bg-warning text-dark border-0">
                                <h5 className="modal-title fw-bold"><i className="fa-solid fa-pen-to-square me-2"></i>Editar Tarea</h5>
                                <button type="button" className="btn-close" onClick={() => setOpenEditModal(false)}></button>
                            </div>
                            <div className="modal-body p-4">
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-secondary">Proyecto Asociado</label>
                                    <select className="form-select" value={editTaskProjectId} onChange={(e) => setEditTaskProjectId(e.target.value ? Number(e.target.value) : "")}>
                                        <option value="">-- Selecciona un proyecto --</option>
                                        {projects.map((project) => (
                                            <option key={project.pro_id} value={project.pro_id}>
                                                {project.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-secondary">Título</label>
                                    <input type="text" className="form-control" value={editTaskTitle} onChange={(e) => setEditTaskTitle(e.target.value)} />
                                </div>
                                <div className="row mb-3">
                                    <div className="col">
                                        <label className="form-label fw-bold text-secondary">Estado</label>
                                        <select className="form-select" value={editTaskStatus} onChange={(e) => setEditTaskStatus(e.target.value)}>
                                            <option value="BACKLOG">Backlog</option>
                                            <option value="IN_PROGRESS">En Progreso</option>
                                            <option value="DONE">Done</option>
                                        </select>
                                    </div>
                                    <div className="col">
                                        <label className="form-label fw-bold text-secondary">Prioridad</label>
                                        <select className="form-select" value={editTaskPriority} onChange={(e) => setEditTaskPriority(e.target.value)}>
                                            <option value="LOW">Baja</option>
                                            <option value="MEDIUM">Media</option>
                                            <option value="HIGH">Alta</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-secondary">Fecha límite</label>
                                    <input type="date" className="form-control" value={editTaskDueDate} onChange={(e) => setEditTaskDueDate(e.target.value)} />
                                </div>
                            </div>
                            <div className="modal-footer border-0 bg-light">
                                <button type="button" className="btn btn-outline-secondary fw-bold" onClick={() => setOpenEditModal(false)}>Cancelar</button>
                                <button type="button" className="btn btn-warning fw-bold text-white" onClick={handleUpdateTask}>
                                    <i className="fa-solid fa-check me-2"></i>Actualizar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* DELETE MODAL */}
            {openDeleteModal && selectedTask && (
                <div className="modal d-block" tabIndex={-1} style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered modal-sm">
                        <div className="modal-content shadow border-0">
                            <div className="modal-body p-4 text-center">
                                <div className="text-danger mb-3">
                                    <i className="fa-solid fa-circle-exclamation fa-4x"></i>
                                </div>
                                <h4 className="fw-bold mb-3">¿Eliminar Tarea?</h4>
                                <p className="text-muted mb-4">
                                    ¿Estás seguro de que deseas eliminar permanentemente la tarea <br />
                                    <strong className="text-dark">"{selectedTask?.title}"</strong>?
                                </p>
                                <div className="d-flex justify-content-center gap-2">
                                    <button type="button" className="btn btn-light fw-bold px-4" onClick={() => setOpenDeleteModal(false)}>Cancelar</button>
                                    <button type="button" className="btn btn-danger fw-bold px-4" onClick={confirmDelete}>
                                        <i className="fa-solid fa-trash me-2"></i>Eliminar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="mt-5 py-3 text-center text-muted border-top">
                <small><i className="fa-solid fa-code me-1"></i> Proyecto Frontend - Gestor de Tareas &copy; {new Date().getFullYear()}</small>
            </footer>
            </div>
        </div>
    );
}
