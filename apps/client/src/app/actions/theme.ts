"use server";
import { maxAgeThemeCookie, XUserColorScheme } from "@/lib";
import { ThemeValues } from "@/types";
import { cookies } from "next/headers";

export async function changeTheme() {
  const currentTheme =
    (await cookies()).get(XUserColorScheme)?.value ?? ThemeValues.DARK;

  const newTheme =
    currentTheme === ThemeValues.DARK ? ThemeValues.LIGHT : ThemeValues.DARK;

  (await cookies()).set(XUserColorScheme, newTheme, {
    maxAge: maxAgeThemeCookie,
    path: "/",
  });
}
