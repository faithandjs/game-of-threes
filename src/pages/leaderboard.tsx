import React from "react";
import { Layout, Shape } from "@/components";
import { useGetUser, useLeaderboard } from "@/query";
import { delay } from "@/utils";
import { Loader } from "@mantine/core";

const Leaderboard = () => {
  const { data, status } = useLeaderboard();
  const { data: user, status: userStatus } = useGetUser();

  const getSub = (openLogin: () => void) => {
    if (status === "success" && userStatus === "success") {
      const rank = data.findIndex((item) => item.user_id === user.id);
      if (rank >= 0) {
        return (
          <p className="flex items-center justify-center">
            You&apos;re number {rank + 1}
          </p>
        );
      }
    }
    if (userStatus === "error") {
      return (
        <span>
          You&apos;re not on the board,&nbsp;
          <button
            className="text-[#058cd7] hover:underline"
            onClick={async () => {
              await delay(200);
              openLogin();
            }}
          >
            log in
          </button>
        </span>
      );
    }

    return "the luckiests";
  };

  return (
    <Layout title="leaderboard" sub={getSub}>
      {status === "success" ? (
        <div className="font-light">
          <div className="container mx-auto">
            <div className="grid grid-cols-3 gap-4 bg-g1 p-4 text-left font-semibold bg-green bg-opacity-40">
              <div></div>
              <div>Name</div>
              <div>Wins</div>
            </div>
            {data.length === 0 && (
              <div className="p-4 text-center">
                nobody yet, be the first
              </div>
            )}
            <div className="child:border-b">
                {data.map(({ display_name, wins, user_id }, key) => {
                  const me = userStatus === "success" && user.id === user_id;

                  return (
                    <div
                      key={user_id}
                      className="grid grid-cols-3 gap-4 border-b-g2 p-4"
                    >
                      <div className={me ? "" : "pl-1"}>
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
          </div>
        </div>
      ) : status === "error" ? (
        <div className="text-center pt-10">
          couldn&apos;t load the board, refresh to try again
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
