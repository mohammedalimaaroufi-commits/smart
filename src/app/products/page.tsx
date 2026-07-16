import ProductCard from "@/components/ProductCard";

const products = [
  { title: "Smart Dimmer Switches", category: "Lighting", desc: "Control intensity and scenes via voice or app.", slug: "dimmer-switches", img: "/dimmer.jpg" },
  { title: "RGB LED Controllers", category: "Lighting", desc: "Custom color schemes for architectural mood lighting.", slug: "rgb-controllers", img: "/led.jpg" },
  { title: "Smart Thermostat", category: "Climate", desc: "Precision climate control based on occupancy sensors.", slug: "smart-thermostat", img: "/thermostat.jpg" },
  { title: "Smart Power Outlets", category: "Energy", desc: "Monitor consumption and schedule device power remotely.", slug: "smart-outlets", img: "/outlets.jpg" },
  { title: "Biometric Door Lock", category: "Security", desc: "Keyless entry with fingerprint and remote access logs.", slug: "biometric-lock", img: "/lock.jpg" },
  { title: "Smart Video Intercom", category: "Security", desc: "Two-way audio and HD video monitoring of your entrance.", slug: "video-intercom", img: "/intercom.jpg" },
  { title: "Motion & Door Sensors", category: "Security", desc: "Instant notifications for movement.", slug: "motion-sensors", img: "/sensors.jpg" },
  { title: "Central Gateway Hub", category: "Control", desc: "The core engine connecting all your IoT devices.", slug: "gateway-hub", img: "/hub.jpg" },
  { title: "Smart Curtain Motors", category: "Automation", desc: "Automated shading control based on sunlight.", slug: "curtain-motors", img: "/curtain.jpg" },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Smart Home Catalog</h2>
          <p className="mt-4 text-xl text-gray-600">Premium solutions designed for modern living in Oman.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <div key={i} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
              {/* Zone Image */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={p.img} 
                  alt={p.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-900 uppercase tracking-wider">
                  {p.category}
                </div>
              </div>
              
              {/* Zone Texte */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-gray-500 leading-relaxed text-sm">
                  {p.desc}
                </p>
                <div className="mt-6">
                  <a href={`/products/${p.slug}`} className="text-blue-600 font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                    View Details →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}