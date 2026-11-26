var CACHE_NAME = 'modelleertaal-cache-v4';
var CURRENT_CACHES = CACHE_NAME;
var urlsToCache = [
  './',
  'index.html',
  'config.js',
  'sw.js',
  'scripts/registerSW.js',
  'scripts/i18n.js',
  'scripts/codemirror-mode-modelleertaal.js',
  'scripts/codemirror.css',
  'scripts/codemirror.js',
  'scripts/jquery-3.2.1.min.js',
  'scripts/jquery.flot.js',
  'scripts/jquery.flot.tooltip.js',
  'scripts/modelleertaal-app.browser.js',
  'modellen/examenvwo2005.xml',
  'modellen/examenvwo2006.xml',
  'modellen/examenvwo2013.xml',
  'modellen/examenvwo2014.xml',
  'modellen/examenvwo2015.xml',
  'modellen/examenvwo2016-2.xml',
  'modellen/examenvwo2016.xml',
  'modellen/examenvwo2017-2.xml',
  'modellen/examenvwo2017.xml',
  'modellen/examenvwo2018.xml',
  'modellen/examenvwo2019-2-antwoord.xml',
  'modellen/examenvwo2019-2.xml',
  'modellen/examenvwo2021-3-antwoord.xml',
  'modellen/examenvwo2021-3-energie.xml',
  'modellen/examenvwo2021-3.xml',
  'modellen/examenvwo2022.xml',
  'modellen/leeg.xml',
  'modellen/en_examenvwo2005.xml',
  'modellen/en_examenvwo2006.xml',
  'modellen/en_examenvwo2013.xml',
  'modellen/en_examenvwo2014.xml',
  'modellen/en_examenvwo2015.xml',
  'modellen/en_examenvwo2016-2.xml',
  'modellen/en_examenvwo2016.xml',
  'modellen/en_examenvwo2017-2.xml',
  'modellen/en_examenvwo2017.xml',
  'modellen/en_examenvwo2018.xml',
  'modellen/en_examenvwo2019-2-answer.xml',
  'modellen/en_examenvwo2019-2.xml',
  'modellen/en_examenvwo2021-3-answer.xml',
  'modellen/en_examenvwo2021-3-energy.xml',
  'modellen/en_examenvwo2021-3.xml',
  'modellen/en_examenvwo2022.xml',
  'modellen/en_empty.xml',
  'modellen/sk_examenvwo2005.xml',
  'modellen/sk_examenvwo2006.xml',
  'modellen/sk_examenvwo2013.xml',
  'modellen/sk_examenvwo2014.xml',
  'modellen/sk_examenvwo2015.xml',
  'modellen/sk_examenvwo2016-2.xml',
  'modellen/sk_examenvwo2016.xml',
  'modellen/sk_examenvwo2017-2.xml',
  'modellen/sk_examenvwo2017.xml',
  'modellen/sk_examenvwo2018.xml',
  'modellen/sk_examenvwo2019-2-odpoved.xml',
  'modellen/sk_examenvwo2019-2.xml',
  'modellen/sk_examenvwo2021-3-energia.xml',
  'modellen/sk_examenvwo2021-3-odpoved.xml',
  'modellen/sk_examenvwo2021-3.xml',
  'modellen/sk_examenvwo2022.xml',
  'modellen/sk_prazdny.xml',
  'modellen/models.js',
  'modellen/update_models.bat',
  'modellen/update_models_js.py'
];

self.addEventListener('install', function(event) {
  // Perform install steps
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', function(event) {
  // Return without calling event.respondWith()
  // if this is a range request.
  if (event.request.headers.has('range')) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Cache hit - return response
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

