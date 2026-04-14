const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">⚡ Navigation</div>
      <nav>
        <a href="#" className="active">
          Home
        </a>
        <a href="#">Users</a>
        <a href="#">Actions</a>
        <a href="#">Reports</a>
      </nav>
    </aside>
  );
};

export default Sidebar;
