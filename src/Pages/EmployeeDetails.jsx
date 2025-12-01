import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useParams } from "react-router-dom";
import { employees } from "./Employee";
import React from "react";

const EmployeeDetails = () => {
  const { employeeId } = useParams();
  const employee = employees.find((emp) => emp.id.toString() === employeeId);
  console.log(employee);
  return (
    <>
      <Header />
      <main>
        <section className="container mt-4">
          <div className="row">
            <div className="col">
              <div id="employ">
                {employee && (
                  <>
                    <h2>{employee.name}</h2>
                    <ul className="list-group">
                      <li className="list-group-item">
                        <strong>Name: </strong>
                        {employee.name}{" "}
                      </li>
                    </ul>
                    <ul className="list-group">
                      <li className="list-group-item">
                        <strong>Desigination: </strong>
                        {employee.title}{" "}
                      </li>
                    </ul>
                    <ul className="list-group">
                      <li className="list-group-item">
                        <strong>Department: </strong>
                        {employee.department}{" "}
                      </li>
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default EmployeeDetails;
