import type { Metadata } from "next";
import Board from "@/components/Board";
import { sketchImages } from "@/lib/media";

export const metadata: Metadata = { title: "Sketches" };

export default function Sketches() {
  const intro = (
    <>
      <h1 className="serif">Welcome to my design sketches!</h1>
      <p>Don’t be misled by the word ‘sketch’, most of the designs here belong to projects I’ve been working on. <span className="soft">Enjoy browsing!</span></p>
    </>
  );
  return (
    <>
      <section className="mobile-only-intro">{intro}</section>
      <Board images={sketchImages()}>
        <div className="board-intro">
          {intro}
          <p className="board-hint serif">Drag around to explore, like an Apple Watch home screen</p>
        </div>
      </Board>
    </>
  );
}
