import { notFound } from "next/navigation";
import { getTerritoryById, territories } from "@/lib/data";
import SponsorClient from "./SponsorClient";

export async function generateStaticParams() {
  return territories.map((t) => ({ id: t.id }));
}

interface Props {
  params: { id: string };
}

export default function SponsorPage({ params }: Props) {
  const territory = getTerritoryById(params.id);
  if (!territory) notFound();

  return <SponsorClient territory={territory} />;
}
