import { UpdateAppFormSchema } from '@crm/shared';
import React, { FC } from 'react';
import { Control } from 'react-hook-form';
import { z } from 'zod';

export const InstallsTab: FC<{
  control: Control<z.infer<typeof UpdateAppFormSchema>>;
}> = () => {
  return (
    <div
      className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
      id="radix-:red:-content-installs"
      data-state="active"
      data-orientation="horizontal"
      role="tabpanel"
      aria-labelledby="radix-:red:-trigger-installs"
    >
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="flex flex-col space-y-1.5 p-6">
          <h3 className="flex justify-between text-xl leading-none font-semibold tracking-tight">
            Инсталлы<span>0</span>
          </h3>
        </div>
        {/* <div className="p-6 pt-0">
          <div
            className="relative h-[calc(100dvh-400px)] overflow-hidden"
            dir="ltr"
          >
            <div className="h-full w-full overflow-scroll rounded-[inherit]">
              <div>
                <div
                  className="flex aspect-video justify-center text-xs [&amp;_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&amp;_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&amp;_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&amp;_.recharts-dot[stroke='#fff']]:stroke-transparent [&amp;_.recharts-layer]:outline-none [&amp;_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&amp;_.recharts-radial-bar-background-sector]:fill-muted [&amp;_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&amp;_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&amp;_.recharts-sector]:outline-none [&amp;_.recharts-sector[stroke='#fff']]:stroke-transparent [&amp;_.recharts-surface]:outline-none"
                  data-chart="chart-rg6"
                >
                  <div
                    className="recharts-responsive-container"
                    // style="width: 100%; height: 100%; min-width: 0px"
                  >
                    <div
                    // style="width: 100%; height: 150px"
                    // width="498"
                    // height="282"
                    >
                      <div
                        className="recharts-responsive-container"
                        // style="width: 100%; height: 100%; min-width: 0px"
                      >
                        <div
                          className="recharts-wrapper"
                          // style="
                          //   position: relative;
                          //   cursor: default;
                          //   width: 498px;
                          //   height: 150px;
                          // "
                        >
                          <svg
                            className="recharts-surface"
                            width="498"
                            height="150"
                            // style="width: 100%; height: 100%"
                            viewBox="0 0 498 150"
                          >
                            <title></title>
                            <desc></desc>
                            <defs>
                              <clipPath id="recharts13-clip">
                                <rect
                                  x="100"
                                  y="0"
                                  height="150"
                                  width="368"
                                ></rect>
                              </clipPath>
                            </defs>
                            <g className="recharts-cartesian-grid"></g>
                            <g className="recharts-layer recharts-cartesian-axis recharts-yAxis yAxis">
                              <g className="recharts-cartesian-axis-ticks">
                                <g className="recharts-layer recharts-cartesian-axis-tick">
                                  <text
                                    className="recharts-text recharts-cartesian-axis-tick-value"
                                    orientation="left"
                                    width="60"
                                    height="150"
                                    stroke="none"
                                    x="92"
                                    y="12.5"
                                    textAnchor="end"
                                    fill="#666"
                                  >
                                    <tspan x="92" dy="0.355em">
                                      США
                                    </tspan>
                                  </text>
                                </g>
                                <g className="recharts-layer recharts-cartesian-axis-tick">
                                  <text
                                    className="recharts-text recharts-cartesian-axis-tick-value"
                                    orientation="left"
                                    width="60"
                                    height="150"
                                    stroke="none"
                                    x="92"
                                    y="37.5"
                                    textAnchor="end"
                                    fill="#666"
                                  >
                                    <tspan x="92" dy="0.355em">
                                      Польша
                                    </tspan>
                                  </text>
                                </g>
                                <g className="recharts-layer recharts-cartesian-axis-tick">
                                  <text
                                    className="recharts-text recharts-cartesian-axis-tick-value"
                                    orientation="left"
                                    width="60"
                                    height="150"
                                    stroke="none"
                                    x="92"
                                    y="62.5"
                                    textAnchor="end"
                                    fill="#666"
                                  >
                                    <tspan x="92" dy="0.355em">
                                      Ирландия
                                    </tspan>
                                  </text>
                                </g>
                                <g className="recharts-layer recharts-cartesian-axis-tick">
                                  <text
                                    className="recharts-text recharts-cartesian-axis-tick-value"
                                    orientation="left"
                                    width="60"
                                    height="150"
                                    stroke="none"
                                    x="92"
                                    y="87.5"
                                    textAnchor="end"
                                    fill="#666"
                                  >
                                    <tspan x="92" dy="-0.14500000000000002em">
                                      Соединенное
                                    </tspan>
                                    <tspan x="92" dy="1em">
                                      Королевство
                                    </tspan>
                                  </text>
                                </g>
                                <g className="recharts-layer recharts-cartesian-axis-tick">
                                  <text
                                    className="recharts-text recharts-cartesian-axis-tick-value"
                                    orientation="left"
                                    width="60"
                                    height="150"
                                    stroke="none"
                                    x="92"
                                    y="112.5"
                                    textAnchor="end"
                                    fill="#666"
                                  >
                                    <tspan x="92" dy="0.355em">
                                      Монголия
                                    </tspan>
                                  </text>
                                </g>
                                <g className="recharts-layer recharts-cartesian-axis-tick">
                                  <text
                                    className="recharts-text recharts-cartesian-axis-tick-value"
                                    orientation="left"
                                    width="60"
                                    height="150"
                                    stroke="none"
                                    x="92"
                                    y="137.5"
                                    textAnchor="end"
                                    fill="#666"
                                  >
                                    <tspan x="92" dy="0.355em">
                                      Египет
                                    </tspan>
                                  </text>
                                </g>
                              </g>
                            </g>
                            <g className="recharts-layer recharts-bar">
                              <g className="recharts-layer recharts-bar-rectangles">
                                <g className="recharts-layer">
                                  <g className="recharts-layer recharts-bar-rectangle">
                                    <path
                                      className="recharts-rectangle"
                                      x="100"
                                      y="2.5"
                                      width="230"
                                      height="20"
                                      radius="4"
                                      fill="var(--color-installs)"
                                      d="M 100,6.5
                A 4,4,0,0,1,104,2.5
                L 326,2.5
                A 4,4,0,0,1,330,6.5
                L 330,18.5
                A 4,4,0,0,1,326,22.5
                L 104,22.5
                A 4,4,0,0,1,100,18.5 Z"
                                    ></path>
                                  </g>
                                  <g className="recharts-layer recharts-bar-rectangle">
                                    <path
                                      className="recharts-rectangle"
                                      x="100"
                                      y="27.5"
                                      width="92"
                                      height="20"
                                      radius="4"
                                      fill="var(--color-installs)"
                                      d="M 100,31.5
                A 4,4,0,0,1,104,27.5
                L 188,27.5
                A 4,4,0,0,1,192,31.5
                L 192,43.5
                A 4,4,0,0,1,188,47.5
                L 104,47.5
                A 4,4,0,0,1,100,43.5 Z"
                                    ></path>
                                  </g>
                                  <g className="recharts-layer recharts-bar-rectangle">
                                    <path
                                      className="recharts-rectangle"
                                      x="100"
                                      y="52.5"
                                      width="92"
                                      height="20"
                                      radius="4"
                                      fill="var(--color-installs)"
                                      d="M 100,56.5
                A 4,4,0,0,1,104,52.5
                L 188,52.5
                A 4,4,0,0,1,192,56.5
                L 192,68.5
                A 4,4,0,0,1,188,72.5
                L 104,72.5
                A 4,4,0,0,1,100,68.5 Z"
                                    ></path>
                                  </g>
                                  <g className="recharts-layer recharts-bar-rectangle">
                                    <path
                                      className="recharts-rectangle"
                                      x="100"
                                      y="77.5"
                                      width="46"
                                      height="20"
                                      radius="4"
                                      fill="var(--color-installs)"
                                      d="M 100,81.5
                A 4,4,0,0,1,104,77.5
                L 142,77.5
                A 4,4,0,0,1,146,81.5
                L 146,93.5
                A 4,4,0,0,1,142,97.5
                L 104,97.5
                A 4,4,0,0,1,100,93.5 Z"
                                    ></path>
                                  </g>
                                  <g className="recharts-layer recharts-bar-rectangle">
                                    <path
                                      className="recharts-rectangle"
                                      x="100"
                                      y="102.5"
                                      width="46"
                                      height="20"
                                      radius="4"
                                      fill="var(--color-installs)"
                                      d="M 100,106.5
                A 4,4,0,0,1,104,102.5
                L 142,102.5
                A 4,4,0,0,1,146,106.5
                L 146,118.5
                A 4,4,0,0,1,142,122.5
                L 104,122.5
                A 4,4,0,0,1,100,118.5 Z"
                                    ></path>
                                  </g>
                                  <g className="recharts-layer recharts-bar-rectangle">
                                    <path
                                      className="recharts-rectangle"
                                      x="100"
                                      y="127.5"
                                      width="46"
                                      height="20"
                                      radius="4"
                                      fill="var(--color-installs)"
                                      d="M 100,131.5
                A 4,4,0,0,1,104,127.5
                L 142,127.5
                A 4,4,0,0,1,146,131.5
                L 146,143.5
                A 4,4,0,0,1,142,147.5
                L 104,147.5
                A 4,4,0,0,1,100,143.5 Z"
                                    ></path>
                                  </g>
                                </g>
                              </g>
                              <g className="recharts-layer"></g>
                              <g className="recharts-layer recharts-label-list">
                                <text
                                  className="recharts-text fill-foreground"
                                  offset="8"
                                  width="230"
                                  height="20"
                                  fontSize="12"
                                  x="338"
                                  y="12.5"
                                  textAnchor="start"
                                  fill="#808080"
                                >
                                  <tspan x="338" dy="0.355em">
                                    5
                                  </tspan>
                                </text>
                                <text
                                  className="recharts-text fill-foreground"
                                  offset="8"
                                  width="92"
                                  height="20"
                                  fontSize="12"
                                  x="200"
                                  y="37.5"
                                  textAnchor="start"
                                  fill="#808080"
                                >
                                  <tspan x="200" dy="0.355em">
                                    2
                                  </tspan>
                                </text>
                                <text
                                  className="recharts-text fill-foreground"
                                  offset="8"
                                  width="92"
                                  height="20"
                                  fontSize="12"
                                  x="200"
                                  y="62.5"
                                  textAnchor="start"
                                  fill="#808080"
                                >
                                  <tspan x="200" dy="0.355em">
                                    2
                                  </tspan>
                                </text>
                                <text
                                  className="recharts-text fill-foreground"
                                  offset="8"
                                  width="46"
                                  height="20"
                                  fontSize="12"
                                  x="154"
                                  y="87.5"
                                  textAnchor="start"
                                  fill="#808080"
                                >
                                  <tspan x="154" dy="0.355em">
                                    1
                                  </tspan>
                                </text>
                                <text
                                  className="recharts-text fill-foreground"
                                  offset="8"
                                  width="46"
                                  height="20"
                                  fontSize="12"
                                  x="154"
                                  y="112.5"
                                  textAnchor="start"
                                  fill="#808080"
                                >
                                  <tspan x="154" dy="0.355em">
                                    1
                                  </tspan>
                                </text>
                                <text
                                  className="recharts-text fill-foreground"
                                  offset="8"
                                  width="46"
                                  height="20"
                                  fontSize="12"
                                  x="154"
                                  y="137.5"
                                  textAnchor="start"
                                  fill="#808080"
                                >
                                  <tspan x="154" dy="0.355em">
                                    1
                                  </tspan>
                                </text>
                              </g>
                            </g>
                          </svg>
                          <div
                            className="recharts-tooltip-wrapper recharts-tooltip-wrapper-right recharts-tooltip-wrapper-top"
                            // style="
                            //   visibility: hidden;
                            //   pointer-events: none;
                            //   position: absolute;
                            //   top: 0px;
                            //   left: 0px;
                            //   transform: translate(220px, 58.5px);
                            // "
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};
