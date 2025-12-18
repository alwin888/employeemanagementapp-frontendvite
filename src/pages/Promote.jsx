import { useEffect, useState } from "react";

const PromoteEmployee = () => {
  const [empNo, setEmpNo] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [salary, setSalary] = useState("");
  const [deptNo, setDeptNo] = useState("");
  const [manager, setManager] = useState(false);

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: "",
  });

  const [errors, setErrors] = useState({});

  /* ---------------- API: Promote Employee ---------------- */
  const promoteEmployee = async (promotionData) => {
    const response = await fetch(
      "http://localhost:8080/employees/promote",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(promotionData),
      }
    );

    if (!response.ok) {
      if (response.status === 400) {
        throw new Error("Invalid input. Please check your entries.");
      }
      if (response.status === 404) {
        throw new Error("Employee not found.");
      }
      throw new Error("Failed to promote employee.");
    }

    try {
      return await response.json();
    } catch {
      return null;
    }
  };

  /* ---------------- Fetch Departments ---------------- */
  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const res = await fetch("http://localhost:8080/department");
        if (!res.ok) throw new Error();
        const data = await res.json();
        setDepartments(data);
      } catch {
        showSnackbar("Failed to load departments", "error");
      }
    };

    loadDepartments();
  }, []);

  /* ---------------- Helpers ---------------- */
  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
    setTimeout(
      () => setSnackbar((s) => ({ ...s, open: false })),
      4000
    );
  };

  const validateForm = () => {
    const errs = {};

    if (!empNo) errs.empNo = "Employee number is required";
    else if (!Number.isInteger(Number(empNo)))
      errs.empNo = "Must be a valid integer";

    if (!newTitle) errs.newTitle = "New title is required";

    if (!fromDate) errs.fromDate = "From date is required";
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(fromDate))
      errs.fromDate = "Format must be yyyy-mm-dd";

    if (!salary) errs.salary = "Salary is required";
    else if (!Number.isInteger(Number(salary)) || Number(salary) <= 0)
      errs.salary = "Must be a positive number";

    if (!deptNo) errs.deptNo = "Department is required";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const isFormValid =
    empNo && newTitle && fromDate && salary && deptNo && !loading;

  /* ---------------- Submit ---------------- */
  const handleSubmit = async () => {
    if (!validateForm()) {
      showSnackbar("Please fix the form errors", "error");
      return;
    }

    const payload = {
      empNo: Number(empNo),
      newTitle: newTitle.trim(),
      fromDate,
      newSalary: Number(salary),
      deptNo,
      manager,
    };

    try {
      setLoading(true);
      await promoteEmployee(payload);
      showSnackbar(`Employee ${empNo} promoted successfully`);
    } catch (err) {
      showSnackbar(err.message || "Promotion failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-container form-page">
      <h2 className="page-title">Promote Employee</h2>

      <div className="form-card">
        <FormInput
          label="Employee No"
          type="number"
          value={empNo}
          onChange={setEmpNo}
          error={errors.empNo}
        />

        <FormInput
          label="New Title"
          value={newTitle}
          onChange={setNewTitle}
          error={errors.newTitle}
        />

        <FormInput
          label="From Date"
          type="date"
          value={fromDate}
          onChange={setFromDate}
          error={errors.fromDate}
        />

        <FormInput
          label="Salary"
          type="number"
          value={salary}
          onChange={setSalary}
          error={errors.salary}
        />

        <div className="form-group">
          <label>Department</label>
          <select value={deptNo} onChange={(e) => setDeptNo(e.target.value)}>
            <option value="">-- Select --</option>
            {departments.map((dept) => (
              <option key={dept.deptNo} value={dept.deptNo}>
                {dept.deptNo} - {dept.deptName}
              </option>
            ))}
          </select>
          {errors.deptNo && (
            <div className="form-error">{errors.deptNo}</div>
          )}
        </div>

        <label className="checkbox-group">
          <input
            type="checkbox"
            checked={manager}
            onChange={(e) => setManager(e.target.checked)}
          />
          Manager role
        </label>

        <button
          className="primary-button"
          onClick={handleSubmit}
          disabled={!isFormValid}
        >
          {loading ? "Promoting..." : "Promote"}
        </button>
      </div>

      {snackbar.open && (
        <div className={`snackbar ${snackbar.severity}`}>
          {snackbar.message}
        </div>
      )}
    </main>
  );
};

/* ---------------- Reusable Input ---------------- */
const FormInput = ({ label, type = "text", value, onChange, error }) => (
  <div className="form-group">
    <label>{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
    {error && <div className="form-error">{error}</div>}
  </div>
);

export default PromoteEmployee;
