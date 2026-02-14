"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function TypingEffect({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.substring(0, i + 1));
      i++;
      if (i > text.length) {
        clearInterval(intervalId);
      }
    }, 50);
    return () => clearInterval(intervalId);
  }, [text]);

  return (
    <span className={cn("relative", className)}>
      {displayedText}
      <span className="animate-pulse">_</span>
    </span>
  );
}
