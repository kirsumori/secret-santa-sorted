
import { useState } from "react";

function JoinGroup({ onJoin, onBack }) {
  const [joinCode, setJoinCode] = useState("");
  const [memberName, setMemberName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onJoin(joinCode.trim().toUpperCase(), memberName.trim());
  }

  return (
    <div className="page-container">
      <button className="back-button" onClick={onBack}>← Back</button>

      <div className="page-card">
        <div className="page-icon">🎄</div>
        <h2>Join a Secret Santa group</h2>
        <p>Enter the invitation code shared by your organiser.</p>

        <form onSubmit={handleSubmit}>
          <label>Your name</label>
          <input
            value={memberName}
            onChange={e => setMemberName(e.target.value)}
            placeholder="Enter your name"
            required
          />

          <label>Invitation code</label>
          <input
            value={joinCode}
            onChange={e => setJoinCode(e.target.value)}
            placeholder="e.g. SANTA123"
            required
          />

          <button className="primary-button full-button" type="submit">
            Join group →
          </button>
        </form>
      </div>
    </div>
  );
}

export default JoinGroup;
