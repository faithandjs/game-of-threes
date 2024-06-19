import React from "react";

const Header = ({ title, sub }: HeaderTexts) => {
  return (
    <>
      <div className="text-center py-6 sm:py-10">
        <h1 className="font-bold font-pixels sm:text-5xl text-4xl uppercase px-4">
          {title ?? "GAME OF THREES"}
        </h1>
        <div className="text-lg font-light">{sub ?? "a game of luck"}</div>
      </div>
    </>
  );
};

export default Header;
