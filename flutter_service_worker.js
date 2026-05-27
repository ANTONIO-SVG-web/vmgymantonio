'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "675e941100b4b7d1499d3808dd7f8a27",
"assets/AssetManifest.bin.json": "b6f3e4acec9f60388e35051bddc4673e",
"assets/AssetManifest.json": "86dc1538fbafb0a73c1cd01c06f61e8c",
"assets/assets/gifs/abductoresenmaquina.gif": "f2a3514efd81bfdf908462168b0f8b8f",
"assets/assets/gifs/aductoresenmaquina.gif": "e59e8bf0b633442aa04827c02e5a8fa6",
"assets/assets/gifs/antebarra.gif": "63ea0f10bcce2a1a8811573a6ba913b6",
"assets/assets/gifs/anteenrro.gif": "de1533d1b634c89ed5f0caab632ddf6a",
"assets/assets/gifs/antefronba.gif": "8834ebf9b450cae335189d7d26f28d24",
"assets/assets/gifs/anteman.gif": "4d401d855c5e4bc07c7157a13edcc4fe",
"assets/assets/gifs/bulgara.gif": "717d193b3faaa90b62e669cec35a5f03",
"assets/assets/gifs/cristomaquina.gif": "01c106b6fd4ee3d4cc89c864559ded88",
"assets/assets/gifs/cristosinferior.gif": "4a741b247b98bb8377ca01057208707c",
"assets/assets/gifs/cristosuperiorpolea.gif": "f8c0758dc9f9e18d48053bb4531df736",
"assets/assets/gifs/crunchcruzado.gif": "2b4d473bbef41436b52878d1f541471d",
"assets/assets/gifs/crunchderodillasconespaldalevantada.gif": "bb0acc9924d91f40b13dd8a7ba49625e",
"assets/assets/gifs/cubiin.gif": "c3278bf02f73cfce9e90286be802fcad",
"assets/assets/gifs/cubima.gif": "b474337252d1378c01d03603cb1843d0",
"assets/assets/gifs/cumama.gif": "de3c496ef86d0630fc17a2a1f7fa55da",
"assets/assets/gifs/cupreba.gif": "176dc2eb8cdc399204299bd7da517be5",
"assets/assets/gifs/cuprema.gif": "68884e13cff5cdfe5aad5a6b4ef176b8",
"assets/assets/gifs/cupreman.gif": "53862d587dbd79febd2994f70d2cd4e3",
"assets/assets/gifs/curldefemoralacostado.gif": "4c170c597dc26ac763d35d729cd6f198",
"assets/assets/gifs/domi.gif": "aa804cce7fc7dac21479de5d1b16e280",
"assets/assets/gifs/elevacionderodillascolgadodebarra.gif": "c4ab9388bc08f34719f49ff3ab44d5f2",
"assets/assets/gifs/encojimientodecorillasmasestiramiento.gif": "0afb64f8d9642769844aa15b083ae9ef",
"assets/assets/gifs/enhoba.gif": "a57d34f3a8e512444f6fcc93dcd9b429",
"assets/assets/gifs/enhoma.gif": "b8d747fe25b263854e1a1a5e0d70fea8",
"assets/assets/gifs/etriba.gif": "19112c1ae9cf2aff67d0ca9d7f847456",
"assets/assets/gifs/etripo.gif": "5fb4b3413196a7592157e2be6764f393",
"assets/assets/gifs/etripouni.gif": "ed6694fdd6991cd575e8620c4dd89a38",
"assets/assets/gifs/extenciondecuadriceps.gif": "a8e0f1e7aa77c597329298e056e8d38b",
"assets/assets/gifs/fd.gif": "a4c99e08749e79e86e2957e187a25ef0",
"assets/assets/gifs/fm.gif": "4f73d184b7dec2e5e8e1b1d52d82a22b",
"assets/assets/gifs/hipthrustbarra.gif": "9b9868e3849b283f139c36c229a27e56",
"assets/assets/gifs/hipthrustpolea.gif": "e24bc97fcace3ac515c76009895ceabc",
"assets/assets/gifs/jaab.gif": "2f774d8db45e891762efac19b9aa99b8",
"assets/assets/gifs/jaabtn.gif": "0bc77874734e2114e2b1d5917fee6f24",
"assets/assets/gifs/jace.gif": "21b1e2f63aa2989be3475da38486c553",
"assets/assets/gifs/jameba.gif": "f68058fc17f95793e2b09dd6069d86d9",
"assets/assets/gifs/jamebz.gif": "8741f109aae0591b66ab03dbf967eb1a",
"assets/assets/gifs/jamepo.gif": "f5d0f139d17e42106b23698f46880edb",
"assets/assets/gifs/levantamientodepiernashorizontal.gif": "d827a3da3a97f02cdeb4b2f36f4a2eed",
"assets/assets/gifs/lm.gif": "45981927edb3e2435cb5822d30466c9c",
"assets/assets/gifs/lp.gif": "ae652c2c5f14dbf5c41907fe8cc7b3da",
"assets/assets/gifs/pantorrilla.gif": "228010fbc06411ed97c857b7ba8d85d5",
"assets/assets/gifs/patadaenpolea.gif": "d31613c53ce55bf5b69a3f2885f2841f",
"assets/assets/gifs/pesomuerto.gif": "e80d14528c2588241f7439958a805809",
"assets/assets/gifs/pfraba.gif": "dcc70ad2a911e68f0270d8e6678687bb",
"assets/assets/gifs/pfranpo.gif": "e1cbf337b41701d1c91e7ed4354542f2",
"assets/assets/gifs/planchaderodillas.gif": "30805633b392a666005b1c09ddbf323d",
"assets/assets/gifs/pm.gif": "5276bd99555bc3a328a760ca888a8a62",
"assets/assets/gifs/pmb.gif": "e6e351302972121e484a6376225166cd",
"assets/assets/gifs/pmm.gif": "a01fbd6d02f2018b6cc41ed1aba8669e",
"assets/assets/gifs/pp.gif": "7d0f0632e0e3e720f79b8ed4babf5468",
"assets/assets/gifs/prensa.gif": "512713f16c717154a4d64c9a94d8e63d",
"assets/assets/gifs/pressdeclinadomancuerna.gif": "aa5a1c7ec2d9ce3eab79a46e00714e66",
"assets/assets/gifs/pressinclinadobarra.gif": "ceadcbdfb07c77fc31e559e4b1e8b43f",
"assets/assets/gifs/pressinclinadomancuerna.gif": "2ac5ae704f7ad13fafd464cabe37c461",
"assets/assets/gifs/pressplanobarra.gif": "197c4c1a1a32b492efe221057c93cda7",
"assets/assets/gifs/pressplanomancuerna.gif": "73fad574b3b827ef8bbff86bc2aa45c1",
"assets/assets/gifs/puov.gif": "7ab0b562ade442bc1320e6e03c97fc07",
"assets/assets/gifs/reab.gif": "917101c173cad14e580c8002a736ef95",
"assets/assets/gifs/rece.gif": "f79529023feb9085c6778fbfe95e28b8",
"assets/assets/gifs/rema.gif": "248b0f0e483f94fee343269c7fbb0bdd",
"assets/assets/gifs/sentadillalibre.gif": "ddfb269bfe9d34daa1487ce3810d2ad6",
"assets/assets/gifs/sumoconmancuerna.gif": "15cfd15d43cc4f72fec9d224b5f33ddf",
"assets/assets/icons/f.webp": "8652719e0baf9fa732cecc1f3db80095",
"assets/assets/icons/i.webp": "a5741be194bdd3ddc764431da3663cb2",
"assets/assets/icons/u.webp": "0ed062521c3cb5b72b16c633764088db",
"assets/assets/icons/vm_gym.png": "cb5d323929650d140c1dadade6c0fc52",
"assets/assets/images/abdomen.jpg": "13781591b859cb3388e19293cf4c4f48",
"assets/assets/images/barraproteina1.jpg": "1c5d9d03dee569d712763e6b9482f5f5",
"assets/assets/images/barrasproteina2.jpg": "791bd9c6cf49d199543589d1d7b114b3",
"assets/assets/images/barrasproteina3.jpg": "f5eef743a5febb9ca995363c303463de",
"assets/assets/images/brazos.jpeg": "f358a87975232156ea7a5b40732141a8",
"assets/assets/images/comunidad1.jpg": "362612d206cd8189c190c3cfc24a353b",
"assets/assets/images/comunidad2.jpg": "814c3af67986151c972bf4e3bc78ebd5",
"assets/assets/images/comunidad3.jpg": "2f76c3a7950acd9d6b777117db8a94c7",
"assets/assets/images/comunidad4.jpg": "845e24d56f8b5de81ebcefedec61a761",
"assets/assets/images/comunidad5.jpg": "6c4704b62c23c36043a8534989c9e321",
"assets/assets/images/comunidad6.jpg": "ae0b43accc327ffa752f75052571bf17",
"assets/assets/images/comunidad7.jpg": "12850bc2cfc52d8bb5fcf5fba12bce60",
"assets/assets/images/comunidad8.jpg": "299d684b21f0c214a07a57a9ee667a34",
"assets/assets/images/creatina1.jpg": "7a7c88882f32a7d35b8f34302662161d",
"assets/assets/images/creatina2.jpg": "7bf3c18d67b3747714faf0802852cf9d",
"assets/assets/images/energetizante1.jpg": "1d57d443fcb175ebf7f50b7764eaf443",
"assets/assets/images/energetizante2.jpg": "37eb05eef67778113474cb5400404d9d",
"assets/assets/images/espalda.jpg": "5ee0ccfdcd8a95b397b114c0c8ed1758",
"assets/assets/images/galletasproteina1.jpg": "fb02ef3355068c65872c760353958e71",
"assets/assets/images/hombros.webp": "a3adc64792b179d776c1b2e612c27e7f",
"assets/assets/images/pectoral.jpg": "367942ae39ea093b3fec3f175561bd74",
"assets/assets/images/pierna.jpg": "79b4f6d1c99180b9bc712171c112a641",
"assets/assets/images/preentreno1.jpg": "ab8f023d5353c97aefe3a8a69718f86d",
"assets/assets/images/proteina1.jpg": "8bc125695132c7c3c176f0b32a912c88",
"assets/assets/images/proteina2.jpg": "4c037d708295f1640c739114ef11ddae",
"assets/assets/images/proteina3.jpg": "a041d4b90080255b055f03c5cea47033",
"assets/assets/images/trapecios.jpg": "3a7f1f7c027614e9eab3562688d7b4b8",
"assets/assets/images/vmcalnali.jpg": "1800fdfcaf06e262631364a2bab5ca6c",
"assets/assets/images/vmgym.jpg": "1bf2d9c926a269206e99da2ccfd477c7",
"assets/assets/images/vmhidalgo.jpg": "463f8c0f03c4215aa7283be9f72023ab",
"assets/assets/images/vm_gym.jpg": "0f27bcfd56ee90d2e47c0cd39f3c25d5",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "41bc219795c89210838b8d1c366eb418",
"assets/NOTICES": "04ca4f89b80ca2160e9fc0d2a1fe5826",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/packages/fluttertoast/assets/toastify.js": "56e2c9cedd97f10e7e5f1cebd85d53e3",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "fd858337cdbe660d7d0b4d4b07ba4df3",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "1a9ce31d02561a51b0afb8e16f26d2cd",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "7b9c498325bd457898d08bbf74b0a814",
"/": "7b9c498325bd457898d08bbf74b0a814",
"main.dart.js": "08dbd3ee648be4ae1eaa4282e14c6a2c",
"manifest.json": "4c6e35044967202b6806e28732d943dd",
"version.json": "0046ee710293ff92c7827fbf79358b14"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
