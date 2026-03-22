import type { Metadata } from "next";

import { RepertoirePage } from "@/features/repertoire/repertoire-page";

export const metadata: Metadata = {
  title: "Repertoire"
};

export default function Page() {
  return <RepertoirePage />;
}
