import type { Metadata } from "next";
import Lost from "@/components/Lost";
export const metadata: Metadata = { title: "Frame not found" };
export default function NotFound() { return <Lost />; }
