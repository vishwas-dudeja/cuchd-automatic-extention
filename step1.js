// step1.js  –  robust version
(async () => {
 const USER_ID = await new Promise((resolve) => {
  chrome.storage.sync.get(["userid"], (data) => resolve(data.userid || ""));
});


  // helper: wait until a selector appears (max 5 s)
  function waitFor(selector, timeout = 5000) {
    return new Promise((resolve, reject) => {
      const t0 = Date.now();
      (function check() {
        const el = document.querySelector(selector);
        if (el) return resolve(el);
        if (Date.now() - t0 > timeout) return reject();
        requestAnimationFrame(check);
      })();
    });
  }

  // Try several common patterns CU’s page might use
  const selectors = [
    "input[name='StudentID']",
    "input[id*='user']",                // id="userid" or id="user_id"
    "input[placeholder*='User']",       // placeholder="Enter User Id"
    "input[aria-label*='User']"
  ].join(",");

  let userField;
  try {
    userField = await waitFor(selectors);
  } catch {
    alert("Could not locate the User-ID field. Inspect the page and update selectors.");
    return;
  }

  /* ---- fill & submit ---- */
  userField.value = USER_ID;
  userField.dispatchEvent(new Event("input", { bubbles: true }));

  // click the first visible button on the form
  const nextBtn =
    userField.form?.querySelector("button, input[type='submit']") ||
    document.querySelector("button");

  nextBtn?.click();
})();
