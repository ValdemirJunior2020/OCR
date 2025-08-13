import React from "react";

export default function StatCards({ totalCalls, uniqueNumbers, ocrRate, firstCallNumbers }) {
  return (
    <div className="row g-4">
      <div className="col-12 col-md-3">
        <div className="card bg-dark text-white h-100">
          <div className="card-body">
            <div className="h6 text-uppercase text-secondary mb-2">Total Calls</div>
            <div className="display-6 fw-bold">{totalCalls}</div>
            <div className="badge badge-soft mt-2">Sum of qt-calls</div>
          </div>
        </div>
      </div>

      <div className="col-12 col-md-3">
        <div className="card bg-dark text-white h-100">
          <div className="card-body">
            <div className="h6 text-uppercase text-secondary mb-2">Unique Numbers</div>
            <div className="display-6 fw-bold">{uniqueNumbers}</div>
          </div>
        </div>
      </div>

      <div className="col-12 col-md-3">
        <div className="card bg-dark text-white h-100">
          <div className="card-body">
            <div className="h6 text-uppercase text-secondary mb-2">First‑Call Resolved</div>
            <div className="display-6 fw-bold">{firstCallNumbers}</div>
            <div className="small text-secondary mt-2">Calculated from OCR%</div>
          </div>
        </div>
      </div>

      <div className="col-12 col-md-3">
        <div className="card bg-dark text-white h-100">
          <div className="card-body">
            <div className="h6 text-uppercase text-secondary mb-2">OCR Rate</div>
            <div className="display-6 fw-bold">{ocrRate}%</div>
            <div className="progress mt-3" style={{height: 10, background: "rgba(255,255,255,.15)"}}>
              <div
                className="progress-bar"
                role="progressbar"
                style={{width: `${ocrRate}%`}}
                aria-valuenow={ocrRate}
                aria-valuemin="0"
                aria-valuemax="100"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
