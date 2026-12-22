/* Off the clock: hover (or tap) a word and the thing pops up. */
import { asset } from "./proto/asset";
import { Ball, Peak } from "./Things";
const Word = ({ children, thing }: { children: string; thing: React.ReactNode }) => <span className="pop-word" tabIndex={0}>{children}<span className="pop-thing" aria-hidden>{thing}</span></span>;
export default function OffClock() {
  return (
    <p className="off">Outside work I go <Word thing={<Peak />}>hiking</Word> when I can, keep a book on the go for <Word thing={
      // eslint-disable-next-line @next/next/no-img-element
      <img src={asset("shelf/book-how.webp")} alt="" />}>reading</Word>, and play <Word thing={<Ball />}>basketball</Word>.</p>
  );
}
