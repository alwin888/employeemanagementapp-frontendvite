const Home = () => {
  return (
    <div className="page-container">
      {/* Welcome Banner */}
      <section className="home-banner">
        <h1>Digicorp Employee Management System</h1>
        <p>
          Centralized dashboard to manage employees, departments, promotions, and
          employment history.
        </p>
      </section>

      {/* Core Features */}
      <section className="home-grid">
        <div className="home-card">
          <h3>Departments</h3>
          <p>Retrieve department information used across the system.</p>
          <small>GET /department</small>
        </div>

        <div className="home-card">
          <h3>Find Employee</h3>
          <p>Search for a single employee and view full history.</p>
          <small>GET /employees/{`{empNo}`}</small>
        </div>

        <div className="home-card">
          <h3>Employee by Department</h3>
          <p>View employees by department with paginated results.</p>
          <small>GET /employees?deptNo&page</small>
        </div>

        <div className="home-card">
          <h3>Promote</h3>
          <p>Promote an employee with new title, salary, and department.</p>
          <small>POST /employees/promote</small>
        </div>
      </section>
    </div>
  );
};

export default Home;
