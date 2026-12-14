import { faviconSvg } from "@/components/brand/mark";

export const contentType = "image/svg+xml";

export default function Icon() {
  return new Response(faviconSvg(), { headers: { "content-type": contentType } });
}
