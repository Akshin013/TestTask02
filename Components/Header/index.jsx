"use client";
import React, { useEffect, useState } from "react";
import Timer from "@/Components/Header";

const index = () => {
  const [time, setTime] = useState(120);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    // console.log(timerr);
    // console.log(timerr);
    
    if (time <= 0) return;
    if (time <= 30) setBlink(true);
    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  const isRed = time <= 30;

  return (
    <div className="bg-[#1D5B43] w-screen py-1">
      <p className="text-[#FFFFFF] text-center font-semibold text-xl sm:text-2xl">
        Успейте открыть пробную неделю
      </p>
      <p
        className={`text-3xl text-center font-bold ${blink ? "animate-pulse" : ""}`}
        style={{ color: isRed ? "#FD5656 " : "#FFBB00" }}
      >
        <span className="text-sm">✦</span>
        {minutes}:{seconds.toString().padStart(2, "0")}
        <span className="text-sm">✦</span>
      </p>
      {/* <Timer onExpire={() => setTimerExpired(true)} /> */}
    </div>
  );
};

export default index;