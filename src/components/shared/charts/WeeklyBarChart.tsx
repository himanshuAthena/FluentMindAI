import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

interface WeeklyBarChartProps {
  data: Record<string, string | number>[]
  dataKey: string
  xKey: string
  label: string
  color: string
  className?: string
}

export function WeeklyBarChart({
  data,
  dataKey,
  xKey,
  label,
  color,
  className,
}: WeeklyBarChartProps) {
  const config: ChartConfig = { [dataKey]: { label, color } }

  return (
    <ChartContainer config={config} className={className}>
      <BarChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey={xKey} tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
        <Bar dataKey={dataKey} fill={`var(--color-${dataKey})`} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  )
}
