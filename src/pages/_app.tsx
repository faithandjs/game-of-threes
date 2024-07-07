import "@/styles/globals.css";
import "@mantine/notifications/styles.css";
import "@mantine/core/styles.css";
import {
  ColorSchemeScript,
  Loader,
  MantineProvider,
  createTheme,
} from "@mantine/core";
import type { AppProps } from "next/app";
import Head from "next/head";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Notifications } from "@mantine/notifications";
import { CustomLoader } from "@/components";

export default function App({ Component, pageProps }: AppProps) {
  const queryClient = new QueryClient();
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
      <QueryClientProvider client={queryClient}>
        <MantineProvider
          theme={{
            components: {
              Loader: Loader.extend({
                defaultProps: {
                  loaders: { ...Loader.defaultLoaders, custom: CustomLoader },
                  type: "custom",
                },
              }),
            },
          }}
          // theme={createTheme({
          //   components: {
          //     Loader: Loader.extend({
          //       defaultProps: {
          //         loaders: { ...Loader.defaultLoaders, custom: CustomLoader },
          //         type: "custom",
          //       },
          //     }),
          //   },
          // })}
          forceColorScheme={theme}
        >
          {/* <Loader /> */}
          <Notifications />
          <Component {...pageProps} />
          <ReactQueryDevtools />
        </MantineProvider>
      </QueryClientProvider>
      <script src="https://accounts.google.com/gsi/client" async></script>
    </>
  );
}
