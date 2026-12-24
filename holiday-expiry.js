/*
 * holiday-expiry.js — automatic retirement of holiday shut-down content.
 *
 * On or after Monday, January 4, 2027 (the first Monday of January 2027 —
 * the day the company returns from the 2026/2027 shut down) this script:
 *   - hides every element with class "holiday-only"
 *   - shows every element with class "holiday-expired-note"
 * Before that date it does nothing at all.
 *
 * The cutoff matches the 2026 shutdown window in OOO.py
 * (get_shutdown_window: Dec 24, 2026 through Jan 3, 2027).  The removal is
 * purely date-driven — after the cutoff passes, no file changes are needed:
 * the OOO email subject/banner and the all-employee OOO records retire by
 * themselves in OOO.py, and the dashboard/roster links plus this coverage
 * page retire here.
 *
 * Included by: index.html, roster.html, holiday-coverage.html
 */
(function () {
  // January 4, 2027 at 00:00 local time — first Monday of January 2027.
  var CUTOFF = new Date(2027, 0, 4);

  function apply() {
    if (new Date().getTime() < CUTOFF.getTime()) return; // still holiday season
    var hide = document.querySelectorAll('.holiday-only');
    for (var i = 0; i < hide.length; i++) hide[i].style.display = 'none';
    var show = document.querySelectorAll('.holiday-expired-note');
    for (var j = 0; j < show.length; j++) show[j].style.display = 'block';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  } else {
    apply();
  }
})();