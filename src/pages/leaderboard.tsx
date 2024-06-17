import React from "react";

const Leaderboard = () => {
  return <div>leaderboard</div>;
};

export default Leaderboard;

// export async function getStaticProps() {
//   const supabase = createClient();

//   const { data, error } = await supabase.from("notes").select();

//   if (error || !data) {
//     return { props: {} };
//   }

//   return { props: { data } };
// }
