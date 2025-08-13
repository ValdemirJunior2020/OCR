import React, { useMemo, useState } from "react";
import baseRows from "./data/ocrData";
import { totals, filterRows } from "./utils/metrics";
import StatCards from "./components/StatCards";
import ReasonsBar from "./components/ReasonsBar";
import TopReasonsDonut from "./components/TopReasonsDonut";
import Controls from "./components/Controls";
import DataTable from "./components/DataTable";

export default function App() {
  const [rows, setRows] = useState(baseRows);
  const [filters, setFilters] = useState({ q: "", reason: "All" });
  const [ocrRate, setOcrRate] = useState(80); // <-- your OCR rate

  const currentRows = useMemo(() => filterRows(rows, filters), [rows, filters]);
  const { totalCalls, uniqueNumbers, reasons } = useMemo(() => totals(currentRows), [currentRows]);

  const firstCallNumbers = useMemo(
    () => Math.round((ocrRate / 100) * uniqueNumbers),
    [ocrRate, uniqueNumbers]
  );

  const reasonsList = useMemo(
    () => Array.from(new Set(rows.map(r => (r.reason || "Unspecified").trim()))).sort(),
    [rows]
  );

  const handleAdd = () => {
    const sample = ["Cancel","Refund","Change Dates","Price Review","Confirm","Confirm booking","Wrong Location","Cant check in","Add a night","Confirm room type"];
    const reason = sample[Math.floor(Math.random()*sample.length)];
    const newRow = {
      week: "08/04/25 - 08/11/25",
      phone: String(1e10 + Math.floor(Math.random()*9e9)),
      qtCalls: 1 + Math.floor(Math.random()*5),
      itinerary: "H" + (10000000 + Math.floor(Math.random()*9999999)),
      reason
    };
    setRows(prev => [newRow, ...prev]);
  };

  return (
    <div className="container-xxl py-4">
      <header className="mb-4 text-white">
        <h1 className="fw-bold">OCR Dashboard — One Call Resolution</h1>
        <div className="text-secondary">Week: 08/04/25 – 08/11/25</div>
      </header>

      <StatCards
        totalCalls={totalCalls}
        uniqueNumbers={uniqueNumbers}
        ocrRate={ocrRate}
        firstCallNumbers={firstCallNumbers}
      />

      <div className="my-4">
        <Controls
          filters={filters}
          setFilters={setFilters}
          reasonsList={reasonsList}
          onAdd={handleAdd}
          ocrRate={ocrRate}
          setOcrRate={setOcrRate}
        />
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-lg-7">
          <ReasonsBar reasonMap={reasons} />
        </div>
        <div className="col-12 col-lg-5">
          <TopReasonsDonut reasonMap={reasons} take={8} />
        </div>
      </div>

      <DataTable rows={currentRows} />

      <footer className="text-center text-secondary mt-4">
        <small>
          OCR% is set in the controls (default 80%). “First‑Call Resolved” is derived from OCR% × unique numbers.
        </small>
      </footer>
    </div>
  );
}
