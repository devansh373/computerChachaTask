import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import About from "@/components/About";

export default function Home() {
  return (
    <main className="bg-[#171717] overflow-hidden"
    >
      <Navbar />
      <Hero />
      <Brands />
      <About/>
    </main>
  );
}
