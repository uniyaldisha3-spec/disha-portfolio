"use client";
import type { Mode } from "./Engine";
import BluProto from "./BluProto";
import SaathProto from "./SaathProto";
import KhwaaishProto from "./KhwaaishProto";
import LumenProto from "./LumenProto";


export default function Proto({ slug, mode }: { slug: string; mode: Mode }) {
  switch (slug) {
    case "blu": return <BluProto mode={mode} />;
    case "saath": return <SaathProto mode={mode} />;
    case "khwaaish": return <KhwaaishProto mode={mode} />;
    case "lumen": return <LumenProto mode={mode} />;
    default: return null;
  }
}
