"use client";

import React from "react";
import { useGetSectionsQuery } from "@/store/slices/publicSlice";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { Product } from "@/types/product";

const SectionProductCard = ({ product }: { product: Product }) => {
  const imageUrl = product.images?.[0]?.url || "/images/fshoes.png";
  const displayPrice = `₹${product.price}`;
  const displayDiscountPrice = product.discountPrice ? `₹${product.discountPrice}` : null;

  return (
    <Link 
      href={`/shop/${product.slug}`}
      className="group relative rounded-md overflow-hidden min-w-[270px] max-w-[340px] flex flex-col cursor-pointer"
      style={{ textDecoration: 'none' }}
    >
      <div className="relative w-full aspect-[4/5]">
        <Image
          src={imageUrl}
          alt={product.title}
          fill
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
          priority={false}
          unoptimized={true}
        />
      </div>
      <div className="flex-1 flex flex-col justify-between p-4 bg-black text-left">
        <div>
          <h3 className="text-lg font-bold text-white mb-1 truncate font-serif">{product.title}</h3>
          {displayDiscountPrice ? (
            <>
              <span className="text-gray-400 text-base font-semibold line-through">{displayPrice}</span>
              <span className="text-gray-200 text-lg font-bold"> {displayDiscountPrice}</span>
            </>
          ) : (
            <span className="text-gray-200 text-base font-semibold">{displayPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

const SectionList = () => {
  const { data, isLoading, isError } = useGetSectionsQuery();

  if (isLoading) return null;
  
  if (isError) {
    return (
      <div className="w-full max-w-7xl mx-auto py-8 text-center text-red-500">
        Error loading sections.
      </div>
    );
  }

  if (!data?.sections || data.sections.length === 0) return null;

  return (
    <>
      {data.sections.filter(s => s.isActive && s.products?.length > 0).map((section: any) => (
        <section key={section._id} className="w-full max-w-7xl mx-auto pb-16 px-4 md:px-8">
          <ScrollReveal direction="down">
            <h2 className="text-3xl md:text-5xl text-center mb-10 font-serif text-primary font-semibold">
              {section.title}
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2} width="100%">
            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex gap-4 min-w-full pb-2 px-2">
                {section.products.map((product: Product) => (
                  <SectionProductCard key={product._id} product={product} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>
      ))}
    </>
  );
};

export default SectionList;
