"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useTranslation } from "react-i18next"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
export const description = "An interactive bar chart"

const chartData = [
  { date: "2024-07-01", desktop: Math.floor(Math.random() * 500), mobile: 150 },
  { date: "2024-07-02", desktop: Math.floor(Math.random() * 500), mobile: 180 },
  { date: "2024-07-03", desktop: Math.floor(Math.random() * 500), mobile: 120 },
  { date: "2024-07-04", desktop: Math.floor(Math.random() * 500), mobile: 260 },
  { date: "2024-07-05", desktop: Math.floor(Math.random() * 500), mobile: 290 },
  { date: "2024-07-06", desktop: Math.floor(Math.random() * 500), mobile: 340 },
  { date: "2024-07-07", desktop: Math.floor(Math.random() * 500), mobile: 180 },
  { date: "2024-07-08", desktop: Math.floor(Math.random() * 500), mobile: 320 },
  { date: "2024-07-09", desktop: Math.floor(Math.random() * 500), mobile: 110 },
  { date: "2024-07-10", desktop: Math.floor(Math.random() * 500), mobile: 190 },
  { date: "2024-07-11", desktop: Math.floor(Math.random() * 500), mobile: 350 },
  { date: "2024-07-12", desktop: Math.floor(Math.random() * 500), mobile: 210 },
  { date: "2024-07-13", desktop: Math.floor(Math.random() * 500), mobile: 380 },
  { date: "2024-07-14", desktop: Math.floor(Math.random() * 500), mobile: 220 },
  { date: "2024-07-15", desktop: Math.floor(Math.random() * 500), mobile: 170 },
  { date: "2024-07-16", desktop: Math.floor(Math.random() * 500), mobile: 190 },
  { date: "2024-07-17", desktop: Math.floor(Math.random() * 500), mobile: 360 },
  { date: "2024-07-18", desktop: Math.floor(Math.random() * 500), mobile: 410 },
  { date: "2024-07-19", desktop: Math.floor(Math.random() * 500), mobile: 180 },
  { date: "2024-07-20", desktop: Math.floor(Math.random() * 500), mobile: 150 },
  { date: "2024-07-21", desktop: Math.floor(Math.random() * 500), mobile: 200 },
  { date: "2024-07-22", desktop: Math.floor(Math.random() * 500), mobile: 170 },
  { date: "2024-07-23", desktop: Math.floor(Math.random() * 500), mobile: 230 },
  { date: "2024-07-24", desktop: Math.floor(Math.random() * 500), mobile: 290 },
  { date: "2024-07-25", desktop: Math.floor(Math.random() * 500), mobile: 250 },
  { date: "2024-07-26", desktop: Math.floor(Math.random() * 500), mobile: 130 },
  { date: "2024-07-27", desktop: Math.floor(Math.random() * 500), mobile: 420 },
  { date: "2024-07-28", desktop: Math.floor(Math.random() * 500), mobile: 180 },
  { date: "2024-07-29", desktop: Math.floor(Math.random() * 500), mobile: 240 },
  { date: "2024-07-30", desktop: Math.floor(Math.random() * 500), mobile: 380 },
]

const chartConfig = {
  views: {
    label: "Page Views",
  },
  desktop: {
    label: "Desktop",
    color: "var(--chart-2)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-1)",
  },
}

export default function Chart2 (){
  const { t } = useTranslation()
  const [activeChart, setActiveChart] =
    React.useState("desktop")
  const total = React.useMemo(
    () => ({
      desktop: chartData.reduce((acc, curr) => acc + curr.desktop, 0),
      mobile: chartData.reduce((acc, curr) => acc + curr.mobile, 0),
    }),
    []
  )

  return (
    <Card className="py-0">
      <CardHeader className="flex flex-col items-stretch border-b !p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:!py-0">
          <CardTitle className=" py-5 flex justify-end">
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="07/2025" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel value="7" >07/2025</SelectLabel>
                  <SelectItem value="7">07/2025</SelectItem>
                  <SelectItem value="6">06/2025</SelectItem>
                  <SelectItem value="5">05/2025</SelectItem>
                  <SelectItem value="4">04/2025</SelectItem>
                  <SelectItem value="3">03/2025</SelectItem>
                  <SelectItem value="2">02/2025</SelectItem>
                  <SelectItem value="1">01/2025</SelectItem>

                </SelectGroup>
              </SelectContent>
            </Select>
          </CardTitle>
          <CardDescription>
            {/* Showing total visitors for the last 3 months */}
          </CardDescription>
        </div>
        <div className="flex">
          {/* {["desktop", "mobile"].map((key) => {
            const chart = key
            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className="data-[active=true]:bg-muted/50 relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-8 sm:py-6"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-muted-foreground text-xs">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg leading-none font-bold sm:text-3xl">
                  {total[key].toLocaleString()}
                </span>
              </button>
            )
          })} */}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="views"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  }}
                />
              }
            />
            <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
