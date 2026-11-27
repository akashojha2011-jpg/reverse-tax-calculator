'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, MapPin, Percent, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { StateTaxData } from '@/data/us-tax-rates'
import { StateMapIcon } from '@/components/StateMapIcon'

interface StatesHubClientProps {
  states: StateTaxData[]
}

const REGIONS_MAP: Record<string, string[]> = {
  Northeast: [
    'connecticut', 'maine', 'massachusetts', 'new-hampshire',
    'new-jersey', 'new-york', 'pennsylvania', 'rhode-island', 'vermont'
  ],
  Midwest: [
    'illinois', 'indiana', 'iowa', 'kansas', 'michigan',
    'minnesota', 'missouri', 'nebraska', 'north-dakota', 'ohio',
    'south-dakota', 'wisconsin'
  ],
  South: [
    'alabama', 'arkansas', 'delaware', 'district-of-columbia', 'florida',
    'georgia', 'kentucky', 'louisiana', 'maryland', 'mississippi',
    'north-carolina', 'oklahoma', 'south-carolina', 'tennessee', 'texas',
    'virginia', 'west-virginia'
  ],
  West: [
    'alaska', 'arizona', 'california', 'colorado', 'hawaii',
    'idaho', 'montana', 'nevada', 'new-mexico', 'oregon',
    'utah', 'washington', 'wyoming'
  ],
}

export function StatesHubClient({ states }: StatesHubClientProps) {
  const [search, setSearch] = useState('')
  const [selectedRegion, setSelectedRegion] = useState<string>('All')

  const filteredStates = useMemo(() => {
    return states.filter((st) => {
      const matchesSearch =
        search.trim() === '' ||
        st.name.toLowerCase().includes(search.toLowerCase()) ||
        st.abbr.toLowerCase().includes(search.toLowerCase()) ||
        st.slug.toLowerCase().includes(search.toLowerCase())

      const matchesRegion =
        selectedRegion === 'All' ||
        (REGIONS_MAP[selectedRegion] && REGIONS_MAP[selectedRegion].includes(st.slug))

      return matchesSearch && matchesRegion
    })
  }, [states, search, selectedRegion])

  return (
    <div className="space-y-6">
      {/* Search and Filter Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by state name or postal abbreviation (e.g. California, TX, NY)..."
              className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm font-medium rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>

          {/* Region Tabs */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl shrink-0 overflow-x-auto">
            {['All', 'Northeast', 'Midwest', 'South', 'West'].map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setSelectedRegion(reg)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  selectedRegion === reg
                    ? 'bg-white text-blue-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <span>
            Showing <strong>{filteredStates.length}</strong> of {states.length} US jurisdictions
          </span>
          {search && (
            <button
              onClick={() => setSearch('')}
              className="text-blue-600 hover:underline cursor-pointer"
            >
              Clear search
            </button>
          )}
        </div>
      </div>

      {/* Grid of State Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {filteredStates.map((st) => (
          <Link
            key={st.slug}
            href={`/${st.slug}-reverse-sales-tax-calculator`}
            className="group block p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-600 hover:shadow-md transition-all relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/60 flex items-center justify-center font-black text-sm text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {st.abbr}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {st.name}
                  </h3>
                  <div className="text-xs text-slate-500">
                    {st.baseRate === 0 ? '0.00% State Tax' : `${st.baseRate}% Base Rate`}
                  </div>
                </div>
              </div>

              <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg tabular-nums">
                {st.baseRate === 0 ? 'NOMAD' : `${st.baseRate}%`}
              </span>
            </div>

            {/* Jurisdictions snippet */}
            <div className="text-xs text-slate-600 space-y-1 mb-3 pt-2 border-t border-slate-100">
              <div className="flex justify-between">
                <span className="text-slate-500">Max Combined:</span>
                <span className="font-semibold text-slate-800 tabular-nums">
                  {st.maxCombinedRate ? `${st.maxCombinedRate}%` : `${st.baseRate}%`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Groceries:</span>
                <span className="font-medium text-slate-700 truncate max-w-[150px]">
                  {st.rules.groceries.split(';')[0].split('(')[0]}
                </span>
              </div>
            </div>

            {/* Action pill */}
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
              <span>Open {st.name} Calculator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        ))}
      </div>

      {filteredStates.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-slate-700 font-semibold text-sm">
            No state matching &quot;{search}&quot; was found.
          </p>
          <button
            onClick={() => {
              setSearch('')
              setSelectedRegion('All')
            }}
            className="text-xs text-blue-600 font-medium hover:underline cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      )}
    </div>
  )
}
