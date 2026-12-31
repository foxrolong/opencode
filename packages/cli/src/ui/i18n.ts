import { vietnamese } from "@opencode/util/terminal-language"

const vi = {
  Done: "Hoàn tất",
  Failed: "Thất bại",
  Cancelled: "Đã hủy",
  "Connect an integration": "Kết nối dịch vụ",
  "Discovering authentication provider...": "Đang tìm nhà cung cấp xác thực…",
  "Authentication provider discovered": "Đã tìm thấy nhà cung cấp xác thực",
  "Discovery failed": "Không tìm được nhà cung cấp",
  "No authentication integrations are available": "Không có dịch vụ để xác thực",
  "Select login method": "Chọn phương thức đăng nhập",
  "API key": "Khóa API",
  "Saving credential...": "Đang lưu thông tin xác thực…",
  "Authentication failed": "Xác thực thất bại",
  "Starting authorization...": "Đang bắt đầu ủy quyền…",
  "Authorization started": "Đã bắt đầu ủy quyền",
  "Could not open your browser automatically. Open the URL above manually.":
    "Không tự mở được trình duyệt. Hãy mở URL ở trên.",
  "Paste the authorization code": "Dán mã ủy quyền",
  Required: "Bắt buộc",
  "Completing authorization...": "Đang hoàn tất ủy quyền…",
  "Waiting for authorization...": "Đang đợi ủy quyền…",
  "Authorization expired": "Ủy quyền đã hết hạn",
  "Starting authentication command...": "Đang chạy lệnh xác thực…",
  "Authentication command started": "Đã khởi chạy lệnh xác thực",
  "Waiting for authentication command...": "Đang đợi lệnh xác thực…",
  "Authentication expired": "Xác thực đã hết hạn",
  "If the browser can't reach this machine, paste the URL it was redirected to":
    "Nếu trình duyệt không kết nối được với máy này, hãy dán URL chuyển hướng",
  "Create an API key at https://opencode.ai/console. For interactive use, choose OpenCode account instead.":
    "Tạo khóa API tại https://opencode.ai/console. Để dùng giao diện tương tác, hãy chọn tài khoản OpenCode.",
  "Log out of an account": "Đăng xuất khỏi tài khoản",
  "Removing credential...": "Đang xóa thông tin xác thực…",
  "Failed to remove credential": "Không xóa được thông tin xác thực",
  "Switch account": "Đổi tài khoản",
  "Switching account...": "Đang đổi tài khoản…",
  "Failed to switch account": "Không đổi được tài khoản",
  "No stored credentials found": "Chưa lưu thông tin xác thực nào",
  "Select integration": "Chọn dịch vụ",
  "Authenticate an MCP server": "Xác thực máy chủ MCP",
  "Pass an integration ID or name when running without an interactive terminal":
    "Cần cung cấp ID hoặc tên dịch vụ khi chạy ở chế độ không tương tác",
  "Pass a credential ID or label when running without an interactive terminal":
    "Cần cung cấp ID hoặc nhãn thông tin xác thực khi chạy ở chế độ không tương tác",
  "Pass --method when running without an interactive terminal": "Cần thêm --method khi chạy ở chế độ không tương tác",
  "Connected to": "Đã kết nối với",
  active: "đang dùng",
  "No authenticated integrations": "Chưa có dịch vụ nào được xác thực",
  stored: "đã lưu",
  environment: "biến môi trường",
  "re-auth required": "cần xác thực lại",
  Popular: "Phổ biến",
  Services: "Dịch vụ",
  "Search:": "Tìm kiếm",
  "↑/↓ navigate • Enter select": "↑/↓ di chuyển • Enter chọn",
  "↑/↓ to select • Enter: confirm • Type: to search": "↑/↓ chọn • Enter xác nhận • Gõ để tìm kiếm",
}

export function t(text: keyof typeof vi) {
  return vietnamese ? vi[text] : text
}
