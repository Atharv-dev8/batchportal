/*
 * File Name   : script.js
 * Description : Fetch API client connecting the Batch Portal frontend to Spring Boot REST endpoints.
 * Author      : Atharv Mahadik
 * Endpoints   : GET /Check, GET /batches, GET /batches/id/{myid}, POST /batches, PUT /batches/id/{myid}, DELETE /batches/id/{myid}
 */

const API_BASE =
  window.location.protocol === "http:" || window.location.protocol === "https:"
    ? window.location.port === "8080"
      ? ""
      : "http://localhost:8080"
    : "http://localhost:8080";

const statusDot = document.getElementById("statusDot");
const serverStatusText = document.getElementById("serverStatusText");
const checkHealthBtn = document.getElementById("checkHealthBtn");
const apiBaseDisplay = document.getElementById("apiBaseDisplay");

const totalBatchesCount = document.getElementById("totalBatchesCount");
const totalFeesSum = document.getElementById("totalFeesSum");
const alertBox = document.getElementById("alertBox");

const batchForm = document.getElementById("batchForm");
const formHeading = document.getElementById("formHeading");
const formModeBadge = document.getElementById("formModeBadge");
const editingBatchId = document.getElementById("editingBatchId");
const batchNameInput = document.getElementById("batchName");
const batchFeesInput = document.getElementById("batchFees");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

const searchByIdForm = document.getElementById("searchByIdForm");
const searchIdInput = document.getElementById("searchIdInput");
const refreshBtn = document.getElementById("refreshBtn");
const batchTableBody = document.getElementById("batchTableBody");

apiBaseDisplay.textContent = API_BASE || window.location.host;

let alertTimer = null;

function showAlert(message, type = "info") {
  alertBox.textContent = message;
  alertBox.className = `alert ${type}`;
  clearTimeout(alertTimer);
  alertTimer = setTimeout(() => {
    alertBox.className = "alert hidden";
  }, 4500);
}

