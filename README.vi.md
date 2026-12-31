# OpenCode tiếng Việt cho Terminal

Bản cộng đồng độc lập do [foxrolong](https://github.com/foxrolong/opencode) duy trì, dựa trên [OpenCode](https://github.com/anomalyco/opencode). Nhóm OpenCode không phát hành bản Việt hóa này.

## Cài bản tiếng Việt trên Mac dùng chip Apple dòng M

```bash
curl -fsSL https://raw.githubusercontent.com/foxrolong/opencode/dev/install-vi | bash
```

Hoặc tải [bộ cài ZIP](https://github.com/foxrolong/opencode/releases/download/v2.7.0-vi.1/opencode-vi-darwin-arm64.zip), giải nén rồi mở `Cai-OpenCode.command`. Mở cửa sổ Terminal mới, chạy `opencode` và nhấn `Ctrl + P`.

### Menu tiếng Việt trong Terminal

Dùng `OPENCODE_LANG=vi opencode` để chọn tiếng Việt hoặc `OPENCODE_LANG=en opencode` để chọn tiếng Anh. Gõ `/` để xem lệnh nhanh hoặc `/settings` để mở cài đặt.

Để tự biên dịch từ mã nguồn trên Mac dùng chip Apple dòng M, cài Git và Bun 1.4.4 rồi chạy từng bước sau trong Terminal.

```bash
git clone --depth 1 --branch dev https://github.com/foxrolong/opencode.git
cd opencode
bun install --frozen-lockfile --ignore-scripts --filter opencode --filter @opencode/cli --filter @opencode/core --filter @opencode/tui --filter @opencode/util --filter @opencode/script
cd packages/cli
DEST=$(mktemp -d "$PWD/dist-vi.XXXXXXXX") && \
  OPENCODE_DEFAULT_LANG=vi OPENCODE_CHANNEL=vi OPENCODE_VERSION=2.7.0-vi.1 bun run build --single --skip-install --skip-web-ui --outdir="$DEST"
"$DEST/cli-darwin-arm64/bin/opencode" --version
"$DEST/cli-darwin-arm64/bin/opencode"
```

Luôn chọn thư mục đầu ra mới vì quá trình biên dịch sẽ xóa nội dung cũ trong thư mục đó. Quy trình này chỉ tạo bản chạy thử, giữ nguyên ứng dụng đã cài.

---

## Tài liệu của dự án gốc

Các lệnh cài đặt dưới đây dành cho bản chính thức và có thể thay thế bản tiếng Việt.

<p align="center">
  <a href="https://opencode.ai">
    <picture>
      <source srcset=".github/assets/logo-ornate-dark.svg" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-ornate-light.svg" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-ornate-light.svg" alt="OpenCode logo">
    </picture>
  </a>
</p>
<p align="center">Trợ lý lập trình AI mã nguồn mở.</p>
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

### Cài đặt

```bash
# YOLO
curl -fsSL https://opencode.ai/v2/install | bash

# Các trình quản lý gói (Package managers)
npm i -g @opencode/cli@latest      # hoặc bun/pnpm/yarn
brew install anomalyco/tap/opencode-v2 # macOS và Linux (khuyên dùng, luôn cập nhật)
brew install opencode              # macOS và Linux (công thức brew chính thức, ít cập nhật hơn)
sudo pacman -S opencode            # Arch Linux (Bản ổn định)
paru -S opencode-beta              # Arch Linux (Bản mới nhất từ AUR)
mise use -g opencode               # Mọi hệ điều hành
nix run github:anomalyco/opencode  # Nix
```

> [!TIP]
> Hãy xóa các phiên bản cũ hơn 0.1.x trước khi cài đặt.

### Ứng dụng Desktop (BETA)

OpenCode cũng có sẵn dưới dạng ứng dụng desktop. Tải từ [opencode.ai/download](https://opencode.ai/download).

| Nền tảng              | Tải xuống                          |
| --------------------- | ---------------------------------- |
| macOS (Apple Silicon) | `opencode-desktop-mac-arm64.dmg`   |
| macOS (Intel)         | `opencode-desktop-mac-x64.dmg`     |
| Windows               | `opencode-desktop-win-x64.exe`     |
| Linux                 | `.deb`, `.rpm`, hoặc AppImage      |

```bash
# macOS (Homebrew)
brew install --cask opencode-desktop
```

#### Thư mục cài đặt

Tập lệnh cài đặt sẽ cài OpenCode vào `$HOME/.opencode/bin`.

### Agents (Đại diện)

OpenCode bao gồm hai agent được tích hợp sẵn mà bạn có thể chuyển đổi bằng phím `Tab`.

- **build** - Agent mặc định, có toàn quyền truy cập cho công việc lập trình
- **plan** - Agent chỉ đọc dùng để phân tích và khám phá mã nguồn
  - Mặc định từ chối việc chỉnh sửa tệp
  - Hỏi quyền trước khi chạy các lệnh bash
  - Lý tưởng để khám phá các codebase lạ hoặc lên kế hoạch thay đổi

Ngoài ra còn có một subagent **general** dùng cho các tìm kiếm phức tạp và tác vụ nhiều bước.
Agent này được sử dụng nội bộ và có thể gọi bằng cách dùng `@general` trong tin nhắn.

Tìm hiểu thêm về [agents](https://opencode.ai/docs/agents).

### Tài liệu

Để biết thêm thông tin về cách cấu hình OpenCode, [**hãy truy cập tài liệu của chúng tôi**](https://opencode.ai/docs).

### Đóng góp

Nếu bạn muốn đóng góp cho OpenCode, vui lòng đọc [tài liệu hướng dẫn đóng góp](./CONTRIBUTING.md) trước khi gửi pull request.

### Xây dựng trên nền tảng OpenCode

Nếu bạn đang làm việc trên một dự án liên quan đến OpenCode và sử dụng "opencode" như một phần của tên dự án, ví dụ "opencode-dashboard" hoặc "opencode-mobile", vui lòng thêm một ghi chú vào README của bạn để làm rõ rằng dự án đó không được xây dựng bởi đội ngũ OpenCode và không liên kết với chúng tôi dưới bất kỳ hình thức nào.

---

**Tham gia cộng đồng của chúng tôi** [Discord](https://discord.gg/opencode) | [X.com](https://x.com/opencode)
