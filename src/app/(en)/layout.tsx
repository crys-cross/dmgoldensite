import { RootDocument } from "@/components/site/root-document";

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
