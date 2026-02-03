import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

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

export default function PrivacyPage() {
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

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-light text-gray-900 mb-4">Privacy Policy</h1>
        <div className="w-24 h-1 bg-kbridge-orange mb-8"></div>
        <p className="text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <div className="prose prose-lg max-w-none text-gray-600">
          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">1. Introduction</h2>
            <p>
              K-Bridge Co. LTD (유한회사 케이브릿지), referred to as &quot;K-Bridge,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our,&quot;
              is committed to protecting your privacy. This Privacy Policy explains how we collect, use,
              disclose, and safeguard your information when you visit our website kbridgekorea.com or
              engage with our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">2. Information We Collect</h2>
            <h3 className="text-xl font-medium text-gray-800 mb-3">Personal Information</h3>
            <p>We may collect personal information that you voluntarily provide when:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Filling out contact forms on our website</li>
              <li>Sending us emails or inquiries</li>
              <li>Engaging in business transactions with us</li>
              <li>Subscribing to our communications</li>
            </ul>
            <p>This information may include:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Name and job title</li>
              <li>Company name and address</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Business requirements and preferences</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-800 mb-3">Automatically Collected Information</h3>
            <p>
              When you visit our website, we may automatically collect certain information about your
              device, including information about your web browser, IP address, time zone, and some
              of the cookies that are installed on your device.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Respond to your inquiries and provide customer support</li>
              <li>Process and fulfill business transactions</li>
              <li>Send administrative information and updates</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
              <li>Protect against fraudulent or illegal activity</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">4. Information Sharing</h2>
            <p>We may share your information in the following situations:</p>
            <ul className="list-disc pl-6 mb-4">
              <li><strong>Business Partners:</strong> With partners involved in fulfilling our services to you</li>
              <li><strong>Legal Requirements:</strong> When required by law or to respond to legal process</li>
              <li><strong>Business Transfers:</strong> In connection with any merger, sale of company assets, or acquisition</li>
              <li><strong>With Your Consent:</strong> With your explicit consent for any other purpose</li>
            </ul>
            <p>We do not sell your personal information to third parties.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your
              personal information against unauthorized access, alteration, disclosure, or destruction.
              However, no method of transmission over the Internet or electronic storage is 100% secure,
              and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">6. Data Retention</h2>
            <p>
              We retain your personal information for as long as necessary to fulfill the purposes
              outlined in this Privacy Policy, unless a longer retention period is required or
              permitted by law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">7. Your Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Object to or restrict certain processing</li>
              <li>Request data portability</li>
            </ul>
            <p>To exercise these rights, please contact us using the information provided below.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">8. International Data Transfers</h2>
            <p>
              As an international trade company, we may transfer your information to countries outside
              of South Korea. We ensure appropriate safeguards are in place to protect your information
              in accordance with this Privacy Policy and applicable laws.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">9. Cookies</h2>
            <p>
              Our website may use cookies and similar tracking technologies to improve your browsing
              experience. You can set your browser to refuse cookies or alert you when cookies are
              being sent.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes
              by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">11. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at:</p>
            <div className="bg-slate-50 p-6 rounded-lg mt-4">
              <p className="font-medium text-gray-900">K-Bridge Co. LTD</p>
              <p>Convensia daero 165, 26 floor, V553</p>
              <p>Posco Tower Songdo, Incheon, South Korea</p>
              <p className="mt-2">
                Email: <a href="mailto:director.kbridge@gmail.com" className="text-kbridge-blue hover:underline">director.kbridge@gmail.com</a>
              </p>
              <p>
                Phone: <a href="tel:+821027181424" className="text-kbridge-blue hover:underline">+82 10 2718 1424</a>
              </p>
            </div>
          </section>
        </div>
      </main>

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
