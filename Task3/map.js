/**
 * Task 3 – Parking Lot Selector
 *
 * Design decisions:
 * - A Set (`selectedIds`) keeps O(1) lookups for selection state.
 * - Occupied spots are silently ignored (no error noise).
 * - Max 3 selected: if the user tries a 4th, we show a clear error
 *   message – but we do NOT forcibly deselect anything.
 * - The error auto-clears as soon as the user deselects a spot.
 * - Summary updates on every interaction for instant feedback.
 */

const MAX_SELECTED = 3;

const spotData = [
  { id: "P-01", status: "available", monthlyFee: 85 },
  { id: "P-02", status: "occupied", monthlyFee: 90 },
  { id: "P-03", status: "available", monthlyFee: 95 },
  { id: "P-04", status: "available", monthlyFee: 88 },
  { id: "P-05", status: "occupied", monthlyFee: 92 },
  { id: "P-06", status: "available", monthlyFee: 80 },
  { id: "P-07", status: "available", monthlyFee: 86 },
  { id: "P-08", status: "occupied", monthlyFee: 91 },
  { id: "P-09", status: "available", monthlyFee: 89 },
  { id: "P-10", status: "available", monthlyFee: 87 }
];

const selectedIds = new Set();

const mapGrid = document.getElementById("mapGrid");
const summary = document.getElementById("summary");
const errorMsg = document.getElementById("errorMsg");

/**
 * Refresh the summary section with current selection data.
 */
function updateSummary() {
  const selected = spotData.filter((s) => selectedIds.has(s.id));
  const totalFee = selected.reduce((sum, x) => sum + x.monthlyFee, 0);
  const idList = selected.map((x) => x.id).join(", ") || "–";

  summary.innerHTML =
    `<strong>Selected:</strong> ${selected.length} / ${MAX_SELECTED} ` +
    `&nbsp;|&nbsp; <strong>Spots:</strong> ${idList} ` +
    `&nbsp;|&nbsp; <strong>Monthly fee:</strong> ${totalFee} €`;
}

/**
 * Handle a click on a parking spot tile.
 *
 * Rules:
 * 1. Occupied → ignore.
 * 2. Already selected → deselect (toggle off) and clear any error.
 * 3. Not selected + under limit → select.
 * 4. Not selected + at limit → show error, do not select.
 */
function handleSpotClick(spot) {
  // 1 – Occupied spots are non-interactive
  if (spot.status === "occupied") return;

  // 2 – Toggle off if already selected
  if (selectedIds.has(spot.id)) {
    selectedIds.delete(spot.id);
    errorMsg.textContent = "";
    render();
    updateSummary();
    return;
  }

  // 3 / 4 – Try to add a new selection
  if (selectedIds.size >= MAX_SELECTED) {
    errorMsg.textContent =
      `Maximum of ${MAX_SELECTED} spots can be selected. Please deselect one first.`;
    return;
  }

  selectedIds.add(spot.id);
  errorMsg.textContent = "";
  render();
  updateSummary();
}

/**
 * Render all spot tiles into the grid.
 */
function render() {
  mapGrid.innerHTML = "";
  spotData.forEach((spot) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `spot ${spot.status}`;

    if (selectedIds.has(spot.id)) {
      btn.classList.add("selected");
    }

    btn.innerHTML = `
      <strong>${spot.id}</strong>
      <div>${spot.monthlyFee} €</div>
    `;

    btn.addEventListener("click", () => handleSpotClick(spot));
    mapGrid.appendChild(btn);
  });
}

render();
updateSummary();
