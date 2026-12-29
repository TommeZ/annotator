import { TrafficLight } from "@/lib/types";

export function TrafficLightSection({
  items,
  onRefresh,
}: {
  items: TrafficLight[];
  onRefresh: () => void;
}) {
  const total = items.length;

  return (
    <section>
      <p>Total Traffic Lights: {total}</p>

      <button onClick={onRefresh}>Refresh</button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <h2>{item.name}</h2>
            <p>ID: {item.id}</p>
            <p>Status: {item.status}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
