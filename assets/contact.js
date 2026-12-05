/* 掲載するメールアドレスは、この1か所だけを書き換える。
   例: const CONTACT_EMAIL = "（ここに掲載するアドレス）";
   プレースホルダーのままでは、メールのリンクは表示されない。 */
const CONTACT_EMAIL = "";

(function () {
  var ready = typeof CONTACT_EMAIL === "string" && CONTACT_EMAIL && CONTACT_EMAIL.indexOf("__CONTACT_") !== 0;
  document.querySelectorAll("[data-contact-email]").forEach(function (el) {
    if (!ready) {
      el.hidden = true;
      el.removeAttribute("href");
      return;
    }
    el.hidden = false;
    el.href = "mailto:" + CONTACT_EMAIL;
    if (el.hasAttribute("data-contact-label")) el.textContent = CONTACT_EMAIL;
  });
})();
