import React from "react";
import { notFound } from "next/navigation";
import { getProductBySlug, PRODUCTS } from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const producto = getProductBySlug(slug);
  if (!producto) {
    return { title: "Producto no encontrado | Aires Boutique" };
  }
  return {
    title: `${producto.nombre} | Aires Boutique`,
    description: producto.descripcionBreve,
  };
}

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const producto = getProductBySlug(slug);

  if (!producto) {
    notFound();
  }

  return <ProductDetailClient producto={producto} />;
}
