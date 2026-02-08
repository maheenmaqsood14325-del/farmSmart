import { useState } from "react";
import { Camera, Globe, User, Phone, Mail, Zap, Languages, Sprout, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const features = [
  {
    icon: Zap,
    title: "Instant Analysis",
    description: "Get results within minutes via SMS or email",
  },
  {
    icon: Languages,
    title: "Multilingual Support",
    description: "Available in Telugu, Hindi, and English",
  },
  {
    icon: Sprout,
    title: "Crop Recommendations",
    description: "Get personalized crop suggestions for your soil",
  },
];

export function SoilScanner() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    language: "english",
  });

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
            <Camera className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Soil Scanner</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Upload a photo of your soil and get instant analysis in your preferred language. 
            Our AI will identify soil type, water requirements, and suitable crops.
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Upload Section */}
              <div className="bg-primary p-8 text-primary-foreground">
                <h3 className="text-xl font-bold mb-4">Upload Soil Image</h3>
                <p className="text-primary-foreground/80 text-sm mb-6">Select Soil Photo</p>

                <div className="border-2 border-dashed border-primary-foreground/30 rounded-xl p-8 text-center hover:border-primary-foreground/50 transition-colors cursor-pointer">
                  <Camera className="w-12 h-12 mx-auto mb-4 opacity-60" />
                  <p className="font-medium mb-1">Click to capture or upload</p>
                  <p className="text-sm opacity-60">JPG, PNG up to 10MB</p>
                </div>

                <ul className="mt-6 space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-foreground/60" />
                    Take a clear photo of the soil surface
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-foreground/60" />
                    Ensure good lighting for accurate analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-foreground/60" />
                    Remove any debris or plants from the area
                  </li>
                </ul>
              </div>

              {/* Form Section */}
              <div className="p-8">
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                      <Globe className="w-4 h-4 text-primary" />
                      Preferred Language
                    </label>
                    <Select value={formData.language} onValueChange={(v) => setFormData({ ...formData, language: v })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="hindi">Hindi</SelectItem>
                        <SelectItem value="telugu">Telugu</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                      <User className="w-4 h-4 text-primary" />
                      Your Name
                    </label>
                    <Input
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                      <Phone className="w-4 h-4 text-primary" />
                      Mobile Number
                    </label>
                    <Input
                      placeholder="Enter your mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                      <Mail className="w-4 h-4 text-primary" />
                      Email (Optional)
                    </label>
                    <Input
                      placeholder="Enter your email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <Button className="w-full" size="lg">
                    <ArrowRight className="w-5 h-5" />
                    Get Soil Analysis
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-card rounded-xl p-6 text-center shadow-sm border border-border/50">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold text-foreground mb-2">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
