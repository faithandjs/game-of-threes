import React from "react";
import { Footer, Header, Menu } from "./";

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
      <Menu />
      <Footer />
    </>
  );
};

export default Layout;
