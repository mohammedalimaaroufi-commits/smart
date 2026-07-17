import Image from 'next/image';
import { 
  ShieldCheck, Zap, Home as HomeIcon, ChevronRight, 
  Clock, MapPin, Users, Award, CheckCircle 
} from 'lucide-react';

const stats = [
  { label: "Projects Delivered", value: "250+", icon: Award },
  { label: "Satisfied Clients", value: "100%", icon: Users },
  { label: "24/7 Support", value: "Yes", icon: Clock },
  { label: "Local Expertise", value: "Oman", icon: MapPin },
];

const features = [
  { 
    title: "Advanced Security", 
    desc: "High-resolution IP surveillance systems with AI motion detection, biometric locking, and real-time alerts sent directly to your smartphone.",
    icon: ShieldCheck,
    image: "/secu.png" 
  },
  { 
    title: "Energy Management", 
    desc: "Automated climate and lighting optimization. Reduce your electricity bills by up to 30% through proactive consumption management based on occupancy.",
    icon: Zap,
    image: "/energy.png" 
  },
  { 
    title: "Connected Comfort", 
    desc: "A unified ecosystem: manage your blinds, lighting ambiance, audio systems, and appliances from a single intuitive and fluid interface.",
    icon: HomeIcon,
    image: "/control.png" 
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      
      {/* 1. Hero Section */}
      <section className="relative w-full py-32 px-6 bg-gray-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="px-4 py-1.5 rounded-full bg-blue-900/50 border border-blue-500/30 text-blue-300 text-sm font-medium mb-6">
            Leading Smart Home Solutions in the Sultanate of Oman
          </div>
          <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-tight">
            Redefine Your Comfort <br /> with <span className="text-blue-500">Smart Home Oman</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mb-12">
            More than just an installation, we create intelligent, secure, and sustainable living environments designed for the Omani climate and lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="/contact" className="px-10 py-5 bg-blue-600 rounded-2xl font-bold text-lg hover:bg-blue-500 transition-all flex items-center gap-2">
              Request a Free Audit <ChevronRight size={20} />
            </a>
            <a href="/services" className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all">
              Explore Our Technologies
            </a>
          </div>
        </div>
      </section>

      {/* 2. Trust Stats Bar */}
      <section className="bg-gray-50 py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-4">
              <stat.icon className="text-blue-600 w-8 h-8" />
              <div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Detailed Solutions Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">Our Smart Solutions</h2>
          <p className="text-gray-600 text-lg">Each module is selected for its reliability and ease of use.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-2xl transition-all group">
              <div className="relative h-64 w-full">
                <Image src={f.image} alt={f.title} fill className="object-cover" />
              </div>
              <div className="p-8">
                <f.icon className="w-10 h-10 text-blue-600 mb-6" />
                <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{f.desc}</p>
                <div className="flex items-center gap-2 text-blue-600 font-bold">
                  Technical Details <ChevronRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Quality Commitment Section */}
      <section className="py-24 bg-gray-950 text-white px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Why Clients Trust Us</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              "Installations meeting international standards",
              "Equipment tested for local heat resistance",
              "Full training on mobile interfaces",
              "Priority warranty and maintenance",
              "Seamless integration with your interior décor",
              "Scalability guaranteed for future devices"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 text-lg">
                <CheckCircle className="text-blue-500 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Contact CTA */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Modernize Your Home?</h2>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Join hundreds of homeowners in Muscat and beyond who have already made the switch.
        </p>
        <a href="/contact" className="px-12 py-5 bg-gray-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-colors inline-block text-lg">
          Get My Personalized Quote
        </a>
      </section>
    </main>
  );
}