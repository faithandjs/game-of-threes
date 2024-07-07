import React, { useEffect } from "react";
import { useDisclosure } from "@mantine/hooks";
import { About, Footer, Header, Login, Menu } from "..";
import { useGetUser, useMyInfo } from "@/query";
import { joinBoard, ls } from "@/utils";
import { notif } from "@/utils/notification";

const Layout = ({
  children,
  title,
  sub,
}: {
  children:
    | React.ReactNode
    | (({ openLogin }: { openLogin: () => void }) => React.ReactNode);

  // children:
  //   | React.ReactNode
  //   | ((props: { openLogin: () => void }) => React.ReactNode);
} & HeaderTexts) => {
  const [openMenu, setMenu] = useDisclosure(false);
  const [openLogin, setLogin] = useDisclosure(false);
  const [openAbout, setAbout] = useDisclosure(false);
  const { data, refetch, status } = useMyInfo();
  const { data: userdata, status: userStatus } = useGetUser();

  useEffect(() => {
    const user = ls().get("user_info", null);
    // console.log(user);
    if (status === "success" && data) {
      ls().set("user_info", data);
    } else {
      if (status === "error" && userStatus === "success" && userdata.id) {
        // add a check for multiple rows
        joinBoard({
          display_name:
            userdata.user_metadata.name || userdata.email!.split("@")[0],
          plays_per_day: 100,
          user_id: userdata.id,
          wins: 0,
        });
      }
      if (user) {
        // if no data, set data as ls data
      } else {
        // void refetch();
      }
    }
  }, [status]);

  useEffect(() => {
    // notif({}).waiting();
    // notif({}).def();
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
        className={`flex flex-col items-center gap-4 transition-all duration-0 relative min-h-screen font-light py-4 ${
          // ""
          openMenu || openAbout || openLogin
            ? "opacity-20 brightness-100"
            : "opacity-100"
        }`}
      >
        <Header title={title} sub={sub} openLogin={setLogin.open} />
        <main className="max-w-[700px] w-full">
          {typeof children === "function"
            ? children({ openLogin: setLogin.open })
            : children}
        </main>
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
