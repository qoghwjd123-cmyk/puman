// PUMAN 오픈 준비 본부 — Firebase 설정
// access: 로그인 허용 명단(이메일 해시 → 소속·권한). 화면에는 보울 / 푸만으로 표시됩니다.
window.PUMAN_CONFIG = {
  firebase: {
    apiKey: "AIzaSyCZnABdYSvuz75qKKY_FnEWsyWrTzli9HA",
    authDomain: "puman-3c0cd.firebaseapp.com",
    projectId: "puman-3c0cd",
    storageBucket: "puman-3c0cd.firebasestorage.app",
    messagingSenderId: "574596488678",
    appId: "1:574596488678:web:d626da8ca9e5a03a870a27"
  },
  orgs: ["미디어볼", "푸만"],
  // 로그인 허용 명단: 이메일 대신 SHA-256 값만 둡니다 (이메일은 저장소에 남기지 않음)
  // 계정 추가 시 Claude에게 이메일을 알려주면 값을 만들어 넣어요. 파이어베이스 규칙 명단도 함께 맞춰야 해요.
  access: {
    "0d19d118d83205fe59808b8f94bcd77c6b87e87debb9c01addadf8cf46810358": { org: "미디어볼", role: "admin", owner: true },
    "279b05c1130b28c58aa38778f1ca471845d3cd9f79f658ce94762e710b6a962e": { org: "푸만", role: "admin" }
  }
};
