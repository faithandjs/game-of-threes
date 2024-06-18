import { Layout, Shape } from "@/components";
import { useMyInfo } from "@/query";
import { myPaths } from "@/utils";
import React, { useState } from "react";

const Profile = () => {
  const [user, setUser] = useState();
  // const { data: paths, status: path_status } = useMyPaths();
  // const { data: info, status: info_status } = useMyInfo();
  // console.log(info, info_status);

  return (
    <Layout sub="" title="profile">
      {/* profile name, wins, loss streak, plays left, daily plays, */}
      <div>
        {/* {info_status === "success" &&
          info &&
          !info.error &&
          Object.entries(info).map((item, key) => (
            <div key={key}>
              {item[0]}:{`${item[1]}`}
            </div>
          ))} */}
      </div>
      {/* my hapes */}
      {/* <div className="grid gap-2 grid-cols-5 justify-between h-44 lg:h-72">
        {myPaths().map((item, key) => (
          <Shape size={30} path={item} key={key} />
        ))}
      </div> */}
    </Layout>
  );
};
export default Profile;
