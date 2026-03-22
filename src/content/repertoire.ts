import { createCopyBlock } from "@/content/metadata";
import type { RepertoirePageContent } from "@/types/content";

export const repertoirePageContent: RepertoirePageContent = {
  route: "/repertoire",
  title: "Repertoire",
  eyebrow: "Repertoire",
  intro: createCopyBlock({
    text: "For singers working across opera, recital, sacred music, and curated events, a repertoire page helps presenters and collaborators understand artistic focus at a glance. This version is designed as a practical overview: clear enough for programming conversations, but elegant enough to belong in a refined public portfolio.",
    status: "canonical",
    sourceLabel: "Architectural extension proposed for portfolio usability.",
    sourceStatus: "derived",
    documents: []
  }),
  purposeHeading: "Why this page matters",
  purposeText:
    "A repertoire page gives musical directors, venues, and private clients a faster way to understand stylistic strengths, possible programme directions, and the kinds of collaborations a performer can shape. It turns biography into something bookable.",
  categories: [
    {
      title: "Baroque and Early Music",
      description: "Ideal for historically informed concert programmes, chamber collaborations, and intimate recital settings.",
      items: [
        "Bach cantatas, sacred repertoire, and recital-led programmes",
        "Handel arias and dramatic concert selections",
        "Couperin, French baroque repertoire, and early sacred music",
        "Programmes shaped around composer portraits or historical themes"
      ]
    },
    {
      title: "Classical and Mozart Repertoire",
      description: "Suitable for concert stages, opera excerpts, and lyric recital programmes with strong narrative structure.",
      items: [
        "Mozart concert and operatic repertoire",
        "Aria and Lied evenings with piano collaboration",
        "Sacred classical works for church and festival settings",
        "Programme combinations balancing familiar works with rarer discoveries"
      ]
    },
    {
      title: "Opera and Stage Selections",
      description: "Useful for artistic directors who want a quick sense of stage profile and dramatic range.",
      items: [
        "Opera scenes and excerpt-based recital curation",
        "Roles and selections suited to lyric and character-focused programming",
        "Concert performances that combine spoken framing with staged excerpts",
        "Flexible formats for festivals, salons, and educational events"
      ]
    },
    {
      title: "Custom Concert Concepts",
      description: "Especially helpful for venues, private hosts, and cross-disciplinary collaborators looking for a tailored evening.",
      items: [
        "Theme-led recital concepts built around place, text, or era",
        "Short-form concert formats for museums and cultural institutions",
        "Seasonal and liturgical programmes for sacred spaces",
        "Collaborative programme development for intimate private events"
      ]
    }
  ],
  planningNotesHeading: "Programming notes",
  planningNotes: [
    "Programmes can be adapted to recital, sacred, and salon-style formats.",
    "Repertoire discussions can be shaped around venue size, instrumentation, language, and audience.",
    "A page like this is especially valuable for classical singers because it helps turn artistic identity into a clearer booking conversation."
  ],
  ctaLabel: "Discuss a programme",
  ctaHref: "/contact"
};
