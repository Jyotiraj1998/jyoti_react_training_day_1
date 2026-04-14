import { useState } from "react";
import Navbar from "./components/layout/Navbar.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import Footer from "./components/layout/Footer.jsx";
import UserGateway from "./components/UserGateway.jsx";
import Input from "./components/common/Input.jsx";
import Button from "./components/common/Button.jsx";
import "./assets/style.css";

function App() {
  const [quickText, setQuickText] = useState("");
  const [savedNote, setSavedNote] = useState("");

  return (
    <div className="app-shell">
      <Navbar />

      <div className="app-layout">
        <Sidebar />

        <main className="app-main">
          <section className="hero-card card">
            <div>
              <h1>Jyoti's Dashboard</h1>
              <p>
                Explore smart widgets, user role previews, and instant note-taking
                in a vibrant React workspace.
              </p>
            </div>
          </section>

          <UserGateway />

          <section className="quick-panel card">
            <div className="panel-heading">
              <h2>Quick Action</h2>
              <p>Keep the interface productive with a note and a button.</p>
            </div>

            <div className="quick-form">
              <Input
                value={quickText}
                onChange={(e) => setQuickText(e.target.value)}
                placeholder="Type a quick note..."
              />
              <Button
                text="Save Note"
                onClick={() => setSavedNote(quickText)}
              />
            </div>

            {savedNote && (
              <p className="saved-note">Saved note: {savedNote}</p>
            )}
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;
