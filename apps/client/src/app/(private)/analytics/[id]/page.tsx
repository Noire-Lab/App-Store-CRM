"use client";
import { getClicksAnalytics } from "@/lib";
import { TimeRange } from "@crm/shared";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { format, subDays, eachDayOfInterval } from "date-fns";
import { ClicksTable } from "../components/ClicksTable";
import clsx from "clsx";
import { ru } from "date-fns/locale";
import { useParams } from "next/navigation";

const formatRussianDate = (date: Date) => {
  return format(date, "dd MMM", { locale: ru });
};

export default function Page() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [timeRange, setTimeRange] = useState<TimeRange>("last7days");
  const [timeRangeRequest, setTimeRangeRequest] =
    useState<TimeRange>("last7days");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["clicks", timeRangeRequest],
    queryFn: () =>
      getClicksAnalytics({
        id,
        dto: {
          timeRange: timeRangeRequest,
        },
      }),
    refetchOnWindowFocus: true,
  });
  const processChartData = () => {
    if (!data?.result) return [];
    const now = new Date();
    let startDate: Date;

    switch (timeRangeRequest) {
      case "today":
        startDate = new Date(now.setHours(0, 0, 0, 0));
        break;
      case "yesterday":
        startDate = subDays(now, 1);
        startDate.setHours(0, 0, 0, 0);
        break;
      case "last7days":
        startDate = subDays(now, 7);
        break;
      case "last30days":
      default:
        startDate = subDays(now, 30);
        break;
    }

    const dateRange = eachDayOfInterval({
      start: startDate,
      end: now,
    });

    const clicksByDay = data.result.reduce(
      (acc, click) => {
        const clickDate = new Date(click.createdAt);
        const dateKey = format(clickDate, "yyyy-MM-dd");

        if (!acc[dateKey]) {
          acc[dateKey] = {
            count: 0,
            uniqueIps: new Set(),
            clicks: [],
          };
        }
        acc[dateKey].count++;
        acc[dateKey].uniqueIps.add(click.ip);
        acc[dateKey].clicks.push(click);
        return acc;
      },
      {} as Record<
        string,
        { count: number; uniqueIps: Set<string>; clicks: any[] }
      >
    );

    return dateRange.map((date) => {
      const dateKey = format(date, "yyyy-MM-dd");
      const dayData = clicksByDay[dateKey] || {
        count: 0,
        uniqueIps: new Set(),
        clicks: [],
      };

      return {
        date: dateKey,
        name: formatRussianDate(date), // Используем русский формат
        clicks: dayData.count,
        unique_clicks: dayData.uniqueIps.size,
        dayClicks: dayData.clicks,
      };
    });
  };

  const countUniqueClicks = (clicks: any[]) => {
    if (!clicks || clicks.length === 0) return { unique: 0, percentage: 0 };

    const uniqueIPs = new Set(clicks.map((click) => click.ip));
    const uniqueCount = uniqueIPs.size;
    const totalCount = clicks.length;
    const percentage = Math.round((uniqueCount / totalCount) * 100);

    return {
      unique: uniqueCount,
      percentage: percentage || 0,
    };
  };

  const chartData = processChartData();
  const getText = (type: TimeRange) => {
    switch (type) {
      case "today":
        return "За сегодняший день";
      case "yesterday":
        return "За вчерашний день";
      case "last7days":
        return "За неделю";
      case "last30days":
        return "За месяц";
    }
  };

  if (isLoading) return null;
  if (isError)
    return <div className="flex flex-1 flex-col gap-4 p-4">Ошибка</div>;

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="flex gap-3 items-center justify-end">
        <div className="relative w-max">
          <select
            role="combobox"
            value={timeRange}
            onChange={(e) => {
              setTimeRange(e.target.value as TimeRange);
            }}
            className="flex cursor-pointer appearance-none h-10 items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&amp;>span]:line-clamp-1 min-w-[200px] w-fit ms-auto"
          >
            <option value={"today" as TimeRange}>Сегодня</option>
            <option value={"yesterday" as TimeRange}>Вчера</option>
            <option value={"last7days" as TimeRange}>7 дней</option>
            <option value={"last30days" as TimeRange}>30 дней</option>
          </select>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-chevrons-up-down pointer-events-none absolute top-1/2 right-[8px] size-4 shrink-0 -translate-y-1/2 opacity-50"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6"></path>
          </svg>
        </div>
        <button
          onClick={() => setTimeRangeRequest(timeRange)}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
        >
          Применить
        </button>
        <button
          onClick={() => setTimeRange("last7days")}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 w-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-x size-5 text-muted-foreground"
          >
            <path d="M18 6 6 18"></path>
            <path d="m6 6 12 12"></path>
          </svg>
        </button>
      </div>

      <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="p-6 flex items-center gap-2 space-y-0 border-b py-5 flex-row">
          <div className="grid flex-1 gap-1 text-left">
            <h3 className="text-xl font-semibold leading-none tracking-tight">
              Клики
            </h3>
            <p className="text-sm text-muted-foreground">
              {getText(timeRangeRequest)}
            </p>
          </div>
          <div className="grid">
            <span className="text-2xl font-medium text-right">
              {data?.result?.length || 0}
            </span>
            <span className="text-sm text-muted-foreground">
              {countUniqueClicks(data?.result || []).unique} уникальных (
              {countUniqueClicks(data?.result || []).percentage}%)
            </span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <XAxis dataKey="name" tickMargin={10} tick={{ fontSize: 12 }} />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload || !payload.length) return null;

                const dayData = payload[0].payload;

                return (
                  <div className="p-3 bg-background border rounded-lg shadow-sm">
                    <p className="font-medium text-sm">{dayData.name}</p>
                    <div className="text-sm flex items-center gap-1.5">
                      <div
                        className={clsx(
                          "h-2 w-2 shrink-0 rounded-[2px] bg-bg-green"
                        )}
                      />
                      <p className="flex justify-between gap-1">
                        <span>Уникальные</span>
                        <span>{dayData.unique_clicks}</span>
                      </p>
                    </div>

                    <div className="text-sm flex  items-center gap-1.5">
                      <div
                        className={clsx(
                          "h-2 w-2 shrink-0 rounded-[2px] bg-bg-blue"
                        )}
                      />
                      <p className="flex justify-between gap-1 w-full">
                        <span>Клики</span> <span>{dayData.clicks}</span>
                      </p>
                    </div>
                  </div>
                );
              }}
            />

            <Legend
              content={({ payload }) => (
                <div className="text-sm text-center flex gap-4 justify-center pt-0.75">
                  {payload?.map((entry, index) => (
                    <div
                      key={index}
                      className="text-sm flex items-center gap-1.5"
                    >
                      <div
                        className={clsx(
                          "h-2 w-2 shrink-0 rounded-[2px]",
                          index === 1 && "bg-bg-blue",
                          index === 0 && "bg-bg-green"
                        )}
                      />
                      <p className="flex justify-between gap-1 w-full">
                        <span>{entry.value}</span>
                      </p>
                    </div>
                  ))}
                </div>
              )}
            />
            <Line
              type="monotone"
              dataKey="unique_clicks"
              stroke="var(--color-bg-green)"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Уникальные клики"
            />
            <Line
              type="monotone"
              dataKey="clicks"
              stroke="var(--color-bg-blue)"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Клики"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {data?.result && (
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm ">
          <div className="flex flex-col space-y-1.5 p-6">
            <h3 className="text-xl leading-none font-semibold tracking-tight">
              Последние Клики
            </h3>
          </div>
          <div className="space-y-2 p-6 pt-0">
            <ClicksTable clicks={data?.result!} />
          </div>
        </div>
      )}
    </div>
  );
}
