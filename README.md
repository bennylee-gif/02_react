# 02_react

React 컴포넌트와 상태 관리를 두 개의 독립 앱으로 실습한 저장소입니다. 날짜별 할 일 앱에서는 브라우저 저장소를 사용하고, 미니 뱅킹 앱에서는 계좌와 거래 상태를 함께 갱신하는 흐름을 다룹니다.

## 프로젝트 구성

| 폴더 | 하는 일 | 주요 코드 |
| --- | --- | --- |
| [to-do-list](to-do-list/) | 날짜별 할 일과 메모 관리 | [App.jsx](to-do-list/src/App.jsx), [components](to-do-list/src/components/) |
| [won-banking-mini](won-banking-mini/) | 모의 계좌 목록, 잔액, 이체, 거래 내역, 환율 표시 | [App.jsx](won-banking-mini/src/App.jsx), [components](won-banking-mini/src/components/), [exchange.js](won-banking-mini/src/api/exchange.js) |

`won-banking-self`는 Git에 별도 커밋을 가리키는 항목으로 기록되어 있습니다. 이 README의 실행 명령은 저장소에 소스가 포함된 위 두 앱을 대상으로 합니다.

## 날짜별 할 일과 메모

- 이전·다음 날짜로 이동하거나 원하는 날짜와 오늘을 선택합니다. 각 날짜는 별도 할 일 목록과 메모를 갖습니다.
- 할 일을 추가·삭제하고, 별표와 완료 상태를 전환하며, 목록 순서를 바꿀 수 있습니다.
- `App.jsx`가 선택한 날짜와 전체 페이지 데이터를 관리합니다. 입력과 목록, 메모 UI는 `CreateTodo`, `TodoList`, `MemoBox` 컴포넌트가 맡습니다.
- 브라우저의 `localStorage`에 `pagesData` 키로 저장하므로 같은 브라우저와 주소에서 다시 열어도 작성 내용이 유지됩니다.

## 원뱅킹 미니

- 계좌 카드에 계좌 유형과 잔액을 표시하고 계좌번호와 금액의 표시 여부를 바꿀 수 있습니다. 각 계좌의 잔액을 합산해 총 자산을 계산합니다.
- 이체 폼은 받는 계좌, 금액, 선택 메모를 받습니다. 금액이 양수이고 출금 계좌 잔액 이내인지 확인하며, 제출하면 첫 계좌의 잔액을 차감하고 최근 거래 맨 앞에 출금 기록을 추가합니다.
- 계좌와 거래는 React 메모리 상태여서 새로고침하면 예제 데이터로 돌아갑니다. USD/KRW 환율 위젯은 외부 환율 API를 호출하므로 네트워크 연결이 필요합니다.

## 로컬 실행

두 앱은 React 19와 Vite 8을 사용합니다. Node.js 24와 npm을 준비한 뒤, 저장소 루트에서 실행할 앱 하나를 선택합니다.

```bash
cd to-do-list
npm ci
npm run dev
```

```bash
cd won-banking-mini
npm ci
npm run dev
```

터미널에 표시된 주소를 브라우저에서 엽니다. 각 앱 폴더에서 `npm run lint`로 ESLint를 실행하고, `npm run build`로 빌드한 다음 `npm run preview`로 빌드 결과를 확인할 수 있습니다.
