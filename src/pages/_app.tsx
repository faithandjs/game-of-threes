import "@/styles/globals.css";
import "@mantine/notifications/styles.css";
import "@mantine/core/styles.css";
import { ColorSchemeScript, Loader, MantineProvider } from "@mantine/core";
import type { AppProps } from "next/app";
import Head from "next/head";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Notifications } from "@mantine/notifications";
import { CustomLoader } from "@/components";

export default function App({ Component, pageProps }: AppProps) {
  // one client for the app's lifetime, otherwise the cache resets every render
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { refetchOnWindowFocus: false } },
      })
  );

  return (
    <>
      <Head>
        <title>Threes</title>
        <meta
          name="description"
          content="a game of luck where you win when you get 3 matching shapes"
        />
        <ColorSchemeScript defaultColorScheme="auto" />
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
          defaultColorScheme="auto"
        >
          <Notifications />
          <Component {...pageProps} />
          <ReactQueryDevtools />
        </MantineProvider>
      </QueryClientProvider>
    </>
  );
}
