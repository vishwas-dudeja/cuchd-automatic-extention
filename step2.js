/*****************************************************************
 *  step2.js  –  Auto-login: fills password, solves CUIMS captcha
 *****************************************************************/
(async () => {

  /* ====== USER SETTINGS ======================================= */
  const PASSWORD = await new Promise((resolve) => {
  chrome.storage.sync.get(["password"], (data) => resolve(data.password || ""));
});
     
  const CAPTCHA_IMG_SEL = "img[id*='Captcha']";
  const CAPTCHA_IN_SEL  = "input[name*='captcha']";
  /* ============================================================ */

  /* helper: wait until an element exists (≤ 4 s) */
  const waitFor = (sel, t = 4000) =>
    new Promise((ok, bad) => {
      const t0 = Date.now();
      (function loop () {
        const el = document.querySelector(sel);
        if (el) return ok(el);
        if (Date.now() - t0 > t) return bad(`timeout ${sel}`);
        requestAnimationFrame(loop);
      })();
    });

  /* 1️⃣  fill password */
  const passInput = await waitFor("input[type='password']");
  passInput.value = PASSWORD;
  passInput.dispatchEvent(new Event("input", { bubbles: true }));

 const img   = await waitFor(CAPTCHA_IMG_SEL);
const input = await waitFor(CAPTCHA_IN_SEL);

// Wait for 2 seconds to ensure new CAPTCHA is loaded
await new Promise(r => setTimeout(r, 2000));


  /* -- upscale captcha to improve OCR -------------------------- */
  const scale  = 9;
  const canvas = document.createElement("canvas");
  const ctx    = canvas.getContext("2d");
  canvas.width  = img.width  * scale;
  canvas.height = img.height * scale;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const pngDataUrl = canvas.toDataURL("image/png");

  /* -- OCR with one-call API ----------------------------------- */
const { data: { text } } = await Tesseract.recognize(
  pngDataUrl,
  "eng",
  {
    logger: m => console.log("[OCR]", (m.progress * 100).toFixed(0) + "%"),
    tessedit_char_whitelist: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  }
);
const code = text.trim().replace(/\s/g, "");
console.log("[OCR] raw →", text, "  clean →", code);

// Wait before entering captcha to avoid triggering refresh
await new Promise(r => setTimeout(r, 2000));

  /* 3️⃣  fill captcha & submit */
  if (/^[A-Za-z0-9]{4}$/.test(code)) {        // CUIMS shows 4-char captchas
    input.value = code;
    input.dispatchEvent(new Event("input",  { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    (input.form || document.querySelector("button[type='submit']")).submit();
  } else {
    alert("OCR unsure — please type captcha manually: " + code);
  }
input.value = code;
input.dispatchEvent(new Event("input", { bubbles: true }));
input.dispatchEvent(new Event("change", { bubbles: true }));
// Find and click the submit/login button
const loginBtn = document.querySelector("input[type='submit'], button[type='submit']");
if (loginBtn) {
  console.log("Auto-clicking login button...");
  loginBtn.click();
} 
  console.log("Captcha filled and form submitted.");
})();
