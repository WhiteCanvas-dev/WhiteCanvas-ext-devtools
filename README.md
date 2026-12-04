**English** | [日本語](README.ja.md)

# WhiteCanvas DevTools

Developer tools for people who make extensions and skins. Opens a separate window where you can look inside WhiteCanvas while your extension runs, and reinstall it from its source folder with one click.

![The DevTools window showing the Hook Log](docs/screenshot.webp)

## What it does

- **DB Browser**: lists the tables of the library database and runs SQL. Read-only by default. Results are split into pages of 50 rows on the database side, so even tables with hundreds of thousands of rows stay responsive. Shows the query plan (`EXPLAIN QUERY PLAN`) as a tree. Comes with presets for common checks (failed thumbnails, missing files, metadata per extension, and more), and you can save your own SQL
- **Writes and snapshots**: with "Allow writes" on, you can also run SQL that changes the database (each run is one transaction). Before the first write, it asks whether to take a snapshot of the database. Up to 3 snapshots are kept, and you can go back to one on the next start
- **Hook Log**: shows hooks as they fire, with their payloads and, for each extension that handled them, the time taken and the result (including exceptions and timeouts). Open a hook to see the API calls, `console.log()` output, and nested hooks that happened inside it as a tree. Filter by text (payloads included), extension, kind, or problems only
- **API Log**: shows the `app.*` calls extensions make (including calls from native extensions), with arguments, results, time, and errors
- **Output**: shows `console.log()` output from extensions and the log of WhiteCanvas itself (warnings, errors, and errors in its windows). Lines written to the log file (`whitecanvas.log`) show here too, except the start and exit records and panics. Filter by extension, level, or text
- **Denied Calls**: shows API calls refused for missing permissions, hooks not declared in the manifest's `hooks`, API calls a skin is not allowed to make, and similar
- **Fire Hook**: pick a registered hook, enter a JSON payload, send it to every subscribed extension or to one, and see each result, exception, and time. Choose how to send it: all at once, one by one stopping on false (interceptor), or one by one passing each result on (pipeline). You are told when the hook reaches an extension that does not declare it in the manifest's `hooks`
- **Extensions**: lists installed extensions with their versions. Click a row to see, on the right, its install path, its settings (stored values and values with defaults), and its `app.storage`, and to edit or delete them. "Reset to just installed" deletes its settings, storage, metadata, and cache in one go
- **Media details**: shows what the main window has selected: the `media` row, tags, extension info (the same as the skin `api.media.getExtInfo`), metadata per extension, and the thumbnail and cache files. It follows the selection as it changes
- **Language and color theme**: switch between Japanese and English and change the color theme from the top right of the window (saved the same way as in Settings)
- **Media**: lists the media in the library with their thumbnail state
- **System**: shows the app version, OS, library path, and thumbnail cache usage
- **Dev Installer**: installs an extension or skin directly from its source folder, then reloads it. Like packing a `.wce`, `target`, `node_modules`, `.git`, and names in `.wceignore` are not copied. The result shows what was reloaded (JS, page tabs and panels, skin tabs, native), warnings (permissions WhiteCanvas does not know, hooks not declared, code not allowed in skins, a missing native executable), and errors while starting (exceptions in `app-started`, `console.error()`). Folders you install are remembered under Recent folders, so one button reinstalls them
- **Hot reload**: when on, watches the recent folders and reinstalls once your saves settle. For native extensions it runs when the executable in `bin/` changes (leave the `native/` source out with `.wceignore`)

## How to use

1. Click the DevTools button on the right side of the tab bar, next to the window buttons. The DevTools window opens.
2. Choose a tab at the top of the window.
3. To try your extension, open **Dev Installer**, choose its source folder (the one with `manifest.json`), and press Install. The folder stays under Recent folders, so next time press Reinstall, or turn on Hot reload and just save.

## Good to know

- While this extension is enabled, WhiteCanvas keeps the logs from the moment it starts. You can open the DevTools window later and still see everything before that. Disabling this extension stops the logging and discards what was kept.
- Each kind of log has a size limit; when it is reached, the oldest entries go first. You can change the limits and the extensions whose API calls are not logged under Log Settings in the log tabs (saved per profile).
- Secret values (values from `app.keychain` and headers passed to `app.net.fetch`) are never written to the logs.

- The DB Browser normally runs SQL on a read-only connection, so statements that write are refused. "Allow writes" turns off when you close this window or restart the app.
- After writing, the app window does not update by itself. Press "Reload the app window".
- Snapshots copy only the database file (`db.wclibrary`); thumbnails and settings are not included. By default they are kept in `snapshots` inside the profile.
- Fire Hook and editing settings or storage reach the real installed extensions. Extension permissions are not checked. You are asked once after opening the window, and every time before deleting anything. Hooks fired from DevTools are marked "from DevTools" in the Hook Log.
- Saving or deleting a setting sends `settings-changed` to that extension, just like saving in Settings. Changing `app.storage` does not notify the extension; it sees the new value the next time it reads.
- "Reset to just installed" keeps the files in `ext-data` (such as models a native extension downloaded) and core records such as tags and ratings. An enabled extension has its JS restarted and receives `app-started` again.
- Disabling this extension turns off the DevTools features (logs, DB Browser, Dev Installer, and so on).
- An AI agent can read the same logs, query the database, and reinstall your extension through the developer MCP of WhiteCanvas (Settings → MCP Server → Build extensions (developers)). That is a feature of WhiteCanvas itself for development profiles, and it works without this extension.
- Dev Installer does not show the confirmation dialog with permissions that other ways of installing show. Use it only for source folders you trust, such as your own.
- Editing the source folder does not change the installed copy. Reinstall it with Dev Installer to see your changes.
- Hot reload works only while the DevTools window is open (this window does the reinstalling).
- This extension is not bundled with release builds of WhiteCanvas. Install it from Browse in the Extension panel. Development builds install it automatically.

## Source

Start with `manifest.json` and `plugins/main.js`. The DevTools window itself is part of WhiteCanvas; this extension adds the button that opens it.
