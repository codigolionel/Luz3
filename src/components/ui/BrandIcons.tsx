import type { SVGProps } from "react";
import FineMenuSvg from "@/assets/icons/zondicons/view-list.svg?raw";
import XSvg from "@/assets/icons/zondicons/close.svg?raw";
import ChevronDownSvg from "@/assets/icons/zondicons/cheveron-down.svg?raw";
import ChevronUpSvg from "@/assets/icons/zondicons/cheveron-up.svg?raw";
import ChevronLeftSvg from "@/assets/icons/zondicons/cheveron-left.svg?raw";
import ChevronRightSvg from "@/assets/icons/zondicons/cheveron-right.svg?raw";
import MessageCircleSvg from "@/assets/icons/zondicons/chat-bubble-dots.svg?raw";
import StarSvg from "@/assets/icons/zondicons/star-full.svg?raw";
import ArrowThinRightSvg from "@/assets/icons/zondicons/arrow-thin-right.svg?raw";
import CheckmarkSvg from "@/assets/icons/zondicons/checkmark.svg?raw";
import PhoneSvg from "@/assets/icons/zondicons/phone.svg?raw";
import EnvelopeSvg from "@/assets/icons/zondicons/envelope.svg?raw";

type IconProps = SVGProps<SVGSVGElement>;

// These SVGs are trusted project assets, bundled by Vite.
const createIcon = (source: string) => {
  const content = source.replace(/<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return function BrandIcon(props: IconProps) {
    return <svg viewBox="0 0 20 20" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false" {...props} dangerouslySetInnerHTML={{ __html: content }} />;
  };
};

export const FineMenu = createIcon(FineMenuSvg);
export const X = createIcon(XSvg);
export const ChevronDown = createIcon(ChevronDownSvg);
export const ChevronUp = createIcon(ChevronUpSvg);
export const ChevronLeft = createIcon(ChevronLeftSvg);
export const ChevronRight = createIcon(ChevronRightSvg);
export const MessageCircle = createIcon(MessageCircleSvg);
export const Star = createIcon(StarSvg);
export const ArrowThinRight = createIcon(ArrowThinRightSvg);
export const Checkmark = createIcon(CheckmarkSvg);
export const Phone = createIcon(PhoneSvg);
export const Envelope = createIcon(EnvelopeSvg);
