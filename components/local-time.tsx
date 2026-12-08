"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Ho_Chi_Minh",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time
      className="inline-block min-w-[5ch]"
      aria-label="Local time in Da Nang"
      dateTime={time || undefined}
    >
      {time || "UTC+7"}
    </time>
  );
}
