import React from "react";
import { Footer, Header } from "./";

const Layout = ({
  children,
  title,
  sub,
}: {
  children: React.ReactNode;
} & HeaderTexts) => {
  return (
    <>
      <Header title={title} sub={sub} />
      {children}
      <Footer />
    </>
  );
};

export default Layout;
