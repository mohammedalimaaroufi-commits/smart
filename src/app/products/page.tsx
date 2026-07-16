import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-4 text-center">Smart Home Catalog</h2>
      <p className="text-center text-gray-600 mb-12">Total control solutions for every corner of your home.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Lighting & Ambience */}
        <ProductCard title="Smart Dimmer Switches" category="Lighting" description="Control intensity and scenes via voice or app." slug="dimmer-switches" />
        <ProductCard title="RGB LED Controllers" category="Lighting" description="Custom color schemes for architectural mood lighting." slug="rgb-controllers" />
        
        {/* Climate & Energy */}
        <ProductCard title="Smart Thermostat" category="Climate" description="Precision climate control based on occupancy sensors." slug="smart-thermostat" />
        <ProductCard title="Smart Power Outlets" category="Energy" description="Monitor consumption and schedule device power remotely." slug="smart-outlets" />
        
        {/* Security & Access */}
        <ProductCard title="Biometric Door Lock" category="Security" description="Keyless entry with fingerprint and remote access logs." slug="biometric-lock" />
        <ProductCard title="Smart Video Intercom" category="Security" description="Two-way audio and HD video monitoring of your entrance." slug="video-intercom" />
        <ProductCard title="Motion & Door Sensors" category="Security" description="Instant notifications for unauthorized entry or movement." slug="motion-sensors" />
        
        {/* Automation & Control */}
        <ProductCard title="Central Gateway Hub" category="Control" description="The core engine connecting all your IoT devices." slug="gateway-hub" />
        <ProductCard title="Smart Curtain Motors" category="Automation" description="Automated shading control based on sunlight and time." slug="curtain-motors" />
      </div>
    </div>
  );
}