'use client';
import { ShieldCheck, Zap, Home, Settings, Network, Cpu, ChevronRight, CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: "Smart Home Automation",
    icon: Home,
    description: "Full-scale integration of your home ecosystem. We harmonize your lighting, climate control, and shading systems into a single, responsive interface accessible from anywhere in Oman.",
    features: ["Automated Lighting Scenarios", "Climate & HVAC Integration", "Smart Shading Systems", "Voice Control Ready"],
    bg: "bg-blue-50"
  },
  {
    title: "Security & Surveillance",
    icon: ShieldCheck,
    description: "State-of-the-art protection for your peace of mind. We deploy AI-powered monitoring solutions that detect intrusions, movement, and anomalies in real-time.",
    features: ["4K IP Camera Networks", "Biometric Access Control", "AI Motion Detection", "Instant Remote Notifications"],
    bg: "bg-gray-50"
  },
  {
    title: "Network & IoT Infrastructure",
    icon: Network,
    description: "The backbone of your smart home. We engineer robust local area networks (LAN) and Wi-Fi Mesh systems to ensure zero latency for all your IoT devices.",
    features: ["High-speed LAN Deployment", "Mesh Wi-Fi Coverage", "Device Interconnectivity", "IoT Gateway Management"],
    bg: "bg-blue-50"
  },
  {
    title: "Smart Energy Management",
    icon: Zap,
    description: "Maximize efficiency and sustainability. Monitor and automate your energy consumption to significantly reduce costs while maintaining peak comfort levels.",
    features: ["Consumption Analytics", "Smart Power Outlets", "Automated Load Shedding", "Energy Audits"],
    bg: "bg-gray-50"
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header section */}
      <section className="py-20 px-6 text-center bg-gray-900 text-white">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">Our Professional Services</h1>
        <p className="mt-6 text-xl text-gray-400 max-w-2xl mx-auto">
          Tailored engineering solutions for modern living in Oman. From design to deployment, we build the future of your home.
        </p>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <div key={i} className={`${s.bg} p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 group`}>
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-blue-600 transition-colors duration-500">
                <s.icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">{s.title}</h3>
              <p className="mt-4 text-gray-600 leading-relaxed">{s.description}</p>
              
              <ul className="mt-8 space-y-4">
                {s.features.map((f, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2 size={20} className="text-blue-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation Deep-Dive */}
      <section className="py-24 px-6 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Cpu size={64} className="mx-auto mb-8 opacity-80" />
          <h2 className="text-4xl font-bold">Personalized Technical Consultation</h2>
          <p className="mt-6 text-blue-100 text-lg leading-relaxed">
            Unsure of the scope of your project? We provide professional on-site assessments to map your infrastructure, 
            determine hardware compatibility, and provide a detailed roadmap for your smart home evolution.
          </p>
          <a href="/contact" className="mt-12 inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-full font-bold hover:bg-gray-100 transition shadow-xl">
            Book Your Technical Assessment <ChevronRight className="ml-2" />
          </a>
        </div>
      </section>

      {/* Processus section (Education) */}
      <section className="py-24 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-16">The Implementation Workflow</h2>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {[
            { label: "Site Audit", desc: "Detailed evaluation" },
            { label: "Engineering", desc: "Customized blueprint" },
            { label: "Deployment", desc: "Professional installation" },
            { label: "Optimization", desc: "System calibration" }
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border-2 border-blue-500 flex items-center justify-center font-bold text-blue-600 text-xl mb-4">
                0{i + 1}
              </div>
              <h4 className="font-bold text-gray-900">{step.label}</h4>
              <p className="text-sm text-gray-500 mt-2">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}