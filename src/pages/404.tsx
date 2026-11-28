import { Layout } from "@/components";
import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <Layout>
      <div className="text-center">
        oopsie daisy, go{" "}
        <Link href={"/"} className="text-[#058cd7] hover:underline">
          home
        </Link>{" "}
        dear
      </div>
    </Layout>
  );
};

export default NotFound;
