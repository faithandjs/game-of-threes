import React, { useState } from "react";
import { CustomModal, Shape } from "..";
import { delay, paths } from "@/utils";
import { useRouter } from "next/router";
import { useGetUser, useLogout } from "@/query";

const Menu = ({
  close,
  opened,
  open,
  openLogin,
  openedLogin,
  openAbout,
  openedAbout,
}: ModalControl & {
  openLogin: () => void;
  openedLogin: boolean;
  openAbout: () => void;
  openedAbout: boolean;
}) => {
  const router = useRouter();
  const { mutate: logout } = useLogout(close);
  const { status } = useGetUser();
  const [clicked, setClicked] = useState<string | undefined>();

  // pages: mark the item, navigate, then close the menu
  const navigate = async (label: string, href: string) => {
    setClicked(label);
    await delay(300);
    await router.push(href);
    await delay(200);
    close();
    setClicked(undefined);
  };

  // overlays/actions: close the menu first, then open the next thing
  const swap = async (next: () => void) => {
    close();
    await delay(200);
    next();
  };
  return (
    <div>
      <CustomModal
        title={<span className="pr-24">menu</span>}
        close={close}
        opened={opened}
      >
        <div className=" ">
          <ol className="list-decimal pl-24 space-y-4 !uppercase">
            {[
              {
                label: "Home",
                path: paths.cross,
                action: () => navigate("Home", "/"),
              },
              {
                label: "Leaderboard",
                path: paths.bevel,
                action: () => navigate("Leaderboard", "/leaderboard"),
              },
              {
                label: "profile",
                path: paths.heart,
                action: () => navigate("profile", "/profile"),
              },
              {
                label: "about",
                path: paths.rightArr,
                action: () => swap(openAbout),
                color: "#00995e",
              },
              status === "success"
                ? {
                    label: "logout",
                    path: paths.star,
                    action: () => swap(logout),
                    color: "red",
                  }
                : {
                    label: "login",
                    path: paths.star,
                    action: () => swap(openLogin),
                  },
            ].map(({ label, action, path, color }, key) => (
              <li key={key} className="font-pixels text-4xl text-green">
                <button
                  disabled={!!clicked}
                  onClick={action}
                  className="relative flex items-center child:hover:opacity-100 text-yellow uppercase"
                >
                  <span
                    className={`${
                      clicked === label ? "" : "opacity-0"
                    } transition-opacity duration-75 absolute top-[50%] translate-y-[-50%] -left-24 z-10`}
                  >
                    <svg width="25" height="25" viewBox="0 0 100 100">
                      <path d={path[0]} fill={color ?? path[1]} />
                    </svg>

                    {/* <Shape path=""/> */}
                  </span>
                  <span> {label}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </CustomModal>
      <button
        aria-label="open menu"
        onClick={open}
        className={`absolute top-11 sm:top-14 sm:right-6 right-3 transition-all duration-75 p-2 ${
          opened || openedLogin || openedAbout
            ? "opacity-0 rotate-0"
            : "opacity-100 rotate-45 "
        }`}
      >
        <Shape size={15} path={"close"} />
      </button>
    </div>
  );
};

export default Menu;
