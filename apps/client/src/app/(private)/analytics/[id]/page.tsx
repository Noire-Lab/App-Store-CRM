"use client";
import { getClicksAnalytics } from "@/lib";
import { TimeRange } from "@crm/shared";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { format, subDays, eachDayOfInterval } from "date-fns";
import { ClicksTable } from "../components/ClicksTable";
import clsx from "clsx";
import { ru } from "date-fns/locale";

const formatRussianDate = (date: Date) => {
  return format(date, "dd MMM", { locale: ru });
};

export default function Page() {
  const [timeRange, setTimeRange] = useState<TimeRange>("last7days");
  const [timeRangeRequest, setTimeRangeRequest] =
    useState<TimeRange>("last7days");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["clicks", timeRangeRequest],
    queryFn: () =>
      getClicksAnalytics({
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

  if (isLoading) return null;
  if (isError)
    return <div className="flex flex-1 flex-col gap-4 p-4">Ошибка</div>;

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">

      <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="p-6 flex items-center gap-2 space-y-0 border-b py-5 flex-row">
          <div className="grid flex-1 gap-1 text-left">
            <h3 className="text-xl font-semibold leading-none tracking-tight">
              Клики
            </h3>
            <p className="text-sm text-muted-foreground">За сегодняший день</p>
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

        <ResponsiveContainer width="100%" height={400}>
          <LineChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <XAxis dataKey="name" tickMargin={10} tick={{ fontSize: 12 }} />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload || !payload.length) return null;

                const dayData = payload[0].payload;
                const { unique, percentage } = countUniqueClicks(
                  dayData.dayClicks || []
                );

                return (
                  <div className="p-3 bg-background border rounded-lg shadow-sm">
                    <p className="font-medium">{dayData.name}</p>
                    <p className="text-sm">
                      Уникальные клики: {dayData.unique_clicks}
                    </p>
                    <p className="text-sm">Всего кликов: {dayData.clicks}</p>
                    <p className="text-sm">Уникальность: {percentage}%</p>
                  </div>
                );
              }}
            />
            <Legend
              wrapperStyle={{
                fontSize: "14px",
                paddingTop: "10px",
              }}
            />
            <Line
              type="monotone"
              dataKey="unique_clicks"
              stroke="rgb(46,184,138)"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Уникальные клики"
            />
            <Line
              type="monotone"
              dataKey="clicks"
              stroke="rgb(38,98,217)"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Все клики"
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
