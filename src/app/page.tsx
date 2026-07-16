import Image from 'next/image';

export default function Home() {
  const features = [
    { 
      title: "Advanced Security", 
      desc: "Round-the-clock monitoring with AI-powered cameras and instant smart alerts.",
      image: "/secu.png" // Placez secu.jpg dans /public
    },
    { 
      title: "Smart Energy Oman", 
      desc: "Automated climate and lighting control to maximize efficiency and reduce costs.",
      image: "/energy.png" // Placez energy.jpg dans /public
    },
    { 
      title: "Total Home Control", 
      desc: "Manage your entire ecosystem from a single, intuitive interface, anywhere.",
      image: "/control.png" // Placez control.jpg dans /public
    }
  ];

  return (
    <main className="flex flex-col items-center min-h-screen">
      {/* Hero Section - Design Premium */}
      <section className="w-full py-24 px-6 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 text-center text-white border-b border-gray-800">
        <h1 className="text-6xl md:text-7xl font-extrabold tracking-tighter max-w-4xl mx-auto leading-tight">
          Elevate Your Living with <span className="text-blue-400">Smart Home</span> Technology
        </h1>
        <p className="mt-8 text-2xl text-gray-300 max-w-3xl mx-auto font-light">
          Transform your home in Oman into an intelligent, secure, and energy-efficient environment with our expert integration solutions.
        </p>
        <div className="mt-12 flex gap-6 justify-center">
          <a href="/services" className="px-10 py-4 bg-blue-600 text-white rounded-full font-semibold text-lg hover:bg-blue-500 transition duration-300 shadow-lg hover:scale-105">
            Discover Our Services
          </a>
          <a href="/contact" className="px-10 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold text-lg hover:bg-white/20 transition duration-300">
            Get a Quote
          </a>
        </div>
      </section>

      {/* Features Section - Cartes avec Images de fond */}
      <section className="py-24 max-w-7xl w-full px-6 grid md:grid-cols-3 gap-10">
        {features.map((feature, i) => (
          <div key={i} className="group relative h-[450px] rounded-3xl overflow-hidden shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
            {/* Image de fond avec effet Ken Burns au survol */}
            <Image 
              src={feature.image}
              alt={feature.title}
              fill
              className="absolute inset-0 object-cover w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            
            {/* Dégradé sombre pour la lisibilité du texte */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-95 group-hover:from-black/80 transition-opacity duration-500"></div>
            
            {/* Contenu de la carte */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="text-4xl font-bold text-white tracking-tight group-hover:-translate-y-2 transition-transform duration-300">
                {feature.title}
              </h3>
              <p className="mt-4 text-lg text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 leading-relaxed">
                {feature.desc}
              </p>
              {/* Un petit indicateur visuel */}
              <div className="w-12 h-1 bg-blue-500 mt-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></div>
            </div>
          </div>
        ))}
      </section>

      {/* Section additionnelle de réassurance (optionnelle mais pro) */}
      <section className="w-full py-16 bg-gray-50 border-t mt-auto">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Why Choose Smart Home System Oman?</h2>
          <p className="mt-4 text-lg text-gray-600">We provide end-to-end solutions from consultation to installation and support, ensuring a seamless smart home experience tailored for Oman.</p>
        </div>
      </section>

    </main>
  );
}