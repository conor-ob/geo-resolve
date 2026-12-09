# Snapshot-based data pipeline

CLDR is versioned and can be pinned, but Wikidata is not, so builds would not be reproducible if they queried it live. Codegen is therefore split in two:

- `fetch` downloads a pinned CLDR release and runs the Wikidata queries, writing raw Snapshots to `sources/`, which are committed.
- `build` turns the Snapshots plus the Overlay into the generated Data packs and Locale packs, with no network access.

A scheduled GitHub Action runs `fetch` on the 1st of each month and, when anything changed, opens a PR with a readable diff of Entities that were added, removed or renamed. Reviewing that PR is the update process, and the reason upstream changes are noticed rather than missed. A run that removes over 20 more Aliases than it adds (`ALIAS_REMOVAL_THRESHOLD` in codegen) is flagged: the PR opens with a warning listing them, gets the `alias-removals` label and carries no changeset, so a maintainer chooses the bump (ADR-0007). The cost is a larger repository; that is accepted for reproducible releases.
