import { useState } from "react";

function App() {
  const [page, setPage] = useState("inicio");

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white font-sans">
      {/* Header */}
      <header className="flex justify-between items-center p-4 bg-black border-b border-purple-800 shadow-lg">
        <h1 className="text-3xl font-extrabold text-purple-500 tracking-wider">
          Night Angels
        </h1>
        <nav className="flex gap-8 text-lg">
          <button onClick={() => setPage("inicio")} className="hover:text-purple-400">Início</button>
          <button onClick={() => setPage("publicacoes")} className="hover:text-purple-400">Publicações</button>
          <button onClick={() => setPage("suporte")} className="hover:text-purple-400">Suporte</button>
          <button onClick={() => setPage("sobre")} className="hover:text-purple-400">Sobre</button>
        </nav>
        <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg shadow-md">
          Login
        </button>
      </header>

      {/* Conteúdo */}
      <main className="p-8">
        {page === "inicio" && <h2 className="text-2xl">🔥 Bem-vindo ao clã Night Angels 🔥</h2>}
        {page === "publicacoes" && <h2 className="text-2xl">📜 Aqui vão as publicações...</h2>}
        {page === "suporte" && <h2 className="text-2xl">🛠 Central de Suporte</h2>}
        {page === "sobre" && <h2 className="text-2xl">👥 Sobre o clã Night Angels</h2>}
      </main>
    </div>
  );
}

export default App;