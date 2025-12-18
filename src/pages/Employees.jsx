import { useEffect, useState } from "react";
import useEmployeeTableData from "../tables/employeeTableData";

const Employees = () => {
  const [deptNo, setDeptNo] = useState("");
  const [departments, setDepartments] = useState([]);

  const [page, setPage] = useState(1);
  const [pageInput, setPageInput] = useState(1);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "error",
    message: "",
  });

  const { rows } = useEmployeeTableData(deptNo, page);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await fetch("http://localhost:8080/department");
        if (!response.ok) throw new Error();

        const data = await response.json();
        setDepartments(data);

        if (data.length && !deptNo) {
          setDeptNo(data[0].deptNo);
        }
      } catch {
        showSnackbar("Failed to fetch departments", "error");
      }
    };

    fetchDepartments();
  }, [deptNo]);

  /* ---------------- Snackbar Helper ---------------- */
  const showSnackbar = (message, severity = "error") => {
    setSnackbar({ open: true, message, severity });
    setTimeout(
      () => setSnackbar((s) => ({ ...s, open: false })),
      4000
    );
  };

  /* ---------------- Pagination ---------------- */
  const handlePageGo = () => {
    const value = Number(pageInput);

    if (!Number.isInteger(value) || value < 1) {
      showSnackbar("Please enter a valid page number", "error");
      return;
    }

    setPage(value);
  };

  return (
    <main className="page-container">
      <h2 className="page-title">Employees by Department</h2>

      {/* Controls */}
      <div className="table-controls">
        <select
          value={deptNo}
          onChange={(e) => {
            setDeptNo(e.target.value);
            setPage(1);
            setPageInput(1);
          }}
        >
          {departments.map((dept) => (
            <option key={dept.deptNo} value={dept.deptNo}>
              {dept.deptNo} - {dept.deptName}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          value={pageInput}
          onChange={(e) => setPageInput(e.target.value)}
        />

        <button className="primary-button" onClick={handlePageGo}>
          Go
        </button>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Emp No</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Hire Date</th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan="4" className="table-empty">
                No employees found
              </td>
            </tr>
          ) : (
            rows.map((emp) => (
              <tr key={emp.empNo}>
                <td>{emp.empNo}</td>
                <td>{emp.firstName}</td>
                <td>{emp.lastName}</td>
                <td>{emp.hireDate}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Snackbar */}
      {snackbar.open && (
        <div className={`snackbar ${snackbar.severity}`}>
          {snackbar.message}
        </div>
      )}
    </main>
  );
};

export default Employees;
