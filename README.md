# 냉장고ON (Food Keeper)

냉장고ON은 식재료, 소비기한, 가격을 관리하고 남은 식재료로 만들 수 있는 음식을 추천하는 대학 과제용 MVP 웹앱입니다.

이 버전은 Firebase 무료 요금제에서 쓸 수 있도록 Storage를 제외했습니다. 결제 등록 없이 Authentication과 Firestore만 사용합니다.

## 기술 스택

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Firebase Authentication
- Firebase Firestore
- Vercel 배포

## 주요 기능

- 이메일 회원가입
- 이메일 로그인
- 로그아웃
- 비밀번호 재설정
- 자동 로그인 유지
- 사용자별 식재료 데이터 분리
- 식재료 등록, 조회, 수정, 삭제
- 식재료 카테고리 분류
- 수량, 가격, 구매일, 소비기한, 메모 저장
- 소비기한 자동 추천
- 소비기한 임박 강조
- 임박 식재료 상단 표시
- 검색, 카테고리 필터, 정렬
- 총 식재료 가격 표시
- 홈 대시보드
- JSON 기반 냉털 레시피 추천
- 통계 차트
- 마이페이지

## GitHub 업로드 방법

중요: ZIP 파일 자체를 GitHub에 올리면 안 됩니다.

1. ZIP 파일 압축을 풉니다.
2. 압축을 푼 폴더 안으로 들어갑니다.
3. `package.json`, `app`, `components`, `lib`가 바로 보이는지 확인합니다.
4. 그 파일들과 폴더들을 GitHub 저장소 루트에 업로드합니다.

GitHub 저장소 첫 화면이 이렇게 보여야 정상입니다.

```txt
app/
components/
lib/
public/
package.json
README.md
tsconfig.json
next.config.ts
```

이렇게 보이면 잘못된 것입니다.

```txt
food-keeper.zip
```

## 로컬 실행

```bash
npm install
npm run dev
```

## Firebase 설정

자세한 설정은 `FIREBASE_SETUP.md`를 확인하세요.

필요한 Firebase 기능:

- Authentication
- Firestore Database

필요 없는 Firebase 기능:

- Realtime Database
- Storage

## Vercel 환경변수

Vercel Project Settings의 Environment Variables에 아래 값을 추가합니다.

```txt
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

추가 후 Vercel에서 Redeploy를 실행합니다.

## Firestore 구조

```txt
users/{uid}
users/{uid}/foods/{foodId}
```

식재료 문서 구조:

```ts
{
  name: string;
  category: string;
  quantity: number;
  price: number;
  purchaseDate: Timestamp;
  expireDate: Timestamp;
  createdAt: Timestamp;
  memo?: string;
}
```
