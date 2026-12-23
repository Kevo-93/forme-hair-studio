import Image from "next/image";
import Link from "next/link";
import { ImageReveal } from "@/components/motion/image-reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getCommon, getFeaturedWork, getHome } from "@/content";
import { getImageSrc } from "@/content/images";
import { cn } from "@/lib/cn";
import { getRoute, type Locale } from "@/lib/routes";

/**
 * Feste Plätze im Raster, damit die Anordnung bewusst unregelmäßig wirkt.
 * Reihenfolge entspricht den "featured"-Einträgen in src/content/de/work.ts.
 */
const LAYOUT = [
  { cell: "col-span-4 lg:col-span-5", ratio: "aspect-4/5", sizes: "(width >= 64rem) 40vw, 100vw", focus: "object-[62%_50%]" },
  { cell: "col-span-3 col-start-2 lg:col-span-4 lg:col-start-7 lg:mt-40", ratio: "aspect-3/4", sizes: "(width >= 64rem) 33vw, 75vw", focus: "object-[50%_30%]" },
  { cell: "col-span-3 lg:col-span-2 lg:col-start-11 lg:mt-12", ratio: "aspect-2/3", sizes: "(width >= 64rem) 16vw, 75vw", focus: "object-[55%_40%]" },
  { cell: "col-span-4 lg:col-span-6 lg:col-start-2 lg:mt-24", ratio: "aspect-3/2", sizes: "(width >= 64rem) 50vw, 100vw", focus: "object-center" },
  { cell: "col-span-3 col-start-2 lg:col-span-4 lg:col-start-9 lg:-mt-12", ratio: "aspect-4/5", sizes: "(width >= 64rem) 33vw, 75vw", focus: "object-[60%_50%]" },
] as const;

export function WorkPreview({ locale }: { locale: Locale }) {
  const { work: text } = getHome(locale);
  const items = getFeaturedWork(locale);
  const { workCategories } = getCommon(locale);
  const workHref = getRoute(locale, "work");

  return (
    <section className="overflow-hidden py-section">
      <Container>
        <div className="grid-editorial gap-y-6">
          <TextReveal className="col-span-4 lg:col-span-6">
            <Heading>{text.title}</Heading>
          </TextReveal>
          <p className="col-span-4 text-lead lg:col-span-4 lg:col-start-8 lg:self-end">
            {text.lead}
          </p>
        </div>

        <ul className="grid-editorial mt-12 gap-y-12 lg:mt-20">
          {items.map((item, index) => {
            const layout = LAYOUT[index % LAYOUT.length];
            return (
              <li key={item.id} className={layout.cell}>
                <Link href={workHref} className="group block">
                  <ImageReveal className={cn(layout.ratio, "bg-mist")}>
                    <Image
                      src={getImageSrc(item.image)}
                      alt={item.imageAlt}
                      fill
                      sizes={layout.sizes}
                      className={cn(
                        "object-cover transition-transform duration-700 ease-cut group-hover:scale-105 motion-reduce:transition-none",
                        layout.focus,
                      )}
                    />
                  </ImageReveal>
                  <p className="mt-4 flex items-baseline justify-between gap-4">
                    <span className="font-display text-xl">{item.title}</span>
                    <span className="text-sm text-ink/70">
                      {workCategories[item.category]}
                    </span>
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-16 flex justify-end">
          <ButtonLink href={workHref} variant="text">
            {text.link}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
