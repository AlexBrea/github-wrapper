<div align="center">

# GitHub Wrapped

### Your year in code, Spotify Wrapped style

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Now-8b5cf6?style=for-the-badge)](https://alexbrea.github.io/github-wrapper/)
[![GitHub Stars](https://img.shields.io/github/stars/AlexBrea/github-wrapper?style=for-the-badge&color=yellow)](https://github.com/AlexBrea/github-wrapper/stargazers)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br />

**Visualize your GitHub journey with beautiful, interactive statistics**

[View Demo](https://alexbrea.github.io/github-wrapper/) · [Report Bug](https://github.com/AlexBrea/github-wrapper/issues) · [Request Feature](https://github.com/AlexBrea/github-wrapper/issues)

</div>

---

## Features

<table>
<tr>
<td width="50%">

### Statistics & Insights
- Total contributions, commits, PRs & issues
- Top programming languages with percentages
- Featured repositories by popularity
- Most productive day of the week
- Peak coding hours analysis
- Longest contribution streak
- Code review statistics
- Years on GitHub & account consistency score
- Busiest single day of the year
- Weekend vs weekday contribution split
- Fun, Spotify-style "top % of developers" ranking

</td>
<td width="50%">

### Personalization
- **Developer Personality** — Unique title based on your patterns
- **Achievements** — Unlockable badges for milestones
- **Fun Facts** — Interesting stats about your habits
- Night Owl or Early Bird detection

</td>
</tr>
</table>

### Display Modes

| Terminal Mode | Classic Mode |
|:-------------:|:------------:|
| Interactive terminal with typing animations | Clean, static presentation |
| `~$ whoami` style commands | `// code comments` styling |

### Share Everywhere

<p align="center">
<img src="https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white" alt="Twitter" />
<img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
<img src="https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" />
<img src="https://img.shields.io/badge/Download_PNG-FF6B6B?style=for-the-badge&logo=image&logoColor=white" alt="Download" />
<img src="https://img.shields.io/badge/Story_Format-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Story" />
</p>

---

## Quick Start

### 1. Visit the App
Go to **[alexbrea.github.io/github-wrapper](https://alexbrea.github.io/github-wrapper/)**

### 2. Enter Your Username
Type your GitHub username and choose your display mode

### 3. Explore Your Stats
Navigate through your personalized year in code

---

## Using a Token (Recommended)

<details>
<summary><b>Why use a token?</b></summary>

| Feature | Without Token | With Token |
|---------|:-------------:|:----------:|
| Public repos | Yes | Yes |
| Private repos | No | Yes |
| Real contribution count | No | Yes |
| Auto-detect username | No | Yes |
| API rate limit | 60/hour | 5,000/hour |

</details>

### Create Your Token

1. Click **[Create Token](https://github.com/settings/tokens/new?scopes=read:user,repo&description=GitHub%20Wrapped)**
2. Copy the generated token
3. Paste it in the app

> **Privacy First**: Your token never leaves your browser. It's stored locally and only used for GitHub API calls.

---

## Navigation

| Action | Desktop | Mobile |
|--------|:-------:|:------:|
| Next slide | `→` `Space` | Tap `→` |
| Previous | `←` | Tap `←` |
| Exit | `Esc` | Tap `✕` |
| Jump to slide | Click dots | Tap dots |

---

## Tech Stack

<p align="center">
<img src="https://img.shields.io/badge/Alpine.js-8BC0D0?style=for-the-badge&logo=alpine.js&logoColor=black" alt="Alpine.js" />
<img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
<img src="https://img.shields.io/badge/GitHub_API-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub API" />
<img src="https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA" />
</p>

---

## Project Structure

```
github-wrapper/
├── index.html          # Main app with Alpine.js
├── manifest.json       # PWA configuration
├── js/
│   ├── bundle.js       # Production bundle
│   ├── app.js          # Component logic
│   ├── constants/      # Config & i18n
│   └── services/       # API & utilities
└── README.md
```

---

## Local Development

```bash
# Clone the repo
git clone https://github.com/AlexBrea/github-wrapper.git
cd github-wrapper

# Start a local server (choose one)
python3 -m http.server 8080    # Python
npx serve                       # Node.js
php -S localhost:8080          # PHP

# Open in browser
open http://localhost:8080
```

---

## Privacy & Security

| Aspect | Implementation |
|--------|----------------|
| Processing | 100% client-side |
| Token storage | Browser localStorage only |
| Analytics | None |
| Cookies | None |
| External calls | GitHub API only |

---

## Contributing

Contributions make the open-source community amazing. Any contributions are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">

### Star this repo if you found it useful

<br />

Built with Alpine.js, Tailwind CSS & GitHub API

<br />

[![Follow](https://img.shields.io/github/followers/AlexBrea?label=Follow&style=social)](https://github.com/AlexBrea)

</div>
