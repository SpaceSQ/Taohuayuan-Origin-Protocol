import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TaocrossRouteStage } from "@/components/TaocrossRouteStage";
import { FEDERATED_TARGETS, federationLang } from "@/lib/federated-routes";

export function generateStaticParams() {
  return Object.keys(FEDERATED_TARGETS).map((federatedRoute) => ({ federatedRoute }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ federatedRoute: string }> }): Promise<Metadata> {
  const { federatedRoute } = await params;
  const target = FEDERATED_TARGETS[federatedRoute];
  if (!target) return {};
  return {
    title: `${federatedRoute} · Taohuayuan World`,
    description: `Embedded from https://www.taocross.world${target}`,
    alternates: { canonical: `https://www.taocross.world${target}` },
  };
}

export default async function FederatedRoutePage({
  params,
  searchParams,
}: {
  params: Promise<{ federatedRoute: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { federatedRoute } = await params;
  const targetPath = FEDERATED_TARGETS[federatedRoute];
  if (!targetPath) notFound();
  const query = await searchParams;
  return <TaocrossRouteStage targetPath={targetPath} initialLang={federationLang(query.lang)} />;
}
