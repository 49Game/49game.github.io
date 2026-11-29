(function () {
  var IPHONE = 'https://apps.apple.com/app/apple-store/id6823997426?pt=129629049&ct=poster&mt=8'
  var ANDROID = 'https://play.google.com/store/apps/details?id=com.arturperec.fortynine&referrer=utm_source%3Dposter%26utm_medium%3Dqr'
  var ua = navigator.userAgent
  var platform = /Android/i.test(ua) ? 'android'
    : (/iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) ? 'ios' : 'other'
  // A phone goes to its store. A computer (or anything else) stays on the page's two buttons.
  var TARGET = platform === 'android' ? ANDROID : platform === 'ios' ? IPHONE : null
  if (TARGET) {
    document.addEventListener('DOMContentLoaded', function () {
      document.getElementById('going').textContent = platform === 'android' ? 'Otwieram 49 w Google Play.' : 'Otwieram 49 w App Store.'
    })
  }
  var gone = false
  function go() { if (!gone && TARGET) { gone = true; location.replace(TARGET) } }
  setTimeout(go, 800)
  // Our own scan counter (stats/poster-counter in the source repo): one count for today and this kind of phone,
  // nothing else. Only from the real site, so previews don't count.
  if (location.hostname === '49game.github.io') {
    try {
      fetch('https://fortynine-poster-scans.fortynine-push.workers.dev/scan?p=' + platform, { method: 'POST', mode: 'cors', keepalive: true })
        .catch(function () {})
    } catch (e) {}
  }
  try {
    var visit = crypto.randomUUID()
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(visit)).then(function (hash) {
      var user = Array.from(new Uint8Array(hash), function (b) { return b.toString(16).padStart(2, '0') }).join('')
      var signal = { appID: '361CD1BB-D313-4E3A-9185-B3752B50B3E1', clientUser: user, sessionID: visit, type: 'Poster.opened',
                     payload: { platform: platform } }
      if (location.hostname !== '49game.github.io') signal.isTestMode = true
      return fetch('https://nom.telemetrydeck.com/v2/', {
        method: 'POST', mode: 'cors', keepalive: true,
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify([signal])
      })
    }).then(go, go)
  } catch (e) { go() }
})()
