import { brandSvgs, type BrandSvgName } from "./brand-svgs";

type IconProps = { className?: string; title?: string };

export function BrandSvg({ name, className, title }: IconProps & { name: BrandSvgName }) {
  const icon = brandSvgs[name];
  return (
    <svg
      viewBox={icon.viewBox}
      className={className}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}

export const FiverrIcon = (p: IconProps) => <BrandSvg name="fiverr" {...p} />;
export const BehanceIcon = (p: IconProps) => <BrandSvg name="behance" {...p} />;
export const InstagramIcon = (p: IconProps) => <BrandSvg name="instagram" {...p} />;
export const LinkedInIcon = (p: IconProps) => <BrandSvg name="linkedin" {...p} />;
export const DribbbleIcon = (p: IconProps) => <BrandSvg name="dribbble" {...p} />;
export const FigmaLogo = (p: IconProps) => <BrandSvg name="figma" {...p} />;
export const CanvaIcon = (p: IconProps) => <BrandSvg name="canva" {...p} />;

const adobeNames = { Ai: "illustrator", Ps: "photoshop", Id: "indesign" } as const;

export function AdobeAppIcon({ app, className }: { app: keyof typeof adobeNames; className?: string }) {
  return <BrandSvg name={adobeNames[app]} className={className} />;
}

/** Fiverr's own "Top Rated" seller badge: label plus three diamonds. */
export function TopRatedBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-[4px] bg-[#ffe0b3] px-1.5 py-[3px] text-[11px] font-semibold leading-none text-[#4d2600] ${className}`}>
      Top Rated
      <span className="flex gap-[2px]">
        {[0, 1, 2].map((i) => (
          <svg key={i} viewBox="0 0 10 10" className="h-[7px] w-[7px]" aria-hidden>
            <path d="M5 0 10 5 5 10 0 5Z" fill="#4d2600" />
          </svg>
        ))}
      </span>
    </span>
  );
}

/** The official Fiverr wordmark. Size it with a height class; the width follows. */
export function FiverrWordmark({ className = "h-5" }: { className?: string }) {
  return (
    <>
      <FiverrIcon className={`w-auto ${className}`} />
      <span className="sr-only">Fiverr</span>
    </>
  );
}
