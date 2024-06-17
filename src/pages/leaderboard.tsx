import React from "react";
import { createClient } from "@/utils/supabase/static-props";
import { Layout } from "@/components";

const Leaderboard = ({ data }: { data: Leaderboard[] }) => {
  console.log(data);
  return (
    <Layout
      title="leaderboard"
      sub={
        <>
          <p>Top 5 gets 100 more plays</p>
          <p>Next 5 gets 50 more plays</p>
        </>
      }
    >
      <div>
        <div className="container mx-auto">
          <div className="grid grid-cols-2 gap-4 bg-g1 p-4 text-left font-semibold">
            <div>Name</div>
            <div>Wins</div>
          </div>
          {data && (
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

export async function getStaticProps() {
  const supabase = createClient();

  const { data, error } = await supabase.from("leaderboard").select();

  if (error || !data) {
    return { props: {} };
  }

  return { props: { data: data.sort((a, b) => b.wins - a.wins) } };
}
