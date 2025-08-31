import Image from "next/image";

export default function Home() {
  return (
    <section id="testimonials" className="bg-[#1C352D] py-20">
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
  )
}
// Komponen Ikon Bintang
const StarIcon = () => (
<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-yellow-400 size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
</svg>

//   <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
//     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//   </svg>
);