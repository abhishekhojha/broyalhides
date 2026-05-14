"use client";
import React, { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  Heart,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Minus,
  Plus,
  Loader2,
  LogIn,
  Package,
  Star,
  Truck,
  Shield,
  RotateCcw,
  Check,
  X,
  ZoomIn,
} from "lucide-react";
import {
  useGetProductBySlugQuery,
  useGetProductsQuery,
} from "@/store/slices/productsSlice";
import {
  useAddToCartMutation,
  useGetCartQuery,
  useUpdateCartItemMutation,
} from "@/store/slices/cartSlice";
import type { Product, Variant, ProductAttribute } from "@/types/product";
import { toast } from "sonner";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  // State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  // Check if user is logged in
  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);
    }
  }, []);

  // Fetch product data using product slug
  const {
    data: productData,
    isLoading,
    error,
  } = useGetProductBySlugQuery(slug);

  // Fetch related products (same category)
  const { data: relatedData } = useGetProductsQuery(
    {
      category:
        typeof productData?.product?.category === "object"
          ? productData?.product?.category?._id
          : productData?.product?.category,
      limit: 4,
    },
    {
      skip: !productData?.product?.category,
    }
  );

  // Cart data and mutations
  const { data: cartData } = useGetCartQuery(undefined, {
    skip: !isLoggedIn,
  });
  const [addToCart] = useAddToCartMutation();
  const [updateCartItem] = useUpdateCartItemMutation();

  const product = productData?.product;

  // Find cart item for this product (considering variant)
  const cartItem = useMemo(() => {
    if (!cartData?.items || !product) return null;
    return cartData.items.find((item: any) => {
      const itemProductId =
        typeof item.product === "string" ? item.product : item.product?._id;
      const itemVariantId = item.variant
        ? typeof item.variant === "string"
          ? item.variant
          : item.variant?._id
        : null;
      const currentVariantId = selectedVariant?._id || null;
      return (
        itemProductId === product._id && itemVariantId === currentVariantId
      );
    });
  }, [cartData, product, selectedVariant]);

  // Sync quantity from cart when product is in cart
  useEffect(() => {
    if (cartItem) {
      setQuantity(cartItem.quantity);
    } else {
      setQuantity(1);
    }
  }, [cartItem]);

  // Check if product is in cart
  const isProductInCart = !!cartItem;

  // Filter related products to exclude current product
  const relatedProducts = useMemo(() => {
    if (!relatedData?.products || !product) return [];
    return relatedData.products
      .filter((p) => p._id !== product._id)
      .slice(0, 4);
  }, [relatedData, product]);

  // Get the active price based on selected variant or base product
  const activePrice = useMemo(() => {
    if (selectedVariant) {
      return {
        price: selectedVariant.price,
        discountPrice: selectedVariant.discountPrice,
        stock: selectedVariant.stock,
      };
    }
    return {
      price: product?.price || 0,
      discountPrice: product?.discountPrice,
      stock: product?.stock || 0,
    };
  }, [selectedVariant, product]);

  // Get primary image or first image
  const getProductImage = (prod: Product, index: number = 0) => {
    if (!prod.images || prod.images.length === 0)
      return "/images/placeholder.png";
    return prod.images[index]?.url || prod.images[0]?.url;
  };

  // Get all product images including variant image
  const allImages = useMemo(() => {
    const images = product?.images || [];
    if (selectedVariant?.image) {
      return [
        { url: selectedVariant.image, isPrimary: true },
        ...images.filter((img) => img.url !== selectedVariant.image),
      ];
    }
    return images;
  }, [product, selectedVariant]);

  // Format price
  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString()}`;
  };

  // Get category name
  const getCategoryName = (category: any) => {
    if (typeof category === "string") return category;
    return category?.name || "";
  };

  // Get available variants grouped by attribute key
  const variantGroups = useMemo(() => {
    const variants = product?.variants as Variant[] | undefined;
    if (!variants || variants.length === 0) return {};

    const groups: Record<string, { value: string; variant: Variant }[]> = {};

    variants.forEach((variant) => {
      variant.attributes?.forEach((attr) => {
        if (!groups[attr.key]) {
          groups[attr.key] = [];
        }
        // Avoid duplicates
        if (!groups[attr.key].some((item) => item.value === attr.value)) {
          groups[attr.key].push({ value: attr.value, variant });
        }
      });
    });

    return groups;
  }, [product]);

  // Handle add to cart
  const handleAddToCart = async () => {
    if (!product) return;

    setIsAddingToCart(true);
    try {
      await addToCart({
        product: product._id,
        variant: selectedVariant?._id || undefined,
        quantity,
      }).unwrap();

      toast.success("Added to cart successfully!");
    } catch (error: any) {
      console.error("Failed to add to cart:", error);
      toast.error(
        error?.data?.message || "Failed to add to cart. Please try again."
      );
    } finally {
      setIsAddingToCart(false);
    }
  };

  // Handle quantity change - instant update with cart sync
  const handleQuantityChange = async (newQuantity: number) => {
    if (!product) return;

    // Update local state instantly
    setQuantity(newQuantity);

    // If product is in cart, sync to API
    if (isProductInCart) {
      try {
        await updateCartItem({
          product: product._id,
          variant: selectedVariant?._id || undefined,
          quantity: newQuantity,
        }).unwrap();
      } catch (error: any) {
        console.error("Failed to update cart:", error);
        // Revert on error
        if (cartItem) {
          setQuantity(cartItem.quantity);
        }
      }
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-black mx-auto mb-4" />
          <p className="text-gray-600">Loading product...</p>
        </div>
      </main>
    );
  }

  // Error state
  if (error || !product) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <X className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Product Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            Sorry, we couldn't find the product you're looking for. It may have
            been removed or the link is incorrect.
          </p>
          <Link href="/shop">
            <Button className="bg-black text-white hover:bg-gray-900 cursor-pointer">
              Back to Shop
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Breadcrumb */}
      <nav className="border-b border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 mt-16">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-medium text-gray-500">
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link
              href="/shop"
              className="hover:text-black transition-colors"
            >
              Shop
            </Link>
            {getCategoryName(product.category) && (
              <>
                <ChevronRight className="w-3 h-3" />
                <span className="hover:text-black cursor-pointer transition-colors">
                  {getCategoryName(product.category)}
                </span>
              </>
            )}
            <ChevronRight className="w-3 h-3" />
            <span className="text-black font-semibold">{product.title}</span>
          </div>
        </div>
      </nav>

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div
              className="relative aspect-square bg-gray-50 overflow-hidden cursor-zoom-in group border border-gray-100"
              onClick={() => setIsLightboxOpen(true)}
            >
              <img
                src={
                  allImages[selectedImageIndex]?.url || getProductImage(product)
                }
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/images/placeholder.png";
                }}
              />
              {/* Zoom icon */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors">
                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              {/* Sale badge */}
              {activePrice.discountPrice && (
                <Badge className="absolute top-4 left-4 bg-black text-white border-none">
                  Sale
                </Badge>
              )}
              {/* Favorite button */}
              {isLoggedIn && (
                <Button
                  size="icon"
                  variant="secondary"
                  className={`absolute top-4 right-4 rounded-full shadow-md backdrop-blur-sm border transition-all cursor-pointer ${
                    isFavorite
                      ? "bg-black text-white hover:bg-gray-900"
                      : "bg-white/80 text-gray-700 hover:bg-gray-200"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFavorite(!isFavorite);
                  }}
                >
                  <Heart
                    className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`}
                  />
                </Button>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {allImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedImageIndex === index
                        ? "border-black"
                        : "border-gray-100 hover:border-gray-400"
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={`${product.title} - View ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "/images/placeholder.png";
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Category & Brand */}
            <div className="flex items-center gap-3">
              {getCategoryName(product.category) && (
                <Badge
                  variant="secondary"
                  className="text-xs uppercase tracking-wider"
                >
                  {getCategoryName(product.category)}
                </Badge>
              )}
              {product.brand && (
                <span className="text-sm text-gray-500">{product.brand}</span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-black font-serif leading-tight">
              {product.title}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-4 mt-2">
              {activePrice.discountPrice ? (
                <>
                  <span className="text-3xl md:text-4xl font-bold text-black font-serif">
                    {formatPrice(activePrice.discountPrice)}
                  </span>
                  <span className="text-xl text-gray-400 line-through font-serif">
                    {formatPrice(activePrice.price)}
                  </span>
                  <Badge className="bg-black text-white px-3 py-1 text-sm tracking-wide border-none rounded-sm">
                    SAVE {Math.round(
                      ((activePrice.price - activePrice.discountPrice) /
                        activePrice.price) *
                        100
                    )}
                    %
                  </Badge>
                </>
              ) : (
                <span className="text-3xl md:text-4xl font-bold text-black font-serif">
                  {formatPrice(activePrice.price)}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {activePrice.stock > 0 ? (
                activePrice.stock < 10 ? (
                  <>
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <span className="text-orange-600 font-medium">
                      Only {activePrice.stock} left in stock
                    </span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-green-600 font-medium">In Stock</span>
                  </>
                )
              ) : (
                <>
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                  <span className="text-red-600 font-medium">Out of Stock</span>
                </>
              )}
            </div>

            {/* Excerpt */}
            {product.excerpt && (
              <p className="text-gray-600 leading-relaxed text-lg font-light pt-2">
                {product.excerpt}
              </p>
            )}

            {/* Variant Selection */}
            {Object.keys(variantGroups).length > 0 && (
              <div className="space-y-5 pt-6 border-t border-gray-200">
                {Object.entries(variantGroups).map(([key, items]) => (
                  <div key={key}>
                    <label className="block text-sm font-semibold tracking-wider uppercase text-black mb-3">
                      {key}
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {items.map((item, index) => {
                        const isSelected = selectedVariant?._id === item.variant._id;
                        return (
                          <button
                            key={index}
                            onClick={() => setSelectedVariant(item.variant)}
                            className={`px-5 py-3 rounded-none border-2 transition-all cursor-pointer text-sm font-bold tracking-wider ${
                              isSelected
                                ? "border-black bg-black text-white"
                                : "border-gray-200 bg-white hover:border-black text-gray-900"
                            }`}
                          >
                            {item.value}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="space-y-4 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-4">
                {/* Quantity Selector */}
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() =>
                      handleQuantityChange(Math.max(1, quantity - 1))
                    }
                    disabled={quantity <= 1}
                    className="px-4 py-3 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 py-3 font-medium text-gray-900 min-w-[60px] text-center border-x border-gray-200">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      handleQuantityChange(
                        Math.min(activePrice.stock, quantity + 1)
                      )
                    }
                    disabled={quantity >= activePrice.stock}
                    className="px-4 py-3 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Total Price for Quantity */}
                <div className="text-lg font-semibold text-gray-900">
                  Total:{" "}
                  {formatPrice(
                    (activePrice.discountPrice || activePrice.price) * quantity
                  )}
                </div>
              </div>

              {/* Add to Cart / Login Button */}
              {isLoggedIn ? (
                isProductInCart ? (
                  <Link href="/cart" className="block">
                    <Button
                      size="lg"
                      className="w-full bg-white text-black border-2 border-black hover:bg-gray-100 py-7 text-lg font-bold tracking-wider uppercase cursor-pointer rounded-none"
                    >
                      <ShoppingCart className="w-5 h-5 mr-3" />
                      View Cart
                    </Button>
                  </Link>
                ) : (
                  <Button
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={activePrice.stock === 0 || isAddingToCart}
                    className="w-full bg-black text-white hover:bg-gray-900 py-7 text-lg font-bold tracking-wider uppercase cursor-pointer rounded-none disabled:opacity-50"
                  >
                    {isAddingToCart ? (
                      <Loader2 className="w-5 h-5 animate-spin mr-3" />
                    ) : (
                      <ShoppingCart className="w-5 h-5 mr-3" />
                    )}
                    {isAddingToCart ? "Adding..." : "Add to Cart"}
                  </Button>
                )
              ) : (
                <Link href="/login" className="block">
                  <Button
                    size="lg"
                    className="w-full bg-black text-white hover:bg-gray-900 py-7 text-lg font-bold tracking-wider uppercase cursor-pointer rounded-none"
                  >
                    <LogIn className="w-5 h-5 mr-3" />
                    Login to Buy
                  </Button>
                </Link>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="text-center">
                <Truck className="w-6 h-6 mx-auto text-gray-600 mb-1" />
                <p className="text-xs text-gray-500">Free Delivery</p>
              </div>
              <div className="text-center">
                <Shield className="w-6 h-6 mx-auto text-gray-600 mb-1" />
                <p className="text-xs text-gray-500">Secure Payment</p>
              </div>
              <div className="text-center">
                <RotateCcw className="w-6 h-6 mx-auto text-gray-600 mb-1" />
                <p className="text-xs text-gray-500">30-Day Returns</p>
              </div>
            </div>

            {/* SKU */}
            {product.SKU && (
              <p className="text-xs text-gray-500 pt-4">SKU: {product.SKU}</p>
            )}
          </div>
        </div>
      </section>

      {/* Product Description & Details Layout */}
      <section className="bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Column: Description & Excerpt */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold text-black mb-6 font-serif">
                The Details
              </h2>
              <div
                className={`prose prose-gray max-w-none 
                  prose-ul:list-disc prose-ul:ml-6
                  text-lg font-light leading-relaxed
                  [&_*]:!bg-transparent [&_*]:!font-[inherit] [&_*]:!text-gray-600
                  [&_strong]:!text-black [&_strong]:!font-semibold
                  [&_p]:!my-3 [&_ul]:!my-3 [&_ol]:!my-3 [&_li]:!my-1
                  [&_h1]:!my-4 [&_h2]:!my-4 [&_h3]:!my-3
                  ${
                    !showFullDescription &&
                    (product.description || product.excerpt || "").length > 500
                      ? "max-h-48 overflow-hidden relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-16 after:bg-gradient-to-t after:from-white after:to-transparent"
                      : ""
                  }`}
                dangerouslySetInnerHTML={{

                  __html: product.description || product.excerpt || "A premium offering from Broyal, crafted with exceptional attention to detail. Experience the perfect blend of tradition and modern design.",
                }}
              />
              {(product.description || product.excerpt || "").length > 500 && (
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="text-black font-semibold mt-4 hover:underline cursor-pointer uppercase tracking-wider text-sm"
                >
                  {showFullDescription ? "Show Less" : "Read More"}
                </button>
              )}
            </div>

            {/* Right Column: Specs & Accordions */}
            <div className="lg:col-span-5 space-y-6">
              {/* Dynamic Attributes */}
              {product.attributes && product.attributes.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-black mb-4 font-serif">
                    Specifications
                  </h3>
                  <div className="space-y-2">
                    {product.attributes.map((attr, index) => (
                      <div
                        key={index}
                        className="flex justify-between py-3 border-b border-gray-100"
                      >
                        <span className="text-gray-500">{attr.key}</span>
                        <span className="text-black font-medium text-right">
                          {attr.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Static Accordions for Polish */}
              <div className="border-t border-gray-200 divide-y divide-gray-200">
                <details className="group" open>
                  <summary className="flex justify-between items-center font-medium cursor-pointer list-none py-4 text-black hover:text-gray-600 transition-colors">
                    <span className="font-serif text-lg">Materials & Care</span>
                    <span className="transition group-open:rotate-180">
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </summary>
                  <div className="text-gray-600 font-light mt-2 mb-4 leading-relaxed">
                    Crafted from premium genuine leather. To maintain the quality, wipe clean with a damp cloth and treat with specialized leather conditioner every few months. Avoid prolonged exposure to direct sunlight and moisture.
                  </div>
                </details>

                <details className="group">
                  <summary className="flex justify-between items-center font-medium cursor-pointer list-none py-4 text-black hover:text-gray-600 transition-colors">
                    <span className="font-serif text-lg">Shipping & Returns</span>
                    <span className="transition group-open:rotate-180">
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </summary>
                  <div className="text-gray-600 font-light mt-2 mb-4 leading-relaxed">
                    Enjoy free shipping on all orders over ₹2000. Standard delivery takes 3-5 business days. If you're not completely satisfied, you can return your unused item within 30 days of purchase for a full refund.
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
            <div className="flex items-end justify-between mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-black font-serif">
                You May Also Like
              </h2>
              <Link
                href="/shop"
                className="text-black font-semibold hover:underline transition-all flex items-center gap-1 tracking-wider text-sm uppercase"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct._id}
                  href={`/shop/${relatedProduct.slug}`}
                  className="group relative rounded-md overflow-hidden flex flex-col cursor-pointer bg-white"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="relative w-full aspect-[4/5] bg-gray-100">
                    <img
                      src={getProductImage(relatedProduct)}
                      alt={relatedProduct.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "/images/placeholder.png";
                      }}
                    />
                    {relatedProduct.discountPrice && (
                      <Badge className="absolute top-4 left-4 bg-black text-white border-none rounded-sm px-2 py-1 text-xs tracking-wider">
                        SALE
                      </Badge>
                    )}
                  </div>
                  <div className="flex-1 flex flex-col p-5 bg-black text-left">
                    <h3 className="text-lg font-bold text-white mb-2 truncate font-serif">
                      {relatedProduct.title}
                    </h3>
                    <div className="mt-auto">
                      {relatedProduct.discountPrice ? (
                        <div className="flex items-baseline gap-2">
                          <span className="text-gray-400 text-sm font-semibold line-through">
                            {formatPrice(relatedProduct.price)}
                          </span>
                          <span className="text-white text-lg font-bold">
                            {formatPrice(relatedProduct.discountPrice)}
                          </span>
                        </div>
                      ) : (
                        <span className="text-white text-lg font-bold">
                          {formatPrice(relatedProduct.price)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors cursor-pointer"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Navigation arrows */}
          {allImages.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImageIndex((i) =>
                    i > 0 ? i - 1 : allImages.length - 1
                  );
                }}
                className="absolute left-4 text-white hover:text-gray-300 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-10 h-10" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImageIndex((i) =>
                    i < allImages.length - 1 ? i + 1 : 0
                  );
                }}
                className="absolute right-4 text-white hover:text-gray-300 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-10 h-10" />
              </button>
            </>
          )}

          <img
            src={allImages[selectedImageIndex]?.url || getProductImage(product)}
            alt={product.title}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/images/placeholder.png";
            }}
          />

          {/* Image counter */}
          {allImages.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
              {selectedImageIndex + 1} / {allImages.length}
            </div>
          )}
        </div>
      )}
    </main>
  );
}
