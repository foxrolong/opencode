# OpenCode tiếng Việt

Dùng OpenCode trong Terminal với menu, cài đặt, thông báo và trợ giúp bằng tiếng Việt. Bấm **Ctrl + P**, gõ `doi mo hinh` để tìm **Đổi mô hình** ngay cả khi không bật bộ gõ tiếng Việt.

Bản cộng đồng của [foxrolong](https://github.com/foxrolong) dựa trên [anomalyco/opencode](https://github.com/anomalyco/opencode). Đây là bản Việt hóa độc lập. Nhóm OpenCode không tham gia phát hành bản này.

## Cài trên Mac dùng chip Apple dòng M

```bash
curl -fsSL https://raw.githubusercontent.com/foxrolong/opencode/dev/install-vi | bash
```

Bạn có thể [xem mã cài đặt](./install-vi) trước khi chạy. Để cài ngoại tuyến, tải [bộ cài ZIP v2.7.0-vi.1](https://github.com/foxrolong/opencode/releases/download/v2.7.0-vi.1/opencode-vi-darwin-arm64.zip), giải nén toàn bộ rồi mở `Cai-OpenCode.command`.

Chương trình được cài tại `~/.local/bin/opencode`. Nếu đã có bản khác ở đó, bạn có thể chọn sao lưu trước khi thay thế. Nếu được hỏi thêm đường dẫn vào Zsh, nhấn Enter để đồng ý.

Mở cửa sổ Terminal mới và chạy lệnh sau.

```bash
opencode
```

| Thao tác trong OpenCode | Chức năng |
| --- | --- |
| `Ctrl + P` | Mở bảng lệnh |
| `/settings` | Mở cài đặt |
| `/models` | Đổi mô hình |
| `/connect` | Kết nối dịch vụ |
| `/sessions` | Chọn phiên trò chuyện |
| `/help` | Xem trợ giúp |

Nếu Terminal vẫn mở bản khác, chạy `~/.local/bin/opencode --version` để kiểm tra phiên bản `v2.7.0-vi.1`. Dùng `OPENCODE_LANG=en ~/.local/bin/opencode` để mở bằng tiếng Anh một lần.

Tên lệnh, phím tắt, ID mô hình và dữ liệu JSON giữ nguyên. Một số nội dung từ nhà cung cấp có thể hiện bằng tiếng Anh. Bản tải sẵn chỉ gồm giao diện Terminal.

[Xem cách chạy từ mã nguồn](./README.vi.md#menu-tiếng-việt-trong-terminal) · [Các bản phát hành](https://github.com/foxrolong/opencode/releases) · [Giấy phép MIT](./LICENSE)

---

<details>
<summary>Tài liệu của dự án gốc bằng tiếng Anh · Các lệnh cài bên dưới tải bản chính thức</summary>

<p align="center">
  <a href="https://opencode.ai">
    <picture>
      <source srcset=".github/assets/logo-ornate-dark.svg" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-ornate-light.svg" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-ornate-light.svg" alt="OpenCode logo">
    </picture>
  </a>
</p>
<p align="center">The open source AI coding agent.</p>
<p align="center">
  <a href="https://opencode.ai/discord"><img alt="Discord" src="https://img.shields.io/discord/1391832426048651334?style=flat-square&label=discord" /></a>
  <a href="https://www.npmjs.com/package/@opencode/cli"><img alt="npm" src="https://img.shields.io/npm/v/@opencode/cli?style=flat-square" /></a>
  <a href="https://github.com/anomalyco/opencode/actions/workflows/release.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/anomalyco/opencode/release.yml?style=flat-square&branch=dev" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zht.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <a href="README.da.md">Dansk</a> |
  <a href="README.ja.md">日本語</a> |
  <a href="README.pl.md">Polski</a> |
  <a href="README.ru.md">Русский</a> |
  <a href="README.bs.md">Bosanski</a> |
  <a href="README.ar.md">العربية</a> |
  <a href="README.no.md">Norsk</a> |
  <a href="README.br.md">Português (Brasil)</a> |
  <a href="README.th.md">ไทย</a> |
  <a href="README.tr.md">Türkçe</a> |
  <a href="README.uk.md">Українська</a> |
  <a href="README.bn.md">বাংলা</a> |
  <a href="README.gr.md">Ελληνικά</a> |
  <a href="README.vi.md">Tiếng Việt</a>
</p>

[![OpenCode Terminal UI](services/site/public/v1/docs/assets/lander/screenshot.png)](https://opencode.ai)

---

### Installation

```bash
# YOLO
curl -fsSL https://opencode.ai/v2/install | bash

# Package managers
npm i -g @opencode/cli@latest      # or bun/pnpm/yarn
brew install anomalyco/tap/opencode-v2 # macOS and Linux (recommended, always up to date)
brew install opencode              # macOS and Linux (official brew formula, updated less)
sudo pacman -S opencode            # Arch Linux (Stable)
paru -S opencode-beta              # Arch Linux (Latest from AUR)
mise use -g opencode               # Any OS
nix run github:anomalyco/opencode  # Nix
```

> [!TIP]
> Remove versions older than 0.1.x before installing.

### Desktop App (BETA)

OpenCode is also available as a desktop application. Download it from [opencode.ai/download](https://opencode.ai/download).

| Platform              | Download                           |
| --------------------- | ---------------------------------- |
| macOS (Apple Silicon) | `opencode-desktop-mac-arm64.dmg`   |
| macOS (Intel)         | `opencode-desktop-mac-x64.dmg`     |
| Windows               | `opencode-desktop-win-x64.exe`     |
| Linux                 | `.deb`, `.rpm`, or `.AppImage`     |

```bash
# macOS (Homebrew)
brew install --cask opencode-desktop
```

To build OpenCode (Rune) from source or try `dev` desktop builds, see [`packages/desktop`](./packages/desktop).

#### Installation Directory

The install script installs OpenCode to `$HOME/.opencode/bin`.

### Agents

OpenCode includes two built-in agents you can switch between with the `Tab` key.

- **build** - Default, full-access agent for development work
- **plan** - Read-only agent for analysis and code exploration
  - Denies file edits by default
  - Asks permission before running bash commands
  - Ideal for exploring unfamiliar codebases or planning changes

Also included is a **general** subagent for complex searches and multistep tasks.
This is used internally and can be invoked using `@general` in messages.

Learn more about [agents](https://opencode.ai/docs/agents).

### Documentation

For more info on how to configure OpenCode, [**head over to our docs**](https://opencode.ai/docs).

### Contributing

If you're interested in contributing to OpenCode, please read our [contributing docs](./CONTRIBUTING.md) before submitting a pull request.

### Building on OpenCode

If you are working on a project that's related to OpenCode and is using "opencode" as part of its name, for example "opencode-dashboard" or "opencode-mobile", please add a note to your README to clarify that it is not built by the OpenCode team and is not affiliated with us in any way.

---

**Join our community** [Discord](https://discord.gg/opencode) | [X.com](https://x.com/opencode)

</details>
