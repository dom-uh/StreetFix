const list = document.getElementById("reportList");

// The 4 statuses from the Jira ticket (SPC9-7)
const STATUS = {
  submitted: "Submitted",
  verified: "Verified by CDA",
  progress: "In Progress",
  resolved: "Resolved"
};

// SAMPLE DATA: replace with real data from the backend when it is ready
const reports = [
  { title: "Big pothole on Adeola Odeku St", status: "resolved", updatedAt: "2026-11-30T14:20:00+01:00",
    afterPhoto: "https://placehold.co/400x240?text=After", afterNote: "Road patched by the LGA crew." },
  { title: "Blocked drain near the market", status: "progress", updatedAt: "2026-12-01T09:05:00+01:00" },
  { title: "Street light not working", status: "verified", updatedAt: "2026-11-28T17:45:00+01:00" },
  { title: "Burst water pipe on Church Road", status: "submitted", updatedAt: "2026-12-02T08:10:00+01:00" }
];

// Show "After" photo and note only for resolved reports
function afterHTML(r) {
  if (r.status !== "resolved") return "";
  return `<h3>After</h3>
    ${r.afterPhoto ? `<img src="${r.afterPhoto}" alt="After the fix">` : ""}
    <p>${r.afterNote || ""}</p>`;
}

list.innerHTML = reports
  .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)) // newest first
  .map((r) => `
    <article class="card">
      <h2>${r.title}</h2>
      <span class="badge ${r.status}">${STATUS[r.status]}</span>
      <p>Last updated: ${new Date(r.updatedAt).toLocaleString("en-NG")}</p>
      ${afterHTML(r)}
    </article>`)
  .join("");
