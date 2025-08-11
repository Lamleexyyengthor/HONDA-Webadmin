"use client"

import { TrendingUp } from "lucide-react"
import { LabelList, Pie, PieChart } from "recharts"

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

export const description = "A pie chart with a label list"

const chartData = [
  { browser: "chrome", visitors: 200000000, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 50000000, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 90000000, fill: "var(--color-firefox)" },
]

const chartConfig = {
  visitors: {
    label: "ມູນຄ່າ",
  },
  chrome: {
    label: "ຂາຍລົດ",
    color: "var(--chart-1)",
  },
  safari: {
    label: "ຂາຍອາໄຫຼ່",
    color: "var(--chart-2)",
  },
  firefox: {
    label: "ສ້ອມແປງ",
    color: "var(--chart-3)",
  }
} satisfies ChartConfig

export function ChartPieDonutActive() {
  return (
    <Card className="flex flex-col h-[450px]">
      <CardHeader className="items-center pb-0">
        <CardTitle>ຍອດຂາຍປະຈຳວັນທີ  {new Date().getDate()}/{new Date().getMonth()}/ {new Date().getFullYear()}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="[&_.recharts-text]:fill-background mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              content={<ChartTooltipContent nameKey="visitors" hideLabel />}
            />
            <Pie data={chartData} dataKey="visitors">
              <LabelList
                dataKey="browser"
                className="fill-background"
                stroke="none"
                fontSize={12}
                formatter={(value: keyof typeof chartConfig) =>
                  chartConfig[value]?.label
                }
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className=" px-5 w-full">
        <div className="w-full py-2 flex justify-between text-sm bg-gray-100 rounded-lg">
          <div className="w-full">
            <p className="text-sm text-center">ເປົ້າໝາຍ</p>
            <p className=" text-lg  text-center font-bold">50,000,000</p>
            <p  className="text-sm text-center">ກີບ</p>

          </div>
          <div className="w-full">
            <p className="text-sm text-center">ລາຍໄດ້ໂຕຈິງ</p>
            <p className=" text-lg  text-center font-bold text-green-500">340,000,000 </p>
            <p  className="text-sm text-center">ກີບ</p>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
