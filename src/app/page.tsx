import { ContactCTA } from "@/components/sections/ContactCTA";
import { Experience } from "@/components/sections/Experience";
import { Facts } from "@/components/sections/Facts";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="reveal d4">
        <Facts />
      </div>
      <div
        aria-hidden="true"
        className="halftone halftone-wide mask-fade-x my-2 h-6 w-full opacity-[0.18]"
      />
      <SelectedWork />
      <Experience />
      <div
        aria-hidden="true"
        className="halftone halftone-wide mask-fade-x my-2 h-10 w-full opacity-[0.15]"
      />
      <ContactCTA />
    </>
  );
}
