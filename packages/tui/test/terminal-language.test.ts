import { expect, test } from "bun:test"

// Use a fresh process for each language, as a terminal does at startup.
function labels(lang: string) {
  const result = Bun.spawnSync(
    [
      process.execPath,
      "-e",
      `
    import { t, displayAgent, settingLabel, searchKey, slashDescription } from "./src/i18n"
    import { permissionOptionLabel } from "./src/util/permission"
    console.log(JSON.stringify([
      t("Switch model"), t("Open settings"), displayAgent("plan", "Plan"),
      displayAgent("my-agent", "My Agent"), settingLabel("off"), permissionOptionLabel("once"),
      permissionOptionLabel("always"), permissionOptionLabel("reject"), searchKey("Đổi"),
      slashDescription("Custom project command")
    ]))
  `,
    ],
    { env: { ...process.env, OPENCODE_LANG: lang } },
  )
  expect(result.exitCode).toBe(0)
  return JSON.parse(result.stdout.toString())
}

test("Vietnamese labels preserve custom agents and commands and distinguish permission choices", () => {
  expect(labels("vi")).toEqual([
    "Đổi mô hình",
    "Mở cài đặt",
    "Lên kế hoạch",
    "My Agent",
    "tắt",
    "Cho phép một lần",
    "Luôn cho phép",
    "Từ chối",
    "dổi",
    "Custom project command",
  ])
})

test("English labels remain available", () => {
  expect(labels("en")).toEqual([
    "Switch model",
    "Open settings",
    "Plan",
    "My Agent",
    "off",
    "Allow once",
    "Always allow",
    "Reject",
    "Đổi",
    "Custom project command",
  ])
})
