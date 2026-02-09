"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { filterOptions } from "@/lib/data"
import { Search, X, SlidersHorizontal } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

interface PolicyFiltersProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  selectedCountry: string
  onCountryChange: (value: string) => void
  selectedSubIndustry: string
  onSubIndustryChange: (value: string) => void
  selectedCategory: string
  onCategoryChange: (value: string) => void
  selectedRisk: string
  onRiskChange: (value: string) => void
  onClearFilters: () => void
  activeFilterCount: number
}

export function PolicyFilters({
  searchQuery,
  onSearchChange,
  selectedCountry,
  onCountryChange,
  selectedSubIndustry,
  onSubIndustryChange,
  selectedCategory,
  onCategoryChange,
  selectedRisk,
  onRiskChange,
  onClearFilters,
  activeFilterCount,
}: PolicyFiltersProps) {
  const FilterSelects = () => (
    <>
      <Select value={selectedCountry} onValueChange={onCountryChange}>
        <SelectTrigger className="w-full lg:w-[180px]">
          <SelectValue placeholder="Country" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Countries</SelectItem>
          {filterOptions.countries.map((country) => (
            <SelectItem key={country} value={country}>
              {country}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={selectedSubIndustry} onValueChange={onSubIndustryChange}>
        <SelectTrigger className="w-full lg:w-[160px]">
          <SelectValue placeholder="Sub-Industry" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Industries</SelectItem>
          {filterOptions.subIndustries.map((industry) => (
            <SelectItem key={industry} value={industry}>
              {industry}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={selectedCategory} onValueChange={onCategoryChange}>
        <SelectTrigger className="w-full lg:w-[160px]">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {filterOptions.categories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={selectedRisk} onValueChange={onRiskChange}>
        <SelectTrigger className="w-full lg:w-[140px]">
          <SelectValue placeholder="Risk Level" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Risks</SelectItem>
          {filterOptions.riskLevels.map((risk) => (
            <SelectItem key={risk} value={risk}>
              {risk.charAt(0).toUpperCase() + risk.slice(1)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search policies..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="hidden lg:flex lg:items-center lg:gap-3">
          <FilterSelects />
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="lg:hidden gap-2 bg-transparent">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 text-xs">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <SheetHeader>
              <SheetTitle>Filter Policies</SheetTitle>
            </SheetHeader>
            <div className="mt-6 flex flex-col gap-4">
              <FilterSelects />
              {activeFilterCount > 0 && (
                <Button variant="ghost" onClick={onClearFilters} className="gap-2">
                  <X className="h-4 w-4" />
                  Clear all filters
                </Button>
              )}
            </div>
          </SheetContent>
        </Sheet>

        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="hidden lg:flex gap-2 text-muted-foreground"
          >
            <X className="h-4 w-4" />
            Clear filters
          </Button>
        )}
      </div>
    </div>
  )
}
