import type { TrafficLight } from "./types";

export async function fetchTrafficLights(): Promise<TrafficLight[]> {
  const response = await fetch("http://localhost:8000/traffic-lights/");

  if (!response.ok) {
    throw new Error(`HTTP Error ${response.status}`);
  }

  return response.json();
}
