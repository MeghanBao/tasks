/**
 * Task 2 – Kanban Ticket Board
 *
 * Design decisions:
 * - HTML5 native drag-and-drop – no libraries.
 * - `draggedTicketId` is set on dragstart so the drop handler
 *   knows which ticket to move.
 * - A "dragging" CSS class is toggled for visual feedback.
 * - "drag-over" class on the dropzone gives the user a clear target.
 * - Board state is persisted to localStorage on every move;
 *   on reload we restore from localStorage (or fall back to defaults).
 */

const STORAGE_KEY = "task6-ticket-board-v1";

const defaultTickets = [
  { id: "T-100", title: "Broken barrier in Zone B", priority: "high", status: "todo" },
  { id: "T-101", title: "Refund request for duplicate charge", priority: "medium", status: "todo" },
  { id: "T-102", title: "Camera stream lagging", priority: "high", status: "inprogress" },
  { id: "T-103", title: "Update signage in entrance", priority: "low", status: "done" }
];

let tickets = loadTickets();
let draggedTicketId = null;

function loadTickets() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [...defaultTickets];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...defaultTickets];
  } catch (_err) {
    return [...defaultTickets];
  }
}

function saveTickets() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

/**
 * Render all tickets into their respective columns and attach
 * drag event handlers to each ticket card.
 */
function render() {
  const todoCol = document.getElementById("col-todo");
  const inprogressCol = document.getElementById("col-inprogress");
  const doneCol = document.getElementById("col-done");

  todoCol.innerHTML = "";
  inprogressCol.innerHTML = "";
  doneCol.innerHTML = "";

  tickets.forEach((ticket) => {
    const el = document.createElement("article");
    el.className = "ticket";
    el.draggable = true;
    el.dataset.ticketId = ticket.id;
    el.dataset.priority = ticket.priority;
    el.innerHTML = `
      <strong>${ticket.id}</strong>
      <div>${ticket.title}</div>
      <small>Priority: ${ticket.priority}</small>
    `;

    // ── Drag start: remember which ticket is moving ─────
    el.addEventListener("dragstart", (e) => {
      draggedTicketId = ticket.id;
      el.classList.add("dragging");
      // Required for Firefox – set some transfer data
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", ticket.id);
    });

    // ── Drag end: clean up visual state ─────────────────
    el.addEventListener("dragend", () => {
      el.classList.remove("dragging");
      draggedTicketId = null;
    });

    if (ticket.status === "todo") todoCol.appendChild(el);
    else if (ticket.status === "inprogress") inprogressCol.appendChild(el);
    else doneCol.appendChild(el);
  });

  updateCounts();
}

function updateCounts() {
  document.getElementById("count-todo").textContent = String(
    tickets.filter((t) => t.status === "todo").length
  );
  document.getElementById("count-inprogress").textContent = String(
    tickets.filter((t) => t.status === "inprogress").length
  );
  document.getElementById("count-done").textContent = String(
    tickets.filter((t) => t.status === "done").length
  );
}

/**
 * Attach dragover / dragleave / drop listeners to each .dropzone.
 * On drop the dragged ticket's status is updated, state is saved,
 * and the board is re-rendered.
 */
function setupDropzones() {
  const zones = document.querySelectorAll(".dropzone");
  zones.forEach((zone) => {
    const status = zone.id.replace("col-", "");

    // Allow dropping by preventing the default "no-drop" behaviour
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      zone.classList.add("drag-over");
    });

    // Remove highlight when the dragged item leaves the zone
    zone.addEventListener("dragleave", () => {
      zone.classList.remove("drag-over");
    });

    // Handle the actual drop
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("drag-over");

      if (!draggedTicketId) return;

      const ticket = tickets.find((t) => t.id === draggedTicketId);
      if (ticket && ticket.status !== status) {
        ticket.status = status;
        saveTickets();
        render();
      }
    });
  });
}

setupDropzones();
render();
