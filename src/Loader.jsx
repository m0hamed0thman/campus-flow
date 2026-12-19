import { useEffect, useState } from "react";

import "./Loader.css";
import data from "/home/mohamed-hassan/Desktop/campus-flow/db.json";

const firstName = data.profile.name.split(" ")[0];
const TEXT = `Hello ${firstName}\nBoycott Israel and keep sharing about Gaza.`;

export default function Loader({ onDone }) {
  const [typed, setTyped] = useState("");
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let i = 0;
    const timers = [];

    const typing = setInterval(() => {
      i++;
      setTyped(TEXT.slice(0, i));

      if (i >= TEXT.length) {
        clearInterval(typing);
        timers.push(setTimeout(() => setHide(true), 800)); // يبدأ التلاشي
        timers.push(setTimeout(onDone, 1400));             // يُزال من الصفحة
      }
    }, 50);

    return () => {
      clearInterval(typing);
      timers.forEach(clearTimeout);
    };
  }, [onDone]);

  return (
    <div className={`loader ${hide ? "loader--hide" : ""}`}>
      {/* فقاعة الكلام */}
      <div className="bubble" dir="ltr">
        {typed}
        <span className="cursor">|</span>
      </div>

      {/* الأفاتار */}
      <svg viewBox="0 0 200 260" width="220" height="286">
        <defs>
          {/* نقش الكوفية */}
          <pattern id="keffiyeh" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#fff" />
            <path d="M0 0h4v4H0zM4 4h4v4H4z" fill="#111" />
          </pattern>
        </defs>

        {/* الجسم */}
        <rect x="60" y="115" width="80" height="100" rx="30" fill="#4f46e5" />
        {/* الذراع اليسرى */}
        <line x1="62" y1="140" x2="40" y2="190" stroke="#fcd9b6" strokeWidth="14" strokeLinecap="round" />
        {/* الرأس */}
        <circle cx="100" cy="70" r="42" fill="#fcd9b6" />
        {/* العيون */}
        <circle cx="86" cy="64" r="5" fill="#222" />
        <circle cx="114" cy="64" r="5" fill="#222" />
        {/* الابتسامة */}
        <path d="M82 84 Q100 100 118 84" stroke="#222" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* الكوفية حول الرقبة */}
        <path
          d="M64 118 Q100 134 136 118 L140 136 Q100 154 60 136 Z"
          fill="url(#keffiyeh)" stroke="#111" strokeWidth="2"
        />
        {/* طرف الكوفية المتدلي */}
        <path
          d="M96 140 L118 140 L112 182 L98 176 Z"
          fill="url(#keffiyeh)" stroke="#111" strokeWidth="2"
        />

        {/* الذراع اليمنى (اللي تلوّح) */}
        <g className="hand">
          <line x1="138" y1="140" x2="168" y2="90" stroke="#fcd9b6" strokeWidth="14" strokeLinecap="round" />
          <circle cx="170" cy="82" r="13" fill="#fcd9b6" />
        </g>
      </svg>
    </div>
  );
}
