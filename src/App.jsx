
import { useState } from "react";

import Home from "./pages/Home";
import CreateGroup from "./pages/CreateGroup";
import JoinGroup from "./pages/JoinGroup";
import AlreadyInGroup from "./pages/AlreadyInGroup";
import JoinSuccess from "./pages/JoinSuccess";
import GroupDashboard from "./pages/GroupDashboard";
import RevealSanta from "./pages/RevealSanta";

import {
  createGroup as apiCreateGroup,
  joinGroup as apiJoinGroup,
  returnToGroup as apiReturnToGroup,
  getGroup,
  generateAssignments,
  getAssignment,
} from "./services/api";

import "./App.css";
import "./styles/Pages.css";

function App() {
  const [page, setPage] = useState("home");
  const [activeGroup, setActiveGroup] = useState(null);
  const [currentMember, setCurrentMember] = useState("");
  const [recipient, setRecipient] = useState("");
  const [error, setError] = useState("");

  function makeParticipantId() {
    return crypto.randomUUID();
  }

  function normalizeGroup(data, participantId = null) {
    return {
      groupId: data.group.groupId,
      groupName: data.group.groupName,
      organiserName: data.group.createdBy,
      code: data.group.invitationCode,
      budget: data.group.budget,
      eventDate: data.group.exchangeDate,
      members: (data.participants || []).map(
        (person) => person.name
      ),
      assignments: data.drawStarted ? true : null,
      participantId,
    };
  }

  // Create a new group
  async function createGroup(details) {
    try {
      setError("");

      const response = await apiCreateGroup(details);

      const groupResponse = await getGroup(
        response.group.groupId
      );

      const group = normalizeGroup(
        groupResponse,
        response.organiserParticipantId || null
      );

      setActiveGroup(group);
      setCurrentMember(details.organiserName);
      setPage("dashboard");
    } catch (err) {
      setError(err.message || "Unable to create group.");
    }
  }

  // Join as a new participant
  async function joinGroup(code, name) {
    try {
      setError("");

      const participantId = makeParticipantId();

      const response = await apiJoinGroup(
        code,
        name,
        participantId
      );

      const groupResponse = await getGroup(response.groupId);

      const group = normalizeGroup(
        groupResponse,
        participantId
      );

      setActiveGroup(group);
      setCurrentMember(name);
      setPage("joinSuccess");
    } catch (err) {
      setError(err.message || "Unable to join group.");
    }
  }

  // Return as an existing participant
  async function returnToGroup(code, name) {
    try {
      setError("");

      const response = await apiReturnToGroup(code, name);

      const groupResponse = await getGroup(response.groupId);

      const group = normalizeGroup(
        groupResponse,
        response.participantId
      );

      setActiveGroup(group);
      setCurrentMember(response.name);
      setPage("dashboard");
    } catch (err) {
      setError(
        err.message || "Unable to return to your group."
      );
    }
  }

  // Start Secret Santa draw
  async function startDraw() {
    try {
      setError("");

      await generateAssignments(activeGroup.groupId);

      setActiveGroup({
        ...activeGroup,
        assignments: true,
      });
    } catch (err) {
      setError(err.message || "Unable to start the draw.");
    }
  }

  // Reveal Secret Santa assignment
  async function showReveal() {
    try {
      setError("");

      if (!activeGroup.participantId) {
        setError(
          "You are not registered as a participant in this group."
        );
        return;
      }

      const response = await getAssignment(
        activeGroup.participantId,
        activeGroup.groupId
      );

      setRecipient(response.receiver.name);
      setPage("reveal");
    } catch (err) {
      setError(
        err.message ||
        "Your Secret Santa assignment is not available yet."
      );
    }
  }

  // Refresh dashboard information
  async function goToDashboard() {
    try {
      setError("");

      const response = await getGroup(activeGroup.groupId);

      const updatedGroup = normalizeGroup(
        response,
        activeGroup.participantId
      );

      setActiveGroup(updatedGroup);
      setPage("dashboard");
    } catch (err) {
      setError(err.message || "Unable to load group details.");
    }
  }

  return (
    <>
      {page === "home" && (
        <Home
          onCreate={() => {
            setError("");
            setPage("create");
          }}
          onJoin={() => {
            setError("");
            setPage("join");
          }}
          onAlreadyInGroup={() => {
            setError("");
            setPage("alreadyInGroup");
          }}
        />
      )}

      {page === "create" && (
        <>
          <CreateGroup
            onCreate={createGroup}
            onBack={() => {
              setError("");
              setPage("home");
            }}
          />
          {error && <p className="error-message">{error}</p>}
        </>
      )}

      {page === "join" && (
        <>
          <JoinGroup
            onJoin={joinGroup}
            onBack={() => {
              setError("");
              setPage("home");
            }}
          />
          {error && <p className="error-message">{error}</p>}
        </>
      )}

      {page === "alreadyInGroup" && (
        <AlreadyInGroup
          onReturn={returnToGroup}
          onBack={() => {
            setError("");
            setPage("home");
          }}
          error={error}
        />
      )}

      {page === "joinSuccess" && activeGroup && (
        <JoinSuccess
          groupName={activeGroup.groupName}
          onContinue={goToDashboard}
        />
      )}

      {page === "dashboard" && activeGroup && (
        <GroupDashboard
          group={activeGroup}
          currentMember={currentMember}
          onDraw={startDraw}
          onReveal={showReveal}
          onBack={() => setPage("home")}
          error={error}
        />
      )}

      {page === "reveal" && activeGroup && (
        <RevealSanta
          groupName={activeGroup.groupName}
          recipient={recipient}
          onBack={goToDashboard}
        />
      )}
    </>
  );
}

export default App;
