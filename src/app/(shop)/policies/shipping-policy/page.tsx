import Link from "next/link";

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-20 font-sans">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-zinc-500 hover:text-white mb-12 inline-block uppercase text-[10px] tracking-widest font-bold">
          ← Back
        </Link>
        
        <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-16">
          Shipping policy
        </h1>
        
        <div className="prose prose-invert max-w-none text-zinc-400">
          <p className="text-lg mb-6">Bicycles:
            All bicycle orders will be signature required for delivery. If that will be an issue contact us prior to shipping**

Bicycles: Due to high shipping costs no returns. One way shipping we pay $200, To ship a bike back to us would be another $200. We can answer any question/measurement ahead of time to prevenet any issues.

If there is shipping damage from UPS we will take care of that. Every bike shipment is insured.

Parts/Accessories: We will accept returns new in orignal packaging. Minus the orginal shipping costs.</p>
        </div>
      </div>
    </main>
  );
}