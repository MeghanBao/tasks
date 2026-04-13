/**
 * Task 1 – Sortable Employee Parking Table
 *
 * Design decisions:
 * - Original row indices are stamped once so we can fall back to them
 *   when two values compare equal → stable sort.
 * - A single `state` object tracks the currently active column and
 *   direction, keeping the logic easy to follow.
 * - compareValues handles string / number / date without external libs.
 * - Monthly fee is displayed with "€" suffix in the rendered output
 *   for better readability.
 */

const rows = [
  { name: "Lena Fischer", department: "Operations", role: "Supervisor", startDate: "2022-01-17", monthlyFee: 120 },
  { name: "Jonas Klein", department: "Finance", role: "Analyst", startDate: "2021-11-03", monthlyFee: 90 },
  { name: "Marta Yilmaz", department: "IT", role: "Developer", startDate: "2023-07-10", monthlyFee: 130 },
  { name: "Ben Weber", department: "Operations", role: "Coordinator", startDate: "2020-04-21", monthlyFee: 80 },
  { name: "Nina Roth", department: "HR", role: "Recruiter", startDate: "2022-09-01", monthlyFee: 95 },
  { name: "Paul Richter", department: "Finance", role: "Controller", startDate: "2020-04-21", monthlyFee: 110 },
  { name: "Sara Novak", department: "IT", role: "QA Engineer", startDate: "2021-02-14", monthlyFee: 100 }
];

// Stamp original indices for stable-sort tie-breaking
rows.forEach((row, i) => { row._index = i; });

const table = document.getElementById("employeeTable");
const tbody = document.getElementById("employeeTableBody");
const headers = Array.from(table.querySelectorAll("th"));

const state = {
  activeKey: null,
  direction: "asc"
};

/**
 * Render the table body from the given data array.
 * Formats the monthly fee with a "€" suffix.
 */
function render(data) {
  tbody.innerHTML = data
    .map(
      (item) => `
      <tr>
        <td>${item.name}</td>
        <td>${item.department}</td>
        <td>${item.role}</td>
        <td>${item.startDate}</td>
        <td>${item.monthlyFee} €</td>
      </tr>
    `
    )
    .join("");
}

/**
 * Compare two raw cell values depending on their declared type.
 * Returns a negative / zero / positive number just like Array#sort expects.
 */
function compareValues(a, b, type) {
  if (type === "number") return a - b;
  if (type === "date") return new Date(a).getTime() - new Date(b).getTime();
  return String(a).localeCompare(String(b));
}

/**
 * Update header text to show ▲ / ▼ on the active column and strip
 * indicators from all others.  Also toggles a CSS class for styling.
 */
function setHeaderIndicators() {
  headers.forEach((th) => {
    const baseLabel = th.textContent.replace(/ [▲▼]/, "");
    const key = th.dataset.key;

    th.classList.remove("sort-active");

    if (key === state.activeKey) {
      th.textContent = `${baseLabel} ${state.direction === "asc" ? "▲" : "▼"}`;
      th.classList.add("sort-active");
    } else {
      th.textContent = baseLabel;
    }
  });
}

/**
 * Sort the rows array by the given key/type and re-render.
 *
 * – Same key click → toggle asc / desc.
 * – Different key  → reset to asc.
 * – Stable sort: when compareValues returns 0 we fall back to original
 *   insertion order via the _index stamp.
 */
function sortBy(key, type) {
  if (state.activeKey === key) {
    state.direction = state.direction === "asc" ? "desc" : "asc";
  } else {
    state.activeKey = key;
    state.direction = "asc";
  }

  const dir = state.direction === "asc" ? 1 : -1;

  rows.sort((a, b) => {
    const result = compareValues(a[key], b[key], type);
    // Stable sort: preserve original order when values are equal
    return result !== 0 ? result * dir : a._index - b._index;
  });

  setHeaderIndicators();
  render(rows);
}

// Attach click handlers only to sortable headers
headers.forEach((th) => {
  const isSortable = th.dataset.sortable === "true";
  if (!isSortable) return;

  th.style.cursor = "pointer";
  th.addEventListener("click", () => {
    sortBy(th.dataset.key, th.dataset.type);
  });
});

render(rows);
