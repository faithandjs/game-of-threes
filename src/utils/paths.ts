// const paths = {
//   // level 1
//   frame:
//     "M 0 0 L 0 100 L 25 100 L 25 25 L 75 25 L 75 75 L 25 75 L 25 100 L 100 100 L 100 0 Z",
//   oval: "M 50 20 A 30 20 0 1 0 50 80 A 30 20 0 1 0 50 20",
//   rightArr: "M 0 20 L 60 20 L 60 0 L 100 50 L 60 100 L 60 80 L 0 80 Z",
//   leftArr: "M 40 0 L 40 20 L 100 20 L 100 80 L 40 80 L 40 100 L 0 50 Z",
//   close:
//     "M 20 0 L 0 20 L 30 50 L 0 80 L 20 100 L 50 70 L 80 100 L 100 80 L 70 50 L 100 20 L 80 0 L 50 30 Z",
//   // level 2
//   bevel: "M 20 0 L 80 0 L 100 20 L 100 80 L 80 100 L 20 100 L 0 80 L 0 20 Z",
//   rabbett:
//     "M 0 15 L 15 15 L 15 0 L 85 0 L 85 15 L 100 15 L 100 85 L 85 85 L 85 100 L 15 100 L 15 85 L 0 85 Z",
//   cross:
//     "M 10 25 L 35 25 L 35 0 L 65 0 L 65 25 L 90 25 L 90 50 L 65 50 L 65 100 L 35 100 L 35 50 L 10 50 Z",
//   triangle: "M 50 0 L 0 100 L 100 100 Z",
//   heart:
//     "M 50 15 C 35 -10 0 10 0 40 C 0 70 50 100 50 100 C 50 100 100 70 100 40 C 100 10 65 -10 50 15 Z",
//   // level 3
//   diamond: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
//   star: "M 50 0 L 61 35 L 98 35 L 68 57 L 79 91 L 50 70 L 21 91 L 32 57 L 2 35 L 39 35 Z",
//   hexagon: "M 50 0 L 93 25 L 93 75 L 50 100 L 7 75 L 7 25 Z",
//   arrowUp: "M 50 0 L 25 25 L 40 25 L 40 100 L 60 100 L 60 25 L 75 25 Z",
//   arrowDown: "M 50 100 L 25 75 L 40 75 L 40 0 L 60 0 L 60 75 L 75 75 Z",
//   //   cloud:
//   //     "M 20 60 Q 10 60 10 50 Q 10 40 20 40 Q 30 30 40 30 Q 50 20 60 30 Q 70 30 70 40 Q 80 40 80 50 Q 90 50 90 60 Z",
// };

const paths = {
  // level 1
  frame: [
    "M 0 0 L 0 100 L 25 100 L 25 25 L 75 25 L 75 75 L 25 75 L 25 100 L 100 100 L 100 0 Z",
    "#FFC567",
  ],
  oval: ["M 50 20 A 30 20 0 1 0 50 80 A 30 20 0 1 0 50 20", "#FB7DA8"],
  rightArr: [
    "M 0 20 L 60 20 L 60 0 L 100 50 L 60 100 L 60 80 L 0 80 Z",
    "#FD5A46",
  ],
  leftArr: [
    "M 40 0 L 40 20 L 100 20 L 100 80 L 40 80 L 40 100 L 0 50 Z",
    "#552CB7",
  ],
  close: [
    "M 20 0 L 0 20 L 30 50 L 0 80 L 20 100 L 50 70 L 80 100 L 100 80 L 70 50 L 100 20 L 80 0 L 50 30 Z",
    "#00995E",
  ],
  // level 2
  bevel: [
    "M 20 0 L 80 0 L 100 20 L 100 80 L 80 100 L 20 100 L 0 80 L 0 20 Z",
    "#058CD7",
  ],
  rabbett: [
    "M 0 15 L 15 15 L 15 0 L 85 0 L 85 15 L 100 15 L 100 85 L 85 85 L 85 100 L 15 100 L 15 85 L 0 85 Z",
    "#FFC567",
  ],
  cross: [
    "M 10 25 L 35 25 L 35 0 L 65 0 L 65 25 L 90 25 L 90 50 L 65 50 L 65 100 L 35 100 L 35 50 L 10 50 Z",
    "#FB7DA8",
  ],
  triangle: ["M 50 0 L 0 100 L 100 100 Z", "#FD5A46"],
  heart: [
    "M 50 15 C 35 -10 0 10 0 40 C 0 70 50 100 50 100 C 50 100 100 70 100 40 C 100 10 65 -10 50 15 Z",
    "#FD5A46",
  ],
  // level 3
  diamond: ["M 50 0 L 100 50 L 50 100 L 0 50 Z", "#00995E"],
  star: [
    "M 50 0 L 61 35 L 98 35 L 68 57 L 79 91 L 50 70 L 21 91 L 32 57 L 2 35 L 39 35 Z",
    "#058CD7",
  ],
  hexagon: ["M 50 0 L 93 25 L 93 75 L 50 100 L 7 75 L 7 25 Z", "#FFC567"],
  arrowUp: [
    "M 50 0 L 25 25 L 40 25 L 40 100 L 60 100 L 60 25 L 75 25 Z",
    "#FD5A46",
  ],
  arrowDown: [
    "M 50 100 L 25 75 L 40 75 L 40 0 L 60 0 L 60 75 L 75 75 Z",
    "#FB7DA8",
  ],
};

const getPaths = (): PathKey[] => {
  const path_keys = Object.keys(paths).slice(0, 5);
  const keys = path_keys as PathKey[];

  return Array.from(
    { length: 3 },
    () => keys[Math.floor(Math.random() * keys.length)]
  );
};
type PathKey = keyof typeof paths;

export { paths, getPaths, type PathKey };
