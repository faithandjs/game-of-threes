import React, { useCallback, useState } from "react";
import { Shape, Winner } from ".";
import {
  delay,
  ls,
  getGameMessage,
  animations,
  type PathKey,
  paths,
  getPaths,
} from "@/utils";
import { useMyPaths, useUpdateBoard } from "@/query";

const Home = () => {
  const [selectedPaths, setSelectedPaths] = useState<PathKey[]>();
  const { data: myPaths, status: myPathStatus } = useMyPaths();
  const { mutate: updateBoard } = useUpdateBoard();

  const [count, setCount] = useState<null | number>(null);
  const [pause, setPause] = useState(false);
  const [won, setWon] = useState({ state: true, shape: "star" as PathKey });
  const [msg, setMsg] = useState<string>();

  const refresh = useCallback(async () => {
    if (!myPaths) return;
    const { conceal_cards, reveal_cards } = animations();
    conceal_cards().play();

    const loss = ls().get("loss-streak");

    let intervalId: NodeJS.Timeout;

    if (!pause) {
      setWon((p) => ({ ...p, state: false }));
      setPause(true);
      setMsg(undefined);

      const selected: PathKey[] = ["star", "star", "star"];

      // const selected = getPaths(myPaths);
      const new_msg = getGameMessage(selected);

      await delay(750);
      setSelectedPaths(selected);

      await delay(500);
      reveal_cards().play();
      await delay(600);
      setMsg(new_msg);

      await delay(300);
      if (new Set(selected).size === 1) {
        console.log("win", selected[0]);
        const init_win = ls().get("initial-win");
        if (!init_win) {
          ls().set("initial-win", true);
        }
        updateBoard(1);

        setWon((p) => ({ shape: selected[0], state: true }));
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

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [pause, myPathStatus, myPaths]);

  return (
    <div className="flex py-[20vh] gap-5 justify-center  ">
      <div className="max-w-[700px] w-full space-y-9">
        <div className="space-y-5">
          <div
            id="ci-wrapper"
            className="grid gap-2 grid-cols-3 justify-between h-44 lg:h-72"
          >
            {["Flip", "and", "win"].map((item, index) => {
              const path_name: keyof typeof paths = selectedPaths
                ? selectedPaths[index]
                : "frame";
              const path_dets = paths[path_name];
              return (
                <div
                  key={index}
                  className="card h-full w-full flex justify-center items-center rounded-sm relative opacity- translate-y-5"
                >
                  <div className="front">{item}</div>

                  <div className="back bg-foreground h-full w-full absolute z-10 opacity-0 flex justify-center items-center ">
                    <div>
                      <Shape size={40} path={path_name} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center">
            <button
              disabled={pause}
              className="px-5 py-3 rounded-sm bg-orange-500 disabled:bg-gray-400"
              onClick={refresh}
            >
              {!pause ? "Refresh" : "Reveal"}
              {won.state && count !== null && ` in ${count}`}
            </button>
          </div>
        </div>

        {msg && <div>{msg} replay in 15secs </div>}
        {/* <div className="grid gap-2 grid-cols-5 justify-between h-44 lg:h-72">
          {Object.values(paths).map((item, key) => (
            <svg width="40" height="40" viewBox="0 0 100 100">
              <path d={item[0]} fill={item[1]} />
            </svg>
          ))}
        </div> */}
      </div>
      {/* <Winner
        close={() => {
          setWon((p) => ({ ...p, state: false }));
        }}
        opened={won.state}
        shape={won.shape}
      /> */}
    </div>
  );
};
export default Home;
