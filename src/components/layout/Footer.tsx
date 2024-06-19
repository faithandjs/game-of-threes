import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="absolute bottom-0 left-0 w-full text-center py-1 sm:py-2">
      <div className="flex items-center justify-center font-pixels">
        {/* Developer:&nbsp; */}
        <Link href={"https://github.com/faithandjs"}>faithandjs</Link>&nbsp;
        <Image alt="my favicon" src={"/pfp.png"} width={25} height={25} />
        &nbsp;<a href={"mailto:okogbofaith@gmail.com"}>message</a>
      </div>
    </footer>
  );
};

export default Footer;
