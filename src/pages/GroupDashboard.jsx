
function GroupDashboard({ group, currentMember, onDraw, onReveal, onBack, error }) {
  const isOrganiser = currentMember === group.organiserName;

  return (
    <div className="page-container">
      <button className="back-button" onClick={onBack}>← Home</button>

      <div className="page-card dashboard-card">
        <div className="page-icon">🎄</div>
        <h2>{group.groupName}</h2>
        <p>Your Secret Santa group is ready!</p>

        <div className="group-info">
          <p><strong>Invitation code:</strong> {group.code}</p>
          <p><strong>Budget:</strong> ₹{group.budget}</p>
          <p><strong>Event date:</strong> {group.eventDate}</p>
        </div>

        <h3>Group members ({group.members.length})</h3>

        <div className="member-list">
          {group.members.map((member, index) => (
            <div className="member-item" key={index}>
              <span>👤 {member}</span>
              {member === group.organiserName && (
                <span className="organiser-tag">Organiser</span>
              )}
            </div>
          ))}
        </div>

        {error && <p className="error-message">{error}</p>}

        {!group.assignments && isOrganiser && (
          <button
            className="primary-button full-button"
            onClick={onDraw}
            disabled={group.members.length < 2}
          >
            🎲 Start Secret Santa draw
          </button>
        )}

        <button
          className="secondary-button full-button"
          onClick={onReveal}
        >
          🎁 Check Random Draw
        </button>

        {!group.assignments && (
          <p className="waiting-message">
            The draw has not started yet. Check again later!
          </p>
        )}

        <p className="small-note">
          Share the invitation code with your friends so they can join.
        </p>
      </div>
    </div>
  );
}

export default GroupDashboard;
