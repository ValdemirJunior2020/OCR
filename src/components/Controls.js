import React from "react";

export default function Controls({ filters, setFilters, reasonsList, onAdd, ocrRate, setOcrRate }) {
  const handleChange = (e) => setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <div className="card bg-dark text-white">
      <div className="card-body">
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <label className="form-label">Search (phone / itinerary / reason)</label>
            <input
              name="q"
              className="form-control"
              placeholder="Type to filter…"
              value={filters.q}
              onChange={handleChange}
            />
          </div>

          <div className="col-12 col-md-3">
            <label className="form-label">Reason</label>
            <select name="reason" className="form-select" value={filters.reason} onChange={handleChange}>
              <option value="All">All</option>
              {reasonsList.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div className="col-6 col-md-2">
            <label className="form-label">OCR %</label>
            <input
              type="number"
              min={0}
              max={100}
              className="form-control"
              value={ocrRate}
              onChange={(e)=> setOcrRate(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
            />
          </div>

          <div className="col-6 col-md-3 d-flex align-items-end">
            <button className="btn btn-primary w-100 btn-rounded" onClick={onAdd}>
              + Add Row (simulate live)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
