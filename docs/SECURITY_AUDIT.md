# Security audit

**Date:** 23 December 2026
**Covered:** all backend and frontend code, every commit and branch in Git, the installed packages, and the live app and API

## Summary

No secrets were found in the code, the Git history or the published web app, and no installed package has a known vulnerability. The gaps that could be closed without changing how the app looks or how its API answers normal requests are fixed. Accounts were then added, so each person sees only their own records.

## Results

| Area | Result | Details |
| --- | --- | --- |
| API keys and secrets | Already safe | The database address is read from an environment variable on the server. The published JavaScript holds only the public API address. |
| Environment variables | Already safe | `.env` files are ignored by Git, and the example files hold placeholders. Private key files are now ignored too. |
| Git history | Already safe | Every commit was searched for passwords, tokens, keys and connection strings. Only the placeholder in `.env.example` came up. |
| Exposed files | Already safe | `.env`, `.git`, source files, package files and source maps are not served on the live sites. |
| Cross-site scripting (XSS) | Strengthened | React already shows titles as plain text, and a title containing HTML was tested. A content security policy now blocks scripts from anywhere but the app itself. |
| Form input | Strengthened | The server already checked every field and id. Invisible control characters are now removed from titles, and requests over 10 KB are refused. |
| Database queries | Already safe | Only checked text, numbers, dates and ids reach a query. A test with query operators in place of values was refused. |
| CORS | Strengthened | Only the app's own address is allowed. Allowed methods are now limited to the four the API uses. |
| Security headers | Fixed | Both sites now send a content security policy, `nosniff`, framing protection, a referrer policy and HTTPS-only headers. The API no longer names its framework and tells browsers not to store responses. |
| Rate limiting | Fixed | Each logged-in person can make 300 requests in 5 minutes, of which 60 can add, edit or delete. Each email gets 10 login attempts in 15 minutes, counted in the database. |
| Debug mode | Strengthened | There was no debug mode. Visitors get a general message, and details go to the server log only. Badly formed addresses now return 400 instead of 500. |
| Dependencies | Already safe | All packages are current, and `npm audit` reports 0 vulnerabilities in both folders. |
| Unused code | Fixed | Two unused type packages were removed. |
| Admin routes | Not applicable | The app has none. |
| Login | Fixed | Every transaction request needs a login. Sessions last 7 days, end on the server at logout, and use a cookie that scripts can't read and other sites can't send. |
| Password hashing | Fixed | Passwords are hashed with scrypt and a random salt for each one. Session tokens are stored only as hashes. |
| Private data | Fixed | Every query includes the logged-in user. Tests confirmed that one account can't list, read, change or delete another's records. |

## How it was tested

- 16 requests, valid and invalid, were sent to the old and new versions of the API. Status codes and response bodies matched, apart from generated ids and times.
- Adding, editing, deleting, searching, filtering, validation, and the error and retry screens were run in a browser on both versions. All eight screenshots were identical.
- The rate limits, blocked origins and oversized requests were tested locally.
- Accounts were tested with two users, forged cookies, repeated wrong passwords, query operators in place of text, and simultaneous sign-ups.
- Before accounts were added, the API requests and the main page were checked again on the live site.

## Remaining risks

- **Accounts are basic.** Email addresses are not verified, and there is no password reset or two-step login yet.
- **Most rate limits are kept in memory.** Apart from login attempts, each running copy of the server counts separately, so the limits slow abuse down but do not stop a large attack.
- **Database settings are managed outside this repository.** The app's database user should have only the access it needs and a strong, unique password.
- **New vulnerabilities appear over time.** Run `npm audit` in both folders regularly, and turn on Dependabot alerts on GitHub.

This audit lowers the risk. It cannot guarantee that the app can never be hacked.
