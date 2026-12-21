"use client";

import { useEffect, useState } from "react";

const LINE_ONE = "I build software.";
const LINE_TWO = "I question its security.";
const TOTAL_CHARS = LINE_ONE.length + LINE_TWO.length;

export default function TypingHeadline() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timerId;
    let current = 0;

    const typeNext = () => {
      if (cancelled) return;
      current += 1;
      setCount(current);

      if (current < TOTAL_CHARS) {
        const delay = current === LINE_ONE.length ? 260 : 52;
        timerId = window.setTimeout(typeNext, delay);
      }
    };

    timerId = window.setTimeout(typeNext, 300);

    return () => {
      cancelled = true;
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  const lineOneText = LINE_ONE.slice(0, Math.min(count, LINE_ONE.length));
  const lineTwoText =
    count > LINE_ONE.length ? LINE_TWO.slice(0, count - LINE_ONE.length) : "";
  const typingLineOne = count <= LINE_ONE.length;

  return (
    <h1
      aria-label={`${LINE_ONE} ${LINE_TWO}`}
      className="relative mt-5 font-sans text-[2.6rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl sm:leading-[1.03] lg:text-7xl xl:text-[5.5rem]"
    >
      {/* Invisible full-text sizer prevents any layout shift while typing */}
      <span aria-hidden="true" className="invisible block select-none">
        {LINE_ONE}
        <span className="font-display mt-1 block font-normal italic">
          {LINE_TWO}
        </span>
      </span>

      {/* Live typed overlay */}
      <span aria-hidden="true" className="absolute inset-0 block">
        <span>
          {lineOneText}
          {typingLineOne && (
            <span className="caret-blink ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] bg-lime-accent align-baseline" />
          )}
        </span>
        <span className="font-display mt-1 block font-normal italic text-lime-soft">
          {lineTwoText}
          {!typingLineOne && (
            <span className="caret-blink ml-1 inline-block h-[0.8em] w-[3px] translate-y-[0.06em] bg-lime-accent align-baseline" />
          )}
        </span>
      </span>
    </h1>
  );
}
