import { notFound } from "next/navigation";
import { getTerritoryById, territories } from "@/lib/data";
import CollectibleClient from "./CollectibleClient";

export async function generateStaticParams() {
  return territories.map((t) => ({ id: t.id }));
}

interface Props {
  params: { id: string };
}

export default function CollectiblePage({ params }: Props) {
  const territory = getTerritoryById(params.id);
  if (!territory) notFound();

  return <CollectibleClient territory={territory} />;
}
