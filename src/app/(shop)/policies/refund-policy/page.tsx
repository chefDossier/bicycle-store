import Link from "next/link";

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-20 font-sans">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-zinc-500 hover:text-white mb-12 inline-block uppercase text-[10px] tracking-widest font-bold">
          ← Back
        </Link>
        
        <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-16">
          Refund Policy
        </h1>
        
        <div className="prose prose-invert max-w-none text-zinc-400">
          <p className="text-lg mb-6">Bicycles:
            Due to the high cost of shipping, we do not accept returns on bicycles. Outbound shipping typically costs $220 or more, and return shipping would incur an additional $220+. Additionally, once a bicycle is assembled, it cannot be repacked into its original box correctly.

            To help prevent any issues, we are happy to answer any questions or provide measurements before you make a purchase.

            If your bike arrives damaged during shipping, we will take care of it. All bicycle shipments are fully insured through UPS.

            Parts & Accessories:
            We accept returns on parts and accessories as long as they are unused and in their original packaging. Please note that original shipping costs will be deducted from your refund.</p>
        </div>
      </div>
    </main>
  );
}