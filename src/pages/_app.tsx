import "@/styles/globals.css";
import "@mantine/core/styles.css";
import { ColorSchemeScript, MantineProvider, createTheme } from "@mantine/core";
import type { AppProps } from "next/app";
import Head from "next/head";
import { useEffect, useState } from "react";

export default function App({ Component, pageProps }: AppProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const updateColorScheme = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? "dark" : "light");
    };

    const darkModeMediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    setTheme(darkModeMediaQuery.matches ? "dark" : "light");
    darkModeMediaQuery.addEventListener("change", updateColorScheme);

    return () => {
      darkModeMediaQuery.removeEventListener("change", updateColorScheme);
    };
  }, []);

  return (
    <>
      <Head>
        <title>Threes</title>
        <meta
          name="description"
          content="a game of luck where you win when you get 3 matching shapes"
        />
        <ColorSchemeScript />
      </Head>
      <MantineProvider theme={createTheme({})} forceColorScheme={theme}>
        <Component {...pageProps} />
      </MantineProvider>
    </>
  );
}
