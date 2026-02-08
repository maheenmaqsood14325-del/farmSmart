import { FlaskConical, Droplets, RotateCw, Beaker, Calendar, Bug, ArrowRight } from "lucide-react";

const resources = [
  {
    icon: FlaskConical,
    category: "Testing",
    title: "Soil Testing Guide",
    description: "Learn how to properly test your soil pH, nutrients and composition for optimal crop selection.",
  },
  {
    icon: Droplets,
    category: "Water Management",
    title: "Irrigation Best Practices",
    description: "Comprehensive guide to efficient irrigation techniques for different soil types and crops.",
  },
  {
    icon: RotateCw,
    category: "Farming Techniques",
    title: "Crop Rotation Planning",
    description: "Maximize soil health and crop yields with proper crop rotation strategies.",
  },
  {
    icon: Beaker,
    category: "Soil Health",
    title: "Soil Amendment Guide",
    description: "Discover how to improve your soil quality with organic and inorganic amendments.",
  },
  {
    icon: Calendar,
    category: "Planning",
    title: "Seasonal Planting Calendar",
    description: "Month-by-month guide for planting different crops based on your soil type and climate.",
  },
  {
    icon: Bug,
    category: "Crop Protection",
    title: "Pest and Disease Management",
    description: "Identify and manage common soil-borne pests and diseases affecting your crops.",
  },
];

export function Resources() {
  return (
    <section id="resources" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Farming Resources & Guides</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Access comprehensive guides, best practices, and expert knowledge to enhance your 
            farming techniques and improve soil management.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-sm border border-border/50 card-hover animate-fade-in group cursor-pointer"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4">
                <resource.icon className="w-6 h-6 text-primary" />
              </div>

              <p className="text-xs font-medium text-primary uppercase tracking-wide mb-2">{resource.category}</p>
              <h3 className="text-lg font-bold text-foreground mb-2">{resource.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>

              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
