const AdminPanel = ({ user }) => {
  return (
    <div className="card admin-panel">
      <h3>👑 Admin Panel</h3>
      <p>Welcome back, {user.name}. Your admin actions are ready.</p>
      <div className="admin-actions">
        <button className="btn">👥 Manage Users</button>
        <button className="btn">📊 Review Reports</button>
        <button className="btn">⚙️ System Settings</button>
      </div>
    </div>
  );
};

export default AdminPanel;
