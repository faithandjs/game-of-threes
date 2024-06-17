import "@/styles/globals.css";
// import "@mantine/core/styles.css";
import { ColorSchemeScript, MantineProvider, createTheme } from "@mantine/core";
import type { AppProps } from "next/app";
import Head from "next/head";

export default function App({ Component, pageProps }: AppProps) {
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
      <MantineProvider theme={createTheme({})}>
        <Component {...pageProps} />
      </MantineProvider>
    </>
  );
}
