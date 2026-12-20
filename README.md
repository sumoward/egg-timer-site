# Egg, exactly — the collection

[![Pages](https://github.com/sumoward/egg-timer-site/actions/workflows/pages.yml/badge.svg)](https://github.com/sumoward/egg-timer-site/actions/workflows/pages.yml) [![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)

A responsive, static showcase for my **egg, exactly.** timer series. All thirteen apps are available: [Chrome](https://github.com/sumoward/egg-timer-chrome) (unpacked extension, not in the Chrome Web Store), [Android](https://github.com/sumoward/egg-timer-android) (build an APK from source; no public APK download or Google Play listing yet), [Installable web app](https://sumoward.github.io/egg-timer-web/) (offline-capable PWA on GitHub Pages, source at [sumoward/egg-timer-web](https://github.com/sumoward/egg-timer-web)), [Python CLI](https://github.com/sumoward/egg-timer-cli) (`pip install egg-exactly`, zero dependencies), [Rust crate and CLI](https://github.com/sumoward/egg-timer-rust) (install from GitHub with Cargo), [Desktop](https://github.com/sumoward/egg-timer-desktop/releases/latest) (installers for Windows, macOS and Linux), [iOS](https://github.com/sumoward/egg-timer-ios) (build from source in Xcode 15+ on macOS with XcodeGen; not on the App Store), [VS Code](https://github.com/sumoward/egg-timer-vscode/releases/latest) (`.vsix` from GitHub releases, not on the Marketplace), [Chat bot](https://github.com/sumoward/egg-timer-bot) (Slack, Discord and zero-token local CLI simulator), [Wear OS](https://github.com/sumoward/egg-timer-wear) (build from source with Gradle and sideload via `adb`; not on Google Play), [Voice assistant](https://github.com/sumoward/egg-timer-voice) (Web Speech API browser UI and Alexa/Google webhooks), [Raspberry Pi](https://github.com/sumoward/egg-timer-hardware) (GPIO driver and zero-hardware terminal simulator) and [Ruby gem](https://github.com/sumoward/egg-timer-ruby) (Ruby library and CLI, installed from source).

## Install the Ruby gem

Requires Ruby 3.1 or newer. The gem is not published to RubyGems.

```sh
git clone https://github.com/sumoward/egg-timer-ruby.git
cd egg-timer-ruby
gem build egg-timer-ruby.gemspec
gem install --local ./egg-timer-ruby-0.1.0.gem
egg-timer-ruby soft
```

## Run locally

Requires Node.js 22+ and Python 3. No npm dependencies or install step.

```sh
npm run build
npm start
# http://localhost:4173
```

`npm test` checks countdown transitions and shared cooking times. `npm run check` checks JavaScript syntax and builds the site, validating catalogue data and screenshot files. CI runs both on pull requests. There are no pre-commit hooks.

## Add the next app

Edit **apps.json**, the single source for app cards and available counts. Items stay in array order. Change the next entry's `status` from `soon` to `available` and add:

```json
{
  "id": "web",
  "name": "Installable web app",
  "platform": "Any browser. Any breakfast.",
  "status": "available",
  "description": "A short, accurate description of the finished app.",
  "url": "https://github.com/sumoward/egg-timer-web",
  "action": "Open the web app project",
  "note": "Say exactly how to install or use it.",
  "image": "assets/web-ready.png",
  "alt": "Describe the real app screenshot."
}
```

Copy a real screenshot to `assets/`, run the checks, and open a PR. The build generates ordinary HTML: all app cards, links and cooking instructions work even with JavaScript disabled. No framework or runtime data fetch is needed. Colours and responsive rules live in `styles.css`; the page layout is `index.html` and `scripts/build.mjs` inserts the cards.

## Cooking method and preview

All apps use large, fridge-cold eggs lowered into boiling water: soft **6 min**, medium **8 min**, hard **11 min**, followed by a **user-started 2 min ice bath**. Keep a gentle boil. Size, temperature, altitude and preference can change results.

The optional on-page timer preview supports preset selection, start, pause/resume, reset and a separate ice bath. It uses absolute deadlines, so delayed browser ticks catch up. It does **not** play an alarm, send background notifications, persist after reload, or wake a sleeping device. These limitations are stated beside it. Use the linked apps for the full timer experience.

## Deployment

The Pages workflow tests, builds and uploads `dist/`, then deploys on pushes to `main`. In GitHub repository **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source. The expected URL is https://sumoward.github.io/egg-timer-site/ (only live after a successful deployment). All assets use relative paths for project Pages hosting.

The footer links to the [privacy policy](https://sumoward.github.io/egg-timer-site/privacy.html) and [support page](https://sumoward.github.io/egg-timer-site/support.html). Verify both URLs anonymously after deploying and before entering them in a store. Add an owner-approved contact email to the support page before any submission that requires a direct contact.

## Real screenshots and assets

- `assets/chrome-ready.png`: unchanged from `sumoward/egg-timer-chrome`, `store/captures/01-ready.png`, commit `734e8b315d5f3bba16dda42940518e63279631f3`. MIT notice included as `assets/chrome-LICENSE.txt`.
- `assets/android-ready.png`: real emulator screenshot, `27-cooking-paused.png`, from the [Android app's build session](https://app.devin.ai/sessions/4be08ab6c72148be8ba222d121c502df), build 4. The Android repository did not include screenshot assets at the time of this site build. This is a capture of that app, not a recreation or generated mockup.
- `assets/web-ready.png`: headless Chrome screenshot (`960x760`) of the live [installable web app](https://sumoward.github.io/egg-timer-web/) (`sumoward/egg-timer-web`), showing the Soft/Medium/Hard presets and ready `06:00` countdown ring.
- `assets/cli-ready.png`: terminal capture (`960x640`) of real output from `python3 -m egg_exactly presets`, `start soft --detach`, and `status` in [sumoward/egg-timer-cli](https://github.com/sumoward/egg-timer-cli).
- `assets/desktop-ready.png`: screenshot of the actual [desktop app](https://github.com/sumoward/egg-timer-desktop) running on Linux, showing the timer ready to start.
- `assets/vscode-ready.png`: screenshot of the actual [VS Code extension](https://github.com/sumoward/egg-timer-vscode) running in VS Code 1.105 on Linux, counting down a soft-boil timer in the status bar.
- `assets/bot-ready.png`: unchanged from `sumoward/egg-timer-bot`, `docs/bot-ready.png` (PR #1, commit `d2b6877b2b91054fa154001406744279fef0df8a`), capturing the interactive CLI simulator running concurrent timers and the separate 2:00 ice bath.
- `assets/voice-ready.png`: unchanged from `sumoward/egg-timer-voice`, `docs/voice-ready.png` (PR #1, commit `6987cc577a568c922e5e6178ce1d5d5ba4427882`), a headless Chrome screenshot of the Voice Assistant browser UI.
- `assets/hardware-ready.png`: unchanged from `sumoward/egg-timer-hardware`, `docs/hardware-ready.png` (PR #1, commit `2a5ee6f5b0c755e6cc7993330614daa3fbb08f05`), capturing the Raspberry Pi hardware terminal simulator in ready state.
- The iOS (`sumoward/egg-timer-ios`) and Wear OS (`sumoward/egg-timer-wear`) cards intentionally use an icon placeholder rather than a generated mockup because neither repository includes a device or simulator capture yet.
- The Ruby gem (`sumoward/egg-timer-ruby`) card uses the built-in terminal icon rather than a generated screenshot.
- The egg illustration and favicon are original SVG/CSS artwork, not app screenshots.
- DM Sans and Libre Caslon Display are served locally, with SIL Open Font License notices included in `assets/`. No third-party requests, analytics, accounts or cookies are used by the site.

## Documentation

- [Wiki](https://github.com/sumoward/egg-timer-site/wiki) — project notes and AI lessons learned.
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- Licence: MIT — see [`LICENSE`](LICENSE).
