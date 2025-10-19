import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

export default function SuccessRoute() {
  return (
    <section className=" h-screen w-screen flex flex-col items-center justify-center ">
      <div className=" flex flex-col justify-center items-center rounded-md border-dashed p-8 text-center animate-in fade-in-50 ">
        <div className="flex size-20  items-center justify-center rounded-full bg-green-500/10">
          <Check className="size-10 text-green-500" />
        </div>
        <h2 className="mt-6 text-xl font-semibold">
          Success, We got your Message!
        </h2>
        <p className=" mt-2 mb-8 text-center text-sm text-muted-foreground ">
          Our team will come back to you shortly!
        </p>
        <Button asChild>
          <Link href="/">Go back to HomePage</Link>
        </Button>
      </div>
    </section>
  );
}
