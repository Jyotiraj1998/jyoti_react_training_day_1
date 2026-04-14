import { useState } from "react";

const Navbar = () => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDateTime, setSelectedDateTime] = useState(
    new Date().toISOString().slice(0, 16)
  );

  const today = new Date();
  const dateLabel = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`;

  const playTimerSound = () => {
    if (typeof window === "undefined") return;
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.type = "sine";
    oscillator.frequency.value = 880;
    gainNode.gain.value = 0.12;
    oscillator.start();
    setTimeout(() => {
      oscillator.stop();
      audioCtx.close();
    }, 250);
  };

  const handleDateClick = () => {
    setShowCalendar((prev) => !prev);
    playTimerSound();
  };

  return (
    <header className="navbar">
      <div className="brand">
        <span className="logo">✨</span>
        <span>Jyoti's React App</span>
      </div>

      <div className="meta">
        <button className="date-button" onClick={handleDateClick}>
          Today: {dateLabel}
        </button>
        {showCalendar && (
          <div className="date-popover">
            <label htmlFor="datetime-picker">Select date and time</label>
            <input
              id="datetime-picker"
              type="datetime-local"
              value={selectedDateTime}
              onChange={(e) => setSelectedDateTime(e.target.value)}
            />
            <p className="selected-date">
              Selected: {new Date(selectedDateTime).toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