function extractBatchId(batch) {
  if (!batch || batch.id == null) return "";
  if (typeof batch.id === "string") return batch.id;
  if (typeof batch.id === "object" && typeof batch.id.toString === "function") {
    const str = batch.id.toString();
    return str === "[object Object]" ? "" : str;
  }
  return String(batch.id);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function checkServerHealth() {
  statusDot.className = "dot dot-loading";
  serverStatusText.textContent = "Checking backend...";

  try {
    const response = await fetch(`${API_BASE}/Check`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const text = await response.text();
    statusDot.className = "dot dot-online";
    serverStatusText.textContent = text;
  } catch (error) {
    statusDot.className = "dot dot-offline";
    serverStatusText.textContent = "Backend unreachable (start Spring Boot on :8080)";
  }
}

function updateSummary(batches) {
  totalBatchesCount.textContent = String(batches.length);
  const totalFees = batches.reduce((sum, item) => sum + (Number(item.fees) || 0), 0);
  totalFeesSum.textContent = `\u20B9${totalFees.toLocaleString("en-IN")}`;
}

function renderBatches(batches) {
  updateSummary(batches);

  if (!batches.length) {
    batchTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">No batch records found. Add a batch using the form.</td>
      </tr>`;
    return;
  }

  batchTableBody.innerHTML = batches
    .map((batch, index) => {
      const id = extractBatchId(batch);
      const safeName = escapeHtml(batch.name);
      const safeId = escapeHtml(id);
      const feesFormatted = (Number(batch.fees) || 0).toLocaleString("en-IN");

      return `
        <tr>
          <td>${index + 1}</td>
          <td><span class="id-pill">${safeId || "N/A"}</span></td>
          <td><strong>${safeName}</strong></td>
          <td>&#8377;${feesFormatted}</td>
          <td class="actions-cell">
            <button type="button" class="btn btn-edit" data-action="edit" data-id="${safeId}" data-name="${safeName}" data-fees="${Number(batch.fees) || 0}">Edit</button>
            <button type="button" class="btn btn-delete" data-action="delete" data-id="${safeId}" data-name="${safeName}">Delete</button>
          </td>
        </tr>`;
    })
    .join("");
}

async function loadAllBatches() {
  try {
    const response = await fetch(`${API_BASE}/batches`);
    if (response.status === 404) {
      renderBatches([]);
      return;
    }
    if (!response.ok) {
      throw new Error(`Failed to load batches (HTTP ${response.status})`);
    }
    const data = await response.json();
    renderBatches(Array.isArray(data) ? data : []);
  } catch (error) {
    batchTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">Could not connect to backend API at ${escapeHtml(API_BASE || "localhost:8080")}.</td>
      </tr>`;
    showAlert(error.message, "error");
  }
}

async function findBatchById(id) {
  try {
    const response = await fetch(`${API_BASE}/batches/id/${encodeURIComponent(id)}`);
    if (response.status === 404) {
      renderBatches([]);
      showAlert(`No batch found with ID: ${id}`, "info");
      return;
    }
    if (response.status === 400) {
      showAlert("Invalid MongoDB ObjectId format.", "error");
      return;
    }
    if (!response.ok) {
      throw new Error(`Failed to fetch batch (HTTP ${response.status})`);
    }
    const batch = await response.json();
    renderBatches([batch]);
    showAlert(`Found batch "${batch.name}".`, "success");
  } catch (error) {
    showAlert(error.message, "error");
  }
}

function enterEditMode(id, name, fees) {
  editingBatchId.value = id;
  batchNameInput.value = name;
  batchFeesInput.value = fees;
  formHeading.textContent = "Update Batch";
  formModeBadge.textContent = "PUT /batches/id/{id}";
  submitBtn.textContent = "Save Changes";
  cancelEditBtn.classList.remove("hidden");
  batchNameInput.focus();
}

function resetFormMode() {
  editingBatchId.value = "";
  batchForm.reset();
  formHeading.textContent = "Add New Batch";
  formModeBadge.textContent = "POST /batches";
  submitBtn.textContent = "Add Batch";
  cancelEditBtn.classList.add("hidden");
}

batchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = batchNameInput.value.trim();
  const feesRaw = batchFeesInput.value.trim();
  const fees = Number(feesRaw);

  if (!name) {
    showAlert("Please enter a valid batch name.", "error");
    batchNameInput.focus();
    return;
  }
  if (feesRaw === "" || Number.isNaN(fees) || fees < 0 || !Number.isInteger(fees)) {
    showAlert("Please enter a valid non-negative integer fee.", "error");
    batchFeesInput.focus();
    return;
  }

  const editId = editingBatchId.value.trim();
  const isUpdating = Boolean(editId);
  const url = isUpdating ? `${API_BASE}/batches/id/${encodeURIComponent(editId)}` : `${API_BASE}/batches`;
  const method = isUpdating ? "PUT" : "POST";

  try {
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, fees }),
    });

    if (response.status === 404) {
      showAlert(`Batch with ID ${editId} was not found.`, "error");
      return;
    }
    if (!response.ok) {
      throw new Error(`Request failed (HTTP ${response.status})`);
    }

    showAlert(
      isUpdating ? `Updated batch "${name}" successfully.` : `Added batch "${name}" successfully.`,
      "success"
    );
    resetFormMode();
    await loadAllBatches();
  } catch (error) {
    showAlert(error.message, "error");
  }
});

cancelEditBtn.addEventListener("click", resetFormMode);

searchByIdForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = searchIdInput.value.trim();
  if (!id) {
    await loadAllBatches();
    return;
  }
  await findBatchById(id);
});

refreshBtn.addEventListener("click", async () => {
  searchIdInput.value = "";
  await loadAllBatches();
});

checkHealthBtn.addEventListener("click", checkServerHealth);

batchTableBody.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;
  const name = button.dataset.name;

  if (!id) {
    showAlert("Batch ID is unavailable for this record.", "error");
    return;
  }

  if (action === "edit") {
    enterEditMode(id, name, button.dataset.fees);
    return;
  }

  if (action === "delete") {
    if (!window.confirm(`Delete batch "${name}" (${id})?`)) {
      return;
    }
    try {
      const response = await fetch(`${API_BASE}/batches/id/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error(`Failed to delete batch (HTTP ${response.status})`);
      }
      if (editingBatchId.value === id) {
        resetFormMode();
      }
      showAlert(`Deleted batch "${name}".`, "success");
      await loadAllBatches();
    } catch (error) {
      showAlert(error.message, "error");
    }
  }
});

document.addEventListener("DOMContentLoaded", () => {
  checkServerHealth();
  loadAllBatches();
});
