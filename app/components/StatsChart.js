"use client";

import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";

// Register radar components
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function StatsChart({ stats, name }) {
  const labels = stats.map((s) => s.stat.name);
  const values = stats.map((s) => s.base_stat);

  const data = {
    labels,
    datasets: [
      {
        label: name,
        data: values,
        backgroundColor: "rgba(99, 102, 241, 0.2)",
        borderColor: "rgba(99, 102, 241, 1)",
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="p-4 bg-white rounded-md shadow">
      <Radar data={data} />
    </div>
  );
}
