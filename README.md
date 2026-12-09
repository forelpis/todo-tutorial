# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의의 실습용 저장소입니다. Next.js 와 shadcn/ui 로 시작하는 작은 Todo 앱을 단계별로 발전시키며 Claude Code 사용법을 익힙니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

### 사전 준비

아래 도구가 설치되어 있어야 합니다. 터미널에서 버전이 출력되면 준비된 것입니다.

| 도구 | 필요 버전 | 확인 명령 |
| --- | --- | --- |
| [Git](https://git-scm.com) | 아무 버전 | `git --version` |
| [Node.js](https://nodejs.org) | 20.9 이상 (Next.js 16 요구 사항) | `node --version` |
| [bun](https://bun.sh) | 1.3.6 이상 | `bun --version` |

환경 변수(`.env`)나 데이터베이스 설정은 필요 없습니다. Todo 데이터는 브라우저의 localStorage 에 저장됩니다.

### 설치와 실행

1. 저장소를 받고 프로젝트 폴더로 이동합니다.

   ```bash
   git clone https://github.com/forelpis/todo-tutorial.git
   cd todo-tutorial
   ```

2. 의존성을 설치합니다. `bun.lock` 에 고정된 버전 그대로 설치됩니다.

   ```bash
   bun install
   ```

3. (선택) 설치가 제대로 되었는지 확인합니다. 세 명령 모두 오류 없이 끝나야 합니다.

   ```bash
   bun run lint
   bun run typecheck
   bun run test
   ```

4. 개발 서버를 실행합니다.

   ```bash
   bun dev
   ```

5. 터미널에 `Ready` 가 출력되면 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다. Todo 앱 화면이 보이면 완료입니다. 서버는 터미널에서 `Ctrl + C` 로 종료합니다.

> 3000 번 포트를 이미 다른 프로그램이 쓰고 있으면 `bun dev` 는 비어 있는 다른 포트(3001 등)로 자동 전환합니다. 터미널의 `Local:` 줄에 출력된 주소로 접속하세요.

### 프로덕션 빌드로 실행

```bash
bun run build
bun run start
```

`bun run start` 는 `bun run build` 결과물을 실행하므로 반드시 빌드를 먼저 해야 합니다. `bun dev` 와 달리 포트가 사용 중이면 자동 전환하지 않고 오류로 종료되니, 이때는 `bun run start -p 3001` 처럼 포트를 직접 지정하세요.

### 스크립트 목록

```bash
bun dev             # 개발 서버 실행 (Turbopack)
bun run build       # 프로덕션 빌드
bun run start       # 빌드 결과 실행 (build 먼저 필요)
bun run lint        # ESLint
bun run typecheck   # tsc --noEmit
bun run test        # Vitest 한 번 실행
bun run test:watch  # Vitest 감시 모드
bun run format      # Prettier 포맷팅
```

## 챕터별 시작 브랜치

각 레슨의 시작 시점 코드는 원본 강의 저장소([toy-crane/todo-tutorial](https://github.com/toy-crane/todo-tutorial))에 브랜치로 있습니다. 이 저장소에는 챕터 브랜치가 없으므로, 원본 저장소를 `upstream` 으로 등록한 뒤 가져옵니다.

```bash
git remote add upstream https://github.com/toy-crane/todo-tutorial.git   # 처음 한 번만
git fetch upstream
git checkout -b ch02-02 upstream/ch02-02
bun install   # 브랜치마다 의존성이 다를 수 있으니 전환 후 다시 실행
```

`ch02-02` 는 예시입니다. 레슨 본문에서 안내하는 브랜치 이름으로 바꿔 실행하세요. 받을 수 있는 브랜치 목록은 `git branch -r --list "upstream/ch*"` 로 확인합니다.

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```

## Contributors

- 토이크레인 - Frontend Developer
