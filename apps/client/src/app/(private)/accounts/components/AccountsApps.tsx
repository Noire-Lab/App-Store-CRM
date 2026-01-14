import { getApps } from "@/lib";
import { useQuery } from "@tanstack/react-query";
import { Fragment, useMemo } from "react";
import { AppItem } from "./AppItem";
import { AppLinkedItem } from "./AppLinkedItem";

export const AccountsApps = () => {
  const { data } = useQuery({
    queryKey: ["apps-not-linked"],
    queryFn: () => getApps(),
  });
  const zeroLength = useMemo(
    () => Boolean(data?.result && data.result.length > 0),
    [data?.result]
  );

  return (
    <Fragment>
      <div className="max-lg:hidden col-span-2 flex flex-col">
        <div className="relative max-h-[calc(100svh-114px)] flex-1 overflow-hidden">
          <div className="h-full w-full overflow-hidden rounded-[inherit]">
            <div className="max-3xl:grid-cols-1 grid grid-cols-2 ">
              <div className="flex-1">
                <div className="sticky top-0 z-50 truncate bg-muted p-3 text-center font-medium">
                  Приложения в AppStore
                </div>
                <div className=" flex flex-col gap-3 p-3">
                  {zeroLength &&
                    data?.result?.map((app) => {
                      return <AppItem key={app.id} app={app} />;
                    })}
                </div>
              </div>

              <div className="max-3xl:hidden flex-1">
                <div className="sticky top-0 z-50 bg-muted p-3 text-center font-medium">
                  Приложения в CRM
                </div> 
                <div className="space-y-3 p-3 pl-0">
                  {zeroLength &&
                    data?.result?.map((app) => {
                      return <AppLinkedItem key={app.id} app={app} />;
                    })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <div className="space-y-3 ">
          {zeroLength &&
            data?.result?.map((app) => {
              return <AppItem key={app.id} app={app} />;
            })}
        </div>
      </div>
    </Fragment>
  );
};
