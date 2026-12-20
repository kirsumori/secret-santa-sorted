
const API_BASE_URL = "https://4bkobh10o3.execute-api.ap-south-1.amazonaws.com/prod";
async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  let data;

  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(
      data.detail || data.message || `API request failed (${response.status})`
    );
  }

  return data;
}

// Create a new Secret Santa group
export function createGroup(details) {
  return apiRequest("/groups", {
    method: "POST",
    body: JSON.stringify({
      groupName: details.groupName,
      createdBy: details.organiserName,
      budget: Number(details.budget),
      exchangeDate: details.eventDate,
      includeOrganiser: details.includeOrganiser,
    }),
  });
}

// Join a group as a new participant
export function joinGroup(invitationCode, name, participantId) {
  return apiRequest("/groups/join", {
    method: "POST",
    body: JSON.stringify({
      invitationCode,
      participantId,
      name,
      city: "",
    }),
  });
}

// Return as an existing participant without creating a duplicate
export function returnToGroup(invitationCode, name) {
  return apiRequest("/groups/return", {
    method: "POST",
    body: JSON.stringify({
      invitationCode,
      participantId: "not-needed",
      name,
      city: "",
    }),
  });
}

// Get group details and participants
export function getGroup(groupId) {
  return apiRequest(`/groups/${encodeURIComponent(groupId)}`);
}

// Generate Secret Santa assignments
export function generateAssignments(groupId) {
  return apiRequest("/groups/assign", {
    method: "POST",
    body: JSON.stringify({ groupId }),
  });
}

// Get a participant's Secret Santa assignment
export function getAssignment(participantId, groupId) {
  const params = new URLSearchParams({
    participantId,
    groupId,
  });

  return apiRequest(`/assignments/me?${params.toString()}`);
}

// Save a participant's wishlist
export function saveWishlist(participantId, items) {
  return apiRequest("/wishlists", {
    method: "POST",
    body: JSON.stringify({
      participantId,
      items,
    }),
  });
}

// Get a participant's wishlist
export function getWishlist(participantId) {
  return apiRequest(`/wishlists/${encodeURIComponent(participantId)}`);
}
