"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useGetPublicCategoriesQuery } from "@/store/slices/publicSlice";
import type { Category } from "@/types/category";

const CategoryBox = ({ category }: { category: Category }) => (
  <Link
    href={`/shop?category=${category.slug}`}
    className="group relative w-full h-full block aspect-[4/5] overflow-hidden shadow-xl transition-transform bg-black/70"
    style={{ textDecoration: 'none' }}
  >
    <Image
      src={category.image || "/images/fshoes.png"}
      alt={category.name}
      className="absolute inset-0 w-full h-full object-cover object-center z-0 transition-opacity group-hover:opacity-80"
      loading="lazy"
      fill
      unoptimized={true}
    />
    <div className="relative z-10 flex flex-col justify-end h-full p-6 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-center">
      <h3 className="text-2xl md:text-3xl font-semibold text-white mb-2 drop-shadow-lg font-serif">{category.name}</h3>
    </div>
  </Link>
);

const FeaturedCategories = () => {
  const { data, isLoading, isError } = useGetPublicCategoriesQuery();

  if (isLoading) {
    return (
      <div className="w-full max-w-7xl mx-auto py-16 text-center">
        <div className="animate-pulse text-2xl font-serif">Loading categories...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full max-w-7xl mx-auto py-8 text-center text-red-500">
        Error loading categories. Please check your backend connection.
      </div>
    );
  }

  if (!data?.categories || data.categories.length === 0) {
    return null;
  }

  // Filter to show only top-level categories or a subset if needed
  const displayCategories = data.categories.slice(0, 4);

  return (
    <section className="w-full max-w-7xl mx-auto py-16 px-4 md:px-8">
      <ScrollReveal direction="down">
        <h2 className="text-3xl md:text-5xl text-center mb-10 font-serif text-primary font-semibold">
          Featured Categories
        </h2>
      </ScrollReveal>
      <div className="flex flex-col md:flex-row justify-center items-center gap-4">
        {displayCategories.map((cat, idx) => (
          <ScrollReveal 
            key={cat._id} 
            delay={idx * 0.15} 
            className="flex-1 min-w-[220px] max-w-xs"
            width="100%"
          >
            <CategoryBox category={cat} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCategories;
