/**
 * File Name   : script.js
 * Description : Client-side Fetch API integration for batchportal CRUD and health check operations.
 * Author      : Atharv Mahadik (Atharv-dev8)
 * Input       : DOM form fields (batchId, batchName, batchFees) and user button actions.
 * Expected Output: HTTP requests to Spring Boot REST endpoints and formatted server responses in #output.
 * Algorithm   : Reads form inputs, performs client validation, dispatches async fetch() calls, and formats JSON output.
 * Dependencies: Modern browser Fetch API, Frontend/index.html DOM element IDs.
 */

const API_BASE =
    window.location.protocol === "file:" || window.location.port !== "8080"
        ? "http://localhost:8080"
        : "";
const BATCHES_URL = `${API_BASE}/batches`;

async function addBatch() {
    const name = document.getElementById("batchName").value.trim();
    const feesValue = document.getElementById("batchFees").value;

    if (!name || feesValue === "" || Number(feesValue) < 0) {
        setOutput("Validation Error: Please enter a non-empty Batch Name and non-negative Batch Fees.");
        return;
    }

    const batch = { name, fees: Number(feesValue) };

    try {
        const response = await fetch(BATCHES_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(batch)
        });
        await showResponse(response);
    } catch (error) {
        showNetworkError(error);
    }
}

async function getBatches() {
    try {
        const response = await fetch(BATCHES_URL);
        await showResponse(response);
    } catch (error) {
        showNetworkError(error);
    }
}

async function getBatch() {
    const id = document.getElementById("batchId").value.trim();
    if (!id) {
        setOutput("Validation Error: Please enter a Batch ID to search.");
        return;
    }

    try {
        const response = await fetch(`${BATCHES_URL}/id/${encodeURIComponent(id)}`);
        await showResponse(response);
    } catch (error) {
        showNetworkError(error);
    }
}

async function updateBatch() {
    const id = document.getElementById("batchId").value.trim();
    const name = document.getElementById("batchName").value.trim();
    const feesValue = document.getElementById("batchFees").value;

    if (!id || !name || feesValue === "" || Number(feesValue) < 0) {
        setOutput("Validation Error: Please enter Batch ID, Batch Name, and non-negative Batch Fees.");
        return;
    }

    const batch = { name, fees: Number(feesValue) };

    try {
        const response = await fetch(`${BATCHES_URL}/id/${encodeURIComponent(id)}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(batch)
        });
        await showResponse(response);
    } catch (error) {
        showNetworkError(error);
    }
}

async function deleteBatch() {
    const id = document.getElementById("batchId").value.trim();
    if (!id) {
        setOutput("Validation Error: Please enter a Batch ID to delete.");
        return;
    }

    try {
        const response = await fetch(`${BATCHES_URL}/id/${encodeURIComponent(id)}`, {
            method: "DELETE"
        });
        await showResponse(response);
    } catch (error) {
        showNetworkError(error);
    }
}

async function checkHealth() {
    try {
        const response = await fetch(`${API_BASE}/Check`);
        await showResponse(response);
    } catch (error) {
        showNetworkError(error);
    }
}

function clearForm() {
    document.getElementById("batchId").value = "";
    document.getElementById("batchName").value = "";
    document.getElementById("batchFees").value = "";
    setOutput("Ready. Select an action above to interact with the backend API.");
}

async function showResponse(response) {
    const rawText = await response.text();
    let formattedBody = rawText;

    if (rawText) {
        try {
            formattedBody = JSON.stringify(JSON.parse(rawText), null, 2);
        } catch {
            formattedBody = rawText;
        }
    } else if (response.status === 204) {
        formattedBody = "(No Content - operation completed successfully)";
    }

    setOutput(`Status Code : ${response.status}\n\n${formattedBody}`);
}

function showNetworkError(error) {
    setOutput(`Network Error: Unable to reach backend at ${API_BASE || window.location.origin}.\nDetails: ${error.message}`);
}

function setOutput(text) {
    document.getElementById("output").textContent = text;
}
