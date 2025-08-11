"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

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
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"

export const description = "A stacked bar chart with a legend"


const chartConfig = {
    target: {
        label: "target",
        color: "var(--chart-1)",
    },
    actual: {
        label: "actual",
        color: "var(--chart-2)",
    },
} satisfies ChartConfig

export function ChartBarStacked({ data = [],title }: any) {
    const chartData = [
        { month: "4", target: data.target[4], actual: data.actual[4] },
        { month: "5", target: data.target[5], actual: data.actual[5] },
        { month: "6", target: data.target[6], actual: data.actual[6] },
        { month: "7", target: data.target[7], actual: data.actual[7] },
        { month: "8", target: data.target[8], actual: data.actual[8] },
        { month: "9", target: data.target[9], actual: data.actual[9] },
        { month: "10", target: data.target[10], actual: data.actual[10] },
        { month: "11", target: data.target[11], actual: data.actual[11] },
        { month: "12", target: data.target[12], actual: data.actual[12] },
        { month: "1", target: data.target[1], actual: data.actual[1] },
        { month: "2", target: data.target[2], actual: data.actual[2] },
        { month: "3", target: data.target[3], actual: data.actual[3] },
    ]
    // console.log(data)
    return (
        <Card className=" w-full px-16">
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                {/* <CardDescription>January - June 2024</CardDescription> */}
            </CardHeader>
            <CardContent >
                <ChartContainer config={chartConfig}>
                    <BarChart accessibilityLayer data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            tickMargin={0}
                            axisLine={false}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Bar
                            dataKey="target"
                            stackId="a"
                            fill="var(--color-target)"
                            radius={[0, 0, 4, 4]}
                        />
                        <Bar
                            dataKey="actual"
                            stackId="a"
                            fill="var(--color-actual)"
                            radius={[4, 4, 0, 0]}
                        />
                    </BarChart>
                </ChartContainer>
            </CardContent>

        </Card>
    )
}
