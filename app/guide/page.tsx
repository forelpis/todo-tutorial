import type { Metadata } from "next"
import Link from "next/link"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CATEGORIES, PRIORITIES, SORT_OPTIONS, TODO_FILTERS } from "@/lib/types"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "사용법 · todo",
  description: "Todo 앱의 기능과 사용 방법을 안내합니다.",
}

interface GuideSection {
  title: string
  description: string
  steps: React.ReactNode[]
}

const kbd =
  "rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.75em]"

const SECTIONS: GuideSection[] = [
  {
    title: "할 일 추가",
    description: "상단의 ‘할 일 추가’ 카드에서 새 항목을 만듭니다.",
    steps: [
      <>
        할 일을 입력하고 <kbd className={kbd}>Enter</kbd>를 누르거나{" "}
        <strong>추가</strong> 버튼을 누릅니다.
      </>,
      "마감일은 선택 사항입니다. 날짜를 고르면 목록에 함께 표시됩니다.",
      <>
        우선순위(
        {PRIORITIES.map((p) => p.label).join(" · ")})를 고를 수 있습니다.
        기본값은 <strong>보통</strong>입니다.
      </>,
      <>
        카테고리(
        {CATEGORIES.map((c) => c.label).join(" · ")})를 지정하거나{" "}
        <strong>없음</strong>으로 둘 수 있습니다.
      </>,
      "내용이 비어 있으면 추가되지 않습니다.",
    ],
  },
  {
    title: "완료 · 편집 · 삭제",
    description: "목록의 각 항목에서 바로 관리합니다.",
    steps: [
      "왼쪽 체크박스를 눌러 완료로 표시하거나 완료를 취소합니다.",
      <>
        제목을 <strong>더블클릭</strong>하면 편집할 수 있습니다.{" "}
        <kbd className={kbd}>Enter</kbd> 또는 바깥을 클릭하면 저장하고,{" "}
        <kbd className={kbd}>Esc</kbd>를 누르면 취소합니다.
      </>,
      "편집 중 내용을 모두 지우고 저장하면 항목이 삭제됩니다.",
      <>
        오른쪽 <strong>×</strong> 버튼을 누르면 항목을 삭제합니다.
      </>,
    ],
  },
  {
    title: "검색 · 필터 · 정렬",
    description: "원하는 항목만 골라 보고 순서를 바꿉니다.",
    steps: [
      "검색창에 입력하면 제목에 해당 문구가 포함된 항목만 보입니다.",
      <>
        상태 필터: {TODO_FILTERS.map((f) => f.label).join(" · ")}
      </>,
      <>
        카테고리 필터: 전체 · {CATEGORIES.map((c) => c.label).join(" · ")}
      </>,
      <>
        정렬: {SORT_OPTIONS.map((s) => s.label).join(" · ")}
      </>,
      "검색 · 필터 · 정렬은 함께 적용되며, 새로고침하면 초기화됩니다.",
    ],
  },
  {
    title: "테마와 저장",
    description: "화면 설정과 데이터 보관 방식입니다.",
    steps: [
      <>
        입력창 밖에서 <kbd className={kbd}>d</kbd> 키를 누르면 라이트 / 다크
        모드가 전환됩니다.
      </>,
      "할 일 목록은 브라우저(localStorage)에 자동 저장됩니다. 다른 브라우저나 기기와는 공유되지 않습니다.",
    ],
  },
]

export default function GuidePage() {
  return (
    <div className="flex min-h-svh justify-center p-6">
      <div className="flex w-full max-w-md min-w-0 flex-col gap-6">
        <div className="flex flex-col gap-1">
          <Link
            href="/"
            className="w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            ← 할 일 목록으로
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
          <p className="text-sm text-muted-foreground">
            Todo 앱의 기능을 빠르게 익혀보세요.
          </p>
        </div>

        {SECTIONS.map((section, index) => (
          <section key={section.title} aria-labelledby={`guide-${index}`}>
            <Card>
              <CardHeader>
                <CardTitle id={`guide-${index}`}>
                  {index + 1}. {section.title}
                </CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul
                  className={cn(
                    "flex list-disc flex-col gap-1.5 pl-5 text-sm",
                    "marker:text-muted-foreground"
                  )}
                >
                  {section.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>
        ))}
      </div>
    </div>
  )
}
