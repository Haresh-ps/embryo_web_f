export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Navbar */}
      <nav className="bg-white shadow p-4 flex justify-between">
        <h1 className="text-xl font-bold text-blue-600">
          EmbryoMetrix
        </h1>
        <div className="space-x-6">
          <button className="hover:text-blue-600">Home</button>
          <button className="hover:text-blue-600">About</button>
          <button className="hover:text-blue-600">Contact</button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center py-20">
        <h2 className="text-5xl font-bold mb-6">
          Welcome Haresh 🚀
        </h2>
        <p className="text-gray-600 text-lg mb-8">
          Your AI Powered Embryo Analysis Platform
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>

    </div>
  );
}