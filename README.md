# Zobsai Smart Autofill Extension

A privacy-first Chrome Extension (Manifest V3) designed to streamline the job application process. It intelligently detects and autofills candidate information (Name, Email, Phone, Skills) into job portals using heuristic matching algorithms.

## 🚀 Key Features

* **Heuristic Field Matching:** Unlike basic scripts that rely on exact ID matches, this extension uses a "Fuzzy Logic" algorithm to analyze field attributes (`name`, `id`, `placeholder`) against a synonym library. It works on `mobile`, `cell`, `contact_no`, and `phone` seamlessly.
* **Privacy-First Architecture:** No data is sent to external servers. All user profile data is persisted locally using the `chrome.storage.sync` API.
* **React/Angular Compatibility:** The extension programmatically dispatches `input` and `change` events after filling fields. This ensures that modern SPA (Single Page Application) frameworks detect the data entry, preventing "empty field" validation errors.
* **Visual User Feedback:** successfully filled fields are highlighted in blue (`#e8f0fe`) to give the user immediate visual confirmation.

## 🛠️ Tech Stack

* **Core:** JavaScript (ES6+), HTML5, CSS3
* **Platform:** Chrome Extensions API (Manifest V3)
* **Storage:** Chrome Sync Storage API

## 📦 Installation & Setup

1.  Clone this repository.
2.  Open Chrome and navigate to `chrome://extensions/`.
3.  Toggle **Developer mode** (top right).
4.  Click **Load unpacked** and select the project directory.
5.  The **Zobsai** icon will appear in your toolbar.

## 📖 Usage Guide

1.  **Configure Profile:** Click the extension icon to open the Settings Panel. Enter your details and click **"Save Profile"**.
2.  **Navigate:** Go to any job application or contact form.
3.  **Autofill:** Click the extension icon and hit **"Autofill Form"**.
4.  **Review:** Watch the fields highlight in blue as they are populated.

## 🧠 Development Approach

The core logic resides in `content.js`. The `fillForm` function iterates through DOM inputs, creating a normalized "fingerprint" for each field. It then cross-references this fingerprint against a weighted keyword mapping to determine the most accurate data to inject.

### - Mufaddal Virpurwala