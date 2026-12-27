"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export default function BanglaDate() {
  const date = useSyncExternalStore(
    emptySubscribe,
    () =>
      new Date().toLocaleDateString("bn-BD", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    () => ""
  );

  return <span suppressHydrationWarning>{date}</span>;
}
