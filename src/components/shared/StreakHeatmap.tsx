import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { formatRelativeDay } from '@/utils/date'

interface StreakHeatmapProps {
  data: { date: string; count: number }[]
}

function bucketColor(count: number): string {
  if (count <= 0) return 'bg-muted'
  if (count === 1) return 'bg-[#9ec5f4] dark:bg-[#3987e5]/70'
  if (count === 2) return 'bg-[#5598e7] dark:bg-[#3987e5]'
  if (count === 3) return 'bg-[#2a78d6] dark:bg-[#2a78d6]'
  return 'bg-[#184f95] dark:bg-[#184f95]'
}

export function StreakHeatmap({ data }: StreakHeatmapProps) {
  // Pad to a full column of 7 (weeks run Sun -> Sat) so grid-auto-flow: column lines up.
  const firstDay = data[0] ? new Date(`${data[0].date}T00:00:00`).getDay() : 0
  const padded = [...Array.from({ length: firstDay }, () => null), ...data]

  return (
    <div>
      <div className="grid grid-flow-col grid-rows-7 gap-1" style={{ gridAutoColumns: '11px' }}>
        {padded.map((day, i) =>
          day ? (
            <Tooltip key={day.date}>
              <TooltipTrigger asChild>
                <div
                  className={`size-[11px] rounded-[2px] ${bucketColor(day.count)}`}
                  aria-label={`${day.date}: ${day.count} session${day.count === 1 ? '' : 's'}`}
                />
              </TooltipTrigger>
              <TooltipContent>
                {day.count} session{day.count === 1 ? '' : 's'} · {formatRelativeDay(day.date)}
              </TooltipContent>
            </Tooltip>
          ) : (
            <div key={`pad-${i}`} className="size-[11px]" />
          ),
        )}
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((bucket) => (
          <span key={bucket} className={`size-[11px] rounded-[2px] ${bucketColor(bucket)}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}
