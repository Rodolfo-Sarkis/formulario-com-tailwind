export function LoginForm() {
  return (
    <form className="max-w-xl w-full flex flex-col gap-4 bg-black text-white">
      {/* Título */}
      <h1 className="text-2xl">Entrar</h1>

      {/* Usuário / E-mail */}
      <div className="flex flex-col gap-1">
        <label className="text-sm">
          Nome de usuário ou e-mail
        </label>

        <input
          type="email"
          placeholder="e-mail@email.com"
          className="
            bg-[#130234]
            border
            border-[#6528D3]
            py-4
            px-3
            w-full
            text-xs
            rounded-sm
            outline-none
          "
        />
      </div>

      {/* Senha */}
      <div className="flex flex-col gap-1">
        <label className="text-sm">Senha</label>

        <input
          type="password"
          className="
            bg-[#130234]
            border
            border-[#6528D3]
            py-4
            px-3
            w-full
            text-xs
            rounded-sm
            outline-none
          "
        />
      </div>

      {/* Checkbox customizado */}
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" className="hidden peer" />

        <span
          className="
            w-4
            h-4
            border-2
            border-[#6528D3]
            bg-black
            rounded-sm
            peer-checked:bg-[#6528D3]
          "
        />

        <span className="text-sm">
          Manter conectado
        </span>
      </label>

      {/* Link */}
      <a
        href="#"
        className="text-[#6528D3] text-sm"
      >
        Recupere sua senha
      </a>

      {/* Botão */}
      <button
        type="submit"
        className="
          mt-4
          bg-[#6528D3]
          py-4
          rounded-md
          font-semibold
        "
      >
        Entrar
      </button>
    </form>
  );
}
