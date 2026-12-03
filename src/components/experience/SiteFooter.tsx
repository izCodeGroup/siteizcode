import { WHATSAPP_HREF } from "@/lib/contact";

const SiteFooter = () => (
  <footer className="relative z-10 border-t border-white/10 bg-[#050507] px-5 pb-8 pt-16 text-white md:px-10">
    <div className="grid gap-10 md:grid-cols-4">
      <div className="md:col-span-2">
        <p className="font-display text-3xl font-bold tracking-[-0.04em]">
          izcode<span className="text-[#3399ff]">.</span>
        </p>
        <p className="mt-4 max-w-sm text-sm text-white/55">
          Desenvolvimento de software e CRM sob medida. Proposta clara, prazo definido e time que responde depois do go-live.
        </p>
      </div>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/40">Navegação</p>
        <ul className="mt-4 space-y-2 text-sm text-white/75">
          <li><a href="#velora" className="xp-link">Velora</a></li>
          <li><a href="#projetos" className="xp-link">Projetos</a></li>
          <li><a href="#servicos" className="xp-link">Serviços</a></li>
          <li><a href="#contato" className="xp-link">Contato</a></li>
        </ul>
      </div>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/40">Contato</p>
        <ul className="mt-4 space-y-2 text-sm text-white/75">
          <li><a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className="xp-link">WhatsApp · (31) 97525-4921</a></li>
          <li><a href="mailto:contato@izcode.com.br" className="xp-link">contato@izcode.com.br</a></li>
        </ul>
      </div>
    </div>
    <div className="mt-16 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 sm:flex-row">
      <span>© {new Date().getFullYear()} izcode</span>
      <span>Minas Gerais, Brasil · Tudo combinado por escrito</span>
      <a href="#topo" className="xp-link">Voltar ao topo ↑</a>
    </div>
  </footer>
);

export default SiteFooter;
