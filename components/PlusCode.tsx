"use client";

import { useEffect, useState, type ReactNode } from "react";
import s from "./PlusPage.module.css";

/** The buttons, or the code when Tingle Plus is open on this device. public/plus/plus.js answers the buttons. */
export default function PlusCode({ buy, have, mine, keep }: { buy: string; have: string; mine: string; keep: string }): ReactNode {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => {
    const look = () => { try { setCode(localStorage.getItem("tingle-plus")); } catch { /* This browser keeps nothing. */ } };
    look();
    addEventListener("tingle-plus", look);
    if (!document.querySelector("script[src='/plus/plus.js']")) document.head.append(Object.assign(document.createElement("script"), { src: "/plus/plus.js" }));
    return () => removeEventListener("tingle-plus", look);
  }, []);
  return code
    ? <div className={s.mine}><p>{mine}</p><b>{code.slice(0, 5)}-{code.slice(5)}</b><p>{keep}</p></div>
    : <div className={s.buttons}><button type="button" className={s.buy} data-plus="buy">{buy}</button><button type="button" className={s.have} data-plus="code">{have}</button></div>;
}
