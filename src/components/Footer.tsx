
import { Instagram, Facebook } from "lucide-react";

const Footer = () => (
  <footer className="w-full bg-background border-t border-border">
    <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10 lg:py-12 flex flex-col md:flex-row items-center md:items-baseline justify-center md:justify-between gap-4 sm:gap-5 md:gap-6 lg:gap-8">
      <div className="flex flex-col items-center md:items-start mr-0 md:mr-4 lg:mr-6 flex-shrink-0">
        <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold MyFont tracking-wide text-primary mb-1 sm:mb-2">BROYAL</span>
        <span className="text-xs sm:text-sm md:text-sm lg:text-base text-muted-foreground text-center md:text-left">Premium Leather Goods & Modern Design</span>
        <span className="text-[10px] sm:text-xs md:text-xs lg:text-sm text-muted-foreground mt-1 sm:mt-2">© {new Date().getFullYear()} Broyal. All rights reserved.</span>
      </div>
      <nav className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 w-full md:w-auto text-sm text-muted-foreground gap-2 sm:gap-3 md:gap-4 lg:gap-18 text-center md:text-left">
        <div>
          <span className="font-semibold text-primary mb-1 sm:mb-2 md:mb-3 block text-sm">Shop</span>
          <ul className="space-y-0.5 sm:space-y-1 md:space-y-1.5">
            <li><a href="/shop" className="hover:text-primary transition-colors inline-block">Shop All</a></li>
            <li><a href="/shop/jackets" className="hover:text-primary transition-colors inline-block">Jackets</a></li>
            <li><a href="/shop/shoes" className="hover:text-primary transition-colors inline-block">Shoes</a></li>
            <li><a href="/shop/bags" className="hover:text-primary transition-colors inline-block">Bags</a></li>
            <li><a href="/shop/accessories" className="hover:text-primary transition-colors inline-block">Accessories</a></li>
          </ul>
        </div>
        <div>
          <span className="font-semibold text-primary mb-1 sm:mb-2 md:mb-3 block text-sm">Account</span>
          <ul className="space-y-0.5 sm:space-y-1 md:space-y-1.5">
            <li><a href="/cart" className="hover:text-primary transition-colors inline-block">Cart</a></li>
            <li><a href="/wishlist" className="hover:text-primary transition-colors inline-block">Wishlist</a></li>
            <li><a href="/orders" className="hover:text-primary transition-colors inline-block">Orders</a></li>
            <li><a href="/returns" className="hover:text-primary transition-colors inline-block">Returns</a></li>
          </ul>
        </div>
        <div>
          <span className="font-semibold text-primary mb-1 sm:mb-2 md:mb-3 block text-sm">Support</span>
          <ul className="space-y-0.5 sm:space-y-1 md:space-y-1.5">
            <li><a href="/faq" className="hover:text-primary transition-colors inline-block">FAQ</a></li>
            <li><a href="/privacy-policy" className="hover:text-primary transition-colors inline-block">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <span className="font-semibold text-primary mb-1 sm:mb-2 md:mb-3 block text-sm">Company</span>
          <ul className="space-y-0.5 sm:space-y-1 md:space-y-1.5">
            <li><a href="/about" className="hover:text-primary transition-colors inline-block">About</a></li>
            <li><a href="/contact" className="hover:text-primary transition-colors inline-block">Contact</a></li>
            <li><a href="/" className="hover:text-primary transition-colors inline-block">Home</a></li>
          </ul>
        </div>
      </nav>
      <div className="flex gap-3 sm:gap-4 md:gap-4 lg:gap-5 flex-shrink-0 justify-center md:justify-start">
        <a href="https://instagram.com/broyal" target="_blank" rel="noopener" aria-label="Instagram" className="text-primary hover:text-primary/80 transition-colors">
          <Instagram className="w-5 h-5 sm:w-6 sm:h-6 md:w-6 md:h-6 lg:w-7 lg:h-7" strokeWidth={2} />
        </a>
        <a href="https://facebook.com/broyal" target="_blank" rel="noopener" aria-label="Facebook" className="text-primary hover:text-primary/80 transition-colors">
          <Facebook className="w-5 h-5 sm:w-6 sm:h-6 md:w-6 md:h-6 lg:w-7 lg:h-7" strokeWidth={2} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
