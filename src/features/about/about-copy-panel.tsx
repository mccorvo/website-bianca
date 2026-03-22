import type { CopyBlock } from "@/types/content";

type AboutCopyPanelProps = {
  block: CopyBlock;
};

const placeholderCopyMatchers = [
  {
    pattern: /training,\s*repertoire,\s*studies,\s*and work history/i,
    text: "A fuller biography, including training, repertoire, studies, and work history, will be shared soon."
  },
  {
    pattern: /previous expertise/i,
    text: "Additional background and previous expertise details will be shared soon."
  }
] as const;

function isPlaceholderBlock(block: CopyBlock) {
  return block.status === "placeholder" || block.text.trim().startsWith("[TODO");
}

function getPublicAboutText(block: CopyBlock) {
  const trimmedText = block.text.trim();

  if (!isPlaceholderBlock(block)) {
    return trimmedText;
  }

  const matchedPlaceholder = placeholderCopyMatchers.find(({ pattern }) => pattern.test(trimmedText));

  if (matchedPlaceholder) {
    return matchedPlaceholder.text;
  }

  return "More about Bianca will be shared soon.";
}

export function AboutCopyPanel({ block }: AboutCopyPanelProps) {
  const isPlaceholder = isPlaceholderBlock(block);
  const paragraphs = getPublicAboutText(block)
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div
      className={[
        "rounded-[2rem] border p-6 shadow-card sm:p-8",
        isPlaceholder
          ? "border-bronze/15 bg-[linear-gradient(180deg,rgba(255,253,250,0.96),rgba(246,239,229,0.92))]"
          : "border-white/70 bg-white/88"
      ].join(" ")}
    >
      <div
        aria-hidden="true"
        className={["h-px w-16", isPlaceholder ? "bg-bronze/25" : "bg-stone-300/70"].join(" ")}
      />
      <div className="mt-5 space-y-5">
        {paragraphs.map((paragraph, index) => (
          <p
            key={`${index}-${paragraph.slice(0, 24)}`}
            className={["text-base leading-8 sm:text-lg", isPlaceholder ? "text-stone-600" : "text-stone-700"].join(" ")}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
