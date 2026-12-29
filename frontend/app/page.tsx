"use client";

import { fetchTrafficLights } from "@/lib/api";
import { useEffect, useState } from "react";
import type { TrafficLight } from "@/lib/types";
import { TrafficLightSection } from "./components/TrafficLightSection";

export default function Home() {
  const [trafficLights, setTrafficLights] = useState<TrafficLight[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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

  return (
    <main>
      <TrafficLightSection onRefresh={handleRefresh} items={trafficLights} />
    </main>
  );
}
