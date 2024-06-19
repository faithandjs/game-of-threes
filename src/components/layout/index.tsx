import React, { useEffect } from "react";
import { useDisclosure } from "@mantine/hooks";
import { About, Footer, Header, Login, Menu } from "..";
import { useMyInfo } from "@/query";
import { ls } from "@/utils";

const Layout = ({
  children,
  title,
  sub,
}: {
  children: React.ReactNode;
} & HeaderTexts) => {
  const [openMenu, setMenu] = useDisclosure(false);
  const [openLogin, setLogin] = useDisclosure(false);
  const [openAbout, setAbout] = useDisclosure(false);
  const { data, refetch, status } = useMyInfo();

  useEffect(() => {
    const user = ls().get("user_info");
    if (status === "success" && data && !data.error) {
      ls().set("user_info", data);
    } else {
      if (user) {
        // if no data, set data as ls data
      } else {
        // void refetch();
      }
    }
  }, [status]);
  useEffect(() => {
    // prompt about on initial opening
    const firstTimer = ls().get("initial-load");
    if (!firstTimer) {
      setAbout.open();
      ls().set("initial-load", true);
    }

    const handler = () => {
      const firstTimeWin = ls().get("initial-win", false);
      if (firstTimeWin) {
        setLogin.open();
        console.log("login to save wins");
      }
    };
    window.addEventListener("storage", handler);

    return () => {
      window.removeEventListener("storage", handler);
    };
  }, []);

  return (
    <>
      <div
        className={`flex flex-col items-center gap-4 transition-all duration-0 relative min-h-screen ${
          // ""
          openMenu || openAbout || openLogin
            ? "opacity-20 brightness-100"
            : "opacity-100"
        }`}
      >
        <Header title={title} sub={sub} />
        <main className="max-w-[700px] w-full">{children}</main>
        <Footer />
      </div>
      <Menu
        close={setMenu.close}
        opened={openMenu}
        open={setMenu.open}
        openLogin={setLogin.open}
        openedLogin={openLogin}
        openAbout={setAbout.open}
        openedAbout={openAbout}
      />
      <About
        opened={openAbout}
        close={setAbout.close}
        openMenu={setMenu.open}
        openLogin={setLogin.open}
      />
      <Login
        opened={openLogin}
        close={setLogin.close}
        openMenu={setMenu.open}
      />
    </>
  );
};

export default Layout;
