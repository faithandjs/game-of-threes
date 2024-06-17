import React from "react";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { Modal, Button } from "@mantine/core";
import Link from "next/link";
import { paths } from "@/utils/paths";
import { Login } from ".";
import { delay } from "@/utils";

const Menu = () => {
  const [opened, { close, open }] = useDisclosure(false);
  const [openLogin, setLogin] = useDisclosure(false);

  return (
    <div>
      <Modal
        opened={opened}
        onClose={close}
        fullScreen
        centered
        w={"100%"}
        classNames={{
          content: "!bg-transparent",
          body: "!h-full flex justify-center items-center",
        }}
        withCloseButton={false}
        transitionProps={{
          transition: "fade",
          duration: 200,
          timingFunction: "linear",
        }}
        overlayProps={{
          backgroundOpacity: 0.15,
          blur: 5,
          bg: "#22221186",
        }}
      >
        <button onClick={close} className="absolute top-6 right-6">
          <svg width="15" height="15" viewBox="0 0 100 100">
            <path d={paths.close[0]} fill={"red"} />
          </svg>
        </button>
        <ol className="list-decimal pl-24 space-y-4 !uppercase">
          {[
            { link: "/", label: "Home", path: paths.cross },
            { link: "leaderboard", label: "Leaderboard", path: paths.bevel },
            { link: "profile", label: "profile", path: paths.heart },
          ].map(({ label, link, path }, key) => (
            <li key={key} className="font-pixels text-4xl text-[#4FAF44]">
              <Link
                href={link}
                className="relative flex items-center child:hover:opacity-100 text-[#F6EB14]"
              >
                <span className="opacity-0 transition-opacity duration-75 absolute top-[50%] translate-y-[-50%] -left-24 z-10">
                  <svg width="25" height="25" viewBox="0 0 100 100">
                    <path d={path[0]} fill={path[1]} />
                  </svg>
                </span>
                {label}
              </Link>
            </li>
          ))}
          <li className="font-pixels text-4xl text-[#4FAF44]">
            <button
              onClick={() => {
                close();
                delay(200);
                setLogin.open();
              }}
              className="relative flex items-center child:hover:opacity-100 text-[#F6EB14] uppercase"
            >
              <span className="opacity-0 transition-opacity duration-75 absolute top-[50%] translate-y-[-50%] -left-24 z-10">
                <svg width="25" height="25" viewBox="0 0 100 100">
                  <path d={paths.star[0]} fill={paths.leftArr[1]} />
                </svg>
              </span>
              login
            </button>
          </li>
        </ol>
      </Modal>
      <button onClick={open}>mennu</button>

      <Login open={openLogin} close={setLogin.close} />
    </div>
  );
};

export default Menu;
