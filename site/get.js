(function () {
  var IPHONE = 'https://apps.apple.com/app/id6823997426'
  var ANDROID = 'https://play.google.com/store/apps/details?id=com.arturperec.fortynine'
  var pages = ['pl', 'de', 'fr', 'es', 'pt-br', 'it', 'ja', 'ko']
  // A language picked in the site's menu comes first, then the browser's.
  var saved = null
  try { saved = localStorage.getItem('lang') } catch (e) {}
  var wanted = (saved ? [saved] : navigator.languages || [navigator.language || 'en']).map(function (l) { return l.toLowerCase() })
  var home = ''
  for (var i = 0; i < wanted.length && !home; i++) {
    var l = wanted[i]
    if (l.indexOf('en') === 0) break
    if (l.indexOf('pt') === 0) { home = 'pt-br/'; break }
    for (var j = 0; j < pages.length; j++) if (l.split('-')[0] === pages[j]) { home = pages[j] + '/'; break }
  }
  var ua = navigator.userAgent
  var android = /Android/i.test(ua)
  var iphone = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  location.replace(iphone ? IPHONE : android ? ANDROID : (home || './'))
})()
