import useDepartmentTableData from "../tables/departmentTableData";

const Departments = () => {
  const departments = useDepartmentTableData();

  return (
    <main className="page-container">
      <h1 className="page-title">List of Departments</h1>

      <table>
        <thead>
          <tr>
            <th>Department No</th>
            <th>Department Name</th>
          </tr>
        </thead>

        <tbody>
          {departments.length === 0 ? (
            <tr>
              <td colSpan="2" className="table-empty">
                No departments found
              </td>
            </tr>
          ) : (
            departments.map((dept) => (
              <tr key={dept.deptNo}>
                <td>{dept.deptNo}</td>
                <td>{dept.deptName}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </main>
  );
};

export default Departments;
