chrome.webNavigation.onCompleted.addListener(async ({tabId, url}) => {
  try {
    if (url === 'https://students.cuchd.in/') {
      await chrome.scripting.executeScript({
        target: {tabId},
        files: ['step1.js']
      });
    } else if (url.startsWith('https://students.cuchd.in/') && url !== 'https://students.cuchd.in/') {
      await chrome.scripting.executeScript({
        target: {tabId},
        files: ['step2.js']
      });
    }
  } catch (err) {
    // Frame was removed before script injection (navigation race) — safe to ignore
    console.warn('[CUCHD AutoLogin] Script injection skipped:', err.message);
  }
}, {
  url: [{hostEquals: 'students.cuchd.in'}]
});
