import { getAppleAccounts } from "@/lib";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { FC, Fragment, useEffect, useMemo, useState } from "react";
import { AccountItem } from "./AccountItem";
import clsx from "clsx";

export const AccountsInWork: FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { data, refetch } = useQuery({
    queryKey: ["apple-accounts-inwork"],
    queryFn: () => getAppleAccounts({ email: searchQuery, status: "inWork" }),
  });

  useEffect(() => {
    const handler = setTimeout(() => {
      refetch();
    }, 300);

    return () => clearTimeout(handler);
  }, [searchQuery, refetch]);

  const zeroLength = useMemo(
    () => Boolean(data?.result && data.result.length > 0),
    [data?.result]
  );

  return (
    <Fragment>
      {zeroLength && (
        <form className="">
          <input
            type="text"
            className="cursor-pointer flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Поиск..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      )}
      <div
        className={clsx(
          "relative max-h-[calc(100svh-213px)] flex-1 overflow-hidden",
          zeroLength && "mt-3"
        )}
      >
        <div className="h-full w-full overflow-x-auto overflow-y-hidden rounded-[inherit]">
          <div className="space-y-3 ">
            {zeroLength &&
              data?.result?.map((appleAccount) => {
                return (
                  <AccountItem
                    key={appleAccount.id}
                    appleAccount={appleAccount}
                  />
                );
              })}
          </div>
        </div>
      </div>
    </Fragment>
  );
};
