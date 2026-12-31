import { Array, Option } from "effect"
import { CliError, CliOutput, type HelpDoc } from "effect/cli"

// Only translate help metadata. Command names, flag names and allowed values are CLI syntax.
const descriptions: Readonly<Record<string, string>> = {
  "Print logs to stderr (server logs require --standalone)":
    "Ghi nhật ký vào stderr (cần --standalone để xem nhật ký máy chủ)",
  "Run with a private server instead of the background service": "Chạy bằng máy chủ riêng thay cho dịch vụ nền",
  "Connect to a server URL instead of the background service": "Kết nối đến URL máy chủ thay cho dịch vụ nền",
  "Auto-approve permissions that are not explicitly denied": "Tự động cấp các quyền chưa bị từ chối rõ ràng",
  "Integration ID, name, or well-known provider URL": "ID hoặc tên tích hợp, hoặc URL well-known của nhà cung cấp",
  "Authentication method ID": "ID phương thức xác thực",
  "Provider form answer (key=value; repeat for multiple fields)":
    "Câu trả lời theo dạng key=value (lặp lại cho từng trường)",
  "OpenCode command line interface": "Giao diện dòng lệnh của OpenCode",
  "Directory to start OpenCode in": "Thư mục khởi chạy OpenCode",
  "Continue the last session": "Tiếp tục phiên gần nhất",
  "Session ID to continue, or to create if it does not exist": "ID phiên cần tiếp tục hoặc tạo mới nếu chưa có",
  "Prompt to use": "Nội dung yêu cầu",
  "Upgrade OpenCode to the latest or a specific version":
    "Nâng cấp OpenCode lên phiên bản mới nhất hoặc phiên bản chỉ định",
  "Version to upgrade to (with or without a leading v)": "Phiên bản cần nâng cấp lên (có thể thêm v ở đầu)",
  "Installation method to use": "Phương thức cài đặt",
  "Uninstall OpenCode, keeping session data, configuration, and state":
    "Gỡ OpenCode và giữ lại dữ liệu phiên, cấu hình cùng trạng thái",
  "Show what would be removed without removing": "Xem trước những mục sẽ bị xóa",
  "Skip confirmation prompts": "Bỏ qua các bước xác nhận",
  "Start an Agent Client Protocol server": "Khởi động máy chủ Agent Client Protocol",
  "Run auth login instead of starting the server": "Chạy auth login thay vì khởi động máy chủ",
  "Make a request to the running server": "Gửi yêu cầu đến máy chủ đang chạy",
  "OpenAPI operation ID, or an HTTP method followed by a path":
    "ID thao tác OpenAPI hoặc phương thức HTTP kèm đường dẫn",
  "Request body": "Nội dung yêu cầu HTTP",
  "Request header in name:value form": "Tiêu đề HTTP theo dạng name:value",
  "OpenAPI path or query parameter": "Tham số đường dẫn hoặc truy vấn OpenAPI",
  "Debugging and troubleshooting tools": "Công cụ gỡ lỗi và khắc phục sự cố",
  "List all agents": "Liệt kê tất cả tác tử",
  "List configuration sources": "Liệt kê các nguồn cấu hình",
  "Write a heap snapshot of the running server and print its path":
    "Chụp bộ nhớ heap của máy chủ đang chạy và in đường dẫn tệp",
  "Directory to write the snapshot into instead of the server's log directory":
    "Thư mục lưu ảnh chụp thay cho thư mục nhật ký của máy chủ",
  "Show global paths (data, config, cache, state)":
    "Hiển thị các đường dẫn chung (dữ liệu, cấu hình, bộ nhớ đệm, trạng thái)",
  "Print only one path: db, home, data, config, cache, state, tmp, bin, log, repos":
    "Chỉ in một đường dẫn (db, home, data, config, cache, state, tmp, bin, log, repos)",
  "Manage integrations and credentials": "Quản lý tích hợp và thông tin xác thực",
  "List integrations and credentials": "Liệt kê tích hợp và thông tin xác thực",
  "Output format": "Định dạng đầu ra",
  "Connect an integration": "Kết nối một tích hợp",
  "Log out of a saved account": "Đăng xuất khỏi tài khoản đã lưu",
  "Integration ID or name": "ID hoặc tên tích hợp",
  "Credential ID or label (opens an account picker when omitted)":
    "ID hoặc nhãn thông tin xác thực (bỏ trống để chọn tài khoản)",
  "Print stored credentials, including secrets, as JSON":
    "In thông tin xác thực đã lưu dưới dạng JSON, bao gồm cả thông tin bí mật",
  "Integration ID or name (exports every integration when omitted)": "ID hoặc tên tích hợp (bỏ trống để xuất tất cả)",
  "Import credentials exported by auth export": "Nhập thông tin xác thực đã xuất bằng auth export",
  "JSON file to import (reads stdin when omitted)": "Tệp JSON cần nhập (bỏ trống để đọc từ stdin)",
  "Switch the active account for an integration": "Chuyển tài khoản đang dùng cho một tích hợp",
  "Connect an integration (alias for auth login)": "Kết nối một tích hợp (tên khác của auth login)",
  "Manage MCP (Model Context Protocol) servers": "Quản lý máy chủ MCP (Model Context Protocol)",
  "List configured MCP servers and their status": "Liệt kê máy chủ MCP đã cấu hình và trạng thái của chúng",
  "Add an MCP server to your configuration": "Thêm máy chủ MCP vào cấu hình",
  "Name of the MCP server": "Tên máy chủ MCP",
  "Command and arguments for a local server, passed after --": "Lệnh và đối số cho máy chủ cục bộ, đặt sau --",
  "URL for a remote MCP server": "URL máy chủ MCP từ xa",
  "HTTP header for a remote server, as name=value": "Tiêu đề HTTP cho máy chủ từ xa theo dạng name=value",
  "Environment variable for a local server, as name=value": "Biến môi trường cho máy chủ cục bộ theo dạng name=value",
  "Write to the global config instead of the project config": "Ghi vào cấu hình chung thay cho cấu hình dự án",
  "Authenticate with an OAuth-capable remote MCP server": "Xác thực với máy chủ MCP từ xa có hỗ trợ OAuth",
  "Remove stored OAuth credentials for an MCP server": "Xóa thông tin xác thực OAuth đã lưu của máy chủ MCP",
  "Manage plugins": "Quản lý tiện ích mở rộng",
  "List plugins": "Liệt kê tiện ích mở rộng",
  "Include built-in server plugins": "Bao gồm cả tiện ích có sẵn trên máy chủ",
  "Install a plugin and add it to the global configuration": "Cài tiện ích mở rộng và thêm vào cấu hình chung",
  "npm registry or Git package specifier": "Định danh gói trên npm hoặc Git",
  "Check package plugins for updates": "Kiểm tra bản cập nhật cho các gói tiện ích",
  "Configured package target": "Gói đã cấu hình",
  "Update package plugins": "Cập nhật các gói tiện ích",
  "Configured package target; omit to update all outdated plugins":
    "Gói đã cấu hình (bỏ trống để cập nhật tất cả gói đã cũ)",
  "Remove a plugin from global configuration": "Xóa tiện ích mở rộng khỏi cấu hình chung",
  "configured package specifier": "Định danh gói đã cấu hình",
  "List all available models": "Liệt kê tất cả mô hình hiện có",
  "Show shareable usage statistics": "Hiển thị thống kê sử dụng để chia sẻ",
  "Show the last N days; 0 means today": "Hiển thị N ngày gần nhất (0 là hôm nay)",
  "Show a calendar year": "Hiển thị một năm dương lịch",
  "Show lifetime statistics": "Hiển thị thống kê từ trước đến nay",
  'Filter by project ID, or use "." for the current project': 'Lọc theo ID dự án hoặc dùng "." cho dự án hiện tại',
  "Show model usage": "Hiển thị mức sử dụng mô hình",
  "Show tool reliability": "Hiển thị độ tin cậy của công cụ",
  "Show cost and token details": "Hiển thị chi tiết chi phí và số token",
  "Show every detailed section": "Hiển thị tất cả các mục chi tiết",
  "Number of rows in detailed sections": "Số dòng trong các mục chi tiết",
  "Output statistics as JSON": "Xuất thống kê dưới dạng JSON",
  "Start the minimal interactive interface": "Mở giao diện tương tác tối giản",
  "Fork the session when continuing": "Tạo nhánh khi tiếp tục phiên",
  "Restore session history on resume and resize (disable with --no-replay)":
    "Khôi phục lịch sử khi tiếp tục phiên hoặc đổi kích thước (tắt bằng --no-replay)",
  "Limit replay to the newest N messages (default: 200)": "Chỉ khôi phục N tin nhắn mới nhất (mặc định 200)",
  "Model to use in the format provider/model": "Mô hình theo dạng provider/model",
  "Agent to use": "Tác tử cần dùng",
  "Run OpenCode with a message": "Chạy OpenCode với một tin nhắn",
  "Message to send": "Tin nhắn cần gửi",
  "Fork the session before continuing": "Tạo nhánh cho phiên trước khi tiếp tục",
  "Start a new session in a new git worktree, optionally with this name":
    "Tạo phiên trong một Git worktree mới, có thể đặt tên",
  "Model to use in the format provider/model#variant": "Mô hình theo dạng provider/model#variant",
  "File to attach to the message": "Tệp đính kèm tin nhắn",
  "Session title": "Tiêu đề phiên",
  "Create the session archived so it stays out of session lists (useful for scripted or CI runs)":
    "Tạo phiên ở trạng thái lưu trữ để ẩn khỏi danh sách (hữu ích cho script hoặc CI)",
  "Show thinking blocks": "Hiển thị các đoạn suy luận",
  "Manage sessions": "Quản lý phiên làm việc",
  "List top-level sessions in the current project, newest first":
    "Liệt kê các phiên cấp cao nhất của dự án hiện tại, mới nhất trước",
  "Limit to N most recent sessions (default: 100)": "Chỉ hiển thị N phiên gần nhất (mặc định 100)",
  "Delete a session and its child sessions": "Xóa một phiên và các phiên con",
  "Session ID to delete": "ID phiên cần xóa",
  "Export session data as JSON": "Xuất dữ liệu phiên dưới dạng JSON",
  "Session ID to export": "ID phiên cần xuất",
  "Redact sensitive transcript and file data": "Ẩn dữ liệu nhạy cảm trong hội thoại và tệp",
  "Import session data from a JSON file or URL": "Nhập dữ liệu phiên từ tệp JSON hoặc URL",
  "JSON file or URL to import": "Tệp JSON hoặc URL cần nhập",
  "Directory in which to import the session": "Thư mục để nhập phiên",
  "Manage the background server": "Quản lý máy chủ chạy nền",
  "Start the background server": "Khởi động máy chủ nền",
  "Restart the background server": "Khởi động lại máy chủ nền",
  "Show background server status": "Xem trạng thái máy chủ nền",
  "Stop the background server": "Dừng máy chủ nền",
  "Get service configuration": "Xem cấu hình dịch vụ",
  "Service setting or env": "Tên thiết lập dịch vụ hoặc env",
  "Environment variable name": "Tên biến môi trường",
  "Set service configuration": "Đặt cấu hình dịch vụ",
  "Setting value or environment variable name": "Giá trị thiết lập hoặc tên biến môi trường",
  "Environment variable value": "Giá trị biến môi trường",
  "Unset service configuration": "Xóa thiết lập dịch vụ",
  "Reload configuration": "Tải lại cấu hình",
  "Manage paired devices": "Quản lý thiết bị đã ghép đôi",
  "Add a worker device and print a four-word pairing code": "Thêm thiết bị xử lý và in mã ghép đôi gồm bốn từ",
  "Name of the worker device": "Tên thiết bị xử lý",
  "List paired devices": "Liệt kê thiết bị đã ghép đôi",
  "Remove a paired device": "Xóa thiết bị đã ghép đôi",
  "ID of the device to remove": "ID thiết bị cần xóa",
  "Skip the confirmation prompt": "Bỏ qua bước xác nhận",
  "Update a worker device": "Cập nhật thiết bị xử lý",
  "Update every online worker device": "Cập nhật mọi thiết bị xử lý đang trực tuyến",
  "Worker version to update to, such as 0.2.0 (default: the one this server recommends)":
    "Phiên bản cần cập nhật, ví dụ 0.2.0 (mặc định theo đề xuất của máy chủ)",
  "Stop running commands and port forwards instead of waiting for them":
    "Dừng ngay các lệnh và tác vụ chuyển tiếp cổng đang chạy",
  "Wait until each worker reconnects on the new version": "Đợi từng thiết bị kết nối lại bằng phiên bản mới",
  "Print one-time links to pair a device": "In liên kết dùng một lần để ghép đôi thiết bị",
  "Use an external HTTP(S) server URL in pairing links": "Dùng URL máy chủ HTTP(S) bên ngoài trong liên kết ghép đôi",
  "Pair through the OpenTunnel remote address, enabling remote access if needed (exposes the server to the internet)":
    "Ghép đôi qua địa chỉ OpenTunnel và bật truy cập từ xa nếu cần (máy chủ sẽ có thể truy cập được từ Internet)",
  "Accept exposing the server to the internet when --remote enables remote access for the first time (required without an interactive terminal)":
    "Đồng ý cho phép truy cập máy chủ từ Internet khi --remote bật truy cập từ xa lần đầu (bắt buộc nếu không có terminal tương tác)",
  "Start the v2 API and web server": "Khởi động API v2 và máy chủ web",
  "Additional allowed CORS origin (repeat for multiple origins)":
    "Thêm nguồn được CORS cho phép (lặp lại cho từng nguồn)",
  "Show help information": "Hiển thị trợ giúp",
  "Show version information": "Hiển thị phiên bản",
  "Start wizard mode for a command": "Hướng dẫn từng bước để chạy lệnh",
  "Print shell completion script": "In script tự động hoàn thành lệnh cho shell",
  "Sets the minimum log level": "Đặt mức nhật ký tối thiểu",
}

