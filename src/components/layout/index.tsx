import React, { useEffect, useRef } from "react";
import { useDisclosure } from "@mantine/hooks";
import { About, Footer, Header, Login, Menu } from "..";
import {
  useGetUser,
  useJoinBoard,
  useMyInfo,
  useSyncUntrackedWins,
} from "@/query";
import { ls } from "@/utils";

const Layout = ({
  children,
  title,
  sub,
}: {
  children:
    | React.ReactNode
    | (({ openLogin }: { openLogin: () => void }) => React.ReactNode);
} & HeaderTexts) => {
  const [openMenu, setMenu] = useDisclosure(false);
  const [openLogin, setLogin] = useDisclosure(false);
  const [openAbout, setAbout] = useDisclosure(false);
  const { data, status } = useMyInfo();
  const { data: userdata, status: userStatus } = useGetUser();
  const { mutate: joinBoard } = useJoinBoard();
  const { mutate: syncWins } = useSyncUntrackedWins();
  const joining = useRef(false);

  // signed in: make sure there's a leaderboard row, then add wins earned while logged out
  useEffect(() => {
    if (status !== "success" || userStatus !== "success") return;

    if (data) {
      ls().set("user_info", data);
      joining.current = false;
      if (ls().get("untracked-win")) syncWins();
      return;
    }

    if (joining.current) return;
    joining.current = true;
    joinBoard({
      display_name:
        userdata.user_metadata.name || userdata.email!.split("@")[0],
      plays_per_day: 100,
      user_id: userdata.id,
      wins: 0,
    });
  }, [status, data, userStatus, userdata]);

  // show "about" on the very first visit
  useEffect(() => {
    if (!ls().get("initial-load")) {
      setAbout.open();
      ls().set("initial-load", true);
    }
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
