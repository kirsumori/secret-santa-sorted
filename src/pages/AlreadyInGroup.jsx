
import { useState } from "react";

function AlreadyInGroup({ onReturn, onBack, error }) {
  const [invitationCode, setInvitationCode] = useState("");
  const [memberName, setMemberName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    onReturn(
      invitationCode.trim().toUpperCase(),
      memberName.trim()
    );
  }

  return (
    <div className="page-container">
      <button className="back-button" onClick={onBack}>
        ← Back
      </button>

      <div className="page-card">
        <div className="page-icon">🎄</div>

        <h2>Welcome back!</h2>

        <p>
          Already a participant? Enter your details to return
          to your Secret Santa group.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Your name</label>

          <input
            type="text"
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
            placeholder="Enter your registered name"
            required
          />

          <label>Invitation code</label>

          <input
            type="text"
            value={invitationCode}
            onChange={(e) => setInvitationCode(e.target.value)}
            placeholder="Enter your group code"
            required
          />

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button
            className="primary-button full-button"
            type="submit"
          >
            Return to my group →
          </button>
        </form>
      </div>
    </div>
  );
}

export default AlreadyInGroup;
