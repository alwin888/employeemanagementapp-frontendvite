import { useEffect, useState } from "react";

const useDepartmentTableData = () => {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await fetch("http://localhost:8080/department");

        if (!response.ok) {
          throw new Error("Failed to fetch departments");
        }

        const data = await response.json();
        setDepartments(data);
      } catch (error) {
        console.error("Failed to fetch departments", error);
      }
    };
    //this is called so that react renders the departments table
    fetchDepartments();
  }, []);
  return departments;
};

export default useDepartmentTableData;
