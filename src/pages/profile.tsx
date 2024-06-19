import { Layout, Shape } from "@/components";
import { useMyInfo, useMyPaths } from "@/query";
import { myPaths } from "@/utils";
import React, { useState } from "react";

const Profile = () => {
  const { data: paths, status: path_status } = useMyPaths();
  const { data: info, status: info_status } = useMyInfo();
  console.log(info, info_status);

  return (
    <Layout sub="" title="profile">
      {/* profile name, wins, loss streak, plays left, daily plays, */}
      <div>
        {info_status === "success" ? (
          <>
            {info.error ? (
              <>login pls</>
            ) : (
              Object.entries(info).map((item, key) => (
                <div key={key}>
                  {item[0]}:{`${item[1]}`}
                </div>
              ))
            )}
          </>
        ) : (
          <> skeldun</>
        )}
      </div>

      {/* my shapes */}

      <div className="grid gap-2 grid-cols-5 justify-between h-44 lg:h-72">
        {path_status === "success" &&
          paths.map((item, key) => (
            <div key={key}>
              <Shape size={30} path={item} />
              {item}
            </div>
          ))}
      </div>
    </Layout>
  );
};
export default Profile;
