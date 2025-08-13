import React, { useMemo } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function TopReasonsDonut({ reasonMap, take = 8 }) {
  // Pastel palette
  const pastel = [
    "#ffb3ba", "#ffdfba", "#ffffba", "#baffc9", "#bae1ff",
    "#cdb4db", "#ffd6a5", "#fdffb6", "#a0c4ff", "#b9fbc0"
  ];

  // Helper to ensure we always have enough colors
  const getColors = (n) => {
    const out = [];
    for (let i = 0; i < n; i++) out.push(pastel[i % pastel.length]);
    return out;
  };

  const { labels, values } = useMemo(() => {
    const entries = Object.entries(reasonMap).sort((a,b)=>b[1]-a[1]).slice(0,take);
    return { labels: entries.map(e=>e[0]), values: entries.map(e=>e[1]) };
  }, [reasonMap, take]);

  const data = {
    labels,
    datasets: [{
      label: "Top Reasons",
      data: values,
      backgroundColor: getColors(labels.length),
      borderColor: "#ffffff",
      borderWidth: 2,
      hoverBorderColor: "#333333",
      hoverBorderWidth: 2
    }]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: { color: "#333", boxWidth: 14 }
      },
      tooltip: { mode: "index" }
    },
    cutout: "60%" // nice donut look
  };

  return (
    <div className="card" style={{ background: "#fff" }}>
      <div className="card-header">
        <h5 className="mb-0">Top Reasons (share)</h5>
      </div>
      <div className="card-body">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}
