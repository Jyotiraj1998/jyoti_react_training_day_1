const UserDashboard = ({ user }) => {
  return (
    <div className="card user-dashboard">
      <h3>👤 User Dashboard</h3>
      <p>Hi {user.name}, here is your personalized user view.</p>
      <div className="user-actions">
        <button className="btn">📝 Edit Profile</button>
        <button className="btn">📈 Check Stats</button>
        <button className="btn">📧 Send Message</button>
      </div>
    </div>
  );
};

export default UserDashboard;
