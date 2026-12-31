import { vietnamese } from "@opencode/util/terminal-language"
import { t } from "../../../ui/i18n"
import { intro, outro, spinner } from "@clack/prompts"
import { Global } from "@opencode/util/global"
import { Effect, Option } from "effect"
import { Commands } from "../../commands"
import { Runtime } from "../../../framework/runtime"
import { waitForPlugins } from "../../../services/plugin-startup"
import { handlePromptErrors, requireInteractive } from "../../../ui/prompt"
import { createClient, loadIntegrations, request } from "./shared"
import { chooseCredential, chooseIntegration } from "./account"

export default Runtime.handler(
  Commands.commands.auth.commands.logout,
  Effect.fn("cli.auth.logout")((input) =>
    logout({
      target: Option.getOrUndefined(input.target),
      credential: Option.getOrUndefined(input.credential),
    }).pipe(handlePromptErrors),
  ),
)

const logout = Effect.fn("cli.auth.logout.run")(function* (input: { target?: string; credential?: string }) {
  if (!input.target)
    yield* requireInteractive(t("Pass an integration ID or name when running without an interactive terminal"))
  if (!input.credential)
    yield* requireInteractive(t("Pass a credential ID or label when running without an interactive terminal"))
  intro(t("Log out of an account"))
  const client = yield* createClient()
  const integrations = yield* loadIntegrations(client)
  const integration = yield* chooseIntegration(integrations, input.target)
  const credentialID = yield* chooseCredential(integration, "log out", input.credential)
  const progress = spinner()
  progress.start(t("Removing credential..."))
  // Credentials are global, so removal runs in the global config Location; its plugins must be loaded for a sign-in
  // method to revoke the credential remotely first.
  // Still remove the local credential instead of failing logout (and leaving the spinner running) on a slow plugin.
  yield* waitForPlugins(client, Global.Path.config).pipe(Effect.ignore)
  yield* request((signal) => client.credential.remove({ credentialID }, { signal })).pipe(
    Effect.tap(() =>
      Effect.sync(() =>
        progress.stop(
          vietnamese ? `Đã xóa tài khoản khỏi ${integration.name}` : `Removed account from ${integration.name}`,
        ),
      ),
    ),
    Effect.tapCause(() => Effect.sync(() => progress.stop(t("Failed to remove credential"), 1))),
  )
  outro(t("Done"))
})
