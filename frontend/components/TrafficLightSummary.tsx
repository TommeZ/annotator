import React from "react";

type TrafficLightSummaryProps = {
  total: number;
  red: number;
  amber: number;
  green: number;
};

function TrafficLightSummary({
  total,
  red,
  amber,
  green,
}: TrafficLightSummaryProps) {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      <div className="rounded-xl bg-gray-50 p-6 text-center">
        <p className="text-sm text-gray-600">Total</p>
        <p className="mt-3 text-2xl font-semibold">{total}</p>
      </div>

      <div className="rounded-xl bg-gray-50 p-6 text-center">
        <p className="text-sm text-gray-600">Red</p>
        <p className="mt-3 text-2xl font-semibold text-red-500">{red}</p>
      </div>
      <div className="rounded-xl bg-gray-50 p-6 text-center">
        <p className="text-sm text-gray-600">Amber</p>
        <p className="mt-3 text-2xl font-semibold text-amber-500">{amber}</p>
      </div>
      <div className="rounded-xl bg-gray-50 p-6 text-center">
        <p className="text-sm text-gray-600">Green</p>
        <p className="mt-3 text-2xl font-semibold text-green-500">{green}</p>
      </div>
    </div>
  );
}

export default React.memo(TrafficLightSummary);
