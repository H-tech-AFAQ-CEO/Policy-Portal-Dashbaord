"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { policies } from "@/lib/data"

const riskCounts = {
  low: policies.filter((p) => p.riskLevel === "low").length,
  medium: policies.filter((p) => p.riskLevel === "medium").length,
  high: policies.filter((p) => p.riskLevel === "high").length,
  critical: policies.filter((p) => p.riskLevel === "critical").length,
}

const chartData = [
  { name: "Low Risk", value: riskCounts.low, color: "var(--color-chart-4)" },
  { name: "Medium Risk", value: riskCounts.medium, color: "var(--color-chart-3)" },
  { name: "High Risk", value: riskCounts.high, color: "var(--color-chart-5)" },
  { name: "Critical", value: riskCounts.critical, color: "var(--color-destructive)" },
].filter((item) => item.value > 0)

export function RiskDistributionChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0]
                return (
                  <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded"
                        style={{ backgroundColor: data.payload.color }}
                      />
                      <span className="font-medium text-foreground">{data.name}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {data.value} policies ({((Number(data.value) / policies.length) * 100).toFixed(0)}%)
                    </p>
                  </div>
                )
              }
              return null
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-2 flex flex-wrap justify-center gap-4 text-sm">
        {chartData.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="h-3 w-3 rounded" style={{ backgroundColor: item.color }} />
            <span className="text-muted-foreground">
              {item.name} ({item.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
