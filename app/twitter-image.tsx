import OpengraphImage from "./opengraph-image";
import { profile } from "@/lib/data";

export const alt = `${profile.name} — ${profile.role}, ${profile.focus}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default OpengraphImage;
