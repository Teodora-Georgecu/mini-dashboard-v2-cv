import Card from "../components/Card.jsx";
import Chart from "../components/Chart.jsx";

export default function Dashboard() {
  return (
    <div className="container mt-3">
      <h1>Dashboard</h1>

      <div className="row">
        <div className="col-md-4">
          <Card title="Revenue" value="$12,345" />
        </div>
        <div className="col-md-4">
          <Card title="Orders" value="230" />
        </div>
        <div className="col-md-4">
          <Card title="Customers" value="124" />
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-12">
          <Chart />
        </div>
      </div>
    </div>
  );
}