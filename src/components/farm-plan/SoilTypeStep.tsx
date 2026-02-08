import { Droplet, Sun, Leaf, Mountain } from "lucide-react";

const soils = [
  { id: "clay", label: "Clay Soil", icon: Droplet, color: "yellow" },
  { id: "sandy", label: "Sandy Soil", icon: Sun, color: "yellow" },
  { id: "loamy", label: "Loamy Soil", icon: Leaf, color: "green" },
  { id: "other", label: "Other Soil", icon: Mountain, color: "gray" },
];

export default function SoilTypeStep({
  value,
  onSelect,
  onBack,
  onNext,
}: {
  value: string | null;
  onSelect: (v: string) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <Mountain className="w-10 h-10 mx-auto text-green-600 mb-4" />
        <h1 className="text-3xl font-bold">What type of soil?</h1>
        <p className="text-gray-600 mt-2">Choose your soil type</p>
      </div>

      {/* Soil cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {soils.map((soil) => {
          const selected = value === soil.id;

          return (
            <button
              key={soil.id}
              onClick={() => onSelect(soil.id)}
              className={`rounded-2xl border-4 p-10 flex flex-col items-center gap-4 text-lg font-semibold transition
                ${
                  selected
                    ? soil.color === "green"
                      ? "bg-green-100 border-green-400"
                      : "bg-yellow-100 border-yellow-400"
                    : "bg-white border-gray-300 hover:border-green-300"
                }
              `}
            >
              <soil.icon className="w-10 h-10" />
              {soil.label}
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-12 flex flex-col gap-4">
        <button
          onClick={onBack}
          className="w-full py-4 rounded-xl bg-gray-200 text-gray-700 font-semibold flex items-center justify-center gap-2"
        >
          ← Back
        </button>

        <button
          disabled={!value}
          onClick={onNext}
          className={`w-full py-4 rounded-xl font-semibold text-lg
            ${
              value
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }
          `}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
