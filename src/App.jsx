import { Routes, Route } from "react-router";

import Home from "./pages/Home";
import Departments from "./pages/Departments";
import Find from "./pages/Find";
import Employees from "./pages/Employees";
import Promote from "./pages/Promote";
import MainHeader from "./components/MainHeader";
import NoMatch from "./pages/NoMatch";

function App() {
  return (
    <div>
      <header><MainHeader /></header>
      <main>
        <Routes>
          <Route path="/" element ={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="departments" element={<Departments />} />
          <Route path="findemployee" element={<Find />} />
          <Route path="bydepartment" element={<Employees />} />
          <Route path="promote" element={<Promote />} />
          <Route path='*' element={<NoMatch />} />

        </Routes>
      </main>

      <footer className="app-footer">
        <p>© {new Date().getFullYear()} Digicorp Employee Management System</p>
      </footer>
      
    </div>
  );
}

export default App;
