import { useState } from "react";
import AdminPanel from "./AdminPanel.jsx";
import UserDashboard from "./UserDashboard.jsx";
import ContactSupport from "./ContactSupport.jsx";
import Button from "./common/Button.jsx";

const users = [
  { name: "Alex", role: "admin", status: "active" },
  { name: "John", role: "user", status: "active" },
  { name: "Sam", role: "user", status: "suspended" }
];

const UserGateway = () => {
  const [selectedUser, setSelectedUser] = useState(users[0]);

  const renderContent = () => {
    if (selectedUser.status === "suspended") {
      return <ContactSupport />;
    }

    if (selectedUser.role === "admin") {
      return <AdminPanel user={selectedUser} />;
    }

    return <UserDashboard user={selectedUser} />;
  };

  return (
    <section className="user-gateway card">
      <div className="panel-heading">
        <h2>User Gateway</h2>
        <p>Switch users to view different experience levels.</p>
      </div>

      <div className="user-buttons">
        {users.map((user) => (
          <Button
            key={user.name}
            text={`${user.name} (${user.role}) ${user.status === "suspended" ? "🚫" : ""}`}
            onClick={() => setSelectedUser(user)}
            className={selectedUser.name === user.name ? "active" : ""}
          />
        ))}
      </div>

      <div className="user-panel">{renderContent()}</div>
    </section>
  );
};

export default UserGateway;
