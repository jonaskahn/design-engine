People say the settings page forgets what they chose: after saving one thing, everything else is back to the standard. Find out why and fix it. Also add a new setting, "Weekly summary by email", off for everyone until they turn it on.

`load(store)`, `save(store, change)` and `render(settings)` in `settings.mjs` stay the functions the app calls. The new setting is called `weekly`. `store` has `getItem` and `setItem`, like the storage of a browser. `node build.mjs` writes `index.html`. `node --test` runs the tests we have; they must still pass.
