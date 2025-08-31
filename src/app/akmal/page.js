import Image from "next/image";

const coffeeMenu = [
  {
    name: "Caramel Machiato2.0",
    price: "Rp 32.000,-",
    desc: "Kopinya mas rusdi kalau lagi lembur.",
    img: "/caramel2.svg",
  },
  {
    name: "Caramel Machiato",
    price: "Rp 25.000,-",
    desc: "Yo Ndak Tau Kok Tanya Saya.",
    img: "/caramel.svg",
  },
  {
    name: "Kopi Ireng",
    price: "Rp 18.000,-",
    desc: "Kopi hitam favoritnya mas Amba loh ya .",
    img: "/kopiireng.svg",
  },
  {
    name: "Americano",
    price: "Rp 16.000,-",
    desc: "Kopi rasa DessertEagle.",
    img: "/americano.svg",
  },
];

function HeroSection() {
  return (
    <section className="bg-green-100 py-16 flex flex-col items-center relative">
      <p className="text-center text-sm mb-2">About us</p>
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-2 text-green-900">
        We make organic coffees and much more!
      </h1>
      <p className="text-center text-gray-600 max-w-xl mb-6">
        Featuring the freshest in our beautiful range of seasonal coffees sourced throughout the year.
      </p>
      <button className="px-6 py-2 rounded-full border text-black border-black bg-gray-100 hover:bg-gray-200 font-medium transition mb-6">
        Shop Now!
      </button>
      <div className="absolute right-10 top-10 hidden md:block opacity-10">
        <Image src="/tearoom.svg" alt="Coffee cup" width={300} height={400} />
      </div>
    </section>
  );
}

function CoffeeMenuList() {
  return (
    <section className="relative bg-green-900 text-white pt-24 pb-16 overflow-hidden">
      <div className="absolute -top-16 w-screen h-32 z-10" style={{ minWidth: "100vw" }}>
        <svg viewBox="0 0 1440 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0,160 Q720,0 1440,160 L1440,0 L0,0 Z" fill="#bbf7d0" />
        </svg>
      </div>
      <div className="absolute right-0 bottom-0 opacity-10 hidden md:block">
        <Image src="/kopibg1.svg" alt="Leaf" width={800} height={800}/>
      </div>
      <div className="max-w-3xl mx-auto px-4 relative z-20">
        <p className="text-center text-sm mb-2"> </p>
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
          Choose your favorite coffee
        </h2>
        <p className="text-center text-gray-200 mb-10">
          Featuring the freshest in our beautiful range of seasonal coffees sourced throughout the year.
        </p>
        <div className="space-y-8">
          {coffeeMenu.map((item, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <Image src={item.img} alt={item.name} width={80} height={80} className="rounded-lg object-cover" />
              </div>
              <div className="flex-1 border-b border-white/20 pb-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-lg">{item.name}</span>
                  <span className="font-semibold text-lg">{item.price}</span>
                </div>
                <p className="text-gray-300 text-sm mt-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function AboutPage() {
  return (
    <main className="min-h-screen w-full">
      <HeroSection />
      <CoffeeMenuList />
    </main>
  );
}
