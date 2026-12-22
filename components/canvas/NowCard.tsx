"use client";
/* About: what Disha is up to right now: live local time in India, a status line and today's weather. */
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { asset } from "../proto/asset";

const WX: [number, string][] = [[0, "Clear"], [3, "Partly cloudy"], [48, "Foggy"], [57, "Drizzle"], [67, "Rain"], [77, "Snow"], [82, "Showers"], [99, "Thunderstorms"]];

export default function NowCard() {
  const [time, setTime] = useState("");
  const [wx, setWx] = useState<string | null>(null);
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const t = () => setTime(f.format(new Date()));
    t(); const id = setInterval(t, 10000);
    fetch("https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.21&current=temperature_2m,weather_code")
      .then((r) => r.json()).then((d) => {
        const c = d?.current; if (!c) return;
        const label = (WX.find(([k]) => c.weather_code <= k) ?? WX[WX.length - 1])[1];
        setWx(`${Math.round(c.temperature_2m)}° · ${label}`);
      }).catch(() => {});
    return () => clearInterval(id);
  }, []);
  return (
    <div className="now">
      <div className="now-top">
        <span className="now-av">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(site.photo.replace(/^\//, ""))} alt="" /><i />
        </span>
        <span className="now-st"><b>Designing</b><small>{site.currentCompany}</small></span>
        <span className="now-time" suppressHydrationWarning>{time}</span>
      </div>
      <div className="now-loc"><b>Based in Delhi,</b> India{wx && <small>☁︎ {wx}</small>}</div>
    </div>
  );
}
