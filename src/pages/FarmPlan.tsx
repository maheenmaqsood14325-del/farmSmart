import FarmStepper from "@/components/FarmStepper";
import { MapPin, Droplet, Sun, Leaf, Mountain } from "lucide-react";
import { useState } from "react";

type Step = 0 | 1 | 2 | 3 | 4 | 5;

export default function FarmPlan() {
  const [step, setStep] = useState<Step>(0);
  const [location, setLocation] = useState("");
  const [soilType, setSoilType] = useState<string | null>(null);
  const [water, setWater] = useState<string | null>(null);
  const [season, setSeason] = useState<string | null>(null)
  const [budget, setBudget] = useState<number | "">("");

 
  return (
    <div className="min-h-screen bg-green-50">
      {/* Stepper */}
      {/* ================= STEP 0: LOCATION ================= */}
      <FarmStepper activeStep={0} />
      {step === 0 && (
        <>
          {/* Page Header */}
          <div className="text-center mt-12 mb-10">
            <h1 className="text-4xl font-bold text-gray-900">
              Smart Crop Planner
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              Find the best crop for your farm
            </p>
          </div>

          {/* Main Card */}
          <div className="max-w-3xl mx-auto px-6">
            <div className="bg-white rounded-2xl border border-green-200 shadow-sm p-10">
              <div className="flex flex-col items-center text-center space-y-4">
                <MapPin className="w-10 h-10 text-green-600" />

                <h2 className="text-2xl font-semibold text-gray-900">
                  Where is your farm?
                </h2>

                <p className="text-gray-600">
                  Enter your village or city name
                </p>

                <input
                  type="text"
                  placeholder="Example: Pune, Maharashtra"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full mt-4 px-5 py-4 rounded-xl border border-gray-300
                             focus:outline-none focus:ring-2 focus:ring-green-500
                             text-lg"
                />

                <button
                  disabled={!location}
                  onClick={() => setStep(1)}
                  className={`w-full mt-6 py-4 rounded-xl text-lg font-semibold
                    ${
                      location
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }
                  `}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ================= STEP 1: SOIL TYPE ================= */}
      {step === 1 && (
        <div className="max-w-4xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <Mountain className="w-10 h-10 mx-auto text-green-600 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900">
              What type of soil?
            </h1>
            <p className="text-gray-600 mt-2">
              Choose your soil type
            </p>
          </div>

          {/* Soil Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SoilCard
              id="clay"
              label="Clay Soil"
              icon={Droplet}
              selected={soilType === "clay"}
              color="yellow"
              onSelect={setSoilType}
            />
            <SoilCard
              id="sandy"
              label="Sandy Soil"
              icon={Sun}
              selected={soilType === "sandy"}
              color="yellow"
              onSelect={setSoilType}
            />
            <SoilCard
              id="loamy"
              label="Loamy Soil"
              icon={Leaf}
              selected={soilType === "loamy"}
              color="green"
              onSelect={setSoilType}
            />
            <SoilCard
              id="other"
              label="Other Soil"
              icon={Mountain}
              selected={soilType === "other"}
              color="gray"
              onSelect={setSoilType}
            />
          </div>

          {/* Footer Buttons */}
          <div className="mt-12 flex flex-col gap-4">
            <button
              onClick={() => setStep(0)}
              className="w-full py-4 rounded-xl bg-gray-200 text-gray-700 font-semibold"
            >
              ← Back
            </button>

            <button
              disabled={!soilType}
              onClick={() => setStep(2)}
              className={`w-full py-4 rounded-xl text-lg font-semibold
                ${
                  soilType
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }
              `}
            >
              Next →
            </button>
          </div>
        </div>
      )}
      {/* ================= STEP 2: WATER AVAILABILITY ================= */}
      {step === 2 && (
        <div className="max-w-4xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <Droplet className="w-10 h-10 mx-auto text-blue-600 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900">
              How much water available?
            </h1>
            <p className="text-gray-600 mt-2">
              Choose water source
            </p>
          </div>

          {/* Water options */}
          <div className="flex flex-col gap-6">
            <WaterOption
              id="lot"
              title="Lot of Water"
              subtitle="River, Canal, Borewell"
              selected={water === "lot"}
              color="blue"
              onSelect={setWater}
            />

            <WaterOption
              id="some"
              title="Some Water"
              subtitle="Well, Rainwater"
              selected={water === "some"}
              color="cyan"
              onSelect={setWater}
            />

            <WaterOption
              id="less"
              title="Less Water"
              subtitle="Only Rain"
              selected={water === "less"}
              color="orange"
              onSelect={setWater}
            />
          </div>

          {/* Footer */}
          <div className="mt-12 flex flex-col gap-4">
            <button
              onClick={() => setStep(1)}
              className="w-full py-4 rounded-xl bg-gray-200 text-gray-700 font-semibold"
            >
              ← Back
            </button>

            <button
              disabled={!water}
              onClick={() => setStep(3)}
              className={`w-full py-4 rounded-xl text-lg font-semibold
                ${
                  water
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }
              `}
            >
              Next →
            </button>
          </div>
        </div>
      )}
            {/* ================= STEP 4: CROP SUGGESTIONS ================= */}
      {step === 4 && (
        <div className="max-w-3xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="mx-auto w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-4">
              🌱
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              Smart Crop Planner
            </h1>
            <p className="text-gray-600 mt-2">
              Find the best crop for your farm
            </p>
          </div>

          {/* Highlight banner */}
          <div className="bg-green-600 text-white rounded-xl px-6 py-5 text-center mb-8">
            <div className="text-lg font-semibold">
              Best Crops for Your Farm
            </div>
            <p className="text-sm opacity-90">
              Based on your soil, water, and season
            </p>
          </div>

          {/* Recommendation cards */}
          <div className="space-y-6">
            <CropCard
              title="Vegetables (Mixed)"
              duration="60–120 days"
              risk="Medium Risk"
              riskColor="yellow"
              water="Medium (400–600mm)"
              investment="₹25,000 – ₹40,000 per acre"
              income="₹60,000 – ₹1,00,000 per acre"
              profit="₹20,000 – ₹60,000"
              tip="Good profit but prices change daily. Need nearby market."
              primary
            />

            <CropCard
              title="Pulses (Dal)"
              duration="90–120 days"
              risk="Safe"
              riskColor="green"
              water="Low (350–500mm)"
              investment="₹12,000 – ₹18,000 per acre"
              income="₹35,000 – ₹50,000 per acre"
              profit="₹17,000 – ₹32,000"
              tip="Safe crop with government support. Good for all soils."
            />
          </div>

          {/* Footer */}
          <div className="mt-10 flex flex-col gap-4">
            <button
              onClick={() => setStep(3)}
              className="w-full py-4 rounded-xl bg-gray-200 text-gray-700 font-semibold"
            >
              ← Change Selection
            </button>

            <button
             onClick={() => setStep(5)}
            className="w-full py-4 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700"
            >
              Continue to Budget Check →
            </button>

          </div>
        </div>
      )}
            {/* ================= STEP 3: SEASON ================= */}
      {step === 3 && (
        <div className="max-w-4xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <Sun className="w-10 h-10 mx-auto text-yellow-500 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900">
              Which season?
            </h1>
            <p className="text-gray-600 mt-2">
              When will you plant?
            </p>
          </div>

          {/* Season options */}
          <div className="flex flex-col gap-6">
            <SeasonOption
              id="kharif"
              title="Kharif (Monsoon)"
              subtitle="June – October"
              color="blue"
              selected={season === "kharif"}
              onSelect={setSeason}
            />

            <SeasonOption
              id="rabi"
              title="Rabi (Winter)"
              subtitle="November – March"
              color="purple"
              selected={season === "rabi"}
              onSelect={setSeason}
            />

            <SeasonOption
              id="zaid"
              title="Zaid (Summer)"
              subtitle="March – June"
              color="orange"
              selected={season === "zaid"}
              onSelect={setSeason}
            />
          </div>

          {/* Footer */}
          <div className="mt-12 flex flex-col gap-4">
            <button
              onClick={() => setStep(2)}
              className="w-full py-4 rounded-xl bg-gray-200 text-gray-700 font-semibold"
            >
              ← Back
            </button>

            <button
              disabled={!season}
              onClick={() => setStep(4)}
              className={`w-full py-4 rounded-xl text-lg font-semibold
                ${
                  season
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }
              `}
            >
              Next →
            </button>
          </div>
        </div>
      )}
            {/* ================= STEP 5: BUDGET CHECK ================= */}
      {step === 5 && (
        <div className="min-h-screen bg-green-50">
          {/* Stepper now highlights Budget Check */}
          <FarmStepper activeStep={1} />

          <div className="max-w-3xl mx-auto px-6 py-20">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="mx-auto w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                💰
              </div>
              <h1 className="text-3xl font-bold text-gray-900">
                Budget Check
              </h1>
              <p className="text-gray-600 mt-2">
                How much can you invest for this crop?
              </p>
            </div>

            {/* Budget Card */}
            <div className="bg-white rounded-2xl border border-green-200 shadow-sm p-10">
              <div className="flex flex-col gap-6">
                <label className="text-lg font-semibold text-gray-900">
                  Enter your budget (per acre)
                </label>

                <input
                  type="number"
                  placeholder="Example: 30000"
                  value={budget}
                  onChange={(e) =>
                    setBudget(e.target.value === "" ? "" : Number(e.target.value))
                  }
                  className="w-full px-5 py-4 rounded-xl border border-gray-300
                             focus:outline-none focus:ring-2 focus:ring-green-500
                             text-lg"
                />

                {/* Helper text */}
                <div className="text-sm text-gray-600">
                  This helps us recommend crops that fit your financial capacity.
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-4 mt-6">
                  <button
                    onClick={() => setStep(4)}
                    className="w-full py-4 rounded-xl bg-gray-200 text-gray-700 font-semibold"
                  >
                    ← Back to Crop Suggestions
                  </button>

                  <button
                    disabled={!budget || budget <= 0}
                    className={`w-full py-4 rounded-xl text-lg font-semibold
                      ${
                        budget && budget > 0
                          ? "bg-green-600 text-white hover:bg-green-700"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }
                    `}
                  >
                    Continue →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

/* ================= SOIL CARD COMPONENT ================= */

function SoilCard({
  id,
  label,
  icon: Icon,
  selected,
  color,
  onSelect,
}: {
  id: string;
  label: string;
  icon: any;
  selected: boolean;
  color: "green" | "yellow" | "gray";
  onSelect: (id: string) => void;
}) {
  const styles =
    selected && color === "green"
      ? "bg-green-100 border-green-400"
      : selected && color === "yellow"
      ? "bg-yellow-100 border-yellow-400"
      : "bg-white border-gray-300 hover:border-green-300";

  return (
    <button
      onClick={() => onSelect(id)}
      className={`rounded-2xl border-4 p-10 flex flex-col items-center gap-4
        text-lg font-semibold transition ${styles}`}
    >
      <Icon className="w-10 h-10" />
      {label}
    </button>
  ); 
}
function WaterOption({
  id,
  title,
  subtitle,
  selected,
  color,
  onSelect,
}: {
  id: string;
  title: string;
  subtitle: string;
  selected: boolean;
  color: "blue" | "cyan" | "orange";
  onSelect: (id: string) => void;
}) {
  const styles =
    selected && color === "blue"
      ? "bg-blue-100 border-blue-400"
      : selected && color === "cyan"
      ? "bg-cyan-100 border-cyan-400"
      : selected && color === "orange"
      ? "bg-orange-100 border-orange-400"
      : "bg-white border-gray-300 hover:border-blue-300";

  return (
    <button
      onClick={() => onSelect(id)}
      className={`rounded-2xl border-4 p-8 flex items-center gap-6
        text-left transition ${styles}`}
    >
      <Droplet className="w-8 h-8" />
      <div>
        <div className="text-lg font-semibold">{title}</div>
        <div className="text-gray-600">{subtitle}</div>
      </div>
    </button>
  );
}
function SeasonOption({
  id,
  title,
  subtitle,
  color,
  selected,
  onSelect,
}: {
  id: string;
  title: string;
  subtitle: string;
  color: "blue" | "purple" | "orange";
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const styles =
    selected && color === "blue"
      ? "bg-blue-100 border-blue-400"
      : selected && color === "purple"
      ? "bg-purple-100 border-purple-400"
      : selected && color === "orange"
      ? "bg-orange-100 border-orange-400"
      : "bg-white border-gray-300 hover:border-green-300";

  return (
    <button
      onClick={() => onSelect(id)}
      className={`rounded-2xl border-4 p-8 flex items-center gap-6
        text-left transition ${styles}`}
    >
      <div className="text-2xl">☁️</div>
      <div>
        <div className="text-lg font-semibold">{title}</div>
        <div className="text-gray-600">{subtitle}</div>
      </div>
    </button>
  );
}
function CropCard({
  title,
  duration,
  risk,
  riskColor,
  water,
  investment,
  income,
  profit,
  tip,
  primary,
}: {
  title: string;
  duration: string;
  risk: string;
  riskColor: "yellow" | "green";
  water: string;
  investment: string;
  income: string;
  profit: string;
  tip: string;
  primary?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-6 shadow-sm
        ${primary ? "border-yellow-300 bg-yellow-50" : "border-green-300 bg-green-50"}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-gray-600">{duration}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium
            ${
              riskColor === "yellow"
                ? "bg-yellow-200 text-yellow-800"
                : "bg-green-200 text-green-800"
            }
          `}
        >
          {risk}
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 text-sm mb-4">
        <Stat label="Water Needed" value={water} />
        <Stat label="Investment" value={investment} />
        <Stat label="Expected Income" value={income} />
        <Stat label="Profit" value={profit} highlight />
      </div>

      {/* Tip */}
      <div className="bg-yellow-100 rounded-lg p-3 text-sm text-gray-700 mb-4">
        <strong>Tip:</strong> {tip}
      </div>

      {/* CTA */}
      <button className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700">
        Choose {title} →
      </button>
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-lg p-3 ${highlight ? "bg-green-100" : "bg-white"}`}>
      <div className="text-xs text-gray-500">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
}


