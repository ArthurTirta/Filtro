export default function Home() {
  return (
    <section id="footer" className="bg-[#F7F5EB]">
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
  );
}

// jangan lupa sertakan definisi SocialIcon di file yang sama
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
