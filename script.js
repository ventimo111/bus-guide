function setLang(lang) {
  document.querySelectorAll('[data-lang]').forEach(el => {
    el.classList.toggle('active', el.dataset.lang === lang);
  });
  document.querySelectorAll('.lang-btn').forEach((btn, i) => {
    const langs = ['ko', 'en', 'zh'];
    btn.classList.toggle('active', langs[i] === lang);
  });
  document.documentElement.lang = lang === 'ko' ? 'ko' : lang === 'zh' ? 'zh' : 'en';
}

// ── 장소 정보 ──────────────────────────────────────────────
// 호텔:             33.49346, 126.49376
// 신광사거리 정류장:  33.49488, 126.48934
// 연동입구 정류장:   33.49780, 126.49810
// 제주국제공항:      33.50708, 126.49343
//
// ※ Google Maps는 장소명 기반으로 경로를 열고, 좌표는 검색 정확도 보조용으로 유지.
//    네이버 지도는 route 스킴 특성상 이름과 좌표를 함께 전달.
//    두 지도 모두 transit 모드에서 waypoints 미지원이므로 정류장을 출발지로 직접 설정.

var PLACES = {
  stop1: {
    name: '신광사거리 버스정류장',
    query: '신광사거리 버스정류장, 제주',
    lat: '33.49488',
    lng: '126.48934'
  },
  stop2: {
    name: '연동입구 버스정류장',
    query: '연동입구 버스정류장, 제주',
    lat: '33.49780',
    lng: '126.49810'
  },
  airport: {
    name: '제주국제공항',
    query: '제주국제공항',
    lat: '33.50708',
    lng: '126.49343'
  }
};

function getEncodedPlaceName(place) {
  return encodeURIComponent(place.name || place.query || '');
}

function getGoogleRoutePoint(place) {
  var query = place.query || place.name;
  if (query && place.lat && place.lng) {
    return encodeURIComponent(query + ' (' + place.lat + ',' + place.lng + ')');
  }
  if (query) return encodeURIComponent(query);
  return place.lat + ',' + place.lng;
}

function launchMap(appUrl, webUrl) {
  var start = Date.now();
  window.location = appUrl;
  setTimeout(function() {
    if (Date.now() - start < 2000) window.open(webUrl, '_blank');
  }, 1000);
}

// ── 경로 ① : 신광사거리 정류장 → 제주공항 (331번) ─────────
function openGoogleRoute1(e) {
  e.preventDefault();
  var o = getGoogleRoutePoint(PLACES.stop1);
  var d = getGoogleRoutePoint(PLACES.airport);
  launchMap(
    'comgooglemaps://?saddr=' + o + '&daddr=' + d + '&directionsmode=transit',
    'https://www.google.com/maps/dir/?api=1&origin=' + o + '&destination=' + d + '&travelmode=transit'
  );
}

function openNaverRoute1(e) {
  e.preventDefault();
  var s = PLACES.stop1;
  var a = PLACES.airport;
  var sName = getEncodedPlaceName(s);
  var aName = getEncodedPlaceName(a);
  launchMap(
    'nmap://route/public?slat=' + s.lat + '&slng=' + s.lng + '&sname=' + sName +
      '&dlat=' + a.lat + '&dlng=' + a.lng + '&dname=' + aName + '&appname=ventimo.hotel',
    'https://map.naver.com/p/directions/' +
      s.lng + ',' + s.lat + ',' + sName + ',,/' +
      a.lng + ',' + a.lat + ',' + aName + ',,/transit?lang=ko'
  );
}

// ── 경로 ② : 연동입구 정류장 → 제주공항 (453·465·466번) ───
function openGoogleRoute2(e) {
  e.preventDefault();
  var o = getGoogleRoutePoint(PLACES.stop2);
  var d = getGoogleRoutePoint(PLACES.airport);
  launchMap(
    'comgooglemaps://?saddr=' + o + '&daddr=' + d + '&directionsmode=transit',
    'https://www.google.com/maps/dir/?api=1&origin=' + o + '&destination=' + d + '&travelmode=transit'
  );
}

function openNaverRoute2(e) {
  e.preventDefault();
  var s = PLACES.stop2;
  var a = PLACES.airport;
  var sName = getEncodedPlaceName(s);
  var aName = getEncodedPlaceName(a);
  launchMap(
    'nmap://route/public?slat=' + s.lat + '&slng=' + s.lng + '&sname=' + sName +
      '&dlat=' + a.lat + '&dlng=' + a.lng + '&dname=' + aName + '&appname=ventimo.hotel',
    'https://map.naver.com/p/directions/' +
      s.lng + ',' + s.lat + ',' + sName + ',,/' +
      a.lng + ',' + a.lat + ',' + aName + ',,/transit?lang=ko'
  );
}