const labels: Readonly<Record<string, string>> = {
  DESCRIPTION: "MÔ TẢ",
  USAGE: "CÁCH DÙNG",
  ARGUMENTS: "ĐỐI SỐ",
  FLAGS: "TÙY CHỌN",
  "GLOBAL FLAGS": "TÙY CHỌN CHUNG",
  "INHERITED FLAGS": "TÙY CHỌN KẾ THỪA",
  SUBCOMMANDS: "LỆNH CON",
  EXAMPLES: "VÍ DỤ",
  string: "chuỗi",
  integer: "số nguyên",
  number: "số",
  choice: "giá trị",
}

function description(text: string) {
  const [key, values] = text.split(" (choices: ")
  const label = descriptions[key] ?? key
  return values ? `${label} (chọn ${values}` : label
}

function param<T extends HelpDoc.FlagDoc | HelpDoc.ArgDoc>(item: T) {
  return { ...item, type: labels[item.type] ?? item.type, description: Option.map(item.description, description) }
}

function help(doc: HelpDoc.HelpDoc): HelpDoc.HelpDoc {
  return {
    ...doc,
    description: description(doc.description),
    usage: doc.usage.replace("<subcommand>", "<lệnh con>").replace("[flags]", "[tùy chọn]"),
    args: doc.args?.map(param),
    flags: doc.flags.map(param),
    inheritedFlags: doc.inheritedFlags?.map(param),
    globalFlags: doc.globalFlags?.map(param),
    subcommands: doc.subcommands?.map((group) => ({
      ...group,
      commands: Array.map(group.commands, (command) => ({
        ...command,
        description: description(command.description),
        shortDescription: command.shortDescription && description(command.shortDescription),
      })),
    })),
  }
}

