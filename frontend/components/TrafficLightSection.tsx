"use client";

import type { TrafficLight } from "@/lib/types";
import { useEffect, useState } from "react";
import { fetchTrafficLights } from "@/lib/api";
import { TrafficLightSummary } from "./TrafficLightSummary";

const statusStyles = {
  red: { label: "Red", dot: "bg-red-500" },
  yellow: { label: "Amber", dot: "bg-amber-500" },
  green: { label: "Green", dot: "bg-green-500" },
};

export function TrafficLightSection() {
  const [trafficLights, setTrafficLights] = useState<TrafficLight[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");

  const total = trafficLights.length;
  const red = trafficLights.filter((item) => item.status === "red").length;
  const amber = trafficLights.filter((item) => item.status === "yellow").length;
  const green = trafficLights.filter((item) => item.status === "green").length;

  function handleRefresh() {
    setIsLoading(true);
    getTrafficLights();
  }

  function getTrafficLights() {
    fetchTrafficLights()
      .then(setTrafficLights)
      .catch((error) => console.error("Error fetching traffic lights:", error))
      .finally(() => setIsLoading(false));
  }

  useEffect(() => {
    getTrafficLights();
  }, []);

  if (isLoading) {
    return <p>Loading traffic lights...</p>;
  }

  const filtered = trafficLights.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <section className="m-6 rounded-2xl border border-gray-200 bg-white p-10 text-gray-900">
      <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-6">
        <h2 className="text-lg font-semibold">Traffic Light Annotations</h2>

        <button
          onClick={handleRefresh}
          className="cursor-pointer rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium hover:bg-gray-100"
        >
          Refresh
        </button>
      </div>

      <TrafficLightSummary
        total={total}
        red={red}
        amber={amber}
        green={green}
      />

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search traffic lights..."
        className="mt-7 w-full rounded-lg border border-gray-300 px-6 py-5 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <ul className="mt-4 divide-y divide-gray-200">
        {filtered.map((item) => (
          <li key={item.id} className="flex items-center gap-5 py-8">
            <span
              aria-hidden="true"
              className={`size-5 shrink-0 rounded-full ${statusStyles[item.status].dot}`}
            />
            <h3 className="font-semibold">{item.name}</h3>

            <p className="ml-auto text-sm text-gray-600">
              {statusStyles[item.status].label}
            </p>
          </li>
        ))}
      </ul>

      <p className="border-t border-gray-200 pt-6 text-sm text-gray-600">
        Showing {filtered.length} of {total}
      </p>
    </section>
  );
}
