import Image from "next/image";
import TransitionLink from "@/components/layout/TransitionLink";
import { type Proyecto } from "@/data/work";

/** La grilla es 2 / 3 columnas (celular / compu). */
const SIZES = "(max-width: 1023px) 50vw, 33vw";

/** Tile de la grilla: el logo de la marca en 4:5, sin texto. */
export default function WorkCard({
  proyecto,
  priority = false,
}: {
  proyecto: Proyecto;
  priority?: boolean;
}) {
  return (
    <TransitionLink href={`/trabajos/${proyecto.slug}`} className="group block">
      <figure className="relative aspect-[4/5] w-full overflow-hidden bg-paper-soft">
        {proyecto.logo ? (
          <Image
            src={proyecto.logo}
            alt={`Logo de ${proyecto.nombre}`}
            fill
            sizes={SIZES}
            priority={priority}
            className="object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          // Sin logo: el nombre, con la misma estética que las tarjetas con
          // logo (negro sobre gris claro), para que la grilla quede pareja.
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03] motion-reduce:transform-none">
            <span className="text-step-0 uppercase tracking-[0.22em]">
              {proyecto.nombre}
            </span>
            {proyecto.enlace && (
              <span className="u-eyebrow text-muted">
                {proyecto.enlace.texto} ↗
              </span>
            )}
          </span>
        )}
      </figure>

      {/* Sólo el logo, sin texto debajo (pedido de Ailu, 21/11/2026). El
          nombre queda para lectores de pantalla. */}
      <h2 className="sr-only">{proyecto.nombre}</h2>
    </TransitionLink>
  );
}
