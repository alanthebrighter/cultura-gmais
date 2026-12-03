// Cole aqui o link real do Google Forms criado para o projeto Cultura G+.
const CONFIG = {
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdOTF0majZBv9wbbq-V__N3iVHJyLMy2_PMwY_h4UCuRfPfBw/viewform?usp=header",
};

function isConfiguredUrl(url) {
  return (
    typeof url === "string" &&
    url.trim().length > 0 &&
    !url.includes("https://docs.google.com/forms/d/e/1FAIpQLSdOTF0majZBv9wbbq-V__N3iVHJyLMy2_PMwY_h4UCuRfPfBw/viewform?usp=header") &&
    /^https?:\/\//i.test(url.trim())
  );
}

function showFeedback(message) {
  const feedbackEl = document.getElementById("action-feedback");
  if (!feedbackEl) return;
  feedbackEl.textContent = message;
  feedbackEl.hidden = false;
}

function handleRegisterClick() {
  if (isConfiguredUrl(CONFIG.formUrl)) {
    window.open(CONFIG.formUrl.trim(), "_blank", "noopener,noreferrer");
    return;
  }

  showFeedback(
    "O formulário ainda não foi ligado a este botão. Abra o arquivo script.js e troque COLE_AQUI_O_LINK_DO_GOOGLE_FORMS pelo endereço do seu Google Forms."
  );
}

async function handleCopyLinkClick(button) {
  const targetUrl = isConfiguredUrl(CONFIG.formUrl)
    ? CONFIG.formUrl.trim()
    : window.location.href;

  const originalLabel = button.textContent;

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(targetUrl);
    } else {
      const tempInput = document.createElement("input");
      tempInput.value = targetUrl;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    }

    button.textContent = "Link copiado!";
    showFeedback(
      isConfiguredUrl(CONFIG.formUrl)
        ? "Link do formulário copiado."
        : "Link desta página copiado. Configure CONFIG.formUrl em script.js para copiar o endereço do formulário."
    );

    setTimeout(() => {
      button.textContent = originalLabel;
    }, 2500);
  } catch {
    showFeedback("Não deu para copiar automaticamente. Copie o endereço direto da barra do navegador.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const registerButtons = document.querySelectorAll("[data-register-btn]");
  registerButtons.forEach((btn) => {
    btn.addEventListener("click", handleRegisterClick);
  });

  const copyBtn = document.getElementById("copy-link-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => handleCopyLinkClick(copyBtn));
  }
});
