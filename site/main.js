(() => {
  const EMAIL = "Diretoria@camaracomexbr.com";
  const $ = (s) => document.querySelector(s);

  // Idioma: parâmetro ?lang=, escolha salva ou português
  let saved = new URLSearchParams(location.search).get("lang");
  try { saved ||= localStorage.getItem("lang"); } catch {}
  if (saved && saved !== "pt") window.setLang(saved);
  document.querySelectorAll("[data-lang]").forEach((b) =>
    b.addEventListener("click", () => { window.setLang(b.dataset.lang); $("#status").textContent = ""; }));

  // Menu no celular
  const menu = $("#menu"), menuBtn = $("#menuBtn");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });

  const topbar = $("#topbar");
  const onScroll = () => topbar.classList.toggle("scrolled", window.scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Botões que já escolhem o assunto no formulário
  document.querySelectorAll("[data-interest]").forEach((el) =>
    el.addEventListener("click", () => { $("#assunto").value = el.dataset.interest; }));

  const status = $("#status");
  $("#copyMail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(EMAIL); status.textContent = window.t("copied"); }
    catch { status.textContent = window.t("copy_fail"); }
  });

  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const sel = $("#assunto");
    const subject = `${window.t("m_subject")}: ${sel.options[sel.selectedIndex].text}`;
    const body = [
      `${window.t("l_name")}: ${f.get("nome")}`,
      `${window.t("l_company")}: ${f.get("empresa") || "-"}`,
      `${window.t("l_email")}: ${f.get("email")}`,
      "",
      f.get("mensagem"),
    ].join("\r\n");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = window.t("sent");
  });
})();
