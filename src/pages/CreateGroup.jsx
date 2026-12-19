
import { useState } from "react";

function CreateGroup({ onCreate, onBack }) {
  const [groupName, setGroupName] = useState("");
  const [organiserName, setOrganiserName] = useState("");
  const [budget, setBudget] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [includeOrganiser, setIncludeOrganiser] = useState(true);

  function handleSubmit(e) {
    e.preventDefault();

    onCreate({
      groupName,
      organiserName,
      budget,
      eventDate,
      includeOrganiser
    });
  }

  return (
    <div className="page-container">
      <button className="back-button" onClick={onBack}>← Back</button>

      <div className="page-card">
        <div className="page-icon">🎁</div>
        <h2>Create your Secret Santa group</h2>
        <p>Set up your gift exchange and invite everyone.</p>

        <form onSubmit={handleSubmit}>
          <label>Group name</label>
          <input
            value={groupName}
            onChange={e => setGroupName(e.target.value)}
            placeholder="e.g. Office Christmas Party"
            required
          />

          <label>Organiser name</label>
          <input
            value={organiserName}
            onChange={e => setOrganiserName(e.target.value)}
            placeholder="Enter your name"
            required
          />

          <label>Gift budget (₹)</label>
          <input
            type="number"
            min="1"
            value={budget}
            onChange={e => setBudget(e.target.value)}
            placeholder="e.g. 500"
            required
          />

          <label>Event date</label>
          <input
            type="date"
            value={eventDate}
            onChange={e => setEventDate(e.target.value)}
            required
          />

          <label className="check-label">
            <input
              type="checkbox"
              checked={includeOrganiser}
              onChange={e => setIncludeOrganiser(e.target.checked)}
            />
            Include me in the Secret Santa draw
          </label>

          <button className="primary-button full-button" type="submit">
            Create group →
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateGroup;
