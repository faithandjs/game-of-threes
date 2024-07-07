import Image from "next/image";
import Link from "next/link";
import React from "react";
import Shape from "../ui/ShapeContainer";

const Footer = () => {
  return (
    <footer className="absolute bottom-3 left-0 w-full text-center py-1 sm:py-2">
      <div className="flex items-center justify-center font-inter font-light">
        {/* Developer:&nbsp; */}
        <Link
          href={"https://github.com/faithandjs"}
          className="hover:font-normal"
        >
          faithandjs
        </Link>
        &nbsp;
        <div className="relative flex justify-center w-8">
          <Shape
            className="absolute top-[50%] translate-y-[-50%] left-0 -z-10"
            path="star"
            color="#fd5a46"
            size={32}
          />
          <Image alt="my favicon" src={"/pfp.png"} width={25} height={25} />
        </div>
        &nbsp;
        <a href={"mailto:okogbofaith@gmail.com"} className="hover:font-normal">
          message
        </a>
      </div>
    </footer>
  );
};

export default Footer;
