import Link from 'next/link'
import { Globe, Building2, Package, Users, Mail, Phone, MapPin, ArrowRight, Shield, Award, Handshake } from 'lucide-react'

// K-Bridge Logo Component
function KBridgeLogo({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer arrow circle */}
      <path
        d="M100 15
           C 45 15, 15 50, 15 100
           C 15 150, 45 185, 100 185
           C 155 185, 185 150, 185 100
           C 185 55, 160 25, 120 18"
        stroke="#2B6CB0"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      {/* Arrow head */}
      <polygon points="118,5 135,22 115,25" fill="#2B6CB0"/>

      {/* Inner globe circle */}
      <circle cx="100" cy="100" r="55" stroke="#2B6CB0" strokeWidth="5" fill="none"/>

      {/* Globe horizontal ellipse (equator area) */}
      <ellipse cx="100" cy="100" rx="55" ry="22" stroke="#2B6CB0" strokeWidth="4" fill="none"/>

      {/* Globe center horizontal line */}
      <line x1="45" y1="100" x2="155" y2="100" stroke="#2B6CB0" strokeWidth="4"/>

      {/* Globe vertical ellipse (meridian) */}
      <ellipse cx="100" cy="100" rx="22" ry="55" stroke="#2B6CB0" strokeWidth="4" fill="none"/>
    </svg>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <KBridgeLogo className="w-12 h-12" />
              <div>
                <span className="text-2xl font-light tracking-wider text-kbridge-blue">K-BRIDGE</span>
              </div>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#about" className="text-gray-600 hover:text-kbridge-blue transition-colors">About</Link>
              <Link href="#services" className="text-gray-600 hover:text-kbridge-blue transition-colors">Services</Link>
              <Link href="#contact" className="text-gray-600 hover:text-kbridge-blue transition-colors">Contact</Link>
              <Link href="/about" className="bg-kbridge-blue text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Learn More
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 to-blue-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6 tracking-wide">
                <span className="text-kbridge-blue font-normal">K-BRIDGE</span>
              </h1>
              <p className="text-xl text-kbridge-blue mb-4 font-light tracking-widest uppercase">
                To the World Through K-Bridge
              </p>
              <div className="w-32 h-1 bg-kbridge-orange mb-8"></div>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Your trusted partner for international trade, export/import of industrial goods
                and equipment, and innovative digital solutions.
                Bridging opportunities between Korea and the world.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 bg-kbridge-blue text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Contact Us <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 border-2 border-kbridge-blue text-kbridge-blue px-8 py-3 rounded-lg hover:bg-kbridge-blue hover:text-white transition-colors"
                >
                  Our Services
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <KBridgeLogo className="w-64 h-64 lg:w-80 lg:h-80" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-gray-900 mb-4">About <span className="text-kbridge-blue">K-Bridge</span></h2>
            <div className="w-24 h-1 bg-kbridge-orange mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              K-Bridge Co. LTD (유한회사 케이브릿지) is a South Korean company specializing in
              international trade and digital solutions, helping businesses navigate
              global markets with expertise and reliability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-slate-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-kbridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-kbridge-blue" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Global Reach</h3>
              <p className="text-gray-600">
                Connecting Korean businesses with international markets and global partners with Korean opportunities.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-slate-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-kbridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-kbridge-blue" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Trusted Partner</h3>
              <p className="text-gray-600">
                Registered and licensed company with transparent operations and professional business practices.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-slate-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-kbridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-kbridge-blue" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Expert Team</h3>
              <p className="text-gray-600">
                Experienced professionals with deep knowledge of international trade regulations and market dynamics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-gray-900 mb-4">Our <span className="text-kbridge-blue">Services</span></h2>
            <div className="w-24 h-1 bg-kbridge-orange mx-auto mb-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <Package className="w-12 h-12 text-kbridge-blue mb-6" />
              <h3 className="text-xl font-medium text-gray-900 mb-3">Import & Export</h3>
              <p className="text-gray-600">
                Comprehensive import and export services for industrial goods and equipment.
                We handle logistics, documentation, and customs clearance.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <Building2 className="w-12 h-12 text-kbridge-blue mb-6" />
              <h3 className="text-xl font-medium text-gray-900 mb-3">Industrial Equipment</h3>
              <p className="text-gray-600">
                Sourcing and trading of industrial machinery, equipment, and components
                from trusted manufacturers worldwide.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <Handshake className="w-12 h-12 text-kbridge-blue mb-6" />
              <h3 className="text-xl font-medium text-gray-900 mb-3">Digital Solutions</h3>
              <p className="text-gray-600">
                Innovative SaaS products including <a href="https://staffix.io" className="text-kbridge-blue hover:underline">Staffix</a> — AI-powered virtual employees
                for business automation and customer communication.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <Users className="w-12 h-12 text-kbridge-blue mb-6" />
              <h3 className="text-xl font-medium text-gray-900 mb-3">Partner Matching</h3>
              <p className="text-gray-600">
                Finding and vetting reliable business partners, suppliers, and distributors
                for your international ventures.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <Globe className="w-12 h-12 text-kbridge-blue mb-6" />
              <h3 className="text-xl font-medium text-gray-900 mb-3">Market Research</h3>
              <p className="text-gray-600">
                In-depth market analysis and research to help you make informed
                decisions about international expansion.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <Shield className="w-12 h-12 text-kbridge-blue mb-6" />
              <h3 className="text-xl font-medium text-gray-900 mb-3">Compliance Support</h3>
              <p className="text-gray-600">
                Assistance with regulatory compliance, certifications, and legal
                requirements for international trade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-gray-900 mb-4">Contact <span className="text-kbridge-blue">Us</span></h2>
            <div className="w-24 h-1 bg-kbridge-orange mx-auto mb-6"></div>
            <p className="text-lg text-gray-600">
              Get in touch with our team to discuss your business needs
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-medium text-gray-900 mb-6">Company Information</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-kbridge-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-6 h-6 text-kbridge-blue" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">K-Bridge Co. LTD</p>
                      <p className="text-gray-600">유한회사 케이브릿지</p>
                      <p className="text-sm text-gray-500 mt-1">Business License: 606-88-02444</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-kbridge-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-kbridge-blue" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Address</p>
                      <p className="text-gray-600">Convensia daero 165, 26 floor, V553</p>
                      <p className="text-gray-600">Posco Tower Songdo</p>
                      <p className="text-gray-600">Incheon, South Korea</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-kbridge-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-kbridge-blue" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Email</p>
                      <a href="mailto:director.kbridge@gmail.com" className="text-kbridge-blue hover:underline">
                        director.kbridge@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-kbridge-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-kbridge-blue" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Phone</p>
                      <a href="tel:+821027181424" className="text-kbridge-blue hover:underline">
                        +82 10 2718 1424
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bank Info */}
              <div className="bg-slate-50 rounded-xl p-6">
                <h4 className="font-medium text-gray-900 mb-4">Banking Information</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-500">Bank:</span> <span className="text-gray-900">HANA BANK, Songdo GCF Branch</span></p>
                  <p><span className="text-gray-500">Account:</span> <span className="text-gray-900">919-910010-91404</span></p>
                  <p><span className="text-gray-500">SWIFT:</span> <span className="text-gray-900">KOEXKRSE</span></p>
                  <p><span className="text-gray-500">Bank Address:</span> <span className="text-gray-900">175, Artcenter daero, Yeonsu-Gu, Incheon, 22004, Korea</span></p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-slate-50 rounded-xl p-8">
              <h3 className="text-xl font-medium text-gray-900 mb-6">Send us a message</h3>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kbridge-blue focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kbridge-blue focus:border-transparent outline-none transition-all"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kbridge-blue focus:border-transparent outline-none transition-all"
                    placeholder="Your Company Ltd."
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kbridge-blue focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-kbridge-blue text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <KBridgeLogo className="w-10 h-10 [&_*]:stroke-white [&_polygon]:fill-white" />
                <span className="text-xl font-light tracking-wider">K-BRIDGE</span>
              </div>
              <p className="text-gray-400 mb-4">
                To the World Through K-Bridge
              </p>
              <p className="text-sm text-gray-500">
                International trade, export/import, and digital solutions.
              </p>
            </div>

            <div>
              <h4 className="font-medium mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="#services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link href="#contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} K-Bridge Co. LTD (유한회사 케이브릿지). All rights reserved.
            </p>
            <p className="text-sm text-gray-500 mt-2 md:mt-0">
              Business License: 606-88-02444
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
