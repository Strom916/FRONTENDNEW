export default function Navbar() {
  return (
    <nav className="mx-auto mt-6 w-[80%] rounded-full border border-cyan-500/20 bg-white/5 backdrop-blur-xl px-8 py-5 flex items-center justify-between">

      <h1 className="text-3xl font-bold text-cyan-400">
        STROM AI
      </h1>

      <div className="flex gap-12 text-gray-300">
        <a href="#">Home</a>
        <a href="#">Features</a>
        <a href="#">Models</a>
        <a href="#">Docs</a>
        <a href="#">Pricing</a>
      </div>

      <button className="border border-cyan-400 rounded-2xl px-7 py-3 hover:bg-cyan-500/10 duration-300">
        Sign In
      </button>
    </nav>
  );
}