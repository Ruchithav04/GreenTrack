function Navbar() {
  return (
    <nav className="bg-green-800 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">🌱 GreenTrack</h1>

      <div className="flex items-center gap-5">
        <span>Welcome, Admin</span>
        <button className="bg-white text-green-800 px-4 py-2 rounded-lg">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;