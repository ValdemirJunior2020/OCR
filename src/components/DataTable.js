import React from "react";

export default function DataTable({ rows }) {
  return (
    <div className="card bg-dark text-white">
      <div className="card-header d-flex align-items-center justify-content-between">
        <h5 className="mb-0">Calls</h5>
        <span className="badge badge-soft">Rows: {rows.length}</span>
      </div>
      <div className="table-responsive">
        <table className="table table-dark table-striped align-middle mb-0">
          <thead>
            <tr>
              <th>Week</th>
              <th>Phone</th>
              <th>qt-calls</th>
              <th>Itinerary</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.week}</td>
                <td>{r.phone}</td>
                <td><span className="fw-bold">{r.qtCalls}</span></td>
                <td>{r.itinerary || <em className="text-secondary">—</em>}</td>
                <td>{r.reason || <em className="text-secondary">Unspecified</em>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
