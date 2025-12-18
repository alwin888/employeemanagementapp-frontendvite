import { useState } from "react";
import EmployeeDataTable from "../tables/employeeRecordTableData";

const Find = () => {
  const [empNo, setEmpNo] = useState("");
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState("");

  const fetchEmployee = async () => {
    if (!empNo) return;

    try {
      const response = await fetch(
        `http://localhost:8080/employees/${empNo}`
      );

      if (!response.ok) {
        throw new Error("Employee not found");
      }

      const data = await response.json();
      setEmployee(data);
      setError("");
    } catch (err) {
      setError(err.message);
      setEmployee(null);
    }
  };

  return (
    <main className="page-container">
      <h2 className="page-title">Find Employee</h2>

      {/* Search */}
      <div className="search-card">
        <input
          type="text"
          placeholder="Employee No"
          value={empNo}
          onChange={(e) => setEmpNo(e.target.value)}
        />
        <button onClick={fetchEmployee}>Search</button>
      </div>

      {/* Error */}
      {error && <p className="error-text">{error}</p>}

      {/* Employee Info */}
      {employee && (
        <div className="employee-info">
          <h3>Employee Info</h3>

          <p>
            {employee.firstName} {employee.lastName} ({employee.gender})
          </p>
          <p>Birth Date: {employee.birthDate}</p>
          <p>Hire Date: {employee.hireDate}</p>

          {employee.departments?.length > 0 && (
            <EmployeeDataTable
              title="Departments"
              columns={[
                { header: "Dept No", field: "deptNo" },
                { header: "Dept Name", field: "deptName" },
                { header: "From Date", field: "fromDate" },
                { header: "To Date", field: "toDate" },
              ]}
              rows={employee.departments}
            />
          )}

          {employee.salaryHistory?.length > 0 && (
            <EmployeeDataTable
              title="Salary History"
              columns={[
                { header: "From Date", field: "fromDate" },
                { header: "To Date", field: "toDate" },
                { header: "Salary", field: "salary" },
              ]}
              rows={employee.salaryHistory}
            />
          )}

          {employee.titleHistory?.length > 0 && (
            <EmployeeDataTable
              title="Title History"
              columns={[
                { header: "Title", field: "title" },
                { header: "From Date", field: "fromDate" },
                { header: "To Date", field: "toDate" },
              ]}
              rows={employee.titleHistory}
            />
          )}

          {employee.managedDepartments?.length > 0 && (
            <EmployeeDataTable
              title="Manager History"
              columns={[
                { header: "Dept No", field: "deptNo" },
                { header: "Dept Name", field: "deptName" },
                { header: "From Date", field: "fromDate" },
                { header: "To Date", field: "toDate" },
              ]}
              rows={employee.managedDepartments}
            />
          )}
        </div>
      )}
    </main>
  );
};

export default Find;
