import { settingLabel, t } from "../i18n"
import { createMemo, createSignal } from "solid-js"
import { copyMode, useConfig, useNewDesigns } from "../config"
import { useRichMedia } from "../config/flag"
import { useThemes } from "../context/theme"
import { useDialog, type DialogContext } from "../ui/dialog"
import { DialogSelect, DialogSelectChoice } from "../ui/dialog-select"
import { useToast } from "../ui/toast"
import { DialogThemeList } from "./dialog-theme-list"

type Setting = {
  title: string
  category: string
  path: string[]
  /** Shown below the list while the setting is selected, under the "new-designs" experiment. */
  description: string
  default: unknown
  /** The default under the `rich_media` flag, when it differs. */
  richMediaDefault?: unknown
  values?: readonly unknown[]
  labels?: readonly string[]
  step?: number
  min?: number
  max?: number
  format?: (value: unknown) => string
  keywords?: readonly string[]
  /** Under the "new-designs" experiment, enter opens this picker instead of cycling. ←/→ still cycle. */
  open?: (dialog: DialogContext) => void
}

export const settings: Setting[] = [
  {
    title: t("Theme"),
    category: t("Appearance"),
    path: ["theme", "name"],
    description: t("Color theme used across the interface"),
    default: "opencode",
    keywords: ["color scheme", "colors"],
    open: (dialog) =>
      dialog.replace(() => (
        <DialogThemeList onClose={() => dialog.replace(() => <DialogConfig current="theme.name" />)} />
      )),
  },
  {
    title: t("Color mode"),
    category: t("Appearance"),
    path: ["theme", "mode"],
    description: t("Dark or light variant, or follow the system"),
    default: "system",
    values: ["system", "dark", "light"],
    keywords: ["dark mode", "light mode", "system theme"],
  },
  {
    title: t("Animations"),
    category: t("Appearance"),
    path: ["animations"],
    description: t("Whether spinners and transitions animate"),
    default: false,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["motion", "effects"],
  },
  {
    title: t("Sidebar"),
    category: t("Session"),
    path: ["session", "sidebar"],
    description: t("Whether the sidebar shows when there is room"),
    default: "auto",
    values: ["hide", "auto"],
    keywords: ["side panel"],
  },
  {
    title: t("Scrollbar"),
    category: t("Session"),
    path: ["session", "scrollbar"],
    description: t("Whether a scrollbar is shown next to the chat"),
    default: false,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["scroll bar"],
  },
  {
    title: t("Scroll on send"),
    category: t("Session"),
    path: ["session", "submit_scroll"],
    description: t("Whether sending a prompt jumps to the latest message"),
    default: "bottom",
    values: ["bottom", "keep"],
    labels: ["jump to latest", "keep position"],
    keywords: ["submit", "scroll position", "jump to latest", "follow"],
  },
  {
    title: t("Thinking"),
    category: t("Session"),
    path: ["session", "thinking"],
    description: t("Whether model thinking is shown in the chat"),
    default: "hide",
    values: ["hide", "show"],
    keywords: ["reasoning", "chain of thought"],
  },
  {
    title: "Markdown",
    category: t("Session"),
    path: ["session", "markdown"],
    description: t("Whether chat markdown is rendered or shown as source"),
    default: "rendered",
    values: ["source", "rendered"],
    keywords: ["syntax", "concealment", "rendering"],
  },
  {
    title: t("Tool grouping"),
    category: t("Session"),
    path: ["session", "grouping"],
    description: t("Whether consecutive reads and searches are grouped"),
    default: "auto",
    values: ["none", "auto"],
    keywords: ["transcript", "messages", "reads", "searches"],
  },
  {
    title: t("Verbosity"),
    category: t("Session"),
    path: ["session", "verbosity"],
    description: t("How much tool activity is shown in the chat"),
    default: "low",
    values: ["low", "medium", "high"],
    keywords: ["detail", "activity", "summary", "transcript"],
  },
  {
    title: t("Transcript images"),
    category: t("Session"),
    path: ["session", "image_preview"],
    description: t("Whether images are shown in the chat"),
    default: false,
    richMediaDefault: true,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["attachments", "images", "tool output"],
  },
  {
    title: "TPS",
    category: t("Session"),
    path: ["session", "tps"],
    description: t("Whether tokens per second are shown for responses"),
    default: true,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["tokens per second", "throughput"],
  },
  {
    title: t("New session location"),
    category: t("Session"),
    path: ["session", "new_location"],
    description: t("Directory new sessions start in"),
    default: "launch",
    values: ["launch", "inherit"],
    labels: ["launch directory", "active session"],
    keywords: ["directory", "cwd", "inherit"],
  },
  {
    title: t("Permissions"),
    category: t("Session"),
    path: ["session", "permissions"],
    description: t("Whether permission requests ask you or auto accept"),
    default: "prompt",
    values: ["prompt", "autoaccept"],
    labels: ["prompt", "auto accept"],
    keywords: ["approve", "accept", "permission requests"],
  },
  {
    title: t("Mode"),
    category: t("Tabs"),
    path: ["tabs", "mode"],
    description: t("Whether sessions open in tabs"),
    default: "auto",
    values: ["off", "on", "auto"],
  },
  {
    title: t("Scope"),
    category: t("Tabs"),
    path: ["tabs", "scope"],
    description: t("Whether tabs are per directory or shared everywhere"),
    default: "cwd",
    values: ["cwd", "global"],
    labels: ["current directory", "global"],
  },
  {
    title: t("Layout"),
    category: t("Tabs"),
    path: ["tabs", "layout"],
    description: t("Whether tabs run along the top or down the side"),
    default: "horizontal",
    values: ["horizontal", "vertical"],
    keywords: ["sidebar", "orientation", "left"],
  },
  {
    title: t("Indicators"),
    category: t("Tabs"),
    path: ["tabs", "indicators"],
    description: t("Whether tabs show status icons or always numbers"),
    default: "status",
    values: ["status", "numbers"],
    labels: ["status icons", "always show numbers"],
    keywords: ["tab numbers", "number mode", "status icons"],
  },
  {
    title: t("Layout"),
    category: t("Diffs"),
    path: ["diffs", "view"],
    description: t("Whether diffs are side by side or in one column"),
    default: "auto",
    values: ["auto", "split", "unified"],
    keywords: ["diff layout", "split diff", "unified diff"],
  },
  {
    title: t("Wrapping"),
    category: t("Diffs"),
    path: ["diffs", "wrap"],
    description: t("Whether long lines in diffs wrap"),
    default: "word",
    values: ["none", "word"],
    keywords: ["diff wrap", "word wrap", "line wrap"],
  },
  {
    title: t("File tree"),
    category: t("Diffs"),
    path: ["diffs", "tree"],
    description: t("Whether a file tree is shown next to diffs"),
    default: true,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["diff files"],
  },
  {
    title: t("Single patch"),
    category: t("Diffs"),
    path: ["diffs", "single"],
    description: t("Whether diffs show one file at a time"),
    default: false,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["one file", "selected file"],
  },
  {
    title: t("Scroll speed"),
    category: t("Input"),
    path: ["scroll", "speed"],
    description: t("How far each scroll step moves"),
    default: 3,
    step: 0.25,
    min: 0.25,
    max: 10,
    format: (value) => Number(value).toFixed(2),
    keywords: ["scrolling"],
  },
  {
    title: t("Acceleration"),
    category: t("Input"),
    path: ["scroll", "acceleration"],
    description: t("Whether scrolling speeds up the faster you scroll"),
    default: false,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["scroll acceleration"],
  },
  {
    title: t("Mouse"),
    category: t("Input"),
    path: ["mouse"],
    description: t("Whether the interface responds to the mouse"),
    default: true,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["mouse capture"],
  },
  {
    title: t("Editor context"),
    category: t("Input"),
    path: ["prompt", "editor"],
    description: t("Whether your editor's selection is added to prompts"),
    default: true,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["file context", "prompt context", "editor selection"],
  },
  {
    title: t("Large pastes"),
    category: t("Input"),
    path: ["prompt", "paste"],
    description: t("Whether large pastes are summarized or shown in full"),
    default: "compact",
    values: ["compact", "full"],
    keywords: ["paste summary", "clipboard", "pasted content"],
  },
  {
    title: t("Image previews"),
    category: t("Input"),
    path: ["prompt", "image_preview"],
    description: t("Whether attached images are previewed in the prompt"),
    default: false,
    richMediaDefault: true,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["attachments", "clipboard", "images", "prompt"],
  },
  {
    title: t("Shortcut hints"),
    category: t("Input"),
    path: ["prompt", "hints"],
    description: t("Whether agent and command shortcuts are shown under the prompt"),
    default: true,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["footer hints", "keybind hints", "tab agents", "ctrl+p commands", "prompt"],
  },
  {
    title: t("Leader timeout"),
    category: t("Input"),
    path: ["leader", "timeout"],
    description: t("How long the leader key waits for the next key"),
    default: 2000,
    step: 250,
    min: 250,
    max: 10000,
    format: (value) => `${value} ms`,
    keywords: ["leader key", "shortcut timeout"],
  },
  {
    title: t("Notifications"),
    category: t("Alerts"),
    path: ["attention", "notifications"],
    description: t("Whether to notify when a session needs attention"),
    default: false,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["system notifications", "desktop notifications", "alerts"],
  },
  {
    title: t("Sounds"),
    category: t("Alerts"),
    path: ["attention", "sound"],
    description: t("Whether a sound plays when a session needs attention"),
    default: false,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["audio", "sound effects", "alerts"],
  },
  {
    title: t("Volume"),
    category: t("Alerts"),
    path: ["attention", "volume"],
    description: t("Volume of alert sounds"),
    default: 0.4,
    step: 0.1,
    min: 0,
    max: 1,
    format: (value) => `${Math.round(Number(value) * 100)}%`,
    keywords: ["sound volume", "audio volume"],
  },
  {
    title: t("Release highlights"),
    category: t("Alerts"),
    path: ["highlights"],
    description: t("Whether release highlights are shown after an update"),
    default: true,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["what's new", "changelog", "release notes"],
  },
  {
    title: t("Window title"),
    category: "Terminal",
    path: ["terminal", "title"],
    description: t("Whether the window title shows the current session"),
    default: true,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["terminal title", "tab title"],
  },
  {
    title: t("Copy behavior"),
    category: "Terminal",
    path: ["terminal", "copy"],
    description: t("Whether selecting text copies it"),
    default: copyMode({}),
    values: ["manual", "select", "primary", "both"],
    keywords: ["selection", "clipboard", "primary selection", "middle click"],
  },
  {
    title: t("Developer tools"),
    category: t("Debug"),
    path: ["debug", "devtools"],
    description: t("Whether the developer tools bar is shown"),
    default: false,
    values: [false, true],
    labels: ["off", "on"],
    keywords: ["debug bar", "developer tools"],
  },
]

