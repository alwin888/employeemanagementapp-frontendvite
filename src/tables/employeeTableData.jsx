import { useEffect, useState } from "react";

/**
 * Custom hook to fetch employees by department and page
 */
export default function useEmployeeTableData(deptNo, page) {
  const [rows, setRows] = useState([]);
  const [hasNext, setHasNext] = useState(false);

  useEffect(() => {
    if (!deptNo) return;

    const fetchEmployees = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/employees/by-department?deptNo=${deptNo}&page=${page}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }

        const employees = await response.json();

        setRows(employees);
        setHasNext(employees.length === 20);
      } catch (err) {
        console.error("Failed to fetch employees", err);
      }
    };
    //this is called so that react renders the employees table at the start
    fetchEmployees();
  }, [deptNo, page]);

  return { rows, hasNext };
}
