import claySoil from "@/assets/soil-clay.jpg";
import sandySoil from "@/assets/soil-sandy.jpg";
import loamySoil from "@/assets/soil-loamy.jpg";
import siltySoil from "@/assets/soil-silty.jpg";
import peatySoil from "@/assets/soil-peaty.jpg";
import chalkySoil from "@/assets/soil-chalky.jpg";

const soilTypes = [
  {
    name: "Clay Soil",
    image: claySoil,
    color: "hsl(30 40% 35%)",
    description: "Heavy soil with fine particles that retain water and nutrients well but can become waterlogged and hard when dry.",
    characteristics: ["High water retention capacity", "Rich in nutrients", "Poor drainage", "Slow to warm in spring"],
  },
  {
    name: "Sandy Soil",
    image: sandySoil,
    color: "hsl(40 50% 55%)",
    description: "Light soil with large particles that drains quickly but doesn't retain nutrients or water well.",
    characteristics: ["Excellent drainage", "Low water retention", "Low nutrient content", "Warms quickly in spring"],
  },
  {
    name: "Loamy Soil",
    image: loamySoil,
    color: "hsl(25 35% 30%)",
    description: "Ideal soil mixture of sand, silt, and clay that provides excellent drainage and nutrient retention.",
    characteristics: ["Perfect balance of drainage and retention", "Rich in nutrients", "Easy to work with", "Best for most crops"],
  },
  {
    name: "Silty Soil",
    image: siltySoil,
    color: "hsl(35 40% 45%)",
    description: "Smooth soil with medium-sized particles that retains moisture well and is fertile but can compact easily.",
    characteristics: ["Good water retention", "High fertility", "Prone to compaction", "Smooth texture"],
  },
  {
    name: "Peaty Soil",
    image: peatySoil,
    color: "hsl(20 20% 15%)",
    description: "Dark, organic-rich soil with high water retention but can be low in nutrients.",
    characteristics: ["High organic matter", "Excellent water retention", "Acidic pH", "Warms slowly"],
  },
  {
    name: "Chalky Soil",
    image: chalkySoil,
    color: "hsl(45 15% 85%)",
    description: "Alkaline soil with limestone content that drains well but can be low in nutrients and iron.",
    characteristics: ["Alkaline pH", "Good drainage", "Low in iron and manganese", "Contains stones"],
  },
];

export function SoilTypes() {
  return (
    <section id="soil-types" className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Understanding Soil Types</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Each soil type has unique characteristics that affect water retention, drainage, and crop suitability. 
            Learn about the six main soil types to make informed farming decisions.
          </p>
        </div>

        {/* Soil Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {soilTypes.map((soil, index) => (
            <div
              key={soil.name}
              className="bg-card rounded-2xl overflow-hidden shadow-card border border-border/50 card-hover animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={soil.image}
                  alt={soil.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: soil.color }}
                  />
                  <h3 className="text-lg font-bold text-foreground">{soil.name}</h3>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{soil.description}</p>

                <div>
                  <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
                    Key Characteristics:
                  </p>
                  <ul className="space-y-1">
                    {soil.characteristics.map((char, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {char}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
