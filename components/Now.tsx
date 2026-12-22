"use client";
/* What I am open to, my local time and live weather (open-meteo.com, no key needed). */
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { asset } from "./proto/asset";
import { useClock } from "./HeroObjects";
import { Auto, IndiaGate, Qutub } from "./Things";

const SKY: [number[], string][] = [[[0], "Clear"], [[1, 2], "Partly cloudy"], [[3], "Cloudy"], [[45, 48], "Foggy"], [[51, 53, 55, 56, 57], "Drizzle"], [[61, 63, 65, 66, 67, 80, 81, 82], "Rain"], [[95, 96, 99], "Thunderstorm"]];
export default function Now() {
  const { label } = useClock();
  const [wx, setWx] = useState("");
  useEffect(() => {
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${site.latLon[0]}&longitude=${site.latLon[1]}&current=temperature_2m,weather_code`).then((r) => r.json())
      .then((d) => { const c = d.current; setWx(`${Math.round(c.temperature_2m)}°, ${(SKY.find(([k]) => k.includes(c.weather_code))?.[1] ?? "").toLowerCase()}`.replace(/, $/, "")); }).catch(() => {});
  }, []);
  return (
    <div className="nowwrap">
      <div className="now-things" aria-hidden><span><IndiaGate /></span><span><Qutub /></span><span><Auto /></span></div>
      <div className="now-card">
        <div>{/* eslint-disable-next-line @next/next/no-img-element */}
          <span className="now-face"><img src={asset(site.photo.replace(/^\//, ""))} alt="" /><i className="on" /></span>
          <p><b>Open to new roles</b><span>{site.role}</span></p><time>{label}</time></div>
        <div><p className="now-where"><b>Based in {site.city}</b>, {site.country}{wx && <span>{wx}</span>}</p></div>
      </div>
    </div>
  );
}
