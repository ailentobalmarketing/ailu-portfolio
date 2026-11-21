import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Reveal from "@/components/layout/Reveal";
import TransitionLink from "@/components/layout/TransitionLink";
import { cn } from "@/lib/cn";
import VideoPieza from "@/components/fx/VideoPieza";
import { esVideo, getProyecto, proyectos, type Pieza } from "@/data/work";
import { JsonLd, breadcrumbJsonLd, meta, proyectoJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return proyectos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/trabajos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProyecto(slug);
  if (!p) return {};

  return meta({
    title: p.nombre,
    description: `${p.resumen} ${p.rubro}.`,
    path: `/trabajos/${p.slug}`,
    // La misma portada que la grilla: la primera pieza, o su poster si es video.
    image:
      p.piezas[0] && esVideo(p.piezas[0])
        ? (p.piezas[0].poster ?? p.piezas.find((x) => !esVideo(x))?.src)
        : (p.piezas[0]?.src ?? p.logo),
  });
}

/** Junta las piezas seguidas que comparten `grupo`, respetando el orden. */
function agrupar(piezas: Pieza[]) {
  const grupos: { titulo?: string; piezas: Pieza[] }[] = [];
  for (const f of piezas) {
    const ultimo = grupos.at(-1);
    if (ultimo && ultimo.titulo === f.grupo) ultimo.piezas.push(f);
    else grupos.push({ titulo: f.grupo, piezas: [f] });
  }
  return grupos;
}

/**
 * Detalle de proyecto. Deliberadamente corto: encabezado, un par de párrafos,
 * la ficha al costado y las fotos apiladas a lo ancho de la medida. Ailu no
 * tiene mucha información por proyecto y forzar más secciones sólo agrega
 * relleno.
 */
