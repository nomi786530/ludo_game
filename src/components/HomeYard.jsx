import React from "react";

const HomeYard = ({ color }) => {
  let colStart, colEnd, rowStart, rowEnd;

  switch (color) {
    case "red":
      colStart = 1;
      colEnd = 7;
      rowStart = 1;
      rowEnd = 7;
      break;
    case "green":
      colStart = 10;
      colEnd = 16;
      rowStart = 1;
      rowEnd = 7;
      break;
    case "yellow":
      colStart = 10;
      colEnd = 16;
      rowStart = 10;
      rowEnd = 16;
      break;
    case "blue":
      colStart = 1;
      colEnd = 7;
      rowStart = 10;
      rowEnd = 16;
      break;
    default:
      break;
  }

  const colorMaps = {
    red: "bg-ludo-red",
    green: "bg-ludo-green",
    yellow: "bg-ludo-yellow",
    blue: "bg-ludo-blue",
  };

  const bgClass = colorMaps[color];

  return (
    <div
      className={`${bgClass} p-3 sm:p-4 border-[3px] border-slate-800 shadow-inner flex items-center justify-center box-border`}
      style={{
        gridColumnStart: colStart,
        gridColumnEnd: colEnd,
        gridRowStart: rowStart,
        gridRowEnd: rowEnd,
        zIndex: 0,
      }}
    >
      <div className="bg-white w-full h-full rounded-2xl sm:rounded-3xl p-3 sm:p-4 grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4 shadow-xl border border-gray-300 pointer-events-none">
        <div className={`rounded-full ${bgClass} opacity-40 shadow-inner`} />
        <div className={`rounded-full ${bgClass} opacity-40 shadow-inner`} />
        <div className={`rounded-full ${bgClass} opacity-40 shadow-inner`} />
        <div className={`rounded-full ${bgClass} opacity-40 shadow-inner`} />
      </div>
    </div>
  );
};

export default React.memo(HomeYard);
