function App() {
  return (
    // Container principal: centraliza tudo na tela
    <main className="h-screen flex items-center justify-center bg-black p-4">
      
      {/* Formulário */}
      <form className="max-w-xl w-full flex flex-col gap-4 text-white">
        
        <h1 className="text-2xl font-bold mb-2">Entrar</h1>

        {/* Campo E-mail */}
        <div className="flex flex-col gap-2">
          <label className="text-sm">Nome de usuário ou e-mail</label>
          <input 
            type="email" 
            placeholder="e-mail@email.com"
            className="bg-[#130234] border border-[#6528D3] py-4 px-3 w-full text-xs rounded-sm outline-none focus:ring-1 focus:ring-[#6528D3]"
          />
        </div>

        {/* Campo Senha */}
        <div className="flex flex-col gap-2">
          <label className="text-sm">Senha</label>
          <input 
            type="password" 
            className="bg-[#130234] border border-[#6528D3] py-4 px-3 w-full text-xs rounded-sm outline-none focus:ring-1 focus:ring-[#6528D3]"
          />
        </div>

        {/* Checkbox Customizado */}
        <label className="flex items-center gap-2 cursor-pointer group">
          <input type="checkbox" className="hidden peer" />
          <span className="w-4 h-4 border-2 border-[#6528D3] bg-black rounded-sm peer-checked:bg-[#6528D3] transition-colors"></span>
          <span className="text-sm">Manter conectado</span>
        </label>

        {/* Link Recuperar Senha */}
        <a href="#" className="text-[#6528D3] text-sm hover:underline w-fit">
          Recupere sua senha
        </a>

        {/* Botão Entrar */}
        <button 
          type="submit" 
          className="bg-[#6528D3] text-white py-4 rounded-sm font-bold hover:opacity-90 transition-opacity mt-2"
        >
          Entrar
        </button>

      </form>
    </main>
  );
}

export default App;
