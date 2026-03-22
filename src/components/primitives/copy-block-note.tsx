import type { CopyBlock } from "@/types/content";

type CopyBlockNoteProps = {
  block: CopyBlock;
  placeholderText?: string;
};

const defaultPlaceholderText = "Further details will be shared soon.";

function getPublicCopyText(block: CopyBlock, placeholderText?: string) {
  const trimmedText = block.text.trim();

  if (block.status === "placeholder" || trimmedText.startsWith("[TODO")) {
    return placeholderText ?? defaultPlaceholderText;
  }

  return trimmedText;
}

export function CopyBlockNote({ block, placeholderText }: CopyBlockNoteProps) {
  return <p className="text-base leading-7 text-stone-700">{getPublicCopyText(block, placeholderText)}</p>;
}
