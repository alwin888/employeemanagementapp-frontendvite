import { NavLink } from 'react-router';
import classes from "./MainHeader.module.css";

const MainHeader = () => {
  return (
    <header className={classes.header}>
      <nav>
        <ul>
          <li>
            <NavLink to="/home" className={({ isActive }) =>
                isActive ? classes.active : undefined
              }>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/departments" className={({ isActive }) =>
                isActive ? classes.active : undefined
              }>
              Departments
            </NavLink>
          </li>
          <li>
            <NavLink to="/findemployee" className={({ isActive }) =>
                isActive ? classes.active : undefined
              }>
              Find Employee
            </NavLink>
          </li>
          <li>
            <NavLink to="/bydepartment" className={({ isActive }) =>
                isActive ? classes.active : undefined
              }>
              Employee by Department
            </NavLink>
          </li>
          <li>
            <NavLink to="/promote" className={({ isActive }) =>
                isActive ? classes.active : undefined
              }>
              Promote
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};


export default MainHeader;