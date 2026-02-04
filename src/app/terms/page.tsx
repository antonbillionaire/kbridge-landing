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

export default function TermsPage() {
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
        <h1 className="text-4xl font-light text-gray-900 mb-4">Terms of Service</h1>
        <div className="w-24 h-1 bg-kbridge-orange mb-8"></div>
        <p className="text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <div className="prose prose-lg max-w-none text-gray-600">
          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing or using the website of K-Bridge Co. LTD (유한회사 케이브릿지), located at
              kbridgekorea.com, or engaging with our services, you agree to be bound by these Terms
              of Service. If you do not agree to these terms, please do not use our website or services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">2. Company Information</h2>
            <div className="bg-slate-50 p-6 rounded-lg">
              <p><strong>Company Name:</strong> K-Bridge Co. LTD (유한회사 케이브릿지)</p>
              <p><strong>Business License:</strong> 606-88-02444</p>
              <p><strong>Address:</strong> Convensia daero 165, 26 floor, V553, Posco Tower Songdo, Incheon, South Korea</p>
              <p><strong>Email:</strong> director.kbridge@gmail.com</p>
              <p><strong>Phone:</strong> +82 10 2718 1424</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">3. Services</h2>
            <p>K-Bridge provides the following services:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>International trade facilitation (import/export)</li>
              <li>Industrial equipment and goods trading</li>
              <li>Digital solutions and SaaS products (including <a href="https://staffix.io" className="text-kbridge-blue hover:underline">Staffix</a> AI platform)</li>
              <li>Partner matching and market research</li>
              <li>Compliance and regulatory support</li>
            </ul>
            <p>
              Specific terms for individual services may be provided in separate agreements.
              In case of conflict, service-specific agreements take precedence over these general terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">4. Website Use</h2>
            <p>You agree to use our website only for lawful purposes. You may not:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Use the website in any way that violates applicable laws or regulations</li>
              <li>Attempt to gain unauthorized access to any part of the website</li>
              <li>Interfere with or disrupt the website or servers</li>
              <li>Transmit any viruses or malicious code</li>
              <li>Collect or harvest any information from the website without authorization</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">5. Intellectual Property</h2>
            <p>
              All content on this website, including but not limited to text, graphics, logos,
              images, and software, is the property of K-Bridge Co. LTD or its content suppliers
              and is protected by intellectual property laws.
            </p>
            <p className="mt-4">
              The K-Bridge name, logo, and &quot;To the World Through K-Bridge&quot; slogan are trademarks
              of K-Bridge Co. LTD. You may not use these marks without our prior written permission.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">6. Business Transactions</h2>
            <p>
              All business transactions, including trade agreements, contracts, and service
              engagements, will be governed by separate written agreements that specify:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Scope of services or goods</li>
              <li>Pricing and payment terms</li>
              <li>Delivery terms and timelines</li>
              <li>Warranties and liability limitations</li>
              <li>Dispute resolution procedures</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">7. Disclaimer of Warranties</h2>
            <p>
              The information on this website is provided &quot;as is&quot; without any warranties of any
              kind, either express or implied. K-Bridge does not warrant that the website will
              be uninterrupted, error-free, or free of viruses or other harmful components.
            </p>
            <p className="mt-4">
              We make reasonable efforts to ensure the accuracy of information on our website,
              but we do not guarantee its completeness or current accuracy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">8. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, K-Bridge Co. LTD shall not be liable for
              any indirect, incidental, special, consequential, or punitive damages resulting
              from your use or inability to use the website or our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">9. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless K-Bridge Co. LTD, its officers, directors,
              employees, and agents from any claims, damages, or expenses arising from your use
              of the website or violation of these Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">10. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the
              Republic of Korea, without regard to its conflict of law provisions. Any disputes
              arising under these Terms shall be subject to the exclusive jurisdiction of the
              courts of Incheon, South Korea.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">11. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes will be effective
              immediately upon posting on the website. Your continued use of the website after
              changes are posted constitutes your acceptance of the modified Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">12. Severability</h2>
            <p>
              If any provision of these Terms is found to be invalid or unenforceable, the
              remaining provisions shall continue in full force and effect.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-4">13. Contact Information</h2>
            <p>For questions about these Terms of Service, please contact us:</p>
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
