import { maxAgeThemeCookie, XUserColorScheme } from "@/lib";
import { api, apiRoutes, appsRoute, loginRoute, publicRoutes } from "@/lib";
import { ThemeValues } from "@/types";
import {
  accessCookieLife,
  accessCookieName,
  AppResponse,
  refreshCookieName,
} from "@crm/shared";
import { AxiosRequestConfig } from "axios";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const setColorScheme = async (req: NextRequest) => {
  const parsedCookies = await cookies();
  const colorScheme = req.cookies.get(XUserColorScheme)?.value;
  if (!colorScheme) {
    parsedCookies.set(XUserColorScheme, ThemeValues.DARK, {
      path: "/",
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      maxAge: maxAgeThemeCookie,
      httpOnly: true,
    });
  }
};

export default async function middleware(req: NextRequest) {
  const parsedCookies = await cookies();
  const accessToken = req.cookies.get(accessCookieName)?.value;
  const refreshToken = req.cookies.get(refreshCookieName)?.value;
  const isPublic = publicRoutes.includes(req.nextUrl.pathname);
  setColorScheme(req);

  if (!refreshToken && !accessToken && !isPublic) {
    return NextResponse.redirect(new URL(loginRoute, req.url));
  }

  if (accessToken && refreshToken && isPublic) {
    return NextResponse.redirect(new URL(appsRoute, req.url));
  }

  if (!refreshToken && !isPublic) {
    parsedCookies.delete(accessCookieName);
    return NextResponse.redirect(new URL(loginRoute, req.url));
  }

  if (!accessToken && refreshToken) {
    try {
      const requestConfig: AxiosRequestConfig = {
        headers: {
          Cookie: parsedCookies.toString(),
        },
      };
      const { data, status } = await api.get<AppResponse<string | undefined>>(
        apiRoutes.refresh,
        requestConfig
      );
      console.log("WIFIFIFI");
      if (status >= 400) {
        parsedCookies.delete(refreshCookieName);
        return NextResponse.redirect(new URL(loginRoute, req.url));
      }

      data?.result &&
        parsedCookies.set(accessCookieName, data?.result, {
          path: "/",
          httpOnly: true,
          expires: new Date(Date.now() + accessCookieLife),
          sameSite: "strict",
          secure: process.env.NODE_ENV === "production",
        });

      return NextResponse.next();
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Refresh Token Error:", error.message);
      }
      parsedCookies.delete(refreshCookieName);
      parsedCookies.delete(accessCookieName);
      return NextResponse.redirect(new URL(loginRoute, req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};
