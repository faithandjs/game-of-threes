import React from "react";

const Header = ({ title, sub }: HeaderTexts) => {
  return (
    <>
      <div className="text-center py-4">
        <h1 className="font-bold font-pixels text-5xl uppercase">
          {title ?? "GAME OF THREES"}
        </h1>
        <div className="text-lg font-light">{sub ?? "a game of luck"}</div>
      </div>
    </>
  );
};

export default Header;
