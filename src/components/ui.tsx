/** Small building blocks shared by every page. */
import type { CSSProperties, ReactNode } from "react";
import type { Source } from "../data/art";
import type { Diagram as DiagramData } from "../data/projects";
import type { Article } from "../lib/articles";
import { imageSize } from "../lib/image";
import { usePage } from "./ctx";
import { Icon } from "./Icon";
import type { IconName } from "./icons";

type Two = { a: string; b: string };

export function Eyebrow({ children, n }: { children: ReactNode; n?: number }) {
  const { p } = usePage();
  return (
    <p className="eyebrow" data-reveal>
      {n ? `${p(n, 2)} · ` : null}
      {children}
    </p>
  );
}

/** A two-tone heading whose words rise out of masks as it scrolls in. */
export function Split({ as: Tag = "h2", text, className = "h2", em }: { as?: "h1" | "h2"; text: Two; className?: string; em?: ReactNode }) {
  return (
    <Tag className={className} data-split>
      <span className="t1">{text.a}</span> <span className="t2">{text.b}{em}</span>
    </Tag>
  );
}

export function SecHead({ eyebrow, n, title, lede, as = "h2" }: { eyebrow: string; n?: number; title: Two; lede?: ReactNode; as?: "h1" | "h2" }) {
  return (
    <header className="sec__head">
      <Eyebrow n={n}>{eyebrow}</Eyebrow>
      <Split as={as} text={title} className={as === "h1" ? "h2 h1" : "h2"} />
      {lede ? (
        <p className="lede" data-reveal>
          {lede}
        </p>
      ) : null}
    </header>
  );
}

export function Btn({
  href,
  children,
  kind = "pri",
  small,
  icon,
  iconEnd,
  external,
  download,
}: {
  href: string;
  children: ReactNode;
  kind?: "pri" | "sec";
  small?: boolean;
  icon?: IconName;
  iconEnd?: IconName;
  external?: boolean;
  download?: boolean;
}) {
  const endClass = iconEnd === "i-arrow-down" ? "ic--down" : iconEnd === "i-arrow-up-right" ? "ic--go" : iconEnd === "i-arrow-right" ? "ic--fwd ic--flip" : undefined;
  return (
    <a
      className={`btn btn--${kind}${small ? " btn--sm" : ""}`}
      href={href}
      {...(external ? { rel: "noopener" } : {})}
      {...(download ? { download: "" } : {})}
    >
      {icon ? <Icon name={icon} /> : null}
      <span>{children}</span>
      {iconEnd ? <Icon name={iconEnd} className={endClass} /> : null}
    </a>
  );
}

export function Tag({ icon, children, href, style }: { icon?: IconName | null; children: ReactNode; href?: string; style?: CSSProperties }) {
  const inner = (
    <>
      {icon ? <Icon name={icon} /> : null}
      {children}
    </>
  );
  return href ? (
    <a className="tag" href={href} rel="noopener" style={style}>
      {inner}
      <Icon name="i-arrow-up-right" />
    </a>
  ) : (
    <span className="tag" style={style}>
      {inner}
    </span>
  );
}

export function Img({
  src,
  alt,
  className,
  eager,
  sizes,
  srcSet,
  style,
  vt,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
  srcSet?: string;
  style?: CSSProperties;
  vt?: string;
}) {
  const { width, height } = imageSize(src);
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
      sizes={sizes}
      srcSet={srcSet}
      style={vt ? { ...style, viewTransitionName: vt } : style}
    />
  );
}

/**
 * One illustration or screenshot, cut to its slot: `main` everywhere, and
 * `phone` (another crop of the same picture) at 620px and below.
 */
export function Art({
  main,
  phone,
  alt,
  sizes,
  phoneSizes = "100vw",
  eager,
  className,
  vt,
}: {
  main: Source;
  phone?: Source;
  alt: string;
  sizes: string;
  phoneSizes?: string;
  eager?: boolean;
  className?: string;
  vt?: string;
}) {
  return (
    <picture>
      {phone ? <source media="(max-width: 620px)" srcSet={phone.srcSet} sizes={phoneSizes} width={phone.width} height={phone.height} /> : null}
      <img
        src={main.src}
        srcSet={main.srcSet}
        sizes={sizes}
        width={main.width}
        height={main.height}
        alt={alt}
        className={className}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? { fetchPriority: "high" as const } : {})}
        style={vt ? { viewTransitionName: vt } : undefined}
      />
    </picture>
  );
}

/** A Medium cover exactly as published; articles without one get a type-only cover. */
export function Cover({ a, alt = "", eager, wide, vt, sizes }: { a: Article; alt?: string; eager?: boolean; wide?: boolean; vt?: boolean; sizes?: string }) {
  const name = vt ? `cover-${a.id}` : undefined;
  if (a.cover) {
    return (
      <Img
        className="cover"
        src={wide ? a.cover.src : a.cover.thumb}
        srcSet={a.cover.srcSet}
        sizes={sizes ?? (wide ? "(max-width: 860px) 100vw, 640px" : "(max-width: 620px) 80vw, 360px")}
        alt={alt}
        eager={eager}
        vt={name}
      />
    );
  }
  const rest = a.main.replace(/^Stop\s+/, "");
  return (
    <div className="tcover" role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} style={name ? { viewTransitionName: name } : undefined}>
      <span className="tcover__k">No. {String(a.number).padStart(2, "0")}</span>
      <span className="tcover__t">
        <b>Stop</b> {rest}
      </span>
      <span className="tcover__m" />
    </div>
  );
}

export function Meta({ children }: { children: ReactNode }) {
  return <div className="meta">{children}</div>;
}

export function MetaItem({ icon, children }: { icon?: IconName; children: ReactNode }) {
  return (
    <span>
      {icon ? <Icon name={icon} /> : null}
      {children}
    </span>
  );
}

export function Diagram({ data, label }: { data: DiagramData; label: string }) {
  return (
    <svg className="dia" viewBox="0 0 560 300" role="img" aria-label={label}>
      {data.edges.map((d) => (
        <path key={d} className="dia__edge" d={d} pathLength={1} />
      ))}
      {data.nodes.map((nd) => (
        <g key={nd.id} className={nd.core ? "dia__node is-core" : "dia__node"}>
          <rect x={nd.x} y={nd.y} width="124" height="40" rx="9" />
          <text x={nd.x + 62} y={nd.y + 24.5} textAnchor="middle">
            {nd.label}
          </text>
        </g>
      ))}
      <text className="dia__note" x="26" y="278">
        {data.note}
      </text>
    </svg>
  );
}

/** The window chrome around a screenshot on the hero stage. */
export function Win({ className, bar, children }: { className: string; bar: string; children: ReactNode }) {
  return (
    <div className={`win ${className}`}>
      <div className="win__bar">
        <i />
        <i />
        <i />
        <span dir="ltr">{bar}</span>
      </div>
      {children}
    </div>
  );
}

/** Latin names inside right-to-left text keep their own direction. */
export const Ltr = ({ children }: { children: ReactNode }) => <bdi>{children}</bdi>;
