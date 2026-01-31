import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen">

      {/* HEADER */}
      <header className="bg-black text-white text-center p-6">
        <h1 className="text-3xl font-bold">Ecommerce Portfolio</h1>
        <p className="text-sm mt-2">Next.js 15 • Tailwind CSS</p>
      </header>

      {/* NAVBAR */}
      <nav className="bg-white shadow-md">
        <ul className="flex justify-center gap-8 p-4 font-medium">
          <li><Link href="#home">Home</Link></li>
          <li><Link href="#about">About</Link></li>
          <li><Link href="#contact">Contact</Link></li>
        </ul>
      </nav>

      {/* HOME SECTION */}
      <section id="home" className="p-10 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Welcome to My Store
        </h2>
        <p className="mb-6">
          This is a simple ecommerce portfolio website built with Next.js 15.
        </p>

        <div className="flex justify-center">
          <Image
            src="/product.jpg"
            alt="Product Image"
            width={300}
            height={300}
            className="rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="p-10 bg-white text-center">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="max-w-2xl mx-auto">
          I am a Next.js developer specializing in modern ecommerce and portfolio
          websites using Tailwind CSS and TypeScript. I focus on clean UI and
          scalable code.
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>

        <form className="max-w-md mx-auto flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border p-2 rounded"
          />
          <textarea
            placeholder="Your Message"
            className="border p-2 rounded"
          />
          <button className="bg-black text-white p-2 rounded hover:bg-gray-800">
            Send Message
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center p-4">
        © 2026 Ecommerce Portfolio — All Rights Reserved
      </footer>

    </div>
  );
}
