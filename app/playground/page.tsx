import type { Metadata } from "next";
import Board from "@/components/Board";
import { sketchImages } from "@/lib/media";

export const metadata: Metadata = { title: "Playground" };

export default function Playground() {
  const intro = (
    <>
      <h1 className="serif">Welcome to my design sketches!</h1>
      <p>Don’t be misled by the word ‘sketch’, most of the designs here belong to projects I’ve been working on. <span className="soft">Enjoy browsing!</span></p>
    </>
  );
  return (
    <>
      <Board images={sketchImages()}>
        <div className="board-intro">
          {intro}
        </div>
      </Board>
    </>
  );
}
