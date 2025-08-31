
import Image from 'next/image'
// import { Link } from 'react-scroll';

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

export default function AboutPage() {
    return(
        <>
      
        <nav className="flex fixed justify-around text-white gap-8 p-4 w-full bg-black z-50 ">
            {["Home", "Cafe Menu", "Testimoni", "Book a table"].map((item,index) => (
            // <button key={index} className="w-full bg-black rounded-xl p-2 hover:bg-green-400 hover:text-black transition duration-300 ease-in-out">
            <a key={index}
            href={`#${item}`}
            className="w-full bg-black rounded-xl px-5 hover:bg-green-400 hover:text-black transition duration-300 ease-in-out " >

                {item}
                </a>
            // </button>
            ))
            }
            {/* <button > Home</button>
            <button> Cafe Menu</button>
            <button> About us</button>
            <button> Contact us</button>
            <button className="bg-green-400 rounded-xl p-2"> Book a table</button> */}
        </nav>   
        <section id="container" className="min-h-screen min-w-screen bg-white flex flex-col items-center"> 
 
        {/* <div className='-z-0'>
        <Image src="/kopi.svg" width={500} height={500} alt="Picture of the author"/>
        </div> */}
        <div className="text-center  bg-[url('/kopi.svg')] bg-cover bg-center min-w-screen min-h-screen items-center flex flex-col justify-center">  
        <h2 className="text-3xl">
            Would you like a Cup of Delicious Coffee?
        </h2>
        <h3> lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
        </h3>
        <button className="text-black p-4 rounded-2xl bg-green-300 hover:text-white  hover:bg-black">Shop Now</button>
        </div>  



        </section>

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


        <section id='Cafe Menu' className='min-w-screen min-h-screen flex flex-col gap-8 items-center justify-center p-8 bg-[#f7f5eb]'> 
            <div className='flex flex-col items-center gap-4 text-black border-t-gray-300'>
                <h2 className='text-4xl font-bold text-green-400'>
                    Cafe Menu
                </h2>
                <h1 className='text-2xl font-bold'>
                    Choose your favorite coffee
                </h1>
                <h3 className='text-xl flex flex-wrap'> lorem10 ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.
                </h3>
            </div>
            <div className='flex flex-row flex-wrap gap-4 p-4 items-center justify-center w-1/3'>
                <img src='kopi1.svg' alt='kopi1' className='w-1/3 rounded-2xl '></img>
                <img src='kopi2.svg' alt='kopi2' className='w-1/3 rounded-xl '></img>
                <img src='kopi3.svg' alt='kopi3' className='w-1/3 rounded-xl'></img>
                <img src='kopi4.svg' alt='kopi4' className='w-1/3 rounded-xl '></img>
            </div>

            
        </section>

        <section id="Testimoni" className="bg-[#1C352D] py-20">
              <div className="container mx-auto px-4">
                <div className="text-white">
        
                  <div className="text-center mb-12">
                    <h3 className="text-lg text-white"> Testimonials </h3>
                    <h2 className="text-3xl font-bold mt-2"> What Our Customers Say </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-white"> A collection of stories and sincere experiences from our loyal customers. </p>
                  </div>
        
                  {/* Wadah untuk semua kartu testimoni */}
                  <div className="flex flex-wrap gap-8 justify-center">
        
                    {/* --- Kartu 1 --- */}
                    <div className="bg-[#A6B28B] flex flex-col items-center text-center text-gray-800 p-6 w-80 rounded-lg shadow-lg">
                      <Image
                        src="/images/cust-1.jpg"
                        width={100}
                        height={100}
                        alt="Foto Pelanggan 1"
                        className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-white"/>
                      <div className="flex my-2">
                        <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                      </div>
                      <p className="italic mb-4 flex-grow">"The coffee is delicious, and the atmosphere is comfortable. Perfect for hanging out with friends. Highly recommended!"</p>
                      <h3 className="font-bold mt-auto">Hikmah Alusmawati</h3>
                    </div>
        
                    {/* --- Kartu 2 --- */}
                    <div className="bg-[#A6B28B] flex flex-col items-center text-center text-gray-800 p-6 w-80 rounded-lg shadow-lg">
                      <Image
                        src="/images/cust-2.jpg" // Ganti dengan path gambar Anda, misal: /images/cust-2.jpg
                        width={100}
                        height={100}
                        alt="Foto Pelanggan 2"
                        className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-white"/>
                      <div className="flex my-2">
                        <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                      </div>
                      <p className="italic mb-4 flex-grow">"The service was fast and friendly. My family and I were very satisfied. We will definitely be regular customers here."</p>
                      <h3 className="font-bold mt-auto">Shirin Al-Athrus</h3>
                    </div>
        
                    {/* --- Kartu 3 --- */}
                    <div className="bg-[#A6B28B] flex flex-col items-center text-center text-gray-800 p-6 w-80 rounded-lg shadow-lg">
                      <Image
                        src="/images/cust-3.jpg"
                        width={100}
                        height={100}
                        alt="Foto Pelanggan 3"
                        className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-white"/>
                      <div className="flex my-2">
                        <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                      </div>
                      <p className="italic mb-4 flex-grow">"The quality of the coffee ingredients feels premium. Every sip is full of authentic flavor. It's incredible!"</p>
                      <h3 className="font-bold mt-auto">Darin Al-Athrus</h3>
                    </div>
        
                  </div>
                  
                </div>
              </div>
        </section>

        <section id="Book a table" className="bg-[#F7F5EB]">
      {/* Kontainer utama untuk konten footer */}
      <div className="container mx-auto px-4 py-16">
        {/* Grid container untuk 4 kolom */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-[#002D2D]">
          {/* Kolom 1: Logo dan Deskripsi */}
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mr-2"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM8.5 8.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm5.5 5.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm-4 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm5.5-4a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
                  fill="#002D2D"
                />
              </svg>
              Filtro
            </h3>
            <p className="text-sm leading-relaxed">
              Best Coffe in Town, Filtro had Good Quality & Good Experience.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contact Info</h4>
            <div className="text-sm">
              <p className="mb-2">01710588601</p>
              <p>Filtro@gmail.com</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Opening Hours</h4>
            <div className="grid grid-cols-2 gap-x-4 text-sm">
              <div>
                <p className="font-semibold">Saturday</p>
                <p className="mb-2">07:30 - 23:00</p>
                <p className="font-semibold">Sunday</p>
                <p className="mb-2">07:30 - 23:00</p>
                <p className="font-semibold">Monday</p>
                <p className="mb-2">07:30 - 23:00</p>
                <p className="font-semibold">Tuesday</p>
                <p>07:30 - 23:00</p>
              </div>
              <div>
                <p className="font-semibold">Wednesday</p>
                <p className="mb-2">07:30 - 23:00</p>
                <p className="font-semibold">Thursday</p>
                <p className="mb-2">07:30 - 23:00</p>
                <p className="font-semibold">Friday</p>
                <p>07:30 - 23:00</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">
              Filtro in social Networks
            </h4>
            <div className="flex space-x-4 mt-4">
              <SocialIcon href="#">
                <img
                  src="https://img.icons8.com/ios-filled/50/002D2D/x.png"
                  alt="X icon"
                  className="w-6 h-6"
                />
              </SocialIcon>
              <SocialIcon href="#">
                <img
                  src="https://img.icons8.com/ios-filled/50/002D2D/facebook-new.png"
                  alt="Facebook icon"
                  className="w-6 h-6"
                />
              </SocialIcon>
              <SocialIcon href="#">
                <img
                  src="https://img.icons8.com/ios-filled/50/002D2D/linkedin.png"
                  alt="LinkedIn icon"
                  className="w-6 h-6"
                />
              </SocialIcon>
              <SocialIcon href="#">
                <img
                  src="https://img.icons8.com/ios-filled/50/002D2D/instagram-new.png"
                  alt="Instagram icon"
                  className="w-6 h-6"
                />
              </SocialIcon>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#002D2D] py-4">
        <div className="container mx-auto px-4">
          <p className="text-center text-white text-xs">
            © Copyright will reserved by Filtro
          </p>
        </div>
      </div>
        </section>
        </>
    )
}

const StarIcon = () => (
<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-yellow-400 size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
</svg> )

const SocialIcon = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-600 hover:opacity-75"
  >
    {children}
  </a>
);