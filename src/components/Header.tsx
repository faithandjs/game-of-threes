import React from "react";
import { useDisclosure } from "@mantine/hooks";
import Login from "./Login";

const Header = ({ title, sub }: HeaderTexts) => {
  const [opened, { open, close }] = useDisclosure(false);
  return (
    <>
      <div className="text-center py-4">
        <h1 className="font-bold font-pixels text-5xl uppercase">
          {title ?? "GAME OF THREES"}
        </h1>
        <div className="text-lg font-light">{sub ?? "a game of luck"}</div>
      </div>
      <button onClick={open}>login</button>
      <Login open={opened} close={close} />
    </>
  );
};

export default Header;
