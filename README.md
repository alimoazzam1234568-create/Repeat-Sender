# 🚀 Repeat Sender Advanced

### A Modern Chrome Extension for Repeating Messages

Repeat Sender Advanced is a Chrome extension designed to simplify sending repeated messages on supported messaging websites. It features a modern interface, customizable sending intervals, message-count controls, and an easy-to-use start/stop system.

---

## ✨ Features

- 🎨 **Modern UI** — Clean, dark-themed interface with blue and purple accents.
- 💬 **Custom Messages** — Enter the message you want to send.
- 🔁 **Repeat Sending** — Configure how many times a message should be sent.
- ⏱️ **Custom Intervals** — Adjust the delay between messages.
- ▶️ **Start Control** — Start the message-sending process when ready.
- ⏹️ **Stop Control** — Stop an ongoing sending process.
- 📊 **Sending Status** — Monitor progress and completion.
- 🛡️ **Custom Extension Icon** — Includes a dedicated icon for a polished Chrome toolbar appearance.
- 🌐 **Browser Integration** — Designed for supported web-based messaging platforms.

---

## 🌐 Supported Platforms

The extension is intended for use with compatible web messaging interfaces, including:

- Discord
- WhatsApp Web
- Instagram
- Telegram Web
- Facebook Messenger
- Slack
- X

**Note:** Compatibility depends on the extension's implementation and changes to each website. Not every feature is guaranteed to work on every platform.

---

## 📥 Installation

Follow these steps to install the extension manually in Google Chrome.

### Step 1: Download the Project

Download or clone this repository and extract the files if necessary.

### Step 2: Open Chrome Extensions

Navigate to:

`chrome://extensions/`

### Step 3: Enable Developer Mode

Turn on **Developer mode** using the toggle in the top-right corner.

### Step 4: Load the Extension

1. Click **Load unpacked**.
2. Select the extracted project folder containing `manifest.json`.
3. Wait for Chrome to load the extension.

### Step 5: Start Using It

1. Open a supported messaging website.
2. Navigate to a conversation you are authorized to use.
3. Open Repeat Sender Advanced from the Chrome toolbar.
4. Enter your message.
5. Configure the repeat count and interval.
6. Start sending and monitor the status.

The available controls depend on the version of the extension you install.

---

## 🛠️ Configuration

You can configure the following options, where supported by your installed version:

| Option | Description |
|---|---|
| Message | The text to send repeatedly |
| Repeat Count | The number of messages to send |
| Interval | The delay between messages |
| Start | Begins the sending process |
| Stop | Stops the sending process |
| Status | Displays progress or completion information |

Choose reasonable intervals and avoid sending unwanted or excessive messages.

---

## 📁 Project Structure

The project may contain files organized like this:

```text
repeat-sender/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── content.js
├── background.js
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

**Note:** The exact structure depends on the files included in your downloaded version. Some filenames shown above may not be present in every build.

---

## 🔐 Permissions and Privacy

The extension may require browser permissions to interact with supported websites and perform its intended functions.

- Review the permissions listed on Chrome's extension details page.
- Only install the extension from sources you trust.
- Do not enter passwords, authentication tokens, or other sensitive information into message fields.
- Review the source code before using the extension with personal accounts.

Do not assume that messages or settings are stored locally unless the implementation has been verified.

---

## 🛠️ Troubleshooting

### Extension Does Not Load

- Open `chrome://extensions/`.
- Check whether Chrome displays an error.
- Confirm that you selected the folder containing `manifest.json`.
- Review the extension's configuration and file paths.

### Messages Are Not Sending

- Confirm that the messaging website is open and you are logged in.
- Check that the conversation is available.
- Verify that the website is compatible with the installed extension version.
- Reload the webpage and test again.

### Extension Stops Working

Websites frequently update their layouts and internal code. These changes can affect browser extensions.

- Reload the affected webpage.
- Check for extension errors.
- Update the extension's website integration if necessary.

### Icon Is Not Displayed

- Confirm that the icon files exist.
- Check that their paths match the entries in `manifest.json`.
- Reload the extension from `chrome://extensions/`.

---

## ⚠️ Responsible Use

Use Repeat Sender Advanced responsibly.

- Send messages only in conversations where you are authorized to participate.
- Respect recipients' preferences and platform rules.
- Avoid spam, harassment, and unsolicited bulk messaging.
- Use reasonable sending intervals.
- Stop sending if a recipient asks you to stop.

Automated messaging may trigger rate limits or account restrictions on some platforms.

---

## 🔄 Version

**Version:** 1.1.0

**Project:** Repeat Sender Advanced

**Platform:** Google Chrome

**Type:** Browser Extension

---

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the extension locally.
5. Submit a pull request describing your improvements.

---

## 📜 License

Choose a license before distributing this project publicly.

If you want others to use, modify, and redistribute your code, consider adding an appropriate open-source license, such as the MIT License, provided you have the rights to license the project.

---

**Made for a simpler messaging workflow.** 🚀
