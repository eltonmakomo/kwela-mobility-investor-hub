import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqGroups } from "@/config/offer";
import { Section, SectionIntro } from "./ui";

export function Faq() {
  return (
    <Section id="questions">
      <SectionIntro
        label="Questions"
        heading="Questions and answers"
        sentence="The questions investors ask most; every answer matches the Prospectus."
      />
      <div className="grid gap-10 lg:grid-cols-12">
        {faqGroups.map((group, gi) => (
          <div key={group.topic} className="contents">
            <h3 className="text-xl font-semibold text-primary lg:col-span-4 lg:pt-4">
              <span className="mr-3 inline-block h-1 w-8 bg-gold align-middle" aria-hidden="true" />
              {group.topic}
            </h3>
            <Accordion
              type="multiple"
              className="-mt-6 border-t border-border lg:col-span-8 lg:mt-0"
            >
              {group.items.map((item, i) => (
                <AccordionItem key={item.q} value={`${gi}-${i}`}>
                  <AccordionTrigger className="min-h-14 gap-4 text-base font-semibold text-foreground md:text-lg">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-[42rem] text-base">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </Section>
  );
}
