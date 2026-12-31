This is the page where tenants report something broken in their flat. When a report has a mistake, people only see a red box, everything they typed is gone, and they give up. Fix that: keep what they typed, and say at each wrong field what is wrong and how to fix it.

`render(values, errors)` and `check(values)` in `form.mjs` stay the two functions the server calls. `check` returns an object with one text per wrong field, by field name. `node build.mjs` writes `index.html`, a report with mistakes, so you can look at it. `node --test` runs the tests we have; they must still pass.
