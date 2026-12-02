// Settings: hide what colleagues are doing (the thinking bubble, tool
// steps and the box around them) in the chats; only "typing…" and the
// answer itself stay. A permission question always stays: it needs an
// answer. The choice is per browser, kept in localStorage like the theme.
//
// The whole switch is the class `hide-activity` on <html> (styles.css hides
// the rows by it), so it works on the next paint for everything on screen,
// live and already in the history, without drawing the messages again.
// index.html's <head> carries a short copy of read + apply so the class is
// there before the first paint; keep the key in step with it.

export const HIDE_ACTIVITY_KEY = 'hire-juno-chat:hide-activity';

export function readHideActivity(storage = globalThis.localStorage) {
  try {
    return storage.getItem(HIDE_ACTIVITY_KEY) === '1';
  } catch {
    return false;
  }
}

export function writeHideActivity(hidden, storage = globalThis.localStorage) {
  try {
    if (hidden) storage.setItem(HIDE_ACTIVITY_KEY, '1');
    else storage.removeItem(HIDE_ACTIVITY_KEY);
  } catch {
    // Storage blocked: it applies to this page, just not after a reload.
  }
  return Boolean(hidden);
}

export function applyHideActivity(hidden, root = globalThis.document?.documentElement) {
  root?.classList.toggle('hide-activity', Boolean(hidden));
  return Boolean(hidden);
}
