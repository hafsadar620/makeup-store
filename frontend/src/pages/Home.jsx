import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="card">
      <h1>Makeup Products Website</h1>
      <p className="muted">
      </p>

      <div className="row" style={{ justifyContent: "flex-start" }}>
        <Link className="btn" to="/products">
          Browse Products
        </Link>
        <Link className="btn secondary" to="/admin">
          Admin Panel
        </Link>
      </div>
    </div>
  );
}