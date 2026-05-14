import SocialProof from "@/components/SocialProof";
import BrandStory from "@/components/BrandStory";
import FeaturedProducts from "@/components/FeaturedProducts";
import HeaderHero from "@/components/HeaderHero";
import FeaturedCategories from "@/components/FeaturedCategories";
import SectionList from "@/components/SectionList";

export default function Home() {
  return (
    <>
      <HeaderHero />
      <FeaturedCategories />
      <SectionList />
      {/* <FeaturedProducts /> */}
      <BrandStory />
      <SocialProof />
    </>
  );
}
