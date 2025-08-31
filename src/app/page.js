import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="min-w-screen min-h-screen bg-white/500 ">
      <div className="text-white"> Halo</div>
      <Link href="/about">About Page</Link>
      
    </section>
  );
}
