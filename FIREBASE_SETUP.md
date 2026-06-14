# Firebase 설정 안내

이 버전은 무료 요금제에서 사용할 수 있도록 Firebase Storage를 사용하지 않습니다.
필요한 Firebase 기능은 Authentication과 Firestore Database 두 가지뿐입니다.

## 1. Authentication 설정

Firebase Console에서 다음 순서로 설정합니다.

1. Authentication 메뉴로 이동
2. 시작하기 클릭
3. Sign-in method 탭 클릭
4. Email/Password 선택
5. 사용 설정
6. 저장

## 2. Firestore Database 설정

1. Firestore Database 메뉴로 이동
2. 데이터베이스 만들기 클릭
3. 위치 선택
4. Rules 탭으로 이동
5. 아래 규칙을 그대로 붙여 넣고 게시

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;

      match /foods/{foodId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

## 3. Realtime Database와 Storage

이 프로젝트에서는 사용하지 않습니다.

- Realtime Database: 만들 필요 없음
- Storage: 만들 필요 없음
- 결제 등록: 필요 없음

## 4. Vercel 환경변수

Firebase 프로젝트 설정의 웹 앱 config에서 아래 5개 값을 Vercel Environment Variables에 넣습니다.

```txt
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

환경변수를 넣은 뒤 Vercel에서 반드시 Redeploy를 해야 합니다.
