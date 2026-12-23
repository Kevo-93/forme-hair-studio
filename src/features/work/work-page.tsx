import { TextReveal } from "@/components/motion/text-reveal";
import { BookingCta } from "@/components/sections/booking-cta";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getCommon, getWork, getWorkPage } from "@/content";
import { getImageSrc } from "@/content/images";
import type { Locale } from "@/lib/routes";
import { WorkGallery, type GalleryPhoto } from "./work-gallery";

export function WorkPage({ locale }: { locale: Locale }) {
  const text = getWorkPage(locale);
  const { workCategories } = getCommon(locale);

  const photos: GalleryPhoto[] = getWork(locale).map((item) => ({
    id: item.id,
    title: item.title,
    category: workCategories[item.category],
    categoryKey: item.category,
    src: getImageSrc(item.image),
    alt: item.imageAlt,
  }));

  return (
    <>
      <Container className="grid-editorial gap-y-8 pb-16 pt-40 lg:pb-20 lg:pt-48">
        <TextReveal className="col-span-4 lg:col-span-7">
          <Heading as="h1" size="hero">
            {text.title}
          </Heading>
        </TextReveal>
        <div className="col-span-4 lg:col-span-5 lg:col-start-8 lg:self-end">
          <p className="text-lead">{text.lead}</p>
          <p className="mt-4 text-sm text-ink/70">{text.demoNote}</p>
        </div>
      </Container>

      <Container className="pb-section">
        <WorkGallery photos={photos} categories={workCategories} text={text} />
      </Container>

      <BookingCta locale={locale} />
    </>
  );
}
