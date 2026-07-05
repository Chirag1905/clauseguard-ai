"use client";

import { useState } from "react";

export default function Home() {
  const [response, setResponse] = useState<null | string>(null);
  const [loading, setLoading] = useState(false);

  const testMeshApi = async () => {
    setLoading(true);
    setResponse(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
      });
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
      setResponse("Error connecting to the API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50 text-gray-900">
      <div className="max-w-2xl w-full space-y-6">
        <h1 className="text-3xl font-bold text-center">ClauseGuard Day 1 Test</h1>

        <button
          onClick={testMeshApi}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition-colors disabled:bg-blue-400"
        >
          {loading ? "Analyzing Hardcoded Clause..." : "Test Mesh API Route"}
        </button>

        {response && (
          <div className="bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
            <pre><code>{response}</code></pre>
          </div>
        )}
      </div>
    </main>
  );
}