export default async function Caso({ params }: PageProps<"/trabajos/[slug]">) {
  const { slug } = await params;
  const p = getProyecto(slug);
  if (!p) notFound();

  return (
    <article className="u-shell pt-[clamp(3rem,2rem+6vw,7rem)]">
      <JsonLd data={proyectoJsonLd(p)} />
      <JsonLd data={breadcrumbJsonLd(p)} />
      <Reveal>
        <TransitionLink
          href="/trabajos"
          className="u-eyebrow transition-opacity duration-500 ease-[var(--ease-soft)] hover:opacity-60"
        >
          ← Trabajos
        </TransitionLink>
      </Reveal>

      <Reveal as="h1" delay={0.05} className="mt-8 text-step-3">
        {p.nombre}
      </Reveal>

      <div className="mt-[clamp(2rem,1.5rem+3vw,4rem)] grid gap-[clamp(2rem,1rem+4vw,5rem)] md:grid-cols-[1fr_minmax(0,16rem)] md:items-start">
        <div className="flex flex-col gap-5">
          <Reveal as="p" delay={0.1}>
            <span className="u-measure block text-step-1 leading-snug tracking-[-0.02em]">
              {p.resumen}
            </span>
          </Reveal>
          {p.texto.map((t, i) => (
            <Reveal key={t.slice(0, 24)} as="p" delay={0.14 + 0.05 * i}>
              <span className="u-measure block text-ink/80">{t}</span>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.18}>
          <dl className="border-t border-line">
            <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              <dt className="u-eyebrow">Rubro</dt>
              <dd className="text-[length:var(--step--1)]">{p.rubro}</dd>
            </div>
            {p.rol && (
              <div className="border-b border-line py-3">
                <dt className="u-eyebrow">Rol</dt>
                <dd className="mt-2 text-[length:var(--step--1)]">{p.rol}</dd>
              </div>
            )}
            <div className="border-b border-line py-3">
              <dt className="u-eyebrow">Qué hice</dt>
              <dd className="mt-2 flex flex-col gap-1">
                {p.servicios.map((s) => (
                  <span key={s} className="text-[length:var(--step--1)]">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          {/* El link a su Instagram o su web, como botón: que se vea. */}
          {p.enlace && (
            <a
              href={p.enlace.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 border border-ink px-4 py-2 text-[length:var(--step--1)] transition-colors hover:bg-ink hover:text-paper"
            >
              {p.enlace.texto} <span aria-hidden>↗</span>
            </a>
          )}
        </Reveal>
      </div>

      {/* La campaña por etapas va primero: lo que Ailu quiere mostrar es el
          enfoque estratégico y el armado, no el diseño suelto (21/11/2026).
          Cada etapa: número, qué se buscó y, al costado, sus piezas chicas
          en formato historia. */}
      {p.campana && (
        <section className="mt-[var(--section-y)]">
          <Reveal>
            <h2 className="u-eyebrow border-b border-line pb-3">
              {p.campana.titulo}
            </h2>
          </Reveal>
          <ol>
            {p.campana.fases.map((fase, fi) => (
              <li
                key={fase.titulo}
                className="grid gap-6 border-b border-line py-[clamp(1.75rem,1rem+2vw,3rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-[clamp(2rem,1rem+4vw,5rem)]"
              >
                <Reveal>
                  <p className="u-eyebrow text-muted">
                    {String(fi + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-step-1 tracking-[-0.02em]">
                    {fase.titulo}
                  </h3>
                  <p className="mt-3 max-w-[34ch] text-ink/80">{fase.texto}</p>
                </Reveal>
                <Reveal delay={0.06}>
                  <div className="grid grid-cols-3 gap-[clamp(0.4rem,0.2rem+1vw,0.9rem)]">
                    {fase.piezas.map((f, i) => (
                      <Marco key={f.src} pieza={f} alt={f.alt ?? `${p.nombre}: ${fase.titulo}`} historia sizes="(max-width: 767px) 33vw, 14rem" priority={fi === 0 && i === 0} />
                    ))}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* El resto de las piezas, más chicas: acompañan, no son lo principal.
          Si tienen `grupo`, cada acción va con su título. */}
      {agrupar(p.piezas).map((g, gi) => (
        <section key={g.titulo ?? gi} className="mt-[var(--section-y)]">
          <Reveal>
            <h2 className="u-eyebrow border-b border-line pb-3">
              {g.titulo ?? "Piezas"}
            </h2>
          </Reveal>
          {g.titulo && p.grupos?.[g.titulo] && (
            <Reveal>
              <p className="u-measure mt-4 text-[length:var(--step--1)] text-ink/80">
                {p.grupos[g.titulo]}
              </p>
            </Reveal>
          )}
          <div className="mt-6 grid grid-cols-3 items-start gap-[clamp(0.4rem,0.2rem+1vw,0.9rem)] md:grid-cols-4 lg:grid-cols-5">
            {g.piezas.map((f, i) => (
              <Reveal key={f.src}>
                <Marco
                  pieza={f}
                  alt={f.alt ?? `${p.nombre} — ${i + 1}`}
                  sizes="(max-width: 767px) 33vw, (max-width: 1023px) 25vw, 16rem"
                  priority={!p.campana && gi === 0 && i === 0}
                />
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </article>
  );
}

/** Una pieza en su marco: 4:5 para posteos, 9:16 para las historias de una
    campaña. Recortada al centro, así la grilla queda pareja. */
function Marco({
  pieza: f,
  alt,
  sizes,
  historia = false,
  priority = false,
}: {
  pieza: Pieza;
  alt: string;
  sizes: string;
  historia?: boolean;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-paper-soft [&>div]:h-full [&_video]:h-full [&_video]:w-full [&_video]:object-cover",
        historia ? "aspect-[9/16]" : "aspect-[4/5]",
      )}
    >
      {esVideo(f) ? (
        <VideoPieza src={f.src} poster={f.poster} w={f.w} h={f.h} alt={alt} sonido={f.sonido} />
      ) : (
        <Image
          src={f.src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          style={f.encuadre ? { objectPosition: f.encuadre } : undefined}
          className="object-cover"
        />
      )}
    </div>
  );
}
