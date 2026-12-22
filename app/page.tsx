import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { publicFileExists } from "@/lib/media";
import Chapters from "@/components/home/Chapters";
import Principles from "@/components/home/Principles";
import SketchWall from "@/components/home/SketchWall";
import HeroDive from "@/components/home/HeroDive";


export default function Home() {
  const hasPhoto = publicFileExists(site.photo);
  return (
    <>
      <HeroDive hasPhoto={hasPhoto} />
      <Chapters projects={projects} />
      <Principles />
      <SketchWall />
    </>
  );
}
