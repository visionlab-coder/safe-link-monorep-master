# SafeLink 웹 대시보드 설정 가이드

## 🎉 현재 상태

웹 대시보드 복구 및 기능 구현이 **완료**되었습니다!

### ✅ 구현된 페이지

1. **DashboardPage** (`/dashboard`)
   - 실시간 작업자 통계 (접속 인원, TBM 서명 현황)
   - 활성 알림 및 최근 활동 피드
   - Supabase 데이터 연동 (에러 시 Mock 데이터로 폴백)

2. **CommandCenter** (`/command-center`)
   - 긴급 명령 버튼 (작업 중단, 비상 대피, 안전고리 점검, 출입 제한)
   - 실시간 인원 현황 및 긴급 알림 카운트
   - 최근 활동 로그

3. **WorkerFeed** (`/worker-feed`)
   - TBM 안전 교육 피드
   - 다국어 번역 및 발음 표기
   - 서명 확인 시스템

4. **ManagerChat** (`/manager-chat`)
   - 관리자-작업자 간 실시간 통역 채팅
   - KODARI 엔진을 통한 건설 은어 자동 변환
   - 안전 매크로 기능

## 🚀 실행 방법

### 1. 개발 서버 시작 (현재 실행 중)

\`\`\`bash
npm run dev:web
\`\`\`

브라우저에서 접속: **http://localhost:3000**

### 2. 네트워크 접속 (모바일 기기에서)

같은 Wi-Fi 네트워크에 연결된 기기에서:

- **http://192.168.35.214:3000**
- **http://172.26.16.1:3000**

> ⚠️ Windows 방화벽이 Node.js 접속을 차단할 수 있습니다.
> "Windows Defender 방화벽" → "앱 허용" → Node.js 체크

## 📊 Supabase 데이터 연동

### 현재 상태

- `workers`, `tbm_notices`, `emergency_alerts` 테이블: ✅ 연동 가능
- `chat_messages` 테이블: ⚠️ 마이그레이션 필요

### 채팅 기능 활성화하기

#### 방법 1: Supabase 대시보드 (추천)

1. https://app.supabase.com 접속
2. 프로젝트 선택
3. **SQL Editor** 클릭
4. 아래 파일 내용을 복사하여 실행:
   ```
   supabase/migrations/20240209000000_fix_chat_messages.sql
   ```

#### 방법 2: Supabase CLI

\`\`\`bash

# CLI 설치

npm install -g supabase

# 마이그레이션 적용

supabase db push
\`\`\`

## 🎨 디자인 시스템

- **컬러**: Primary (#ff5724), Background Dark (#221910)
- **폰트**: Manrope (Google Fonts)
- **아이콘**: Material Symbols Outlined
- **스타일**: Stitch 기반 모바일 중심 디자인

## 📱 모바일 앱 연동

모바일 앱(`apps/mobile`)은 이미 Supabase와 연동되어 있습니다.

\`\`\`bash

# 모바일 앱 실행

npm run dev:mobile
\`\`\`

## 🔧 트러블슈팅

### "localhost:3000이 안 열려요"

1. 터미널에서 `Vite` 서버 로그 확인
2. 다른 프로세스가 3000 포트 사용 중인지 확인:
   \`\`\`powershell
   Get-Process -Name node
   \`\`\`

### "데이터가 안 보여요"

1. Mock 데이터로 먼저 테스트됩니다 (정상)
2. 실제 Supabase 데이터를 보려면:
   - `.env` 파일에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 설정 확인
   - Supabase 대시보드에서 테이블에 데이터 추가

### "채팅이 DB에 저장 안 돼요"

- `chat_messages` 테이블 마이그레이션이 필요합니다 (위 "채팅 기능 활성화하기" 참고)

## 📂 주요 파일 구조

\`\`\`
safe-link-monorepo/
├── apps/
│ ├── web/ # 웹 대시보드
│ │ ├── src/
│ │ │ ├── pages/ # 페이지 컴포넌트
│ │ │ │ ├── DashboardPage.tsx
│ │ │ │ ├── CommandCenter.tsx
│ │ │ │ ├── WorkerFeed.tsx
│ │ │ │ └── ManagerChat.tsx
│ │ │ ├── lib/
│ │ │ │ ├── supabase.ts # Supabase 클라이언트
│ │ │ │ └── translator.ts # KODARI 번역 엔진
│ │ │ └── App.tsx
│ └── mobile/ # React Native 모바일 앱
├── supabase/
│ └── migrations/ # DB 마이그레이션 파일
└── package.json
\`\`\`

## 🎯 다음 단계

1. ✅ **브라우저에서 대시보드 확인** → http://localhost:3000
2. ⬜ **Supabase 마이그레이션 실행** (채팅 기능 활성화)
3. ⬜ **실제 데이터 입력** (Supabase 대시보드에서)
4. ⬜ **모바일 앱 테스트** (TBM 서명, 채팅 등)

---

**문제가 발생하면:** 터미널 로그와 브라우저 개발자 도구(F12) 콘솔을 확인하세요!
