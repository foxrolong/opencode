import { expect, test } from "bun:test"
import { terminalLanguage } from "@opencode/util/terminal-language"
import { CliError } from "effect/cli"
import { vietnameseFormatter } from "../src/framework/vi"

test("terminal language respects explicit preferences, build defaults and the user's locale", () => {
  expect(terminalLanguage({ OPENCODE_LANG: "en", LANG: "vi_VN.UTF-8" }, "vi")).toBe("en")
  expect(terminalLanguage({ OPENCODE_LANG: "vi-VN", LC_ALL: "C" })).toBe("vi")
  expect(terminalLanguage({ LANG: "en_US.UTF-8" }, "vi")).toBe("vi")
  expect(terminalLanguage({ LC_MESSAGES: "vi_VN.UTF-8" })).toBe("vi")
  expect(terminalLanguage({ LC_ALL: "C", LANG: "vi" })).toBe("en")
  expect(terminalLanguage({ LANG: "unknown" })).toBe("en")
})

test("Vietnamese errors keep suggestions and escape terminal controls", () => {
  const error = new CliError.UnrecognizedOption({ option: "--modle\x1b[2J", suggestions: ["--model"] })
  const formatted = vietnameseFormatter(false).formatErrors([error])
  expect(formatted).toContain("LỖI")
  expect(formatted).toContain("Không nhận ra tùy chọn")
  expect(formatted).toContain("--model")
  expect(formatted).not.toContain("\x1b")
})

test("Vietnamese command help preserves CLI syntax and choices", () => {
  const result = Bun.spawnSync([process.execPath, "src/index.ts", "run", "--help"], {
    env: { ...process.env, OPENCODE_LANG: "vi", NO_COLOR: "1" },
  })
  expect(result.exitCode).toBe(0)
  const help = result.stdout.toString()
  expect(help).toContain("CÁCH DÙNG")
  expect(help).toContain("opencode run [tùy chọn]")
  expect(help).toContain("--model, -m")
  expect(help).toContain("provider/model#variant")
  expect(help).toContain("Định dạng đầu ra (chọn default, json)")
  expect(help).not.toContain("GLOBAL FLAGS")
})
