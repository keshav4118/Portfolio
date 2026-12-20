import { ImageResponse } from "next/og";
import { cards } from "@/data/share";
import { ShareCard } from "@/components/ShareCard";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => cards.map(({ file }) => ({ file }));

export async function GET(_req: Request, { params }: RouteContext<"/share/[file]">) {
  const { file } = await params;
  const card = cards.find(item => item.file === file);
  if (!card) return new Response(null, { status: 404 });
  return new ImageResponse(ShareCard(card), { width: 1200, height: 630 });
}