function suggestions(values: readonly string[]) {
  return values.length ? `\n\n  Có phải bạn muốn dùng lệnh sau?\n    ${values.join("\n    ")}` : ""
}

const expected: Readonly<Record<string, string>> = {
  "Expected a string representing a finite number": "một số hữu hạn",
  "Expected an http(s) server URL or a host such as example.com": "URL máy chủ HTTP(S) hoặc tên máy như example.com",
  "Expected an HTTP(S) server URL without credentials, query parameters, or a fragment":
    "URL máy chủ HTTP(S) không chứa thông tin xác thực, tham số truy vấn hoặc phần sau dấu #",
}

function message(error: CliError.CliError) {
  switch (error._tag) {
    case "UnrecognizedOption":
      return `Không nhận ra tùy chọn ${error.option}${error.command ? " trong lệnh " + error.command.join(" ") : ""}.${suggestions(error.suggestions)}`
    case "UnknownSubcommand":
      return `Không nhận ra lệnh con "${error.subcommand}"${error.parent ? " của " + error.parent.join(" ") : ""}.${suggestions(error.suggestions)}`
    case "MissingOption":
      return `Thiếu tùy chọn bắt buộc --${error.option}.`
    case "MissingArgument":
      return `Thiếu đối số bắt buộc <${error.argument}>.`
    case "UnexpectedArgument":
      return `Thừa đối số ${error.arguments.map((arg) => JSON.stringify(arg)).join(", ")}.`
    case "InvalidValue": {
      const name = error.kind === "flag" ? `--${error.option}` : `<${error.option}>`
      const hint = expected[error.expected] ?? labels[error.expected] ?? error.expected
      return error.value
        ? `Giá trị "${error.value}" không hợp lệ cho ${name}. Cần nhập ${hint}.`
        : `Thiếu giá trị cho ${name}. Cần nhập ${hint}.`
    }
    default:
      return error.message
  }
}

// Delegate cell widths, ANSI styling and error escaping to Effect. Its section
// headings and optional suffix are literals, outside of the HelpDoc metadata.
export function vietnameseFormatter(colors: boolean): CliOutput.Formatter {
  const base = CliOutput.defaultFormatter({ colors })
  const local = (error: CliError.CliError) => new CliError.ValidationError({ message: message(error) })
  return {
    ...base,
    formatHelpDoc: (doc) =>
      base
        .formatHelpDoc(help(doc))
        .replace(/^(\x1b\[1m)?([A-Z ]+)(?=\x1b\[0m$|$)/gm, (_, bold, title) => (bold ?? "") + (labels[title] ?? title))
        .replaceAll(" (optional)", " (không bắt buộc)"),
    formatCliError: (error) => base.formatCliError(local(error)),
    formatError: (error) => base.formatError(local(error)).replace("ERROR", "LỖI"),
    formatErrors: (errors) => base.formatErrors(errors.map(local)).replace(/ERRORS?/, "LỖI"),
  }
}
