// Project data; preview markup is rendered inside each card's thumbnail.
const projects = [
  {
    id: "perdiknas",
    name: "Perdiknas Web App",
    type: "WEB APPLICATION",
    summary: "A landing page and admin dashboard for a foundation.",
    status: "Development",
    detail:
      "I designed and developed a landing page (home, about Perdiknas, work units, login) and an administrative dashboard for managing staff data, incoming and outgoing letters, and asset archives. Login is token-based, and the interface follows Perdiknas’s official visual identity.",
    tech: "React · Vite · React Router · Node.js · Express.js · MySQL · Prisma ORM",
  },
  {
    id: "staff-data",
    name: "Staff Data Management App",
    type: "GOOGLE APPS SCRIPT",
    summary: "Lecturer, teacher, and staff records.",
    status: "Deployed",
    detail:
      "An application for managing lecturer, teacher, and staff data, using Google Sheets as the database and Google account sign-in. Data is structured in one central global sheet and also split by work unit and staff category to simplify reporting.",
    tech: "Google Apps Script · Google Sheets · Google account sign-in",
  },
  {
    id: "finance-tracker",
    name: "Personal Finance Tracker",
    type: "PERSONAL PROJECT",
    summary: "Track income, expenses, and transfers between accounts.",
    status: "Personal project",
    detail:
      "A web-based application for recording income and expenses, transferring funds between accounts, and viewing a financial chart dashboard. It supports light and dark mode and was developed on Linux Ubuntu (WSL).",
    tech:
      "React · Vite · React Router · SweetAlert2 · Node.js · Express.js · MySQL · Prisma ORM",
  },
];
// Chart bar heights (%) for the dashboard previews.
const barHeights = [22, 34, 29, 41, 36, 50, 56, 48, 62, 70, 66, 82];
const bars = barHeights.map((h) => `<i style="height:${h}%"></i>`).join("");

const previews = [
  // Perdiknas dashboard
  `<div class="mock">
    <header><b>◈ &nbsp; Perdiknas</b></header>
    <div class="dash">
      <div class="side">Dashboard<br>Departments<br>Employees<br>Mail<br>Archives</div>
      <div>
        <b>Foundation dashboard</b>
        <div class="metrics"><i>Departments</i><i>Employees</i><i>Archives</i></div>
        <small>Annual statistics</small>
        <div class="bars">${bars}</div>
      </div>
    </div>
  </div>`,
  // Staff data spreadsheet
  `<div class="mock sheet">
    <header><b>Staff records</b></header>
    <table>
      <tr><th>Name</th><th>Work unit</th><th>Category</th></tr>
      <tr><td>Record 01</td><td>Unit A</td><td>Lecturer</td></tr>
      <tr><td>Record 02</td><td>Unit B</td><td>Teacher</td></tr>
      <tr><td>Record 03</td><td>Unit A</td><td>Staff</td></tr>
      <tr><td>Record 04</td><td>Unit C</td><td>Teacher</td></tr>
    </table>
    <small>Global · By unit · By category</small>
  </div>`,
  // Finance tracker dashboard
  `<div class="mock">
    <header><b>Finance</b></header>
    <b>Financial summary</b>
    <div class="metrics"><i>Income</i><i>Expenses</i><i>Transfers</i></div>
    <small>Monthly chart</small>
    <div class="bars">${bars}</div>
  </div>`,
];
const copy = {
  stage: "Stage",
  illustration: "The preview illustrates the project’s interface.",
  sending: "Sending your message…",
  sent: "Your message has been received. Thank you for getting in touch.",
  error: "Your message could not be sent. Check your connection and try again.",
};
