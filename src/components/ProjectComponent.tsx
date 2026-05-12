
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    deleteProject,
    getProjects,
    createProject,
    updateProject,
} from "../servers/ProjectsServer.ts";

interface Project {
    pro_id: number;
    name: string;
    description: string;
}

export default function Project() {
    const [projects, setProjects] =
        useState<Project[]>([]);

    const [
        selectedProject,
        setSelectedProject,
    ] = useState<Project | null>(null);

    const [
        openCreateModal,
        setOpenCreateModal,
    ] = useState(false);

    const [newProjectName, setNewProjectName] = useState("");
    const [newProjectDescription, setNewProjectDescription] = useState("");

    const [editProjectName, setEditProjectName] = useState("");
    const [editProjectDescription, setEditProjectDescription] = useState("");

    const [
        openEditModal,
        setOpenEditModal,
    ] = useState(false);

    const [
        openDeleteModal,
        setOpenDeleteModal,
    ] = useState(false);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            const data =
                await getProjects();

            setProjects(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleCreate = () => {
        setOpenCreateModal(true);
    };

    const handleEdit = (
        project: Project,
    ) => {
        setSelectedProject(project);
        setEditProjectName(project.name);
        setEditProjectDescription(project.description);
        setOpenEditModal(true);
    };

    const handleDelete = (
        project: Project,
    ) => {
        setSelectedProject(project);

        setOpenDeleteModal(true);
    };

    const confirmDelete =
        async () => {
            try {
                if (selectedProject) {
                    await deleteProject(
                        selectedProject.pro_id,
                    );

                    loadProjects();

                    setOpenDeleteModal(
                        false,
                    );
                }
            } catch (error) {
                console.error(error);
            }
        };

    const handleSaveNewProject = async () => {
        try {
            await createProject({
                name: newProjectName,
                description: newProjectDescription
            });
            setNewProjectName("");
            setNewProjectDescription("");
            setOpenCreateModal(false);
            loadProjects();
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpdateProject = async () => {
        try {
            if (selectedProject) {
                await updateProject(selectedProject.pro_id, {
                    name: editProjectName,
                    description: editProjectDescription
                });
                setOpenEditModal(false);
                loadProjects();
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
                        <i className="fa-solid fa-folder-open text-white me-2"></i>Gestor de Proyectos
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
                <button onClick={() => setOpenCreateModal(true)} className="btn btn-primary fw-bold shadow-sm">
                    <i className="fa-solid fa-plus me-2"></i>Nuevo Proyecto
                </button>
            </div>

            <div className="card shadow-sm border-0">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover table-striped align-middle m-0">
                            <thead className="table-dark">
                                <tr>
                                    <th className="ps-4">ID</th>
                                    <th>Nombre</th>
                                    <th>Descripción</th>
                                    <th className="text-center">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projects.map((project, index) => (
                                    <tr key={project.pro_id || index}>
                                        <td className="ps-4 fw-bold">{project.pro_id}</td>
                                        <td className="fw-semibold">{project.name}</td>
                                        <td className="text-muted">{project.description}</td>
                                        <td className="text-center">
                                            <button onClick={() => handleEdit(project)} className="btn btn-warning btn-sm me-2 text-white fw-bold shadow-sm">
                                                <i className="fa-solid fa-pen-to-square me-1"></i>Editar
                                            </button>
                                            <button onClick={() => handleDelete(project)} className="btn btn-danger btn-sm fw-bold shadow-sm">
                                                <i className="fa-solid fa-trash me-1"></i>Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {projects.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="text-center py-4 text-muted">
                                            <i className="fa-solid fa-folder-open fa-2x mb-2 d-block opacity-50"></i>
                                            No hay proyectos registrados.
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
                                <h5 className="modal-title fw-bold"><i className="fa-solid fa-folder-plus me-2"></i>Nuevo Proyecto</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setOpenCreateModal(false)}></button>
                            </div>
                            <div className="modal-body p-4">
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-secondary">Nombre del Proyecto</label>
                                    <input type="text" className="form-control" value={newProjectName} onChange={(e) => setNewProjectName(e.target.value)} placeholder="Ej. Migración de datos..." />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-secondary">Descripción</label>
                                    <textarea className="form-control" rows={3} value={newProjectDescription} onChange={(e) => setNewProjectDescription(e.target.value)} placeholder="Describe brevemente el proyecto..."></textarea>
                                </div>
                            </div>
                            <div className="modal-footer border-0 bg-light">
                                <button type="button" className="btn btn-outline-secondary fw-bold" onClick={() => setOpenCreateModal(false)}>Cancelar</button>
                                <button type="button" className="btn btn-primary fw-bold" onClick={handleSaveNewProject}>
                                    <i className="fa-solid fa-save me-2"></i>Guardar Proyecto
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* EDIT MODAL */}
            {openEditModal && selectedProject && (
                <div className="modal d-block" tabIndex={-1} style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content shadow">
                            <div className="modal-header bg-warning text-dark border-0">
                                <h5 className="modal-title fw-bold"><i className="fa-solid fa-pen-to-square me-2"></i>Editar Proyecto</h5>
                                <button type="button" className="btn-close" onClick={() => setOpenEditModal(false)}></button>
                            </div>
                            <div className="modal-body p-4">
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-secondary">Nombre del Proyecto</label>
                                    <input type="text" className="form-control" value={editProjectName} onChange={(e) => setEditProjectName(e.target.value)} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold text-secondary">Descripción</label>
                                    <textarea className="form-control" rows={3} value={editProjectDescription} onChange={(e) => setEditProjectDescription(e.target.value)}></textarea>
                                </div>
                            </div>
                            <div className="modal-footer border-0 bg-light">
                                <button type="button" className="btn btn-outline-secondary fw-bold" onClick={() => setOpenEditModal(false)}>Cancelar</button>
                                <button type="button" className="btn btn-warning fw-bold text-white" onClick={handleUpdateProject}>
                                    <i className="fa-solid fa-check me-2"></i>Actualizar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* DELETE MODAL */}
            {openDeleteModal && selectedProject && (
                <div className="modal d-block" tabIndex={-1} style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered modal-sm">
                        <div className="modal-content shadow border-0">
                            <div className="modal-body p-4 text-center">
                                <div className="text-danger mb-3">
                                    <i className="fa-solid fa-circle-exclamation fa-4x"></i>
                                </div>
                                <h4 className="fw-bold mb-3">¿Eliminar Proyecto?</h4>
                                <p className="text-muted mb-4">
                                    ¿Estás seguro de que deseas eliminar permanentemente el proyecto <br/>
                                    <strong className="text-dark">"{selectedProject?.name}"</strong>?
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
