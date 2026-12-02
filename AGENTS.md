# Credential handling

Never access real credentials while working on this repository. Do not open, parse, copy, edit, or display secret-bearing files (including local .env files), inspect secret environment values, or retrieve credentials from external services. Do not dump environments, connection options, or logs that may contain secrets. Use configuration source, placeholder-only examples, and synthetic test fixtures for troubleshooting. If a task requires an actual credential, have the user perform that step privately.

Tests must use synthetic credentials and must not load local or deployment secrets. Keep credentials out of assertions, failure messages, logs, and snapshots.
