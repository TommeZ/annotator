export async function fetchTrafficLights() {
  const response = await fetch("http://localhost:8000/traffic-lights/");

  if (!response.ok) {
    throw new Error(`HTTP Error ${response.status}`);
  }

  return response.json();
}
