
import { useState } from "react";
import Home from "./pages/Home";
import CreateGroup from "./pages/CreateGroup";
import JoinGroup from "./pages/JoinGroup";
import JoinSuccess from "./pages/JoinSuccess";
import GroupDashboard from "./pages/GroupDashboard";
import RevealSanta from "./pages/RevealSanta";
import "./App.css";
import "./styles/Pages.css";

function App() {
  const [page, setPage] = useState("home");
  const [groups, setGroups] = useState(() => {
    return JSON.parse(localStorage.getItem("secretSantaGroups") || "{}");
  });
  const [activeGroup, setActiveGroup] = useState(null);
  const [currentMember, setCurrentMember] = useState("");
  const [error, setError] = useState("");

  function saveGroups(updatedGroups) {
    setGroups(updatedGroups);
    localStorage.setItem("secretSantaGroups", JSON.stringify(updatedGroups));
  }

  function createGroup(details) {
    const code = "SANTA" + Math.random().toString(36).substring(2, 7).toUpperCase();

    const members = details.includeOrganiser
      ? [details.organiserName]
      : [];

    const newGroup = {
      ...details,
      code,
      members,
      assignments: null
    };

    const updatedGroups = { ...groups, [code]: newGroup };

    saveGroups(updatedGroups);
    setActiveGroup(newGroup);
    setCurrentMember(details.organiserName);
    setPage("dashboard");
  }

  function joinGroup(code, name) {
    const group = groups[code];

    if (!group) {
      setError("Invalid invitation code. Please check and try again.");
      return;
    }

    if (group.members.some(member => member.toLowerCase() === name.toLowerCase())) {
      setError("This name has already joined the group.");
      return;
    }

    if (group.assignments) {
      setError("The Secret Santa draw has already started.");
      return;
    }

    const updatedGroup = {
      ...group,
      members: [...group.members, name]
    };

    const updatedGroups = { ...groups, [code]: updatedGroup };

    saveGroups(updatedGroups);
    setActiveGroup(updatedGroup);
    setCurrentMember(name);
    setError("");
    setPage("joinSuccess");
  }

  function startDraw() {
    const members = [...activeGroup.members];

    if (members.length < 2) {
      setError("At least two participants are needed.");
      return;
    }

    let recipients = [...members];
    let attempts = 0;

    do {
      recipients = [...members].sort(() => Math.random() - 0.5);
      attempts++;
    } while (
      recipients.some((recipient, index) => recipient === members[index]) &&
      attempts < 1000
    );

    if (recipients.some((recipient, index) => recipient === members[index])) {
      setError("Could not create assignments. Please try again.");
      return;
    }

    const assignments = {};

    members.forEach((member, index) => {
      assignments[member] = recipients[index];
    });

    const updatedGroup = { ...activeGroup, assignments };
    const updatedGroups = {
      ...groups,
      [activeGroup.code]: updatedGroup
    };

    saveGroups(updatedGroups);
    setActiveGroup(updatedGroup);
    setError("");
  }

  function showReveal() {
    setPage("reveal");
  }

  function goToDashboard() {
    const updatedGroup = groups[activeGroup.code];
    setActiveGroup(updatedGroup);
    setPage("dashboard");
  }

  return (
    <>
      {page === "home" && (
        <Home
          onCreate={() => setPage("create")}
          onJoin={() => {
            setError("");
            setPage("join");
          }}
        />
      )}

      {page === "create" && (
        <CreateGroup
          onCreate={createGroup}
          onBack={() => setPage("home")}
        />
      )}

      {page === "join" && (
        <JoinGroup
          onJoin={joinGroup}
          onBack={() => {
            setError("");
            setPage("home");
          }}
        />
      )}

      {page === "joinSuccess" && (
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
          recipient={activeGroup.assignments?.[currentMember]}
          onBack={goToDashboard}
        />
      )}
    </>
  );
}

export default App;
