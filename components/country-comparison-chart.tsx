"use client"

import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import { countryMetrics } from "@/lib/data"

const chartData = countryMetrics.map((metric) => ({
  country: metric.countryCode,
  fullName: metric.country,
  openness: metric.opennessScore,
  burden: metric.regulatoryBurden,
  stability: metric.policyStability,
}))

export function CountryComparisonChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
          <XAxis
            dataKey="country"
            tickLine={false}
            axisLine={false}
            className="text-xs fill-muted-foreground"
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            className="text-xs fill-muted-foreground"
            domain={[0, 100]}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                const data = payload[0]?.payload
                return (
                  <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
                    <p className="font-medium text-foreground mb-2">{data?.fullName}</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-chart-1" />
                        <span className="text-muted-foreground">Openness:</span>
                        <span className="font-medium text-foreground">{data?.openness}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-chart-2" />
                        <span className="text-muted-foreground">Reg. Burden:</span>
                        <span className="font-medium text-foreground">{data?.burden}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-chart-3" />
                        <span className="text-muted-foreground">Stability:</span>
                        <span className="font-medium text-foreground">{data?.stability}%</span>
                      </div>
                    </div>
                  </div>
                )
              }
              return null
            }}
          />
          <Bar dataKey="openness" name="Openness" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="burden" name="Reg. Burden" fill="var(--color-chart-2)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="stability" name="Stability" fill="var(--color-chart-3)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded bg-chart-1" />
          <span className="text-muted-foreground">Market Openness</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded bg-chart-2" />
          <span className="text-muted-foreground">Regulatory Burden</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded bg-chart-3" />
          <span className="text-muted-foreground">Policy Stability</span>
        </div>
      </div>
    </div>
  )
}
