"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
export default function StockTable({ symbol, apiUrl }) {
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        const daily = data["Time Series (Daily)"];
        if (!daily) return;

        const formatted = Object.keys(daily)
          .sort((a, b) => new Date(b) - new Date(a)) // latest first
          .map((date) => ({
            date,
            open: daily[date]["1. open"],
            high: daily[date]["2. high"],
            low: daily[date]["3. low"],
            close: daily[date]["4. close"],
            volume: daily[date]["5. volume"],
          }));

        setRows(formatted);
      });
  }, [apiUrl]);

  const start = (page - 1) * rowsPerPage;
  const sliced = rows.slice(start, start + rowsPerPage);
  const totalPages = Math.ceil(rows.length / rowsPerPage);
 const mode = useSelector((state) => state.theme.mode);

  return (
    <div className={`p-6 w-full h-full rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 ${mode==='dark'?" bg-gradient-to-br from-white to-gray-50 dark:from-black dark:to-gray-900":""} flex flex-col overflow-hidden`}>
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{symbol} Historical Data</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Showing {start + 1}-{Math.min(start + rowsPerPage, rows.length)} of {rows.length} records</p>
      </div>

      <div className="flex-1 overflow-auto rounded-lg border border-gray-200 dark:border-gray-800 bg-white ">
        <table className="w-full">
          <thead className={`sticky top-0 z-10 ${mode==='dark'? "bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800":""} border-b-2 border-gray-200 dark:border-gray-700`}>
            <tr>
              <th className="p-4 text-left text-xs font-bold  uppercase tracking-wider border-r border-gray-200 dark:border-gray-700">
                Date
              </th>
              <th className="p-4 text-right text-xs font-bold  uppercase tracking-wider border-r border-gray-200 dark:border-gray-700">
                Open
              </th>
              <th className="p-4 text-right text-xs font-bold  uppercase tracking-wider border-r border-gray-200 dark:border-gray-700">
                High
              </th>
              <th className="p-4 text-right text-xs font-bold  uppercase tracking-wider border-r border-gray-200 dark:border-gray-700">
                Low
              </th>
              <th className="p-4 text-right text-xs font-bold  uppercase tracking-wider border-r border-gray-200 dark:border-gray-700">
                Close
              </th>
              <th className="p-4 text-right text-xs font-bold  uppercase tracking-wider">
                Volume
              </th>
            </tr>
          </thead>

          <tbody className=" divide-y divide-gray-100 dark:divide-gray-800">
            {sliced.map((row, index) => {
              const open = parseFloat(row.open);
              const close = parseFloat(row.close);
              const change = close - open;
              const isPositive = change >= 0;
              const formattedDate = new Date(row.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              });

              return (
                <tr 
                  key={row.date} 
                  className={`hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors duration-150 ${
                    index % 2 === 0 ? '' : ''
                  }`}
                >
                  <td className="p-4 whitespace-nowrap text-sm font-medium text-gray-900  border-r border-gray-100 dark:border-gray-800">
                    {formattedDate}
                  </td>
                  <td className="p-4 whitespace-nowrap text-sm text-right font-medium text-gray-900  border-r border-gray-100 dark:border-gray-800">
                    ${open.toFixed(2)}
                  </td>
                  <td className="p-4 whitespace-nowrap text-sm text-right font-semibold text-green-600 dark:text-green-400 border-r border-gray-100 dark:border-gray-800">
                    ${parseFloat(row.high).toFixed(2)}
                  </td>
                  <td className="p-4 whitespace-nowrap text-sm text-right font-semibold text-red-600 dark:text-red-400 border-r border-gray-100 dark:border-gray-800">
                    ${parseFloat(row.low).toFixed(2)}
                  </td>
                  <td className={`p-4 whitespace-nowrap text-sm text-right font-bold border-r border-gray-100 dark:border-gray-800 ${
                    isPositive ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                  }`}>
                    ${close.toFixed(2)}
                    <span className={`ml-2 text-xs ${
                      isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      {isPositive ? '↑' : '↓'}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap text-sm text-right text-gray-600  font-medium">
                    {parseInt(row.volume).toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
        <button
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
            page === 1
              ? 'bg-gray-100 dark:bg-gray-800 text-gray-300  cursor-not-allowed'
              : 'bg-white dark:bg-gray-900 text-gray-300  border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-600 shadow-sm'
          }`}
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          ← Previous
        </button>

        <div className="flex items-center gap-2">
          <span className="text-sm  font-medium">
            Page <span className="font-bold ">{page}</span> of <span className="font-bold ">{totalPages}</span>
          </span>
        </div>

        <button
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
            start + rowsPerPage >= rows.length
              ? 'bg-gray-100 dark:bg-gray-800 text-gray-300  cursor-not-allowed'
              : 'bg-white dark:bg-gray-900 text-gray-300 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-600 shadow-sm'
          }`}
          onClick={() => setPage(page + 1)}
          disabled={start + rowsPerPage >= rows.length}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
