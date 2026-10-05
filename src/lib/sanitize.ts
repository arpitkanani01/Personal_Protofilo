/**
 * Input hardening for anything that is handed to the visitor's own mail
 * client as a `mailto:` URI.
 *
 * Why this lives in its own module: it is security-relevant code, and
 * security-relevant code that can only be verified by clicking through a
 * form is code nobody verifies. `tests/sanitize.test.ts` asserts the
 * behaviour directly with `node --test` — no test framework, no dependency.
 */

/**
 * Whitespace-like control characters. These become a single space, because
 * they are someone trying to break a line: a tab or newline inside "name".
 */
const LINE_BREAKS = /[\t\n\v\f\r]/g;

/**
 * Every other C0 and C1 control character. These are deleted outright — they
 * are never meaningful, and turning them into spaces would leave gaps in
 * whatever the visitor typed.
 *
 * `encodeURIComponent` is NOT sufficient protection on its own. It encodes a
 * newline as `%0A`, and a mail client that URL-decodes the subject before
 * building the SMTP conversation then reads that as the end of the header and
 * the start of a new one. A pasted multi-line "name" could append `Bcc:` or
 * `Subject:` lines to a message this site did not author — mailto header
 * injection, aimed at whoever owns the mailbox.
 */
const CONTROLS = /[\u0000-\u0008\u000E-\u001F\u007F-\u009F]/g;

/** Field limits, also applied in the UI so the visitor can see them. */
export const NAME_MAX = 80;
export const EMAIL_MAX = 254; /* RFC 5321 maximum forward-path length */
export const MESSAGE_MAX = 4000;
export const SUBJECT_MAX = 90;

/**
 * For a value that must occupy a single line (name, email address, subject):
 * every control character becomes a space, runs of whitespace collapse, and
 * the result is trimmed and capped.
 */
export function oneLine(value: string, max: number): string {
  return value
    .replace(LINE_BREAKS, " ")
    .replace(CONTROLS, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/**
 * For the message body: line breaks are kept, because a visitor who writes
 * four lines should get four lines. CR is folded to LF so no `\r\n` sequence
 * can be used to smuggle a header, every other control character is dropped,
 * runs of blank lines collapse to one, and the length is capped.
 */
export function sanitizeBody(value: string, max: number): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, "")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

/** Header-injection characters that must never survive into a header. */
export function looksLikeHeaderInjection(value: string): boolean {
  return /[\r\n]/.test(value);
}