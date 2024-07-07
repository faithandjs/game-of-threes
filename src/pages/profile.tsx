import { Layout, Shape } from "@/components";
import { useMyInfo, useMyPaths } from "@/query";
import { delay, myPaths } from "@/utils";
import { Loader } from "@mantine/core";
import React, { useState } from "react";

const Profile = () => {
  const { data: paths, status: path_status } = useMyPaths();
  const { data: info, status: info_status } = useMyInfo();

  return (
    <Layout
      sub={(openLogin) => (
        <>
          {info_status === "error" ? (
            <p>
              <button
                className="text-[#058cd7] hover:underline"
                onClick={() => {
                  setTimeout(() => openLogin(), 200);
                }}
              >
                Login
              </button>
              &nbsp;to see your details
            </p>
          ) : (
            <></>
          )}
        </>
      )}
      title="profile"
    >
      {({ openLogin }) => (
        <div className="space-y-10">
          {/*  profile name, wins, loss streak, plays left, daily plays,  */}
          <div className="py-10">
            {info_status === "pending" ? (
              <div className="flex justify-center items-center pt-[45%]">
                <Loader />
              </div>
            ) : (
              <></>
            )}
            {info_status === "success" ? (
              <div className="grid grid-cols-3 text-center">
                <div>{info.display_name}</div>
                <div>{info.wins} wins</div>
                <div>{info.plays_per_day}/100 plays</div>
              </div>
            ) : (
              <></>
            )}
          </div>

          {/* <div>Name: {info.display_name}</div>
          <div>Wins: {info.wins} wins</div>
          <div>Plays left: {info.plays_per_day}/100 plays</div> */}
          {/* my shapes */}

          <div className="">
            {path_status === "success" && (
              <div>
                <h4 className="text-yellow text-center pb-7 font-pixels text-2xl uppercase">
                  {paths.length} shape options
                </h4>
                <div className="grid gap-6 grid-cols-3 xs:grid-cols-5 justify-between h-44 lg:h-72">
                  {paths.map((item, key) => (
                    <div key={key} className="flex flex-col items-center gap-1">
                      <Shape size={40} path={item} />
                      <span className="capitalize"> {item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};
export default Profile;
