"use client";
import { api, loginRoute } from "@/lib";
import {
  isServer,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { AxiosError, AxiosResponse } from "axios";
import { useRouter } from "next/navigation";
import { FC, PropsWithChildren, useEffect } from "react";

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnMount: true,
        // With SSR, we usually want to set some default staleTime
        // above 0 to avoid refetching immediately on the client
        staleTime: 60 * 1000,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
  if (isServer) {
    // Server: always make a new query client
    return makeQueryClient();
  } else {
    // Browser: make a new query client if we don't already have one
    // This is very important, so we don't re-make a new client if React
    // suspends during the initial render. This may not be needed if we
    // have a suspense boundary BELOW the creation of the query client
    if (!browserQueryClient) browserQueryClient = makeQueryClient();
    return browserQueryClient;
  }
}

export function Providers({ children }: PropsWithChildren) {
  // NOTE: Avoid useState when initializing the query client if you don't
  //       have a suspense boundary between this and the code that may
  //       suspend because React will throw away the client on the initial
  //       render if it suspends and there is no boundary
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

export const ApiInterceptor: FC = () => {
  // const router = useRouter();
  // useEffect(() => {
  //   const interceptor = api.interceptors.response.use(
  //     (response: AxiosResponse) => {
  //       return response; // No action needed for successful responses
  //     },
  //     (error: AxiosError) => {
  //       const { response } = error;

  //       // Case 1: 401 Unauthorized → Redirect to login
  //       if (response?.status === 401) {
  //         router.push(loginRoute);
  //       }

  //       // Case 2: 404 on `/api/users/current` → Redirect to login
  //       if (
  //         response?.status === 404 &&
  //         response.config.url?.includes("/api/users/current")
  //       ) {
  //         router.push(loginRoute);
  //       }

  //       return Promise.reject(error);
  //     }
  //   );

  //   return () => {
  //     api.interceptors.response.eject(interceptor);
  //   };
  // }, [router]);

  return null;
};
