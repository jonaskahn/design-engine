`node jobs.mjs <file>` lists our nightly jobs in the terminal. Three problems: with a long job name the columns no longer line up, our scripts can't tell that a job failed because the exit code is always 0, and there is no way to read the list from another program.

Please repair the columns without cutting a name, end with code 1 when at least one job failed, and add `--json`, which prints the jobs from the file as one JSON list and nothing else (same exit codes). `node --test` runs the tests we have; they must still pass.
