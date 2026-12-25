import {
  SummaryCards,
  AssignmentList,
  UpcomingAssignments,
  QuickLinks,
} from "../components";

function Dashboard() {
  return (
    <main className="dashboard">
      <div className="page-heading">
        <h2>Dashboard</h2>
        <p>Here is an overview of your assignments.</p>
      </div>

      <SummaryCards />

      <AssignmentList />

      <div className="dashboard-bottom">
        <UpcomingAssignments />
        <QuickLinks />
      </div>
    </main>
  );
}

export default Dashboard;
