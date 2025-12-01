import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { employees } from "./Employee";

const Report = () => {
  const mostWorked = employees.reduce((acc, curr) =>
    acc.hoursWorked > curr.hoursWorked ? acc : curr
  );
  const highestRated = employees.reduce((acc, curr) =>
    acc.performanceRate > curr.performanceRate ? acc : curr
  );
  const totalOverTime = employees.reduce(
    (acc, curr) => acc + curr.overTimeHours,
    0
  );
  return (
    <>
      <Header />
      <main className="container py-4">
        <div className="row">
          <div className="col-md-4">
            <h1>HR Report</h1>
            <hr />
            <h3>Most Worked Employee</h3>
            {mostWorked && (
              <>
                <p>Name: {mostWorked.name} </p>
                <p>Hours Worked: {mostWorked.hoursWorked}</p>
              </>
            )}
            <h3>highest Rated Employee</h3>
            {highestRated && (
              <>
                <p>name: {highestRated.name} </p>
                <p>Rating: {highestRated.performanceRate} </p>
              </>
            )}
            <h3>Total over time worked</h3>
            {totalOverTime && (
              <>
                <p>Total Hours: {totalOverTime} </p>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Report;
