import React, { useCallback, useEffect, useState } from "react";
import gsap from "gsap";
import { animations } from "@/utils/animations";
import { type PathKey, getPaths, paths } from "@/utils/paths";
import { delay } from "@/utils";
import { getGameMessage } from "@/utils/messages";
import { getUser } from "@/utils/supabase/actions";

const Home = () => {
  const [selectedPaths, setSelectedPaths] = useState<PathKey[]>();
  const [revealed, setReaveled] = useState(false);
  const [count, setCount] = useState<null | number>(null);
  const [pause, setPause] = useState(false);
  const [won, setWon] = useState(false);
  const [msg, setMsg] = useState<string>();

  const ls = () => {
    return {
      get: (name: string) =>
        localStorage.getItem(name)
          ? JSON.parse(localStorage.getItem(name)!)
          : 0,
      set: (name: string, value: any) => {
        localStorage.setItem(name, JSON.stringify(value));
      },
    };
  };

  const refresh = useCallback(async () => {
    const loss = ls().get("loss-streak");
    const untrackedWins = ls().get("untracked-win");

    const { conceal_cards, reveal_cards } = animations();
    conceal_cards().play();
    let intervalId: NodeJS.Timeout;

    if (!pause) {
      setWon(false);
      setPause(true);
      setMsg(undefined);
      // const selected = ["star", "star", "star"];
      const selected = getPaths();
      const new_msg = getGameMessage(selected);
      setReaveled(false);

      await delay(500);
      setSelectedPaths(selected);

      await delay(500);
      reveal_cards().play();
      setReaveled(true);
      await delay(600);
      setMsg(new_msg);

      await delay(300);
      if (new Set(selected).size === 1) {
        ls().set("loss-streak", 0);
        ls().set("untracked-win", 0);

        setWon(true);
        await delay(2500);
        let remainingTime = 2;
        intervalId = setInterval(() => {
          setCount(remainingTime);
          remainingTime--;

          if (remainingTime < 0) {
            setCount(null);
            clearInterval(intervalId);
            setPause(false);
          }
        }, 1000);
      } else {
        ls().set("loss-streak", loss + 1);
        conceal_cards().kill();
        reveal_cards().kill();
        setPause(false);
      }
    }

    // Cleanup function
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [pause]); // Dependency array includes 'pause'

  useEffect(() => {
    const { ci_tl } = animations();
    ci_tl.play();
    return () => {
      ci_tl.kill();
    };
  }, []);
  //   getUser();
  // console.log(won(), pause, count);
  return (
    <div className="flex pt-60 gap-5 justify-center min-h-screen ">
      <div className="max-w-[700px] w-full space-y-9">
        <div className="space-y-5">
          <div
            id="ci-wrapper"
            className="grid gap-2 grid-cols-3 justify-between h-44 lg:h-72"
          >
            {/* {Object.values(paths).map((item, key) => (
              <svg width="40" height="40" viewBox="0 0 100 100">
                <path d={item[0]} fill={item[1]} />
              </svg>
            ))} */}
            {["Flip", "and", "win"].map((item, index) => {
              const path_name: keyof typeof paths = selectedPaths
                ? selectedPaths[index]
                : "heart";
              const path_dets = paths[path_name];
              return (
                <div
                  key={index}
                  className="card h-full w-full flex justify-center items-center rounded-sm relative opacity-0 translate-y-5"
                >
                  <div className="front">{item}</div>

                  <div className="back bg-foreground h-full w-full absolute z-10 opacity-0 flex justify-center items-center ">
                    <div>
                      <svg width="40" height="40" viewBox="0 0 100 100">
                        <path d={path_dets[0]} fill={path_dets[1]} />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            })}{" "}
          </div>
          <div className="text-center">
            <button
              disabled={pause}
              className="px-5 py-3  rounded-sm bg-orange-500 disabled:bg-gray-400"
              onClick={refresh}
            >
              {!pause ? "Refresh" : "Reveal"}
              {won && count !== null && ` in ${count}`}
            </button>
          </div>
        </div>

        {msg && <div>{msg} replay in 15secs </div>}
      </div>
    </div>
  );
};
export default Home;
