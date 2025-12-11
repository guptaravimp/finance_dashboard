"use client";

import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useSelector } from "react-redux";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function StockChart({ symbol, apiUrl }) {
  const [chartData, setChartData] = useState(null);
 const mode = useSelector((state) => state.theme.mode);

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        const daily = data["Time Series (Daily)"];
        if (!daily) return;

        const dates = Object.keys(daily).sort();
        const closePrices = dates.map((date) => parseFloat(daily[date]["4. close"]));

        setChartData({
          labels: dates,
          datasets: [
            {
              label: `${symbol} Close Price`,
              data: closePrices,
              borderColor: "rgba(75,192,192,1)",
              backgroundColor: "rgba(75,192,192,0.2)",
              tension: 0.3,
            },
          ],
        });
      });
  }, [apiUrl, symbol]);

  if (!chartData) {
    return (
      <div className="p-6 rounded-2xl w-full h-full shadow-lg border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-white to-gray-50 dark:from-black dark:to-gray-900 flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400 font-medium">Loading chart...</p>
      </div>
    );
  }

  return (
    <div className={`p-6 rounded-2xl w-full h-full shadow-lg border ${mode=='dark'?"bg-gradient-to-br from-white to-gray-50 dark:from-black dark:to-gray-900 ":""} border-gray-200 dark:border-gray-800 flex flex-col`}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold  mb-1">{symbol} Stock Chart</h2>
        </div>
      </div>
      <div className="flex-1 min-h-0">
        <Line data={chartData} />
      </div>
    </div>
  );
}
