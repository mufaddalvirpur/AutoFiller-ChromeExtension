{
  // Guard clause: If the script is already running, just listen for new messages
  if (!window.hasZobsaiListener) {
    window.hasZobsaiListener = true;

    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      if (request.action === "autofill") {
        fillForm(request.data);
      }
    });
  }

  function fillForm(user) {
    console.log("Zobsai: Starting autofill...");
    
    // 1. Flexible Keywords (Fuzzy Logic)
    const fieldMappings = [
      { 
        keys: ["name", "fullname", "first_name", "fname", "user_name"], 
        value: user.name 
      },
      { 
        keys: ["email", "e-mail", "mail_id", "email_address"], 
        value: user.email 
      },
      { 
        keys: ["phone", "mobile", "contact", "cell", "number"], 
        value: user.phone 
      },
      { 
        keys: ["skills", "experience", "additional", "summary"], 
        value: user.skills 
      }
    ];

    const inputs = document.querySelectorAll('input, textarea');
    let filledCount = 0;

    inputs.forEach(input => {
      // Safety: Skip hidden fields, checkboxes, radios, and submit buttons
      if (input.type === 'hidden' || input.type === 'checkbox' || 
          input.type === 'radio' || input.type === 'submit') return;

      // 2. Create the "Fingerprint" (Name + ID + Placeholder)
      const attrString = (
        (input.id || "") + " " + 
        (input.name || "") + " " + 
        (input.placeholder || "")
      ).toLowerCase();

      // 3. Find a match
      for (const map of fieldMappings) {
        const isMatch = map.keys.some(key => attrString.includes(key));

        if (isMatch && !input.value) { // Only fill if empty
          input.value = map.value;
          
          // 4. Visual Feedback (The "Pro" Touch)
          input.style.backgroundColor = "#e8f0fe"; // Light Blue highlight
          input.style.transition = "background-color 0.5s";

          // 5. Dispatch Events (Crucial for React/Angular sites)
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.dispatchEvent(new Event('change', { bubbles: true }));
          
          filledCount++;
          console.log(`Zobsai: Filled field [${input.name || input.id}] with data.`);
          break; 
        }
      }
    });

    if (filledCount === 0) {
      console.warn("Zobsai: No matching fields found on this page.");
    }
  }
}