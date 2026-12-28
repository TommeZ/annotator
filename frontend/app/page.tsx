"use client";

import { fetchTrafficLights } from "@/lib/api";
import { useEffect, useState } from "react";

export default function Home() {
  const [trafficLights, setTrafficLights] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTrafficLights()
      .then(setTrafficLights)
      .catch((error) => console.error("Error fetching traffic lights:", error))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <p>Loading traffic lights...</p>;
  }

  return (
    <main>
      <h1>Traffic Lights</h1>

      <ul>
        {trafficLights.map((trafficLight) => (
          <li key={trafficLight.id}>
            <p>ID: {trafficLight.id}</p>
            <p>Status: {trafficLight.status}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
