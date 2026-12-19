
function RevealSanta({ recipient, groupName, onBack }) {
  return (
    <div className="page-container">
      <button className="back-button" onClick={onBack}>← Group page</button>

      <div className="page-card reveal-card">
        <div className="page-icon">🎁</div>
        <h2>Your Secret Santa assignment</h2>
        <p>You are buying a gift for someone in {groupName}.</p>

        <div className="recipient-box">
          <span>YOU GOT</span>
          <h1>{recipient}</h1>
          <p>Keep it a secret! 🤫</p>
        </div>

        <button className="primary-button full-button" onClick={onBack}>
          Back to group
        </button>
      </div>
    </div>
  );
}

export default RevealSanta;
