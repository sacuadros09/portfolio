import { notFound } from "next/navigation";

// Any unknown address under a language shows the localised 404.
export default function CatchAll() {
  notFound();
}
