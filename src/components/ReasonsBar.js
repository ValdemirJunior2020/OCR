import React, { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function ReasonsBar({ reasonMap }) {
  const colors = [
    "#ffb3ba", "#ffdfba", "#ffffba", "#baffc9", "#bae1ff",
    "#cdb4db", "#ffd6a5", "#fdffb6", "#a0c4ff", "#b9fbc0"
  ];

  const { labels, values } = useMemo(() => {
    const entries = Object.entries(reasonMap).sort((a, b) => b[1] - a[1]);
    return { labels: entries.map(e => e[0]), values: entries.map(e => e[1]) };
  }, [reasonMap]);

  const data = {
    labels,
    datasets: [{
      label: "Calls by Reason",
      data: values,
      backgroundColor: colors.slice(0, labels.length),
      borderRadius: 6
    }]
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { mode: "index" } },
    scales: {
      x: { ticks: { color: "#333" } },
      y: { ticks: { color: "#333" } }
    }
  };

  return (
    <div className="card" style={{ background: "#fff" }}>
      <div className="card-header">
        <h5 className="mb-0">Reasons (descending)</h5>
      </div>
      <div className="card-body">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
