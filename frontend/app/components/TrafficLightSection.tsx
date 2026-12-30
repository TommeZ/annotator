import { TrafficLight } from "@/lib/types";

export function TrafficLightSection({
  items,
  onRefresh,
}: {
  items: TrafficLight[];
  onRefresh: () => void;
}) {
  const total = items.length;
  const red = items.filter((item) => item.status === "red").length;
  const amber = items.filter((item) => item.status === "yellow").length;
  const green = items.filter((item) => item.status === "green").length;

  return (
    <section className="m-4 rounded-2xl border border-gray-200 bg-white p-6 text-gray-900">
      <div className="grid grid-cols-4 gap-4 sm:grid-cols-4">
        <div className="rounded-xl bg-gray-50 p-4 text-center">
          <p className="text-sm text-gray-600">Total</p>
          <p className="mt-2 text-2xl font-semibold">{total}</p>
        </div>

        <div className="rounded-xl bg-gray-50 p-4 text-center">
          <p className="text-sm text-gray-600">Red</p>
          <p className="mt-2 text-2xl font-semibold text-red-500">{red}</p>
        </div>
        <div className="rounded-xl bg-gray-50 p-4 text-center">
          <p className="text-sm text-gray-600">Amber</p>
          <p className="mt-2 text-2xl font-semibold text-amber-500">{amber}</p>
        </div>
        <div className="rounded-xl bg-gray-50 p-4 text-center">
          <p className="text-sm text-gray-600">Green</p>
          <p className="mt-2 text-2xl font-semibold text-green-500">{green}</p>
        </div>
      </div>

      <button
        onClick={onRefresh}
        className="mt-4 cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
      >
        Refresh
      </button>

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
