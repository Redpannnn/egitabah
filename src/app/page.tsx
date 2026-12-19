import { Suspense } from "react";
import WeddingRoot from "@/components/wedding/WeddingRoot";

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-svh w-full items-center justify-center bg-[#f4ecdd]">
          <p className="font-script text-3xl text-[#7b2d26]">Egi &amp; Tabah</p>
        </div>
      }
    >
      <WeddingRoot />
    </Suspense>
  );
}
