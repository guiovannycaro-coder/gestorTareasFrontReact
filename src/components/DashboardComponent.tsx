import { Link, Outlet, useLocation } from "react-router-dom";

export default function Dashboard() {
    const location = useLocation();

    return (
        <div className="d-flex vh-100 bg-light">
            {/* Sidebar */}
            <aside className="bg-dark text-white p-4 d-flex flex-column gap-3 shadow" style={{ width: "250px" }}>
                <h4 className="text-center mb-4 fw-bold">
                    <i className="fa-solid fa-list-check me-2 text-primary"></i>Gestor
                </h4>
                <Link className={`btn text-start ${location.pathname.startsWith("/projects") ? "btn-primary text-white" : "btn-outline-light border-0"}`} to="/projects">
                    <i className="fa-solid fa-folder-open me-2"></i> Proyectos
                </Link>
                <Link className={`btn text-start ${location.pathname.startsWith("/tasks") ? "btn-primary text-white" : "btn-outline-light border-0"}`} to="/tasks">
                    <i className="fa-solid fa-tasks me-2"></i> Tareas
                </Link>
            </aside>

            {/* Main Content */}
            <main className="flex-grow-1 p-4 overflow-auto">
                {location.pathname === "/" && (
                    <div className="container-fluid py-5 text-center">
                        <div className="card shadow-sm border-0 p-5 bg-white rounded-4">
                            <h1 className="display-5 fw-bold text-dark mb-3">¡Bienvenido al Dashboard!</h1>
                            <p className="lead text-secondary">Selecciona una opción en el menú lateral para comenzar a administrar tus Proyectos y Tareas.</p>
                            <div className="mt-4">
                                <i className="fa-solid fa-chart-pie text-primary fa-4x opacity-50"></i>
                            </div>
                        </div>
                    </div>
                )}
                <Outlet />
            </main>
        </div>
    );
}