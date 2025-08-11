"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

export const description = "A bar chart with a label"

const chartData = [
  { month: "4", desktop: 70 },
  { month: "5", desktop: 80 },
  { month: "6", desktop: 20 },
  { month: "7", desktop: 209 },
  { month: "8", desktop: 0 },
  { month: "9", desktop: 80 },
  { month: "10", desktop: 214 },
  { month: "1", desktop: 100 },
  { month: "2", desktop: 150 },
  { month: "3", desktop: 110 },
  //   { month: "11", desktop: 300000000 },
  //   { month: "12", desktop: 200000000 },

]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function ChartBarLabel() {
  return (
    <Card className=" h-[450px]">
      <CardHeader>
        <CardTitle>ລາຍງານຍອດຂາຍປະຈຳປີ 2025</CardTitle>
        {/* <CardDescription>January - June 2024</CardDescription> */}
      </CardHeader>
      <CardContent className=" px-32">
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 15,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={8}>
              <LabelList
                position="top"
                offset={12}
                className="fill-foreground"
                fontSize={10}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          ແນວໂນ້ມລາຍຮັບເພີ່ມຂຶ້ນ 80.2% ໃນເດືອນນີ້ <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          ສະແດງຍອດລາຍຮັບທັງໝົດໃນ 10 ເດືອນທີ່ຜ່ານມາ
        </div>
      </CardFooter>
    </Card>
  )
}
