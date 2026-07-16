import Navbar from "./layout/Navbar";

export default function Landing() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-6">
        <Navbar />

        <section className="min-h-[90vh] flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

            {/* LEFT SIDE */}
            <div>
              <p className="text-xl text-gray-300 mb-2">Welcome to</p>

              <h1 className="text-6xl font-bold leading-tight">
                <span className="text-white">Codivo</span>

                <br />

                <span className="text-blue-500">Technologies</span>
              </h1>

              <h2 className="text-2xl text-gray-300 mt-6">
                Building Modern Websites, AI Solutions & Digital Products.
              </h2>

              <p className="text-gray-400 mt-6 leading-8 max-w-xl">
                We help startups and businesses build scalable, beautiful and
                high-performing digital experiences using modern technologies.
              </p>

              <div className="flex gap-5 mt-10">
                <button className="bg-blue-600 hover:bg-blue-700 transition duration-300 px-8 py-4 rounded-full font-semibold">
                  <a href="tel:6280712601">Let's Talk →</a>
                </button>

                <button className="border border-gray-500 hover:border-blue-500 hover:text-blue-500 transition duration-300 px-8 py-4 rounded-full">
                  View Projects
                </button>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="relative flex justify-center items-center  w-full">
                <img src="/assets/image/hero.png" alt="Hero Laptop image" className="w-120"/>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
