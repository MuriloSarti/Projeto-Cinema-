/* ===== MODAIS ===== */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Fechar modal com tecla ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-backdrop.open').forEach(m => {
      m.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
});

/* ===== FORMULÁRIO DE CONTATO ===== */
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const mensagem = document.getElementById('mensagem');
    let valido = true;

    // Valida nome
    if (!nome.value.trim()) {
      mostrarErro(nome, 'erro-nome');
      valido = false;
    } else {
      limparErro(nome, 'erro-nome');
    }

    // Valida email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      mostrarErro(email, 'erro-email');
      valido = false;
    } else {
      limparErro(email, 'erro-email');
    }

    // Valida mensagem
    if (!mensagem.value.trim()) {
      mostrarErro(mensagem, 'erro-mensagem');
      valido = false;
    } else {
      limparErro(mensagem, 'erro-mensagem');
    }

    if (!valido) return;

    // Simula envio
    const btn = document.getElementById('btnEnviar');
    const texto = document.getElementById('btn-texto');
    const loader = document.getElementById('btn-loader');

    btn.disabled = true;
    texto.style.display = 'none';
    loader.style.display = 'inline';

    setTimeout(() => {
      form.style.display = 'none';
      const success = document.getElementById('successMsg');
      success.style.display = 'flex';
    }, 1500);
  });
}

function mostrarErro(campo, idErro) {
  campo.classList.add('invalid');
  document.getElementById(idErro).classList.add('visible');
}

function limparErro(campo, idErro) {
  campo.classList.remove('invalid');
  document.getElementById(idErro).classList.remove('visible');
}

function resetForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('successMsg');
  const btn = document.getElementById('btnEnviar');
  const texto = document.getElementById('btn-texto');
  const loader = document.getElementById('btn-loader');

  form.reset();
  form.style.display = 'flex';
  form.style.flexDirection = 'column';
  success.style.display = 'none';
  btn.disabled = false;
  texto.style.display = 'inline';
  loader.style.display = 'none';
}