chrome.webNavigation.onCompleted.addListener(async ({tabId, url}) => {
  if (url === 'https://students.cuchd.in/') {
    chrome.scripting.executeScript({
      target: {tabId},
      files: ['step1.js']
    });
  } else if (url.startsWith('https://students.cuchd.in/') && url !== 'https://students.cuchd.in/') {
    chrome.scripting.executeScript({
      target: {tabId},
      files: ['step2.js']
    });
  }
}, {
  url: [{hostEquals: 'students.cuchd.in'}]
});
