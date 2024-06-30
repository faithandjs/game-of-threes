import React, { useState } from "react";
import { CustomModal, Shape } from "..";
import { delay, paths } from "@/utils";
import { useRouter } from "next/router";
import { useGetUser, useLogout, useMyInfo } from "@/query";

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
  const { mutate: logout, status: logoutStatus } = useLogout(close);
  const { data, status } = useGetUser();
  const [clicked, setClicked] = useState<string | undefined>();
  // logout or logn, show status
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
                action: () => {
                  router.push("/");
                },
              },
              {
                label: "Leaderboard",
                path: paths.bevel,
                action: () => {
                  router.push("/leaderboard");
                },
              },
              {
                label: "profile",
                path: paths.heart,
                action: () => {
                  router.push("/profile");
                },
              },
              {
                label: "about",
                path: paths.rightArr,
                action: () => {
                  close();
                  delay(200);
                  openAbout();
                },
                replace: true,
                color: "#00995e",
              },
              status === "success" && data.id
                ? {
                    label: "logout",
                    path: paths.star,
                    action: () => {
                      close();
                      delay(200);
                      logout();
                    },
                    replace: true,
                    color: "red",
                  }
                : {
                    label: "login",
                    path: paths.star,
                    action: () => {
                      close();
                      delay(200);
                      openLogin();
                    },
                    replace: true,
                  },
            ].map(({ label, action, path, replace, color }, key) => (
              <li key={key} className="font-pixels text-4xl text-green">
                <button
                  disabled={!!clicked}
                  onClick={
                    replace
                      ? action
                      : () => {
                          setClicked(label);
                          delay(300);
                          action(); // run and still preserve menu on page load
                          delay(400);
                          close();
                          setClicked(undefined);
                        }
                  }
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
        onClick={open}
        className={`absolute top-7 sm:top-10 sm:right-6 right-1 transition-all duration-75 p-2 ${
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
