import React, { useCallback, useEffect, useRef, useState } from "react";
import { Shape, Winner } from ".";
import {
  delay,
  ls,
  getGameMessage,
  animations,
  type PathKey,
  getPaths,
} from "@/utils";
import { unlockProgress } from "@/utils/paths";
import { useStats } from "@/utils/stats";
import { isMuted, setMuted, sfx } from "@/utils/sound";
import { shareWin } from "@/utils/share";
import { useGetUser, useMyInfo, useMyPaths, useUpdateBoard } from "@/query";
import { notif } from "@/utils/notification";

const CELEBRATION_MS = 4500; // how long the shape rain stays up after a win

const Home = ({ openLogin }: { openLogin: () => void }) => {
  const { data: myPaths } = useMyPaths();
  const { data: info } = useMyInfo();
  const { status: userStatus } = useGetUser();
  const { mutate: updateBoard } = useUpdateBoard();
  const { stats, record } = useStats();

  const [selectedPaths, setSelectedPaths] = useState<PathKey[]>();
  const [busy, setBusy] = useState(false);
  const [played, setPlayed] = useState(false);
  const [winner, setWinner] = useState<PathKey | null>(null);
  const [lastWin, setLastWin] = useState<PathKey[] | null>(null);
  const [msg, setMsg] = useState<string>();
  const [muted, setMutedState] = useState(false);
  const [untracked, setUntracked] = useState(0);

  const anim = useRef<ReturnType<typeof animations>>();
  const shapeCount = useRef<number>();

  // board wins + wins earned while logged out
  const wins = (info?.wins ?? 0) + untracked;
  const progress = unlockProgress(wins);

  useEffect(() => {
    setMutedState(isMuted());
    anim.current = animations();
    const intro = anim.current.intro();
    intro.play();
    return () => {
      intro.kill();
    };
  }, []);

  useEffect(() => {
    setUntracked(ls().get("untracked-win"));
  }, [info, myPaths]);

  // let the player know when a win unlocks a new shape
  useEffect(() => {
    if (!myPaths) return;
    if (shapeCount.current && myPaths.length > shapeCount.current) {
      sfx.unlock();
      notif.success(
        `You unlocked the ${myPaths[myPaths.length - 1]}`,
        "new shape"
      );
    }
    shapeCount.current = myPaths.length;
  }, [myPaths]);

  const play = useCallback(async () => {
    if (busy || !myPaths || !anim.current) return;
    const { conceal_cards, reveal_cards } = anim.current;

    setBusy(true);
    setPlayed(true);
    setMsg(undefined);
    setLastWin(null);
    conceal_cards().play();

    const selected = getPaths(myPaths);
    const kinds = new Set(selected).size;
    const won = kinds === 1;

    await delay(750);
    setSelectedPaths(selected);

    await delay(500);
    sfx.flip();
    reveal_cards().play();
    await delay(600);
    setMsg(getGameMessage(selected));

    const newStreakDay = record(selected, won);
    if (newStreakDay) {
      notif.info("Come back tomorrow to keep it going", `🔥 ${
        stats.dayStreak + 1
      } day streak`);
    }

    if (won) {
      sfx.win();
      await delay(300);
      updateBoard(1, {
        // logged out wins live in localStorage, pick the new count up
        onSettled: () => setUntracked(ls().get("untracked-win")),
      });
      setLastWin(selected);
      setWinner(selected[0]);
      await delay(CELEBRATION_MS);
      setWinner(null);

      // first win while logged out: offer to save it
      if (userStatus !== "success" && !ls().get("initial-win", false)) {
        ls().set("initial-win", true);
        openLogin();
      }
    } else {
      if (kinds === 2) sfx.almost();
      else sfx.lose();
      ls().set("loss-streak", ls().get("loss-streak") + 1);
    }

    setBusy(false);
  }, [busy, myPaths, record, stats.dayStreak, updateBoard, userStatus, openLogin]);

  // space / enter to play, unless a modal or input has focus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" && e.code !== "Enter") return;
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, button, a")) return;
      if (document.querySelector('[role="dialog"]')) return;
      e.preventDefault();
      void play();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [play]);

  const label = busy
    ? "Revealing"
    : played
    ? "Refresh"
    : "Reveal";

  return (
    <div className="flex pt-[8vh] pb-24 gap-5 justify-center">
      <button
        aria-label={muted ? "unmute sounds" : "mute sounds"}
        onClick={() => {
          setMuted(!muted);
          setMutedState(!muted);
        }}
        className="absolute top-11 sm:top-14 sm:left-6 left-3 p-2 font-pixels text-sm uppercase opacity-70 hover:opacity-100"
      >
        {muted ? "sound off" : "sound on"}
      </button>

      <div className="max-w-[700px] w-full space-y-9 px-3 sm:px-0">
        <div className="space-y-5">
          <div
            id="ci-wrapper"
            className="grid gap-2 grid-cols-3 justify-between h-44 lg:h-72"
          >
            {["Flip", "and", "win"].map((item, index) => {
              const path_name: PathKey = selectedPaths
                ? selectedPaths[index]
                : "frame";
              return (
                <div
                  key={index}
                  className="card h-full w-full flex justify-center items-center rounded-sm relative opacity-0 translate-y-5"
                >
                  <div className="front">{item}</div>

                  <div className="back bg-foreground h-full w-full absolute z-10 opacity-0 flex justify-center items-center">
                    <div>
                      <Shape size={40} path={path_name} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center space-y-2">
            <button
              disabled={busy || !myPaths}
              className="px-5 py-3 rounded-sm bg-orange-500 disabled:bg-gray-400"
              onClick={play}
            >
              {label}
            </button>
            <p className="hidden sm:block text-xs opacity-50">
              or press space
            </p>
          </div>
        </div>

        <div
          className="min-h-7 text-center flex items-center justify-center gap-3 flex-wrap"
          aria-live="polite"
        >
          {msg}
          {lastWin && (
            <button
              className="text-[#058cd7] hover:underline"
              onClick={() => shareWin(lastWin, wins)}
            >
              share
            </button>
          )}
        </div>

        {/* next unlock */}
        <div className="flex items-center justify-center gap-3 text-sm">
          {progress ? (
            <>
              <Shape
                size={22}
                path={progress.next}
                color="currentColor"
                className="opacity-30"
              />
              <div className="flex gap-1" aria-hidden>
                {Array.from({ length: progress.total }, (_, i) => (
                  <span
                    key={i}
                    className={`h-3 w-3 rounded-[1px] ${
                      i < progress.done
                        ? "bg-green"
                        : "border border-current opacity-30"
                    }`}
                  />
                ))}
              </div>
              <span>
                {progress.left} win{progress.left === 1 ? "" : "s"} to unlock
                a new shape
              </span>
            </>
          ) : (
            <span>every shape unlocked, legend</span>
          )}
        </div>

        {stats.plays > 0 && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 text-center">
              {[
                { value: `🔥${stats.dayStreak}`, label: "day streak" },
                { value: wins, label: "wins" },
                { value: stats.playsToday, label: "plays today" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="font-pixels text-3xl">{value}</div>
                  <div className="text-xs uppercase opacity-60">{label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs uppercase opacity-60 pr-1">recent</span>
              {stats.recent.map(({ deal, won }, i) => (
                <div
                  key={i}
                  title={won ? "win" : undefined}
                  className={`flex gap-0.5 px-1.5 py-1 rounded-sm ${
                    won ? "bg-[#4FAF44]/30" : "opacity-60"
                  }`}
                >
                  {deal.map((k, j) => (
                    <Shape key={j} size={12} path={k} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Winner
        close={() => setWinner(null)}
        opened={winner !== null}
        shape={winner ?? "star"}
      />
    </div>
  );
};
export default Home;