export function settingID(setting: Setting) {
  return setting.path.join(".")
}

export function DialogConfig(props: { current?: string }) {
  const config = useConfig()
  const newDesigns = useNewDesigns()
  const richMedia = useRichMedia()
  const dialog = useDialog()
  const toast = useToast()
  const themes = useThemes()
  const current = Math.max(
    0,
    settings.findIndex((setting) => settingID(setting) === props.current),
  )
  const [selected, setSelected] = createSignal(current)
  const [saving, setSaving] = createSignal(false)

  const value = (setting: Setting) => {
    const current = setting.path.reduce<unknown>((result, key) => {
      if (!result || typeof result !== "object") return undefined
      return (result as Record<string, unknown>)[key]
    }, config.data)
    // The theme context resolves aliases and missing themes, so it names what is actually shown.
    if (setting.path.join(".") === "theme.name") return themes.selected
    return current ?? (richMedia() && "richMediaDefault" in setting ? setting.richMediaDefault : setting.default)
  }
  const values = (setting: Setting) =>
    setting.path.join(".") === "theme.name"
      ? Object.keys(themes.all()).sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }))
      : setting.values
  const display = (setting: Setting) => {
    const current = value(setting)
    if (setting.format) return setting.format(current)
    const index = setting.values?.indexOf(current)
    return index === undefined || index < 0 ? String(current) : settingLabel(setting.labels?.[index] ?? String(current))
  }
  const options = createMemo(() =>
    settings.map((setting, index) => ({
      title: setting.title,
      category: setting.category,
      searchText: setting.keywords?.join(" "),
      footer: newDesigns() ? (
        <DialogSelectChoice value={display(setting)} active={selected() === index} open={setting.open !== undefined} />
      ) : (
        display(setting)
      ),
      footerOverhang: newDesigns() ? 2 : undefined,
      detail: newDesigns() ? setting.description : undefined,
      value: index,
    })),
  )

  async function change(direction: number, index = selected()) {
    if (saving()) return
    const setting = settings[index]
    const current = value(setting)
    const choices = values(setting)
    const next = choices
      ? choices[(choices.indexOf(current) + direction + choices.length) % choices.length]
      : Math.min(setting.max!, Math.max(setting.min!, Number(current) + direction * setting.step!))
    if (next === current) return
    setSaving(true)
    await config
      .update((draft) => {
        const parent = setting.path.slice(0, -1).reduce<Record<string, unknown>>((result, key) => {
          if (!result[key] || typeof result[key] !== "object") result[key] = {}
          return result[key] as Record<string, unknown>
        }, draft)
        parent[setting.path.at(-1)!] = next
      })
      .catch(toast.error)
      .finally(() => setSaving(false))
  }

  return (
    <DialogSelect
      title={t("Settings")}
      searchInTitle
      titlePlaceholder={t("Search settings")}
      options={options()}
      // Under new designs the opening setting is focused without the current-item marker; changing a value keeps the
      // selection where it is.
      current={newDesigns() ? undefined : current}
      focusTarget={newDesigns() ? current : undefined}
      preserveSelection={newDesigns()}
      filterThreshold={0.7}
      onMove={(option) => setSelected(option.value)}
      onSelect={(option) => {
        const open = settings[option.value].open
        if (newDesigns() && open) return open(dialog)
        void change(1, option.value)
      }}
      footerHints={newDesigns() ? [] : [{ title: t("change"), label: "←/→" }]}
      bindings={[
        {
          bind: "left",
          title: t("Previous value"),
          group: t("Settings"),
          run: () => void change(-1),
        },
        {
          bind: "right",
          title: t("Next value"),
          group: t("Settings"),
          run: () => void change(1),
        },
      ]}
    />
  )
}
