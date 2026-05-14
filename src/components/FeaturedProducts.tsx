"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useGetPublicProductsQuery } from "@/store/slices/publicSlice";
import type { Product } from "@/types/product";

const ProductCard = ({ product }: { product: Product }) => {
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
        <button className="absolute inset-0 flex items-center justify-center bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 text-white font-semibold text-sm rounded-b-2xl backdrop-blur-sm cursor-pointer">
          View Details
        </button>
      </div>
    </Link>
  );
};

const FeaturedProducts = () => {
  const { data, isLoading, isError } = useGetPublicProductsQuery({ limit: 8 });

  if (isLoading) {
    return (
      <div className="w-full max-w-7xl mx-auto py-16 text-center">
        <div className="animate-pulse text-2xl font-serif">Loading products...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full max-w-7xl mx-auto py-8 text-center text-red-500">
        Error loading products. Please check your backend connection.
      </div>
    );
  }

  if (!data?.products || data.products.length === 0) {
    return null;
  }

  return (
    <section className="w-full max-w-7xl mx-auto pb-16 px-4 md:px-8">
      <ScrollReveal direction="down">
        <h2 className="text-3xl md:text-5xl text-center mb-10 font-serif text-primary font-semibold">
          New Arrivals
        </h2>
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.2} width="100%">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-4 min-w-full pb-2 px-2">
            {data.products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default FeaturedProducts;
