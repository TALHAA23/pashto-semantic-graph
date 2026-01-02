"use client";

import { useEffect, useState } from "react";

export default function HealthCheck() {
  const [status, setStatus] = useState<string>("Loading...");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8001/health")
      .then((res) => res.json())
      .then((data) => setStatus(data.message))
      .catch((err) => {
        console.error(err);
        setError("Failed to connect to backend");
        setStatus("Error");
      });
  }, []);

  return (
    <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-900 mt-4">
      <h2 className="text-lg font-semibold mb-2">System Status</h2>
      <div className="flex items-center gap-2">
        <span className="font-medium">Backend Connection:</span>
        {error ? (
          <span className="text-red-500 font-bold">{error}</span>
        ) : (
          <span className="text-green-500 font-bold">{status}</span>
        )}
      </div>
    </div>
  );
}
