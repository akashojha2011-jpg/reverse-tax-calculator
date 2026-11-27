import React from 'react'
import Link from 'next/link'
import { Logo } from './Logo'
import { ShieldCheck } from 'lucide-react'

export function Footer() {
  return (
    <footer className="w-full bg-slate-50 text-slate-600 py-12 md:py-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12 items-start">
          {/* Column 1: Brand & Overview */}
          <div className="space-y-3.5 pr-0 md:pr-4">
            <Link href="/" className="inline-flex items-center hover:opacity-90 transition-opacity">
              <Logo />
            </Link>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-normal">
              Free online tools for reverse sales tax, tax removal and related sales tax calculations.
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>Tax Rates Verified: 2026</span>
            </div>
          </div>

          {/* Column 2: Tools */}
          <div>
            <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-4 leading-none">
              <Link href="/tools" className="hover:text-blue-600 transition-colors">
                Tools
              </Link>
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link href="/tools/sales-tax-calculator" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Sales Tax Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/sales-tax-breakdown" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Sales Tax Breakdown Tool
                </Link>
              </li>
              <li>
                <Link href="/tools/reverse-vat-calculator" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Reverse VAT Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/reverse-gst-calculator" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Reverse GST Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools" className="text-blue-600 hover:underline transition-colors block font-semibold">
                  View All Tax Tools →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-4 leading-none">
              Resources
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link href="/states" className="text-blue-600 hover:text-blue-700 hover:underline transition-colors block font-semibold">
                  All 50 US State Calculators
                </Link>
              </li>
              <li>
                <Link href="/guides/how-to-calculate-reverse-tax-percentage" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Sales Tax Formula Guide
                </Link>
              </li>
              <li>
                <Link href="/guides/gst-vs-hst-vs-pst-canada-explained" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Canada Tax (GST/HST/PST) Guide
                </Link>
              </li>
              <li>
                <Link href="/us-sales-tax-by-zip-code" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Tax Rates by ZIP Code
                </Link>
              </li>
              <li>
                <Link href="/data-sources" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  State Tax Resources
                </Link>
              </li>
              <li>
                <Link href="/guides" className="text-blue-600 hover:underline transition-colors block font-semibold">
                  View All Guides →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company & Trust */}
          <div>
            <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-4 leading-none">
              Company
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link href="/about" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="text-slate-600 hover:text-blue-600 hover:underline transition-colors block">
                  Editorial Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Popular State Calculators Fast Links */}
        <div className="py-6 border-t border-slate-200">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2.5">
            Popular State Sales Tax Calculators:
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-slate-600">
            <Link href="/california-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">California (7.25%)</Link>
            <span>•</span>
            <Link href="/texas-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Texas (6.25%)</Link>
            <span>•</span>
            <Link href="/florida-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Florida (6.0%)</Link>
            <span>•</span>
            <Link href="/new-york-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">New York (4.0%)</Link>
            <span>•</span>
            <Link href="/pennsylvania-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Pennsylvania (6.0%)</Link>
            <span>•</span>
            <Link href="/illinois-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Illinois (6.25%)</Link>
            <span>•</span>
            <Link href="/ohio-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Ohio (5.75%)</Link>
            <span>•</span>
            <Link href="/georgia-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Georgia (4.0%)</Link>
            <span>•</span>
            <Link href="/north-carolina-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">North Carolina (4.75%)</Link>
            <span>•</span>
            <Link href="/michigan-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Michigan (6.0%)</Link>
            <span>•</span>
            <Link href="/washington-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Washington (6.5%)</Link>
            <span>•</span>
            <Link href="/arizona-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Arizona (5.6%)</Link>
            <span>•</span>
            <Link href="/new-jersey-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">New Jersey (6.625%)</Link>
            <span>•</span>
            <Link href="/virginia-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Virginia (5.3%)</Link>
            <span>•</span>
            <Link href="/colorado-reverse-sales-tax-calculator" className="hover:text-blue-600 hover:underline">Colorado (2.9%)</Link>
            <span>•</span>
            <Link href="/states" className="text-blue-600 font-bold hover:underline">All 50 States Directory →</Link>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-normal">
          <p className="m-0 text-slate-500 text-center md:text-left">
            © {new Date().getFullYear()} ReverseTaxCalculator.pro. Calculations are estimates for informational purposes only. Users should verify applicable tax rates and requirements with official state and local revenue authorities.
          </p>
          <div className="flex items-center gap-4 text-xs shrink-0">
            <Link href="/sitemap.xml" className="text-slate-500 hover:text-slate-900 transition-colors">
              Sitemap
            </Link>
            <Link href="/disclaimer" className="text-slate-500 hover:text-slate-900 transition-colors">
              Disclaimer
            </Link>
            <Link href="/privacy-policy" className="text-slate-500 hover:text-slate-900 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-slate-500 hover:text-slate-900 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
