/* Small 3D objects that pop up on hover (rendered in Blender, files in public/things). */
import { asset } from "./proto/asset";
// eslint-disable-next-line @next/next/no-img-element
const thing = (n: string) => function Thing() { return <img src={asset(`things/${n}.webp`)} alt="" draggable={false} />; };
export const Cap = thing("cap"), IndiaGate = thing("gate"), Qutub = thing("qutub"), Auto = thing("auto"), Peak = thing("peak"), Ball = thing("ball");
