import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useState } from "react";
import { Link } from "react-router-dom";

export const employees = [
  {
    id: "1",
    name: "John Doe",
    title: "Software Developer",
    department: "IT",
    hoursWorked: 210,
    performanceRate: 0.79,
    overTimeHours: 60,
  },
  {
    id: "2",
    name: "Jane Smith",
    title: "Designer",
    department: "Design",
    hoursWorked: 195,
    performanceRate: 0.95,
    overTimeHours: 45,
  },
  {
    id: "3",
    name: "Bob Johnson",
    title: "Project Manager",
    department: "Management",
    hoursWorked: 170,
    performanceRate: 0.85,
    overTimeHours: 20,
  },
];

const Employee = () => {
  const [filteremployee, setFilterEmployee] = useState("All");
  const filterDepartment =
    filteremployee === "All"
      ? employees
      : employees.filter((emp) => emp.department === filteremployee);
  return (
    <>
      <Header />
      <main className="container py-4">
        <h1>List of Employees</h1>
        <div className="form-group my-4">
          <label htmlFor="employeDept">Filter By Department: </label>
          <select
            className="form-control"
            name=""
            id="employeDept"
            onChange={(e) => setFilterEmployee(e.target.value)}
          >
            <option value="All">All Department</option>
            <option value="IT">IT</option>
            <option value="Design">Design</option>
            <option value="Management">Managment</option>
          </select>
        </div>
        <div className="container">
          <ul className="list-group mt-3">
            {filterDepartment.map((employee) => (
              <li className="list-group-item">
                <h3>{employee.name}</h3>
                <p>{employee.title}</p>
                <Link
                  className="btn btn-primary"
                  to={`/employee/${employee.id}`}
                >
                  View details
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Employee;
