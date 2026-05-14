import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Terms and Conditions | Broyal",
  description: "Read our terms and conditions before using our website or placing an order.",
};

export default function TermsConditionsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900 pb-20">
      {/* Breadcrumb */}
      <nav className="border-b border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 mt-16">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-medium text-gray-500">
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-black font-semibold">Terms and Conditions</span>
          </div>
        </div>
      </nav>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-black font-serif mb-8">
          Terms and Conditions
        </h1>
        <p className="text-gray-500 mb-12 text-sm">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="prose prose-gray max-w-none prose-p:my-4 prose-p:text-gray-600 prose-p:leading-relaxed prose-h2:font-serif prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:text-black prose-li:text-gray-600 prose-li:my-1 text-lg font-light">
          <p>
            Welcome to Broyal. These terms and conditions outline the rules and regulations for the use of Broyal's Website.
          </p>
          <p>
            By accessing this website we assume you accept these terms and conditions. Do not continue to use Broyal if you do not agree to take all of the terms and conditions stated on this page.
          </p>

          <h2>1. Terminology</h2>
          <p>
            The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice and all Agreements: "Client", "You" and "Your" refers to you, the person log on this website and compliant to the Company’s terms and conditions. "The Company", "Ourselves", "We", "Our" and "Us", refers to our Company. 
          </p>

          <h2>2. License</h2>
          <p>
            Unless otherwise stated, Broyal and/or its licensors own the intellectual property rights for all material on Broyal. All intellectual property rights are reserved. You may access this from Broyal for your own personal use subjected to restrictions set in these terms and conditions.
          </p>
          <p>You must not:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Republish material from Broyal</li>
            <li>Sell, rent or sub-license material from Broyal</li>
            <li>Reproduce, duplicate or copy material from Broyal</li>
            <li>Redistribute content from Broyal</li>
          </ul>

          <h2>3. Products and Pricing</h2>
          <p>
            All products listed on the website, their descriptions, and their prices are each subject to change. Broyal reserves the right, at any time, to modify, suspend, or discontinue the sale of any product with or without notice. In the event a product is listed at an incorrect price, we reserve the right to refuse or cancel any orders placed for the product listed at the incorrect price.
          </p>

          <h2>4. Payments</h2>
          <p>
            Payment must be received by us prior to our acceptance of an order. We accept payments through highly secure third-party payment gateways. We do not store any of your credit card or financial information.
          </p>

          <h2>5. Returns and Refunds</h2>
          <p>
            Our Returns and Refunds policy is available on our website and forms part of these Terms and Conditions. Please review our Returns Policy prior to making a purchase.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            In no event shall Broyal, nor any of its officers, directors and employees, shall be held liable for anything arising out of or in any way connected with your use of this Website whether such liability is under contract. Broyal, including its officers, directors and employees shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of this Website.
          </p>

          <h2>7. Contact Information</h2>
          <p>
            If you have any queries regarding any of our terms, please contact us at support@broyal.in.
          </p>
        </div>
      </section>
    </main>
  );
}
