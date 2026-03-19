import Link from 'next/link'

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#5DB82A]" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z" />
      <path d="M3.83 19.5C5.08 18.09 7.04 17 10 17" stroke="#5DB82A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <LeafIcon />
              <span className="text-xl font-bold text-[#1A1A1A]">BiteWise</span>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-[#555555] hover:text-[#5DB82A] font-medium text-sm transition">Home</Link>
              <Link href="/support" className="text-[#555555] hover:text-[#5DB82A] font-medium text-sm transition">Support</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1F4A0A 0%, #2d6b12 100%)' }} className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-block bg-[#5DB82A]/20 text-[#8FD45A] text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider border border-[#5DB82A]/30">
            Legal
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">Privacy Policy</h1>
          <p className="text-white/60 text-sm">Last updated: March 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#F2FAE6] rounded-2xl p-6 mb-10 border border-[#5DB82A]/20 flex gap-4">
          <div className="text-2xl">🔒</div>
          <div>
            <h2 className="font-bold text-[#1F4A0A] mb-1">Your Privacy Comes First</h2>
            <p className="text-[#555555] text-sm leading-relaxed">
              BiteWise is built on the principle that your health data is yours alone. We store your personal
              information on-device and never sell your data to third parties. Read on for the full details.
            </p>
          </div>
        </div>

        <div className="prose max-w-none">
          <div className="space-y-10">

            {/* Section 1 */}
            <section>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#5DB82A] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">1</span>
                Data We Collect
              </h2>
              <div className="space-y-4 text-[#555555] leading-relaxed">
                <p>
                  We collect the minimum information necessary to provide BiteWise&apos;s core services. Here is
                  exactly what we collect and why:
                </p>
                <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
                  {[
                    {
                      type: 'Profile Information',
                      detail: 'Age, weight, height, gender, and activity level. This is used to calculate your personalised daily calorie and macro targets. Stored locally on your device only.',
                    },
                    {
                      type: 'Meal Photos',
                      detail: 'Photos you take of meals are sent securely to our AI service for nutritional analysis. Photos are processed in real time and are not retained or stored on our servers after analysis is complete.',
                    },
                    {
                      type: 'Meal Log',
                      detail: 'Your meal history, nutritional data, and daily logs are stored in a local SQLite database on your device. This data never leaves your phone unless you explicitly export it.',
                    },
                    {
                      type: 'Usage Analytics',
                      detail: 'We collect anonymous, aggregated crash reports and usage statistics (no personal identifiers) to improve app stability. This data cannot be linked back to you.',
                    },
                  ].map((item) => (
                    <div key={item.type} className="p-4">
                      <div className="font-semibold text-[#1A1A1A] text-sm mb-1">{item.type}</div>
                      <div className="text-sm text-[#555555]">{item.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#5DB82A] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">2</span>
                How We Use Your Data
              </h2>
              <div className="space-y-3 text-[#555555] leading-relaxed">
                <p>Your data is used solely to power the BiteWise app. Specifically:</p>
                <ul className="space-y-2 ml-4">
                  {[
                    'To calculate your personalised daily calorie and macro targets from your profile',
                    'To analyse meal photos and return nutritional information to you',
                    'To display your meal history and progress on the dashboard',
                    'To improve the accuracy and reliability of our AI analysis (using anonymised, aggregated data only)',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <svg viewBox="0 0 20 20" className="w-5 h-5 fill-[#5DB82A] flex-shrink-0 mt-0.5">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-medium text-[#1A1A1A]">
                  We do not use your data for advertising, and we will never sell it to third parties.
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#5DB82A] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">3</span>
                Data Storage
              </h2>
              <div className="space-y-4 text-[#555555] leading-relaxed">
                <p>
                  BiteWise is designed with an on-device first architecture. Your personal data — including your
                  profile, meal history, and nutritional logs — is stored in an encrypted SQLite database on
                  your iPhone. We do not operate a user database or cloud storage for personal data.
                </p>
                <div className="bg-[#F2FAE6] rounded-xl p-5 border border-[#5DB82A]/20">
                  <div className="font-semibold text-[#1F4A0A] mb-2">What this means for you:</div>
                  <ul className="space-y-1.5 text-sm text-[#555555]">
                    <li>• Your data is only accessible on your device</li>
                    <li>• Deleting the app removes all your local data permanently</li>
                    <li>• If you lose your device, your meal history cannot be recovered from our servers (because we don&apos;t have it)</li>
                    <li>• No one at BiteWise can view your personal health data</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#5DB82A] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">4</span>
                Third-Party Services
              </h2>
              <div className="space-y-4 text-[#555555] leading-relaxed">
                <p>BiteWise uses the following third-party services:</p>
                <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
                  <div className="p-4">
                    <div className="font-semibold text-[#1A1A1A] text-sm mb-1">AI Meal Analysis API</div>
                    <p className="text-sm">
                      Meal photos are sent to our AI analysis provider for nutritional identification. Photos are
                      transmitted over HTTPS, processed, and the results are returned to your device. Photos are
                      not stored or retained by the API provider after analysis.
                    </p>
                  </div>
                  <div className="p-4">
                    <div className="font-semibold text-[#1A1A1A] text-sm mb-1">Apple App Store / In-App Purchases</div>
                    <p className="text-sm">
                      Subscription billing is handled entirely by Apple. We do not store or process your payment
                      information. Apple&apos;s privacy policy governs how your payment data is handled.
                    </p>
                  </div>
                  <div className="p-4">
                    <div className="font-semibold text-[#1A1A1A] text-sm mb-1">Crash Reporting</div>
                    <p className="text-sm">
                      We use an anonymised crash reporting tool to identify and fix app stability issues. No
                      personally identifiable information is included in crash reports.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#5DB82A] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">5</span>
                Your Rights
              </h2>
              <div className="text-[#555555] leading-relaxed space-y-3">
                <p>You have full control over your data at all times:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-3">
                    <svg viewBox="0 0 20 20" className="w-5 h-5 fill-[#5DB82A] flex-shrink-0 mt-0.5">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    <span><strong className="text-[#1A1A1A]">Delete your data</strong> — Remove all data from the app settings, or simply delete the app</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg viewBox="0 0 20 20" className="w-5 h-5 fill-[#5DB82A] flex-shrink-0 mt-0.5">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    <span><strong className="text-[#1A1A1A]">Cancel your subscription</strong> — Via the App Store settings at any time</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg viewBox="0 0 20 20" className="w-5 h-5 fill-[#5DB82A] flex-shrink-0 mt-0.5">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    <span><strong className="text-[#1A1A1A]">Contact us</strong> — Reach out with any privacy questions or requests</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Contact */}
            <section className="bg-[#1F4A0A] rounded-2xl p-8 text-white">
              <h2 className="text-xl font-bold mb-2">Questions About Privacy?</h2>
              <p className="text-white/70 text-sm mb-4">
                We&apos;re happy to answer any questions about how we handle your data.
              </p>
              <a
                href="mailto:support@olitech.org"
                className="inline-flex items-center gap-2 bg-[#5DB82A] text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#4aa022] transition"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                  <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                  <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                </svg>
                support@olitech.org
              </a>
            </section>

          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: '#1F4A0A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2">
              <LeafIcon />
              <span className="text-white font-bold">BiteWise</span>
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-white/60 hover:text-white transition">Privacy Policy</Link>
              <Link href="/support" className="text-white/60 hover:text-white transition">Support</Link>
            </div>
            <p className="text-white/30 text-sm">© 2026 OliTech AI Pty Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
