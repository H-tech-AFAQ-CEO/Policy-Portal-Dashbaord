"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { PolicyCard } from "@/components/policy-card"
import { PolicyFilters } from "@/components/policy-filters"
import { Skeleton } from "@/components/ui/skeleton"
import type { Policy } from "@/lib/types"

export default function PoliciesPage() {
  const [policies, setPolicies] = useState<Policy[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Filter states
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCountry, setSelectedCountry] = useState("all")
  const [selectedSubIndustry, setSelectedSubIndustry] = useState("all")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedRisk, setSelectedRisk] = useState("all")

  useEffect(() => {
    async function fetchPolicies() {
      try {
        const response = await fetch('/api/policies')
        if (!response.ok) {
          throw new Error('Failed to fetch policies')
        }
        const data = await response.json()
        setPolicies(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchPolicies()
  }, [])

  // Filter policies
  const filteredPolicies = policies.filter((policy) => {
    const matchesSearch = policy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         policy.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         policy.country.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCountry = selectedCountry === "all" || policy.country === selectedCountry
    const matchesSubIndustry = selectedSubIndustry === "all" || policy.subIndustry === selectedSubIndustry
    const matchesCategory = selectedCategory === "all" || policy.category === selectedCategory
    const matchesRisk = selectedRisk === "all" || policy.riskLevel === selectedRisk

    return matchesSearch && matchesCountry && matchesSubIndustry && matchesCategory && matchesRisk
  })

  const activeFilterCount = [selectedCountry, selectedSubIndustry, selectedCategory, selectedRisk]
    .filter(value => value !== "all").length + (searchQuery ? 1 : 0)

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCountry("all")
    setSelectedSubIndustry("all")
    setSelectedCategory("all")
    setSelectedRisk("all")
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <h2 className="text-lg font-semibold text-destructive">Error loading policies</h2>
            <p className="text-muted-foreground">{error}</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <DashboardHeader
        title="Policy Database"
        description="Browse and search through our comprehensive policy intelligence database"
      />

      <main className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <PolicyFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCountry={selectedCountry}
            onCountryChange={setSelectedCountry}
            selectedSubIndustry={selectedSubIndustry}
            onSubIndustryChange={setSelectedSubIndustry}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedRisk={selectedRisk}
            onRiskChange={setSelectedRisk}
            onClearFilters={clearFilters}
            activeFilterCount={activeFilterCount}
          />

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {loading ? "Loading policies..." : `Showing ${filteredPolicies.length} of ${policies.length} policies`}
            </p>
          </div>

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-48 w-full" />
                </div>
              ))}
            </div>
          ) : filteredPolicies.length === 0 ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <h2 className="text-lg font-semibold">No policies found</h2>
                <p className="text-muted-foreground">
                  {policies.length === 0
                    ? "No policies are available at the moment."
                    : "Try adjusting your search or filters."}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPolicies.map((policy) => (
                <PolicyCard key={policy.id} policy={policy} />
              ))}
            </div>
          )}
        </div>
      </main>
    </DashboardLayout>
  )
}