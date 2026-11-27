import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbNav } from '@/components/BreadcrumbNav'
import { StatesHubClient } from '@/components/StatesHubClient'
import { US_TAX_RATES_ARRAY } from '@/data/us-tax-rates'
import {
  MapPin,
  ShieldCheck,
  Building2,
  Scale,
  Percent,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ArrowRight,
  BookOpen,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'US State Reverse Sales Tax Calculators Directory (All 50 States + DC)',
  description:
    'Comprehensive directory of reverse sales tax calculators for all 50 US states and Washington, DC. Remove sales tax from totals with verified 2026 state, county, and city rates.',
  alternates: {
    canonical: 'https://www.reversetaxcalculator.pro/states',
  },
  openGraph: {
    title: 'US State Reverse Sales Tax Calculators (All 50 States + DC)',
    description:
      'Extract pre-tax prices and sales tax paid backwards for all 50 US states and Washington, DC. Verified 2026 statutory rates and municipal surtaxes.',
    url: 'https://www.reversetaxcalculator.pro/states',
    type: 'website',
  },
}

export default function StatesDirectoryPage() {
  const states = US_TAX_RATES_ARRAY

  // CollectionPage and ItemList Schemas
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'US State Reverse Sales Tax Calculators Directory',
    url: 'https://www.reversetaxcalculator.pro/states',
    description:
      'Directory of reverse sales tax calculators for all 50 US States and Washington, DC for the 2026 tax year.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: states.map((st, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${st.name} Reverse Sales Tax Calculator`,
        url: `https://www.reversetaxcalculator.pro/${st.slug}-reverse-sales-tax-calculator`,
      })),
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Why does each US state need a dedicated reverse sales tax calculator?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'There is no federal sales tax in the United States. Sales taxes are governed independently by individual state statutes and local taxing districts. Base rates range from 0.00% (NOMAD states) up to 7.25% (California), with local municipal and county surcharges pushing combined rates past 11% in jurisdictions like Alabama, Arkansas, and Louisiana.',
        },
      },
      {
        '@type': 'Question',
        name: 'What are the NOMAD states with 0% sales tax?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The NOMAD states are New Hampshire, Oregon, Montana, Alaska, and Delaware. None of these five states impose a statewide retail sales tax, though Alaska permits local municipal borough taxes up to 7.85%, Montana allows resort community taxes up to 3%, and Delaware assesses a Gross Receipts Tax on business gross revenue.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the difference between origin-based and destination-based sourcing in reverse tax?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In destination-based states, sales tax is calculated based on where the buyer receives the product (the delivery address). In origin-based states (such as Texas for intrastate sales, Illinois, and Ohio), tax is assessed based on the seller location. Knowing which rate applies is critical to reversing sales tax accurately from an invoice.',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="space-y-8 max-w-6xl mx-auto">
        <BreadcrumbNav
          items={[{ name: 'State Calculators', url: '/states' }]}
        />

        {/* Page Header */}
        <header className="space-y-3 pb-6 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              All 50 States + Washington, DC
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Verified 2026 Department of Revenue Rates
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            US State Reverse Sales Tax Calculators Directory
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-4xl leading-relaxed">
            Select any US state below to calculate pre-tax net prices and sales tax paid backwards from tax-inclusive receipt or invoice totals. Every state calculator is pre-loaded with official 2026 state statutory rates, municipal surtaxes, and local exemption rules.
          </p>
        </header>

        {/* Quick Statutory Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-1.5 shadow-2xs">
            <div className="text-xs uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-blue-600" />
              Highest State Base
            </div>
            <div className="text-2xl font-black text-slate-900">7.25%</div>
            <p className="text-xs text-slate-600 m-0">
              California (6.00% state base + 1.25% mandatory local rate).
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-1.5 shadow-2xs">
            <div className="text-xs uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
              <Percent className="w-4 h-4 text-emerald-600" />
              Lowest Non-Zero Base
            </div>
            <div className="text-2xl font-black text-slate-900">2.90%</div>
            <p className="text-xs text-slate-600 m-0">
              Colorado levies the lowest state statutory sales tax in the nation.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-1.5 shadow-2xs">
            <div className="text-xs uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-purple-600" />
              Highest Combined Rate
            </div>
            <div className="text-2xl font-black text-slate-900">11.625%</div>
            <p className="text-xs text-slate-600 m-0">
              Arkansas, Louisiana, and Alabama top local combined rates.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-1.5 shadow-2xs">
            <div className="text-xs uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              NOMAD States (0%)
            </div>
            <div className="text-2xl font-black text-slate-900">5 States</div>
            <p className="text-xs text-slate-600 m-0">
              NH, OR, MT, AK, and DE levy no statewide retail sales tax.
            </p>
          </div>
        </div>

        {/* Interactive Directory Component (Client Side with Instant Search) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Select Your State Calculator
            </h2>
            <span className="text-xs text-slate-500 font-medium hidden sm:inline">
              Instant 1-Click Access
            </span>
          </div>

          <StatesHubClient states={states} />
        </section>

        {/* Full Comprehensive 51-State Reference Table */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-4 shadow-xs">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Complete 2026 US State Sales Tax Comparison Table
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Statutory base rate, maximum combined local rates, grocery tax treatment, and direct links to each reverse calculator:
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-700 border-b border-slate-200 text-xs uppercase tracking-wider">
                  <th className="py-3 px-3 sm:px-4 font-bold">State</th>
                  <th className="py-3 px-3 sm:px-4 font-bold">Base Rate</th>
                  <th className="py-3 px-3 sm:px-4 font-bold">Max Combined</th>
                  <th className="py-3 px-3 sm:px-4 font-bold">Grocery Status</th>
                  <th className="py-3 px-3 sm:px-4 font-bold text-right">Calculator Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {states.map((st) => (
                  <tr key={st.slug} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-2.5 px-3 sm:px-4 font-bold text-slate-900">
                      <Link
                        href={`/${st.slug}-reverse-sales-tax-calculator`}
                        className="text-blue-600 hover:underline flex items-center gap-1.5"
                      >
                        <span>{st.name}</span>
                        <span className="text-[10px] font-semibold text-slate-400">({st.abbr})</span>
                      </Link>
                    </td>
                    <td className="py-2.5 px-3 sm:px-4 font-semibold text-slate-800 tabular-nums">
                      {st.baseRate === 0 ? '0.00%' : `${st.baseRate}%`}
                    </td>
                    <td className="py-2.5 px-3 sm:px-4 font-semibold text-slate-800 tabular-nums">
                      {st.maxCombinedRate ? `${st.maxCombinedRate}%` : `${st.baseRate}%`}
                    </td>
                    <td className="py-2.5 px-3 sm:px-4 text-slate-600 text-xs">
                      {st.rules.groceries.split(';')[0].split('(')[0]}
                    </td>
                    <td className="py-2.5 px-3 sm:px-4 text-right">
                      <Link
                        href={`/${st.slug}-reverse-sales-tax-calculator`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition-colors text-xs font-semibold"
                      >
                        <span>Reverse Tax</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Educational Guide Section: Understanding US Sales Tax Variations */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs text-sm leading-relaxed text-slate-700">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Why State-Specific Reverse Sales Tax Calculations Matter
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Unlike nations with uniform national Value Added Tax (VAT) systems, the United States features a decentralized, multi-tiered indirect tax architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-base">
                1. Multi-Tiered Tax Pyramids (State, County, City, District)
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm m-0 leading-relaxed">
                A single retail purchase in cities like Chicago (10.25%), Los Angeles (9.50%), or Houston (8.25%) carries four distinct sales tax components: the state baseline, a county surcharge, a municipal tax, and special transit or water district assessments. If you apply only the state baseline when reversing sales tax from a receipt, your calculated net price will be overstated and your logged tax expense will fail tax audits.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-base">
                2. Origin vs. Destination Sourcing Rules
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm m-0 leading-relaxed">
                Most states use <strong>destination sourcing</strong> (tax rate based on where the customer receives goods). However, key commercial states like Texas, Illinois, and Ohio utilize <strong>origin sourcing</strong> for intrastate orders, meaning tax is assessed at the merchant physical store or warehouse location. Our state calculators allow users to customize local rates to reflect exact sourcing obligations.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-base">
                3. Groceries, Medicine & Apparel Exemption Nuances
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm m-0 leading-relaxed">
                While prescription medication is exempt in almost every state, grocery treatment ranges from fully exempt (e.g. Florida, California, Texas) to reduced rates (e.g. Illinois, Missouri) to fully taxable (e.g. Alabama, Mississippi). Furthermore, states like New York exempt clothing items under $110, while Pennsylvania and New Jersey exempt general apparel completely.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-base">
                4. The Danger of Simple Percentage Subtraction
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm m-0 leading-relaxed">
                Never deduct a state sales tax percentage directly from a gross total ($100 - 8% = $92 is wrong!). Sales tax is legally added to the smaller pre-tax subtotal. To reverse sales tax correctly, you must divide by <strong>1 + Tax Rate</strong> ($100 / 1.08 = $92.59). Our state-specific calculators perform this math automatically to the penny.
              </p>
            </div>
          </div>
        </section>

        {/* Directory FAQs */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">
              Frequently Asked Questions About US State Sales Tax
            </h2>
          </div>

          <div className="space-y-4 divide-y divide-slate-100 text-sm">
            <div className="pt-3 space-y-1">
              <div className="font-bold text-slate-900">
                Why does each US state need a dedicated reverse sales tax calculator?
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed m-0">
                There is no federal sales tax in the United States. Sales taxes are governed independently by individual state statutes and local taxing districts. Base rates range from 0.00% (NOMAD states) up to 7.25% (California), with local municipal and county surcharges pushing combined rates past 11% in jurisdictions like Alabama, Arkansas, and Louisiana.
              </p>
            </div>

            <div className="pt-3 space-y-1">
              <div className="font-bold text-slate-900">
                What are the NOMAD states with 0% sales tax?
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed m-0">
                The NOMAD states are New Hampshire, Oregon, Montana, Alaska, and Delaware. None of these five states impose a statewide retail sales tax, though Alaska permits local municipal borough taxes up to 7.85%, Montana allows resort community taxes up to 3%, and Delaware assesses a Gross Receipts Tax on business gross revenue.
              </p>
            </div>

            <div className="pt-3 space-y-1">
              <div className="font-bold text-slate-900">
                What is the difference between origin-based and destination-based sourcing in reverse tax?
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed m-0">
                In destination-based states, sales tax is calculated based on where the buyer receives the product (the delivery address). In origin-based states (such as Texas for intrastate sales, Illinois, and Ohio), tax is assessed based on the seller location. Knowing which rate applies is critical to reversing sales tax accurately from an invoice.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
