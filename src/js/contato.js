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

    // Mensagem escrita como uma pessoa escreveria, montada com o que foi preenchido
    const primeiroNome = d.nome.trim().split(/\s+/)[0];
    const tipo = d.tipo;
    const onde = d.cidade?.trim() ? ` em ${d.cidade.trim()}` : '';
    const tamanho = d.metragem?.trim() ? `, com cerca de ${d.metragem.trim().replace(/\s*m²?$/i, '')} m²` : '';
    const linhas = [
      `Olá, Paulo! Aqui é ${primeiroNome}, vim pelo site da PR7.`,
      '',
      tipo === 'ainda não sei'
        ? `Estou pensando em um projeto${onde}${tamanho} e ainda não sei bem por onde começar.`
        : `Tenho interesse em um projeto de ${tipo}${onde}${tamanho}.`,
      `Momento: ${d.fase.charAt(0).toLowerCase()}${d.fase.slice(1)}.`,
      ...(d.mensagem?.trim() ? ['', d.mensagem.trim()] : []),
      '',
      `Gostaria de marcar uma conversa. Melhor horário para mim: ${d.horario.replace(/\s*\(.*\)/, '').toLowerCase()}.`,
    ];
    const url = `https://wa.me/${form.dataset.numero}?text=${encodeURIComponent(linhas.join('\n'))}`;
    const janela = window.open(url, '_blank', 'noopener');
    if (!janela) window.location.href = url;
  });
}
