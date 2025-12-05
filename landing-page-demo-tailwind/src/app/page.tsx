import { Container } from "@/components/container";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen relative [background:radial-gradient(125%_100%_at_50%_0%,#FFF_6.32%,_#E0F0FF_29.28%,_#E7EFFD_68.68%,_#FFF_100%)]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="max-w-6xl mx-auto relative h-full ">
          <div className="absolute top-0 bottom-0 left-0 min-w-[1.5px] bg-linear-to-b from-neutral-200 to-neutral-500"></div>
          <div className="absolute top-0 bottom-0 right-0 min-w-[1.5px] bg-linear-to-b from-neutral-200 to-neutral-500"></div>
        </div>
      </div>
      <Container className="relative z-10">
        <Navbar />
        <Hero />
      </Container>

      <div className="relative w-full ">
        <div className="h-px w-full absolute inset-x-0 bg-linear-to-r from-neutral-500/50 via-neutral-200 to-neutral-500 pointer-events-none z-0"></div>
        <div className="max-w-6xl mx-auto p-4">
          <Image
            draggable={false}
            loading="lazy"
            src="/hero-ui-v6.webp"
            alt="hero_image"
            width={500}
            height={300}
            className="rounded-2xl w-full object-cover object-center mx-auto"
          />
        </div>
      </div>
    </div>
  );
}
