import { paths, type PathKey } from "./paths";
import { notif } from "./notification";

// closest emoji square for each shape colour
const squares: Record<string, string> = {
  "#FFC567": "🟨",
  "#FB7DA8": "🩷",
  "#FD5A46": "🟥",
  "#552CB7": "🟪",
  "#00995E": "🟩",
  "#058CD7": "🟦",
};

export const shareWin = async (deal: PathKey[], totalWins: number) => {
  const row = deal.map((k) => squares[paths[k][1]] ?? "⬜").join("");
  const text = `Game of Threes ${row}\nI matched three ${deal[0]}s! ${totalWins} win${
    totalWins === 1 ? "" : "s"
  } so far. Think you're luckier?`;
  const url = window.location.origin;

  try {
    if (navigator.share) {
      await navigator.share({ text, url });
      return;
    }
    await navigator.clipboard.writeText(`${text}\n${url}`);
    notif.success("Copied, go paste it somewhere", "shared");
  } catch (e) {
    if ((e as Error).name !== "AbortError") notif.error("Couldn't share that");
  }
};
