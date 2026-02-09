"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Search, MoreHorizontal, Plus, Edit, Trash2, Save, X } from "lucide-react"
import { filterOptions } from "@/lib/data"

interface Policy {
  id: string
  title: string
  country: string
  countryCode: string
  sector: string
  subIndustry: string
  category: string
  status: string
  riskLevel: string
  effectiveDate: string
  lastUpdated: string
  summary: string
  fullText: string
  stakeholders: string[]
  implications: string[]
  tags: string[]
}

export default function AdminPage() {
  const [policies, setPolicies] = useState<Policy[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingPolicy, setEditingPolicy] = useState<Policy | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    country: "",
    countryCode: "",
    sector: "",
    subIndustry: "",
    category: "",
    status: "draft",
    riskLevel: "medium",
    effectiveDate: "",
    summary: "",
    fullText: "",
    stakeholders: [] as string[],
    implications: [] as string[],
    tags: [] as string[]
  })

  useEffect(() => {
    fetchPolicies()
  }, [])

  const fetchPolicies = async () => {
    try {
      const response = await fetch('/api/policies')
      const data = await response.json()
      setPolicies(data)
    } catch (error) {
      console.error('Failed to fetch policies:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePolicy = async () => {
    try {
      const response = await fetch('/api/policies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (response.ok) {
        await fetchPolicies()
        setIsCreateDialogOpen(false)
        resetForm()
      }
    } catch (error) {
      console.error('Failed to create policy:', error)
    }
  }

  const handleEditPolicy = (policy: Policy) => {
    setEditingPolicy(policy)
    setFormData({
      title: policy.title,
      country: policy.country,
      countryCode: policy.countryCode,
      sector: policy.sector,
      subIndustry: policy.subIndustry,
      category: policy.category,
      status: policy.status,
      riskLevel: policy.riskLevel,
      effectiveDate: policy.effectiveDate,
      summary: policy.summary,
      fullText: policy.fullText,
      stakeholders: policy.stakeholders,
      implications: policy.implications,
      tags: policy.tags
    })
  }

  const handleUpdatePolicy = async () => {
    if (!editingPolicy) return
    try {
      const response = await fetch(`/api/policies/${editingPolicy.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (response.ok) {
        await fetchPolicies()
        setEditingPolicy(null)
        resetForm()
      }
    } catch (error) {
      console.error('Failed to update policy:', error)
    }
  }

  const handleDeletePolicy = async (id: string) => {
    if (!confirm('Are you sure you want to delete this policy?')) return
    try {
      const response = await fetch(`/api/policies/${id}`, {
        method: 'DELETE'
      })
      if (response.ok) {
        await fetchPolicies()
      }
    } catch (error) {
      console.error('Failed to delete policy:', error)
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      country: "",
      countryCode: "",
      sector: "",
      subIndustry: "",
      category: "",
      status: "draft",
      riskLevel: "medium",
      effectiveDate: "",
      summary: "",
      fullText: "",
      stakeholders: [],
      implications: [],
      tags: []
    })
  }

  const openCreateDialog = () => {
    resetForm()
    setIsCreateDialogOpen(true)
  }

  const PolicyForm = ({
    formData,
    setFormData,
    onSubmit,
    onCancel,
    submitLabel
  }: {
    formData: any,
    setFormData: (data: any) => void,
    onSubmit: () => void,
    onCancel: () => void,
    submitLabel: string
  }) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Policy title"
          />
        </div>
        <div>
          <Label htmlFor="country">Country</Label>
          <Select value={formData.country} onValueChange={(value) => setFormData({ ...formData, country: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.countries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="sector">Sector</Label>
          <Select value={formData.sector} onValueChange={(value) => setFormData({ ...formData, sector: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select sector" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.sectors.map((sector) => (
                <SelectItem key={sector} value={sector}>
                  {sector}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="subIndustry">Sub-Industry</Label>
          <Select value={formData.subIndustry} onValueChange={(value) => setFormData({ ...formData, subIndustry: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select sub-industry" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.subIndustries.map((industry) => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="category">Category</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="status">Status</Label>
          <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.statuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="riskLevel">Risk Level</Label>
          <Select value={formData.riskLevel} onValueChange={(value) => setFormData({ ...formData, riskLevel: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.riskLevels.map((risk) => (
                <SelectItem key={risk} value={risk}>
                  {risk.charAt(0).toUpperCase() + risk.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="effectiveDate">Effective Date</Label>
        <Input
          id="effectiveDate"
          type="date"
          value={formData.effectiveDate}
          onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })}
        />
      </div>

      <div>
        <Label htmlFor="summary">Summary</Label>
        <Textarea
          id="summary"
          value={formData.summary}
          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
          placeholder="Brief summary of the policy"
          rows={3}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>
          <X className="mr-2 h-4 w-4" />
          Cancel
        </Button>
        <Button onClick={onSubmit}>
          <Save className="mr-2 h-4 w-4" />
          {submitLabel}
        </Button>
      </div>
    </div>
  )

  const filteredPolicies = policies.filter(policy =>
    policy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    policy.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
    policy.sector.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getRiskBadgeVariant = (riskLevel: string) => {
    switch (riskLevel.toLowerCase()) {
      case 'high':
      case 'critical':
        return 'destructive'
      case 'medium':
        return 'secondary'
      default:
        return 'default'
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'default'
      case 'pending':
        return 'secondary'
      case 'inactive':
        return 'outline'
      default:
        return 'default'
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <DashboardHeader title="Policy Administration" description="Manage policies in the database" />
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading policies...</div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <DashboardHeader title="Policy Administration" description="Manage policies in the database" />

      <main className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Actions Bar */}
          <div className="flex items-center justify-between">
            <div className="relative w-72">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search policies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2" onClick={openCreateDialog}>
                  <Plus className="h-4 w-4" />
                  Add New Policy
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Policy</DialogTitle>
                </DialogHeader>
                <PolicyForm
                  formData={formData}
                  setFormData={setFormData}
                  onSubmit={handleCreatePolicy}
                  onCancel={() => setIsCreateDialogOpen(false)}
                  submitLabel="Create Policy"
                />
              </DialogContent>
            </Dialog>

            <Dialog open={!!editingPolicy} onOpenChange={(open) => !open && setEditingPolicy(null)}>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Edit Policy</DialogTitle>
                </DialogHeader>
                <PolicyForm
                  formData={formData}
                  setFormData={setFormData}
                  onSubmit={handleUpdatePolicy}
                  onCancel={() => setEditingPolicy(null)}
                  submitLabel="Update Policy"
                />
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Policies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{policies.length}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Policies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {policies.filter(p => p.status.toLowerCase() === 'active').length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  High Risk
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {policies.filter(p => p.riskLevel.toLowerCase() === 'high' || p.riskLevel.toLowerCase() === 'critical').length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Pending Review
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">
                  {policies.filter(p => p.status.toLowerCase() === 'pending').length}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Policies Table */}
          <Card>
            <CardHeader>
              <CardTitle>Policies</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Sector</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPolicies.map((policy) => (
                    <TableRow key={policy.id}>
                      <TableCell className="font-medium">{policy.title}</TableCell>
                      <TableCell>{policy.country}</TableCell>
                      <TableCell>{policy.sector}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(policy.status)}>
                          {policy.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getRiskBadgeVariant(policy.riskLevel)}>
                          {policy.riskLevel}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(policy.lastUpdated).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEditPolicy(policy)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => handleDeletePolicy(policy.id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {filteredPolicies.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No policies found matching your search.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </DashboardLayout>
  )
}