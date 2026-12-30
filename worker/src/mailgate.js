/* The sitewide email pop-up on links to other sites (#ke-gate: "Be in the know all Christmas long", email and city for
   Christmas event notifications). Off since Dec 30 2026 (Matt: "turn off the sitewide pop up that is currently on that
   asks for an email to get christmas event alerts"). Links to other sites open without asking for an email.

   How it works: the pop-up's markup is <template id="ke-gate-tpl"> in Squarespace's code injection, and its script is
   block 11 of rtt-site-v1.js. That script stops at its first lines when it finds no #ke-gate-tpl, before it listens for
   any click. So the Worker only renames the template's id. The template is not cut out, because other templates (the
   book's pages) sit inside it.

   Why not <html data-ke-gate="off">, the script's own switch: the ticket gate on Christmas train ride pages reads the same
   attribute (trGate in trains.js), and that one stays on.

   Turn it back on: MAIL_GATE_ON = true, nothing else. test/mailgate.test.mjs */
export const MAIL_GATE_ON = false;
const TPL = '<template id="ke-gate-tpl"', TPL_OFF = '<template id="ke-gate-tpl-off"';
export function mailGate(html, on = MAIL_GATE_ON) {
  return on || typeof html !== "string" ? html : html.replaceAll(TPL, TPL_OFF);
}
