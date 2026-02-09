import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-100">
      {/* Header */}
      <header className="container mx-auto px-6 py-6">
        <nav className="flex items-center justify-between">
          <div className="text-2xl font-bold text-orange-600">🥭 MangoSports</div>
          <div className="flex gap-6">
            <a href="#about" className="text-gray-700 hover:text-orange-600 transition-colors">About</a>
            <a href="#benefits" className="text-gray-700 hover:text-orange-600 transition-colors">Benefits</a>
            <a href="#contact" className="text-gray-700 hover:text-orange-600 transition-colors">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6">
        <section className="py-20 text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
            The Athletic Mango
          </h1>
          <p className="text-2xl text-gray-700 mb-12 max-w-2xl mx-auto">
            When tropical meets sporty – experience the fruit that's kicking goals!
          </p>
          
          {/* Mango Kicking Ball Illustration */}
          <div className="relative w-full max-w-2xl mx-auto mb-12">
            <div className="bg-gradient-to-br from-yellow-200 via-orange-300 to-red-400 rounded-3xl p-16 shadow-2xl">
              <svg viewBox="0 0 400 400" className="w-full h-auto">
                {/* Soccer Ball */}
                <g transform="translate(300, 180)">
                  <circle cx="0" cy="0" r="35" fill="white" stroke="#333" strokeWidth="2"/>
                  <path d="M -10,-25 L 10,-25 L 20,-10 L 5,5 L -15,0 Z" fill="#333"/>
                  <path d="M 25,5 L 25,-5 L 15,-15" fill="none" stroke="#333" strokeWidth="2"/>
                  <path d="M -20,10 L -25,0" fill="none" stroke="#333" strokeWidth="2"/>
                </g>

                {/* Mango Body */}
                <ellipse cx="180" cy="220" rx="70" ry="85" fill="url(#mangoGradient)"/>
                <defs>
                  <linearGradient id="mangoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: "#FFB800", stopOpacity: 1}} />
                    <stop offset="50%" style={{stopColor: "#FF8C00", stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: "#FF6B6B", stopOpacity: 1}} />
                  </linearGradient>
                </defs>

                {/* Mango Leaf on Top */}
                <ellipse cx="175" cy="145" rx="15" ry="25" fill="#4CAF50" transform="rotate(-20 175 145)"/>
                <ellipse cx="190" cy="140" rx="12" ry="22" fill="#5CB85C" transform="rotate(15 190 140)"/>

                {/* Left Arm (raised) */}
                <ellipse cx="120" cy="200" rx="12" ry="35" fill="#FFB800" transform="rotate(-30 120 200)"/>

                {/* Right Arm */}
                <ellipse cx="240" cy="230" rx="12" ry="35" fill="#FFB800" transform="rotate(20 240 230)"/>

                {/* Left Leg (standing) */}
                <ellipse cx="160" cy="310" rx="10" ry="30" fill="#FF8C00"/>

                {/* Right Leg (kicking) */}
                <ellipse cx="220" cy="270" rx="12" ry="40" fill="#FF8C00" transform="rotate(70 220 270)"/>
                
                {/* Shoe on kicking leg */}
                <ellipse cx="250" cy="260" rx="18" ry="12" fill="#333" transform="rotate(30 250 260)"/>

                {/* Shoe on standing leg */}
                <ellipse cx="160" cy="340" rx="15" ry="10" fill="#333"/>

                {/* Face */}
                <circle cx="165" cy="200" r="8" fill="#333"/>
                <circle cx="195" cy="200" r="8" fill="#333"/>
                <circle cx="167" cy="198" r="3" fill="white"/>
                <circle cx="197" cy="198" r="3" fill="white"/>
                
                {/* Happy Smile */}
                <path d="M 165,220 Q 180,235 195,220" fill="none" stroke="#333" strokeWidth="4" strokeLinecap="round"/>

                {/* Action Lines */}
                <line x1="260" y1="250" x2="280" y2="240" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
                <line x1="265" y1="265" x2="290" y2="260" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
                <line x1="270" y1="280" x2="295" y2="280" stroke="#333" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-full text-xl transition-all transform hover:scale-105 shadow-lg">
            Join the Team
          </button>
        </section>

        {/* About Section */}
        <section id="about" className="py-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Why Our Mango Loves Sports
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <article className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Energy Boost</h3>
                <p className="text-gray-600">
                  Packed with natural sugars and vitamins to fuel your athletic performance
                </p>
              </article>
              <article className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">💪</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Muscle Power</h3>
                <p className="text-gray-600">
                  Rich in vitamin C and antioxidants for optimal muscle recovery
                </p>
              </article>
              <article className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Focus & Fun</h3>
                <p className="text-gray-600">
                  Natural nutrients that help maintain concentration during the game
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-20 bg-white rounded-3xl shadow-xl mb-20">
          <div className="max-w-4xl mx-auto px-8">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Mango Nutrition Facts
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl">🔥</span>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">Low Calorie</h4>
                  <p className="text-gray-600">Only 99 calories per cup</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl">🍊</span>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">Vitamin C</h4>
                  <p className="text-gray-600">100% of your daily value</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl">🥕</span>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">Vitamin A</h4>
                  <p className="text-gray-600">25% of your daily needs</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl">🌾</span>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">Fiber Rich</h4>
                  <p className="text-gray-600">3 grams per serving</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-20 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Score with Mangos?
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join thousands of athletes who fuel their game with nature's sweetest player
          </p>
          <button className="bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 px-8 rounded-full text-xl transition-all transform hover:scale-105 shadow-lg">
            Get Started Today
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xl mb-4">🥭 MangoSports - The Fruit That Plays</p>
          <p className="text-gray-400">&copy; 2024 MangoSports. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
