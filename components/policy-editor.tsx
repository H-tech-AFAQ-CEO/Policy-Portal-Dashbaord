"use client"

import React from "react"

import { useState } from "react"
import type { Policy } from "@/lib/types"
import { filterOptions } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { X, Plus } from "lucide-react"

interface PolicyEditorProps {
  policy?: Policy | null
  onSave: () => void
  onCancel: () => void
}

export function PolicyEditor({ policy, onSave, onCancel }: PolicyEditorProps) {
  const [formData, setFormData] = useState({
    title: policy?.title || "",
    country: policy?.country || "",
    sector: policy?.sector || "Healthcare",
    subIndustry: policy?.subIndustry || "",
    category: policy?.category || "",
    status: policy?.status || "draft",
    riskLevel: policy?.riskLevel || "medium",
    effectiveDate: policy?.effectiveDate || "",
    summary: policy?.summary || "",
    fullText: policy?.fullText || "",
    stakeholders: policy?.stakeholders || [],
    implications: policy?.implications || [],
    tags: policy?.tags || [],
  })

  const [newStakeholder, setNewStakeholder] = useState("")
  const [newImplication, setNewImplication] = useState("")
  const [newTag, setNewTag] = useState("")

  const handleAddStakeholder = () => {
    if (newStakeholder.trim()) {
      setFormData((prev) => ({
        ...prev,
        stakeholders: [...prev.stakeholders, newStakeholder.trim()],
      }))
      setNewStakeholder("")
    }
  }

  const handleRemoveStakeholder = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      stakeholders: prev.stakeholders.filter((_, i) => i !== index),
    }))
  }

  const handleAddImplication = () => {
    if (newImplication.trim()) {
      setFormData((prev) => ({
        ...prev,
        implications: [...prev.implications, newImplication.trim()],
      }))
      setNewImplication("")
    }
  }

  const handleRemoveImplication = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      implications: prev.implications.filter((_, i) => i !== index),
    }))
  }

  const handleAddTag = () => {
    if (newTag.trim()) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag.trim().toLowerCase()],
      }))
      setNewTag("")
    }
  }

  const handleRemoveTag = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to the database
    console.log("Saving policy:", formData)
    onSave()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Policy Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
            placeholder="Enter policy title"
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="country">Country/Region *</Label>
            <Select
              value={formData.country}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, country: value }))}
            >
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

          <div className="space-y-2">
            <Label htmlFor="subIndustry">Sub-Industry *</Label>
            <Select
              value={formData.subIndustry}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, subIndustry: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select industry" />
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

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
            >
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

          <div className="space-y-2">
            <Label htmlFor="effectiveDate">Effective Date</Label>
            <Input
              id="effectiveDate"
              type="date"
              value={formData.effectiveDate}
              onChange={(e) => setFormData((prev) => ({ ...prev, effectiveDate: e.target.value }))}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value: Policy["status"]) =>
                setFormData((prev) => ({ ...prev, status: value }))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="pending">Pending Review</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="riskLevel">Risk Level</Label>
            <Select
              value={formData.riskLevel}
              onValueChange={(value: Policy["riskLevel"]) =>
                setFormData((prev) => ({ ...prev, riskLevel: value }))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select risk level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Separator />

      {/* Content */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="summary">Summary *</Label>
          <Textarea
            id="summary"
            value={formData.summary}
            onChange={(e) => setFormData((prev) => ({ ...prev, summary: e.target.value }))}
            placeholder="Brief summary of the policy"
            rows={3}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="fullText">Full Policy Text</Label>
          <Textarea
            id="fullText"
            value={formData.fullText}
            onChange={(e) => setFormData((prev) => ({ ...prev, fullText: e.target.value }))}
            placeholder="Full policy text or detailed description"
            rows={6}
          />
        </div>
      </div>

      <Separator />

      {/* Stakeholders */}
      <div className="space-y-3">
        <Label>Key Stakeholders</Label>
        <div className="flex gap-2">
          <Input
            value={newStakeholder}
            onChange={(e) => setNewStakeholder(e.target.value)}
            placeholder="Add stakeholder"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                handleAddStakeholder()
              }
            }}
          />
          <Button type="button" variant="outline" onClick={handleAddStakeholder}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        {formData.stakeholders.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {formData.stakeholders.map((stakeholder, index) => (
              <Badge key={index} variant="secondary" className="gap-1">
                {stakeholder}
                <button
                  type="button"
                  onClick={() => handleRemoveStakeholder(index)}
                  className="ml-1 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Implications */}
      <div className="space-y-3">
        <Label>Key Implications</Label>
        <div className="flex gap-2">
          <Input
            value={newImplication}
            onChange={(e) => setNewImplication(e.target.value)}
            placeholder="Add implication"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                handleAddImplication()
              }
            }}
          />
          <Button type="button" variant="outline" onClick={handleAddImplication}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        {formData.implications.length > 0 && (
          <ul className="space-y-2">
            {formData.implications.map((implication, index) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <span className="flex-1 text-muted-foreground">{implication}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveImplication(index)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Tags */}
      <div className="space-y-3">
        <Label>Tags</Label>
        <div className="flex gap-2">
          <Input
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            placeholder="Add tag"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                handleAddTag()
              }
            }}
          />
          <Button type="button" variant="outline" onClick={handleAddTag}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        {formData.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {formData.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="gap-1">
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(index)}
                  className="ml-1 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      <Separator />

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {policy ? "Save Changes" : "Create Policy"}
        </Button>
      </div>
    </form>
  )
}
