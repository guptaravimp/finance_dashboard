"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
export default function StockCard({ symbol, apiUrl }) {
  const [latest, setLatest] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
 const mode = useSelector((state) => state.theme.mode);

  useEffect(() => {
    setIsLoading(true);
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        const daily = data["Time Series (Daily)"];
        if (!daily) return;

        const latestDate = Object.keys(daily)[0];
        const latestData = daily[latestDate];
        setLatest({ date: latestDate, ...latestData });
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, [apiUrl]);

  if (isLoading) {
    return (
      <div className={`rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 w-full h-full p-8 ${mode==='dark'?'bg-gradient-to-br from-white to-gray-50 dark:from-black dark:to-gray-900':""} flex items-center justify-center`}>
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 dark:border-gray-700 border-t-blue-600 dark:border-t-blue-500 mb-3"></div>
          <p className="text-gray-600 dark:text-gray-400 font-medium">Loading card...</p>
        </div>
      </div>
    );
  }

  if (!latest) {
    return (
      <div className="rounded-2xl shadow-lg border border-red-200 dark:border-red-800 w-full h-full p-8 bg-gradient-to-br from-red-50 to-white dark:from-red-900/20 dark:to-black flex items-center justify-center">
        <p className="text-red-600 dark:text-red-400 font-medium">Failed to load data</p>
      </div>
    );
  }

  const open = parseFloat(latest["1. open"]);
  const high = parseFloat(latest["2. high"]);
  const low = parseFloat(latest["3. low"]);
  const close = parseFloat(latest["4. close"]);
  const volume = parseInt(latest["5. volume"]).toLocaleString();
  const change = close - open;
  const changePercent = ((change / open) * 100).toFixed(2);
  const isPositive = change >= 0;

  // Format date
  const formattedDate = new Date(latest.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 w-full h-full p-8 bg-gradient-to-br from-white to-gray-50 dark:from-black dark:to-gray-900 flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{symbol}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">{formattedDate}</p>
      </div>

      {/* Price Highlight */}
      <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-100 dark:border-blue-900/30">
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Closing Price</span>
          <span className={`text-lg font-semibold px-2 py-1 rounded ${
            isPositive 
              ? 'text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30' 
              : 'text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/30'
          }`}>
            {isPositive ? '+' : ''}{changePercent}%
          </span>
        </div>
        <div className="text-3xl font-bold text-gray-900 dark:text-white">${close.toFixed(2)}</div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 flex-1">
        <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Open</div>
          <div className="text-xl font-bold text-gray-900 dark:text-white">${open.toFixed(2)}</div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">High</div>
          <div className="text-xl font-bold text-green-600 dark:text-green-400">${high.toFixed(2)}</div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Low</div>
          <div className="text-xl font-bold text-red-600 dark:text-red-400">${low.toFixed(2)}</div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Volume</div>
          <div className="text-lg font-bold text-gray-900 dark:text-white">{volume}</div>
        </div>
      </div>
    </div>
  );
}
