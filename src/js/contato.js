// Formulário de contato: monta a mensagem e abre o WhatsApp da PR7 (sem servidor).
export function iniciarContato() {
  const form = document.querySelector('[data-form-whatsapp]');
  if (!form) return;
  const nome = form.elements.nome;
  const erro = document.getElementById('f-nome-erro');

  const marcarErro = (ligado) => {
    erro.hidden = !ligado;
    nome.setAttribute('aria-invalid', String(ligado));
    if (ligado) nome.setAttribute('aria-describedby', 'f-nome-erro');
    else nome.removeAttribute('aria-describedby');
  };
  nome.addEventListener('input', () => { if (nome.value.trim()) marcarErro(false); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.nome?.trim()) { marcarErro(true); nome.focus(); return; }

    const linhas = [
      `Olá, PR7! Meu nome é ${d.nome.trim()}.`,
      `Tipo de projeto: ${d.tipo}`,
      d.cidade?.trim() && `Cidade da obra: ${d.cidade.trim()}`,
      d.mensagem?.trim() && `\n${d.mensagem.trim()}`,
    ].filter(Boolean);
    const url = `https://wa.me/${form.dataset.numero}?text=${encodeURIComponent(linhas.join('\n'))}`;
    const janela = window.open(url, '_blank', 'noopener');
    if (!janela) window.location.href = url;
  });
}
