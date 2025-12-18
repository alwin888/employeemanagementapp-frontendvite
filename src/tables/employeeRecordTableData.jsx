const EmployeeDataTable = ({ title, columns, rows }) => {
  if (!rows || rows.length === 0) {
    return (
      <div className="employee-info">
        <h4>{title}</h4>
        <div className="table-empty">No records found</div>
      </div>
    );
  }

  return (
    <div className="employee-info">
      <h4>{title}</h4>

      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.field}>{col.header}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((col) => (
                <td key={col.field}>{row[col.field]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeDataTable;
