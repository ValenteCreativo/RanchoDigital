import { notFound } from "next/navigation";
import { getTerritoryById, territories } from "@/lib/data";
import TerritoryClient from "./TerritoryClient";

export async function generateStaticParams() {
  return territories.map((t) => ({ id: t.id }));
}

interface Props {
  params: { id: string };
}

export default function TerritoryPage({ params }: Props) {
  const territory = getTerritoryById(params.id);
  if (!territory) notFound();

  return <TerritoryClient territory={territory} />;
}
