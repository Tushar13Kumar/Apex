import Header from "./Components/Header";
import "./styles.css";
import { Link } from "react-router-dom";

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <section className="mt-5">
          <div className="row">
            <div className="col-md-12">
              <img
                src="https://placehold.co/600x400?text=Employee+Smilimg"
                alt="employee cover image"
                className="img-fluid"
              />
            </div>
          </div>
        </section>
        <section className="mt-5">
          <div className="row">
            <div className="col-md-12">
              <h2>Our Employees</h2>
              <p>Our employees are the strength of our company.</p>

              <Link className="btn btn-primary" to="/employee">
                View Employees
              </Link>
            </div>
          </div>
        </section>
        <section className="mt-5">
          <div className="row">
            <div className="col-md-12">
              <h2>Company Report </h2>
              <p>
                The company report provides a clear view of our progress and
                performance.
              </p>

              <Link className="btn btn-primary" to="/report">
                View Report
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
