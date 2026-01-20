document.addEventListener('DOMContentLoaded', () => {
  // 1. Load any saved data when the popup opens
  chrome.storage.sync.get(['name', 'email', 'phone', 'skills'], (result) => {
    if (result.name) document.getElementById('name').value = result.name;
    if (result.email) document.getElementById('email').value = result.email;
    if (result.phone) document.getElementById('phone').value = result.phone;
    if (result.skills) document.getElementById('skills').value = result.skills;
  });

  // 2. Save data functionality
  document.getElementById('saveBtn').addEventListener('click', () => {
    const data = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      skills: document.getElementById('skills').value
    };

    chrome.storage.sync.set(data, () => {
      showStatus('Profile saved successfully!');
    });
  });

  // 3. Autofill functionality
  document.getElementById('fillBtn').addEventListener('click', async () => {
    // Get the current active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // Retrieve data from storage to send to the page
    chrome.storage.sync.get(['name', 'email', 'phone', 'skills'], (data) => {
      // Execute the content script
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content.js']
      }, () => {
        // After script is injected, send the data message
        chrome.tabs.sendMessage(tab.id, { action: "autofill", data: data });
      });
    });
  });
});

function showStatus(msg) {
  const statusEl = document.getElementById('status');
  statusEl.textContent = msg;
  setTimeout(() => statusEl.textContent = '', 2000);
}