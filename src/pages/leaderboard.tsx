import React from "react";
import { createClient } from "@/utils/supabase/static-props";
import { Layout } from "@/components";
import { useLeaderboard } from "@/query";

const Leaderboard = () => {
  const { data, status } = useLeaderboard();

  return (
    <Layout title="leaderboard" sub={"the luckiests"}>
      <div>
        <div className="container mx-auto">
          <div className="grid grid-cols-2 gap-4 bg-g1 p-4 text-left font-semibold">
            <div>Name</div>
            <div>Wins</div>
          </div>
          {status === "success" && (
            <div className="child:border-b">
              {[...data, ...data, ...data, ...data].map(
                ({ display_name, wins }, key) => {
                  return (
                    <div
                      key={key}
                      className="grid grid-cols-2 gap-4 border-b-g2 p-4"
                    >
                      <div>{display_name}</div>
                      <div>{wins}</div>
                    </div>
                  );
                }
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Leaderboard;
