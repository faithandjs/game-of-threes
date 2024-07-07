import React from "react";
import { Layout, Shape } from "@/components";
import { useGetUser, useLeaderboard } from "@/query";
import { delay } from "@/utils";
import { Loader } from "@mantine/core";

const Leaderboard = () => {
  const { data, status } = useLeaderboard();
  const { data: user, status: userStatus, error: userError } = useGetUser();

  const getSub = (openLogin: () => void) => {
    if (status === "success") {
      if (userStatus === "success") {
        const rank = data.findIndex((item) => item.user_id === user.id);
        if (rank < 0) {
        } else {
          return (
            <p className="flex items-center justify-center">
              You&apos;re number {rank + 1}
              {/* <Shape size={16} path={"star"} color="red" /> */}
            </p>
          );
        }
      } else {
        if (userError?.message === "Auth session missing!") {
          return (
            <span>
              You&apos;re not on the board,&nbsp;
              <button
                className="text-[#058cd7] hover:underline"
                onClick={() => {
                  delay(200);
                  openLogin();
                }}
              >
                login in
              </button>
            </span>
          );
        }
      }
    }

    return "the luckiests";
  };

  return (
    <Layout title="leaderboard" sub={getSub}>
      {userStatus === "success" ? (
        <div className="font-light">
          <div className="container mx-auto">
            <div className="grid grid-cols-3 gap-4 bg-g1 p-4 text-left font-semibold bg-green bg-opacity-40">
              <div></div>
              <div>Name</div>
              <div>Wins</div>
            </div>
            {status === "success" && (
              <div className="child:border-b">
                {[...data].map(({ display_name, wins, user_id }, key) => {
                  const me = userStatus === "success" && user.id === user_id;

                  return (
                    <div
                      key={key}
                      className="grid grid-cols-3 gap-4 border-b-g2 p-4"
                    >
                      <div className={`${!me && "pl-1"}`}>
                        {me ? (
                          <Shape size={16} path={"star"} color="red" />
                        ) : (
                          key + 1
                        )}
                      </div>
                      <div>{display_name}</div>
                      <div>{wins}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center pt-[45%]">
          <Loader />
        </div>
      )}
    </Layout>
  );
};

export default Leaderboard;
