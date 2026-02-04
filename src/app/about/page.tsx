import Link from 'next/link'
import { Globe, Building2, Users, Award, Target, CheckCircle, ArrowLeft } from 'lucide-react'

// K-Bridge Logo Component
function KBridgeLogo({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M100 15 C 45 15, 15 50, 15 100 C 15 150, 45 185, 100 185 C 155 185, 185 150, 185 100 C 185 55, 160 25, 120 18"
        stroke="#2B6CB0" strokeWidth="6" fill="none" strokeLinecap="round"
      />
      <polygon points="118,5 135,22 115,25" fill="#2B6CB0"/>
      <circle cx="100" cy="100" r="55" stroke="#2B6CB0" strokeWidth="5" fill="none"/>
      <ellipse cx="100" cy="100" rx="55" ry="22" stroke="#2B6CB0" strokeWidth="4" fill="none"/>
      <line x1="45" y1="100" x2="155" y2="100" stroke="#2B6CB0" strokeWidth="4"/>
      <ellipse cx="100" cy="100" rx="22" ry="55" stroke="#2B6CB0" strokeWidth="4" fill="none"/>
    </svg>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <KBridgeLogo className="w-12 h-12" />
              <span className="text-2xl font-light tracking-wider text-kbridge-blue">K-BRIDGE</span>
            </Link>
            <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-kbridge-blue transition-colors">
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-light text-gray-900 mb-4">
            About <span className="text-kbridge-blue font-normal">K-Bridge</span>
          </h1>
          <div className="w-24 h-1 bg-kbridge-orange mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Building bridges between Korea and the world through trusted trade partnerships
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-light text-gray-900 mb-6">Company Overview</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  <strong className="text-gray-900">K-Bridge Co. LTD</strong> (유한회사 케이브릿지) is a
                  registered South Korean company specializing in international trade and digital solutions.
                </p>
                <p>
                  Headquartered in the prestigious Posco Tower Songdo in Incheon, we serve as a bridge
                  connecting businesses across borders, facilitating trade in industrial goods and equipment,
                  and developing innovative digital products including <a href="https://staffix.io" className="text-kbridge-blue hover:underline">Staffix</a> AI platform.
                </p>
                <p>
                  Our mission is encapsulated in our slogan: <em className="text-kbridge-blue">"To the World Through K-Bridge"</em> —
                  helping companies navigate the complexities of international trade and expand their global footprint.
                </p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-8">
              <h3 className="text-xl font-medium text-gray-900 mb-6">Company Details</h3>
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm text-gray-500">Legal Name</dt>
                  <dd className="text-gray-900">유한회사 케이브릿지</dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">English Name</dt>
                  <dd className="text-gray-900">K-Bridge Co. LTD</dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Business License</dt>
                  <dd className="text-gray-900">606-88-02444</dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Headquarters</dt>
                  <dd className="text-gray-900">
                    Convensia daero 165, 26 floor, V553<br />
                    Posco Tower Songdo, Incheon, Korea
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Primary Bank</dt>
                  <dd className="text-gray-900">HANA BANK (SWIFT: KOEXKRSE)</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-gray-900 mb-4">Our Values</h2>
            <div className="w-24 h-1 bg-kbridge-orange mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl text-center">
              <div className="w-14 h-14 bg-kbridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-7 h-7 text-kbridge-blue" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Integrity</h3>
              <p className="text-sm text-gray-600">
                Honest and transparent business practices in all our dealings
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl text-center">
              <div className="w-14 h-14 bg-kbridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-7 h-7 text-kbridge-blue" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Excellence</h3>
              <p className="text-sm text-gray-600">
                Commitment to delivering the highest quality service to our clients
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl text-center">
              <div className="w-14 h-14 bg-kbridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-kbridge-blue" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Partnership</h3>
              <p className="text-sm text-gray-600">
                Building long-term relationships based on mutual trust and success
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl text-center">
              <div className="w-14 h-14 bg-kbridge-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-7 h-7 text-kbridge-blue" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Innovation</h3>
              <p className="text-sm text-gray-600">
                Embracing new technologies and methods to better serve our clients
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-gray-900 mb-4">Why Choose K-Bridge</h2>
            <div className="w-24 h-1 bg-kbridge-orange mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Licensed & Registered</h3>
                <p className="text-gray-600">
                  Fully licensed company registered with Korean authorities (Business License: 606-88-02444)
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Strategic Location</h3>
                <p className="text-gray-600">
                  Based in Songdo, Incheon — Korea&apos;s international business hub near major ports and airports
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Banking Relationships</h3>
                <p className="text-gray-600">
                  Established banking relationships with major Korean banks for secure international transactions
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Multilingual Support</h3>
                <p className="text-gray-600">
                  Our team provides support in Korean, English, and Russian for seamless communication
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-kbridge-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-light text-white mb-4">Ready to Work Together?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss how K-Bridge can help your business expand internationally
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-white text-kbridge-blue px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-medium"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} K-Bridge Co. LTD. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-sm text-gray-400 hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="text-sm text-gray-400 hover:text-white">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
