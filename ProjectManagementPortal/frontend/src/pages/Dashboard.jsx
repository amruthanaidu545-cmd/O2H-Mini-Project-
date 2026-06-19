import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import StatsCard from "../components/StatsCard";
import TaskCard from "../components/TaskCard";
import DeleteConfirmModal from "../components/DeleteConfirmModal";
import EmptyState from "../components/EmptyState";
import LoadingSpinner from "../components/LoadingSpinner";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Toast notifications state
  const [toast, setToast] = useState({ show: false, message: "" });
  const [errorMsg, setErrorMsg] = useState("");

  // Modal deletion state
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, task: null });

  const fetchTasks = async () => {
    await Promise.resolve();
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await API.get("/tasks");
      // Safety check: ensure response data is an array
      setTasks(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setErrorMsg("Failed to retrieve task data. Please check backend/database connectivity.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTasks();
  }, []);

  const completeTask = async (id) => {
    try {
      await API.put(`/tasks/${id}`);
      showToastNotification("Task marked as Completed!");
      fetchTasks();
    } catch (error) {
      console.error("Error completing task:", error);
      showToastNotification("Failed to update task status.");
    }
  };

  const openDeleteModal = (task) => {
    setDeleteModal({ isOpen: true, task });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, task: null });
  };

  const confirmDeleteTask = async () => {
    const taskId = deleteModal.task?.id;
    if (!taskId) return;
    
    try {
      await API.delete(`/tasks/${taskId}`);
      showToastNotification("Task deleted successfully.");
      closeDeleteModal();
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
      showToastNotification("Failed to delete task.");
      closeDeleteModal();
    }
  };

  const showToastNotification = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 2500);
  };

  // Calculations for Statistics
  const totalCount = tasks.length;
  const pendingCount = tasks.filter((t) => t.status === "Pending").length;
  const inProgressCount = tasks.filter((t) => t.status === "In Progress").length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;

  // Real-time Filtering & Search
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter = filter === "All" || task.status === filter;
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="animate-fade-in py-4">
      {/* Toast Notification */}
      {toast.show && (
        <div className="toast-success-custom">
          <i className="bi bi-info-circle-fill" style={{ fontSize: '1.2rem' }}></i>
          <div>
            <span className="small">{toast.message}</span>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        taskTitle={deleteModal.task?.title || ""}
        onConfirm={confirmDeleteTask}
        onCancel={closeDeleteModal}
      />

      {/* Hero Welcome Section */}
      <div className="rounded-4 p-4 p-lg-5 mb-5 shadow-sm d-flex flex-column flex-md-row align-items-center justify-content-between" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
        <div className="text-center text-md-start mb-4 mb-md-0">
          <h1 className="fw-bold mb-2 display-5" style={{ fontFamily: "var(--font-heading)", letterSpacing: "-1px" }}>
            Hello, Team Lead!
          </h1>
          <p className="text-muted mb-0 max-width-text" style={{ maxWidth: "500px", fontSize: "1.05rem" }}>
            Welcome back to the Project Management Portal. Here's a brief snapshot of your current milestones and workloads.
          </p>
        </div>
        <div>
          <Link to="/add-task" className="btn btn-primary btn-lg d-inline-flex align-items-center gap-2 px-4 shadow-sm fw-semibold">
            <i className="bi bi-plus-lg"></i> Create Task
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="row g-4 mb-5">
        <div className="col-12 col-sm-6 col-lg-3">
          <StatsCard
            title="Total Tasks"
            value={totalCount}
            icon="folder2-open"
            borderClass="stat-card-border-primary"
            iconColor="#2563eb"
          />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <StatsCard
            title="Pending Tasks"
            value={pendingCount}
            icon="clock-history"
            borderClass="stat-card-border-warning"
            iconColor="#f59e0b"
          />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <StatsCard
            title="In Progress"
            value={inProgressCount}
            icon="arrow-repeat"
            borderClass="stat-card-border-info"
            iconColor="#0284c7"
          />
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <StatsCard
            title="Completed Tasks"
            value={completedCount}
            icon="check-circle-fill"
            borderClass="stat-card-border-success"
            iconColor="#10b981"
          />
        </div>
      </div>

      {/* Filter and Search Section */}
      <div className="card shadow-sm p-4 mb-4 border-0" style={{ borderRadius: "var(--radius-xl)" }}>
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-4">
            <h4 className="fw-bold mb-0" style={{ fontFamily: "var(--font-heading)" }}>
              Workspace Tasks
            </h4>
            <span className="text-muted small">Real-time task synchronization</span>
          </div>
          <div className="col-12 col-md-5 col-lg-5">
            <div className="input-group">
              <span className="input-group-text border-end-0 text-muted" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md) 0 0 var(--radius-md)' }}>
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control form-control-custom border-start-0 ps-0"
                placeholder="Search tasks by title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ borderRadius: '0 var(--radius-md) var(--radius-md) 0 !important' }}
              />
            </div>
          </div>
          <div className="col-12 col-md-3 col-lg-3">
            <select
              className="form-select form-select-custom w-100"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* API Error Notification */}
      {errorMsg && (
        <div className="alert alert-danger d-flex align-items-center gap-2 py-3 mb-4" role="alert">
          <i className="bi bi-exclamation-octagon-fill"></i>
          <div>{errorMsg}</div>
        </div>
      )}

      {/* Task List / Dashboard Section */}
      {loading ? (
        <LoadingSpinner />
      ) : filteredTasks.length === 0 ? (
        <div className="card border-0 shadow-sm p-5" style={{ borderRadius: "var(--radius-xl)" }}>
          <EmptyState />
        </div>
      ) : (
        <div className="row g-4">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={completeTask}
              onDeleteInit={openDeleteModal}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;