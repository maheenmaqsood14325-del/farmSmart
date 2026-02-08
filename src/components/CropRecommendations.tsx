import { useState } from "react";
import { Sprout, AlertTriangle, Lightbulb } from "lucide-react";

const soilCrops = {
  clay: {
    best: [
      { name: "Rice", season: "Kharif", yield: "High Yield" },
      { name: "Wheat", season: "Rabi", yield: "High Yield" },
      { name: "Lettuce", season: "Cool Season", yield: "Moderate Yield" },
      { name: "Cabbage", season: "Cool Season", yield: "High Yield" },
      { name: "Broccoli", season: "Cool Season", yield: "Moderate Yield" },
    ],
    avoid: ["Carrots", "Potatoes", "Root vegetables"],
    tip: "Improve drainage and add organic matter before planting root vegetables.",
  },
  sandy: {
    best: [
      { name: "Carrots", season: "Cool Season", yield: "High Yield" },
      { name: "Potatoes", season: "Rabi", yield: "High Yield" },
      { name: "Radish", season: "Cool Season", yield: "High Yield" },
      { name: "Onions", season: "Rabi", yield: "Moderate Yield" },
      { name: "Peanuts", season: "Kharif", yield: "Moderate Yield" },
    ],
    avoid: ["Rice", "Shallow-rooted crops"],
    tip: "Add organic matter regularly to improve water retention.",
  },
  loamy: {
    best: [
      { name: "Tomatoes", season: "Kharif", yield: "High Yield" },
      { name: "Peppers", season: "Summer", yield: "High Yield" },
      { name: "Beans", season: "Kharif", yield: "High Yield" },
      { name: "Corn", season: "Kharif", yield: "High Yield" },
      { name: "Most vegetables", season: "Various", yield: "High Yield" },
    ],
    avoid: [],
    tip: "Loamy soil is ideal for almost all crops. Maintain organic matter levels.",
  },
  silty: {
    best: [
      { name: "Most vegetables", season: "Various", yield: "High Yield" },
      { name: "Fruit trees", season: "Perennial", yield: "High Yield" },
      { name: "Berries", season: "Summer", yield: "High Yield" },
      { name: "Roses", season: "Perennial", yield: "Moderate Yield" },
      { name: "Perennials", season: "Various", yield: "Moderate Yield" },
    ],
    avoid: ["Heavy root crops in compacted areas"],
    tip: "Avoid walking on wet silty soil to prevent compaction.",
  },
  peaty: {
    best: [
      { name: "Blueberries", season: "Summer", yield: "High Yield" },
      { name: "Legumes", season: "Kharif", yield: "High Yield" },
      { name: "Root vegetables", season: "Cool Season", yield: "Moderate Yield" },
      { name: "Salad crops", season: "Cool Season", yield: "High Yield" },
      { name: "Brassicas", season: "Cool Season", yield: "Moderate Yield" },
    ],
    avoid: ["Plants requiring neutral pH"],
    tip: "Add lime to raise pH if growing crops that prefer neutral soil.",
  },
  chalky: {
    best: [
      { name: "Spinach", season: "Cool Season", yield: "High Yield" },
      { name: "Beets", season: "Cool Season", yield: "High Yield" },
      { name: "Sweet corn", season: "Kharif", yield: "Moderate Yield" },
      { name: "Cabbage", season: "Cool Season", yield: "High Yield" },
      { name: "Lilac", season: "Perennial", yield: "Moderate Yield" },
    ],
    avoid: ["Acid-loving plants", "Rhododendrons"],
    tip: "Add sulfur or acidic organic matter for acid-loving plants.",
  },
};

const soilTabs = [
  { key: "clay", label: "Clay Soil" },
  { key: "sandy", label: "Sandy Soil" },
  { key: "loamy", label: "Loamy Soil" },
  { key: "silty", label: "Silty Soil" },
  { key: "peaty", label: "Peaty Soil" },
  { key: "chalky", label: "Chalky Soil" },
];

export function CropRecommendations() {
  const [activeTab, setActiveTab] = useState<keyof typeof soilCrops>("clay");
  const data = soilCrops[activeTab];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Suitable Crops for Each Soil Type</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Choosing the right crops for your soil type is essential for maximizing yields and ensuring 
            healthy plant growth. Explore our recommendations below.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {soilTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as keyof typeof soilCrops)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Card */}
        <div className="max-w-4xl mx-auto bg-card rounded-2xl p-8 shadow-card border border-border/50">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Best Crops */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sprout className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-foreground">Best Crops for {soilTabs.find(t => t.key === activeTab)?.label}</h3>
              </div>
              <div className="space-y-3">
                {data.best.map((crop, index) => (
                  <div key={index} className="flex items-center justify-between bg-accent/50 rounded-lg px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Sprout className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{crop.name}</p>
                        <p className="text-xs text-muted-foreground">{crop.season}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded-full">
                      {crop.yield}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Crops to Avoid */}
            <div>
              {data.avoid.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                    <h3 className="text-lg font-bold text-foreground">Crops to Avoid</h3>
                  </div>
                  <div className="bg-destructive/10 rounded-lg p-4">
                    <ul className="space-y-2">
                      {data.avoid.map((crop, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-destructive">
                          <AlertTriangle className="w-4 h-4" />
                          {crop}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Expert Tip */}
              <div className="bg-warning/10 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-warning mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground mb-1">Expert Tip</p>
                    <p className="text-sm text-muted-foreground">{data.tip}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
