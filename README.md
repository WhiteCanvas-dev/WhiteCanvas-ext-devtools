**English** | [日本語](README.ja.md)

# WhiteCanvas DevTools

Developer tools for people who make extensions and skins. Opens a separate window where you can look inside WhiteCanvas while your extension runs, and reinstall it from its source folder with one click.

## What it does

- **DB Browser**: lists the tables of the library database and runs `SELECT` / `PRAGMA` queries (read-only)
- **Hook Log**: shows hooks as they fire, with their payloads and, for each extension that handled them, the time taken and the result (including exceptions and timeouts). Open a hook to see the API calls, `console.log()` output, and nested hooks that happened inside it as a tree. Filter by text (payloads included), extension, kind, or problems only
- **API Log**: shows the `app.*` calls extensions make (including calls from native extensions), with arguments, results, time, and errors
- **Console**: shows `console.log()` output from extensions. Filter by extension, level, or text
- **Denied Calls**: shows API calls refused for missing permissions, hooks not declared in the manifest's `hooks`, API calls a skin is not allowed to make, and similar
- **Extensions**: lists installed extensions with their versions and install paths
- **Media**: lists the media in the library with their thumbnail state
- **System**: shows the app version, OS, library path, and thumbnail cache usage
- **Dev Installer**: installs an extension or skin directly from its source folder, then reloads it

## How to use

1. Click the DevTools button on the right side of the tab bar, next to the window buttons. The DevTools window opens.
2. Choose a tab at the top of the window.
3. To try your extension, open **Dev Installer**, choose its source folder (the one with `manifest.json`), and press Install. The path stays filled in, so after editing the source you can press Install again to reinstall it.

## Good to know

- While this extension is enabled, WhiteCanvas keeps the logs from the moment it starts. You can open the DevTools window later and still see everything before that. Disabling this extension stops the logging and discards what was kept.
- Each kind of log has a size limit; when it is reached, the oldest entries go first. You can change the limits and the extensions whose API calls are not logged under Log Settings in the log tabs (saved per profile).
- Secret values (values from `app.keychain` and headers passed to `app.net.fetch`) are never written to the logs.

- The DB Browser cannot change the database. Only `SELECT` and `PRAGMA` run.
- Dev Installer does not show the confirmation dialog with permissions that other ways of installing show. Use it only for source folders you trust, such as your own.
- Editing the source folder does not change the installed copy. Reinstall it with Dev Installer to see your changes.
- This extension is not bundled with release builds of WhiteCanvas. Install it from Browse in the Extension panel. Development builds install it automatically.

## Source

Start with `manifest.json` and `plugins/main.js`. The DevTools window itself is part of WhiteCanvas; this extension adds the button that opens it.
