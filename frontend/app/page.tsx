"use client";

import { fetchTrafficLights } from "@/lib/api";
import { useEffect, useState } from "react";
import type { TrafficLight } from "@/lib/types";
import { AnnotationSection } from "./components/AnnotationSection";

export default function Home() {
  const [trafficLights, setTrafficLights] = useState<TrafficLight[]>([]);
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
      <AnnotationSection items={trafficLights} />
    </main>
  );
}
