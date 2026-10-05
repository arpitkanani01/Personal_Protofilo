/**
 * Security regression tests for the contact form's mailto hand-off.
 *
 *   npm test
 *
 * Runs on Node's built-in test runner — no framework, no install step. These
 * assertions exist because the failure mode is invisible in normal use: the
 * form looks fine, and the injected header only shows up in someone's inbox.
 */

import { test } from "node:test";
import assert from "node:assert/strict";

import {
  EMAIL_MAX,
  MESSAGE_MAX,
  NAME_MAX,
  SUBJECT_MAX,
  looksLikeHeaderInjection,
  oneLine,
  sanitizeBody
} from "../src/lib/sanitize.ts";

test("strips CR/LF from a single-line field (mailto header injection)", () => {
  const attack = "Eve\r\nBcc: attacker@evil.test\r\nX-Injected: yes";
  const clean = oneLine(attack, NAME_MAX);

  // The whole defence is this: the value is ONE line, so a mail client
  // building headers from it has exactly one header to build.
  assert.equal(looksLikeHeaderInjection(clean), false, "no CR or LF may survive");
  assert.equal(clean, "Eve Bcc: attacker@evil.test X-Injected: yes");
  assert.equal(clean.split("\n").length, 1);
});

test("strips a bare LF and a bare CR, not just CRLF", () => {
  assert.equal(oneLine("a\nb", NAME_MAX), "a b");
  assert.equal(oneLine("a\rb", NAME_MAX), "a b");
  assert.equal(oneLine("a\r\nb", NAME_MAX), "a b");
});

test("removes NUL and other control characters", () => {
  assert.equal(oneLine("a\u0000b\u0007c", NAME_MAX), "abc");
  assert.equal(oneLine("hi\u009Fthere", NAME_MAX), "hithere");
});

test("caps a single-line field at the requested length", () => {
  assert.equal(oneLine("x".repeat(5000), NAME_MAX).length, NAME_MAX);
  assert.equal(oneLine("x".repeat(5000), EMAIL_MAX).length, EMAIL_MAX);
  assert.equal(oneLine("x".repeat(5000), SUBJECT_MAX).length, SUBJECT_MAX);
});

test("keeps line breaks in the message body — four lines stay four lines", () => {
  const body = sanitizeBody("Line one\nLine two\nLine three\nLine four", MESSAGE_MAX);
  assert.equal(body.split("\n").length, 4);
});

test("folds CRLF to LF in the body so no header can be smuggled", () => {
  const body = sanitizeBody("hi\r\nBcc: attacker@evil.test", MESSAGE_MAX);
  // The words are preserved — they are what the visitor typed, and this is
  // the BODY, where "Bcc:" is just text. What must not survive is the CR,
  // because that is what a mail client uses to start a new header line.
  assert.equal(body.includes("\r"), false);
  assert.equal(body, "hi\nBcc: attacker@evil.test");
});

test("collapses runs of blank lines", () => {
  const body = sanitizeBody("a\n\n\n\n\n\nb", MESSAGE_MAX);
  assert.equal(body, "a\n\nb");
});

test("caps the message body", () => {
  assert.equal(sanitizeBody("x".repeat(99999), MESSAGE_MAX).length, MESSAGE_MAX);
});

test("trims leading and trailing whitespace", () => {
  assert.equal(oneLine("   padded   ", NAME_MAX), "padded");
  assert.equal(sanitizeBody("\n\n  hello  \n\n", MESSAGE_MAX), "hello");
});

test("an encoded subject never contains a raw header break", () => {
  // What ContactForm actually puts in the URI.
  const subject = encodeURIComponent(
    oneLine(`Project enquiry — ${oneLine("Eve\r\nBcc: a@b.test", NAME_MAX)}`, SUBJECT_MAX)
  );
  assert.ok(!/%0D/i.test(subject), "no encoded CR");
  assert.equal(looksLikeHeaderInjection(decodeURIComponent(subject)), false);
});