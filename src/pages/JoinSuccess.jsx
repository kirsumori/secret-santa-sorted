
import { useEffect } from "react";

function JoinSuccess({ groupName, onContinue }) {
  useEffect(() => {
    const timer = setTimeout(onContinue, 2500);
    return () => clearTimeout(timer);
  }, [onContinue]);

  return (
    <div className="page-container">
      <div className="page-card success-card">
        <div className="page-icon">🎉</div>
        <h2>Successfully joined!</h2>
        <p>You are now part of <strong>{groupName}</strong>.</p>
        <p>Taking you to the group page...</p>
        <button className="primary-button full-button" onClick={onContinue}>
          Continue now →
        </button>
      </div>
    </div>
  );
}

export default JoinSuccess;
