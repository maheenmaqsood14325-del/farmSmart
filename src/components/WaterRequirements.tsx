import { Droplets } from "lucide-react";

const soilWaterData = [
  {
    name: "Clay Soil",
    requirement: "Low to Moderate",
    amount: "15-20mm per week",
    drainage: "Poor",
    drainagePercent: 20,
    tips: [
      "Water less frequently but deeply",
      "Avoid overwatering to prevent waterlogging",
      "Best to water in early morning",
      "Improve drainage with organic matter",
    ],
  },
  {
    name: "Sandy Soil",
    requirement: "High",
    amount: "30-40mm per week",
    drainage: "Excellent",
    drainagePercent: 95,
    tips: [
      "Water frequently in small amounts",
      "Use mulch to retain moisture",
      "Consider drip irrigation",
      "Add organic matter to improve retention",
    ],
  },
  {
    name: "Loamy Soil",
    requirement: "Moderate",
    amount: "20-25mm per week",
    drainage: "Good",
    drainagePercent: 75,
    tips: [
      "Water when top 2-3 inches are dry",
      "Maintains moisture well naturally",
      "Adjust based on crop needs",
      "Monitor during hot weather",
    ],
  },
  {
    name: "Silty Soil",
    requirement: "Moderate",
    amount: "20-30mm per week",
    drainage: "Moderate",
    drainagePercent: 50,
    tips: [
      "Avoid surface crusting with gentle watering",
      "Water deeply but less frequently",
      "Prevent compaction by avoiding overwatering",
      "Use raised beds if drainage is poor",
    ],
  },
  {
    name: "Peaty Soil",
    requirement: "Low",
    amount: "10-15mm per week",
    drainage: "Poor to Moderate",
    drainagePercent: 35,
    tips: [
      "Naturally retains moisture well",
      "Monitor to prevent waterlogging",
      "Ensure proper drainage systems",
      "Water sparingly during wet seasons",
    ],
  },
  {
    name: "Chalky Soil",
    requirement: "Moderate to High",
    amount: "25-35mm per week",
    drainage: "Good to Excellent",
    drainagePercent: 85,
    tips: [
      "Water regularly as it drains quickly",
      "Add organic mulch to retain moisture",
      "Monitor for nutrient deficiencies",
      "Consider supplemental irrigation in dry periods",
    ],
  },
];

export function WaterRequirements() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Water Requirements by Soil Type</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Proper irrigation is crucial for crop success. Different soil types require different watering 
            strategies to optimize water usage and prevent over or under-watering.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {soilWaterData.map((soil, index) => (
            <div
              key={soil.name}
              className="bg-card rounded-2xl p-6 shadow-card border border-border/50 animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1">{soil.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium px-2 py-1 bg-accent text-accent-foreground rounded-full">
                      {soil.requirement}
                    </span>
                    <span className="text-sm text-muted-foreground">{soil.amount}</span>
                  </div>
                </div>
                <Droplets className="w-6 h-6 text-primary opacity-60" />
              </div>

              {/* Drainage Level */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Drainage Level</span>
                  <span className="font-medium text-foreground">{soil.drainage}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${soil.drainagePercent}%` }}
                  />
                </div>
              </div>

              {/* Tips */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-2">Irrigation Tips:</p>
                <ul className="space-y-1">
                  {soil.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-1">›</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
