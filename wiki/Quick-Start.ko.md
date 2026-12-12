# Tako를 설치하고 첫 만화 챕터 다운로드하기

<a name="빠른-시작"></a>

[English](Quick-Start) · [日本語](Quick-Start.ja) · [简体中文](Quick-Start.zh-CN) · [繁體中文](Quick-Start.zh-TW) · [한국어](Quick-Start.ko)

Tako Manga Downloader는 기본적으로 챕터마다 CBZ 파일을 하나씩 저장합니다. 지원 사이트에서 만화를 열고 사이드 패널이나 사이드바에서 읽을 챕터를 고르세요.

## Tako 설치

- **Chrome 150 이상.** [Chrome 웹 스토어의 Tako](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)를 열고 **Chrome에 추가**를 선택하세요.
- **Microsoft Edge 150 이상.** [Chrome 웹 스토어의 Tako](https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb)를 열고 **가져오기**를 선택하세요. 메시지가 표시되면 다른 스토어의 확장 프로그램을 허용한 다음 **확장 추가**를 선택하세요. [Microsoft 설치 안내](https://support.microsoft.com/ko-kr/edge/add-turn-off-or-remove-extensions-in-microsoft-edge)
- **데스크톱 Firefox 153 이상.** 일반 창의 기본 컨테이너에서 [Firefox 부가 기능 사이트의 Tako](https://addons.mozilla.org/ko/firefox/addon/tako-manga-downloader/)를 여세요. **Firefox에 추가**를 선택한 다음 설치를 확인하세요.

브라우저의 확장 프로그램 메뉴에서 Tako 아이콘을 도구 모음에 고정할 수 있습니다. 다른 Chromium 계열 브라우저에서도 사용할 수 있으며, 사이드 패널과 사용자 지정 폴더 지원 여부는 브라우저에 따라 달라집니다.

일부 지원 사이트에는 연령 제한 콘텐츠가 있습니다. Chrome 웹 스토어에서 Tako가 성인용으로 표시되면 연령 요건을 충족하는 Google 계정으로 로그인한 뒤 설치하세요.

<details>
<summary>Chrome 또는 Edge에 GitHub 릴리스 설치</summary>

1. [GitHub Releases](https://github.com/oovz/Tako/releases)를 열고 원하는 릴리스의 Chrome ZIP 파일을 다운로드하세요.
2. 컴퓨터의 폴더에 압축을 푸세요.
3. Chrome에서는 `chrome://extensions`를, Edge에서는 `edge://extensions`를 열고 **개발자 모드**를 켜세요.
4. **압축해제된 확장 프로그램을 로드합니다**를 클릭하고 압축을 푼 폴더를 선택하세요.

확장 프로그램이 설치되어 있는 동안에는 해당 폴더를 그대로 두세요. [로컬 빌드 안내(영문)](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md#quick-setup) · [Microsoft 사이드로딩 안내](https://learn.microsoft.com/ko-kr/microsoft-edge/extensions/getting-started/extension-sideloading)

</details>

## 첫 챕터 다운로드

1. [지원 사이트](Supported-Sites.ko)에서 만화를 여세요. 대부분의 사이트에서는 작품 페이지를, Shonen Jump+ (少年ジャンプ＋)에서는 에피소드 페이지를 사용합니다.
2. Tako 아이콘을 클릭해 Chrome과 Edge에서는 사이드 패널을, Firefox에서는 사이드바를 여세요.
3. **만화** 탭에서 원하는 챕터를 선택하고 **다운로드**를 클릭하세요.
4. **대기열**에서 진행 상황을 확인하고 **최근** 탭에서 저장된 챕터를 확인하세요.

사이드 패널을 열면 **대기열**이 먼저 보입니다. 지원하는 작품 페이지를 열어 두면 **만화** 탭도 나타납니다. **최근** 탭에서 옵션의 전체 다운로드 기록을 열 수 있습니다.

기본 설정으로 받은 CBZ는 브라우저 다운로드 폴더의 `TMD` 안에서 작품별 폴더를 열면 찾을 수 있습니다. 만화 뷰어로 열거나 [라이브러리에 작품을 추가](Reader-Libraries.ko)하세요.

> [!TIP]
> MangaDex는 기본적으로 꺼져 있습니다. **옵션 → 사이트 연동**에서 켜고 사이트 접근 권한을 허용하세요. Firefox에서는 Tako가 이미지 다운로드 결과를 MangaDex에 보낼 권한도 허용하세요. **변경 사항 저장**을 클릭한 뒤 작품 페이지로 돌아가세요.

## 형식 선택

CBZ는 만화 페이지 이미지를 담은 ZIP 파일에 `.cbz` 확장자를 붙인 형식입니다. CBZ를 지원하는 뷰어에서 파일 하나를 열면 한 챕터를 읽을 수 있습니다.

| 형식           | 저장되는 파일                             | 용도                                 |
| -------------- | ----------------------------------------- | ------------------------------------ |
| **CBZ**        | 챕터당 `.cbz` 파일 하나                   | 만화 뷰어에서 오프라인으로 읽기      |
| **ZIP**        | 챕터당 `.zip` 파일 하나                   | 압축을 풀어 페이지 이미지 꺼내기     |
| **압축 안 함** | 챕터별 폴더에 페이지마다 이미지 파일 하나 | 원하는 페이지만 바로 열거나 복사하기 |

사이드 패널이나 Firefox 사이드바에서 **설정**을 열거나(Chrome·Edge에서는 Tako 아이콘을 마우스 오른쪽 버튼으로 클릭해 **옵션** 선택) **저장 및 파일**에서 압축 형식을 고른 뒤 **변경 사항 저장**을 클릭하세요.

호환되는 뷰어를 위해 작품 표지와 `ComicInfo.xml` 메타데이터를 포함할 수도 있습니다. [파일 이름 템플릿](Template-Macros.ko)으로 폴더와 챕터 이름의 정리 방식을 설정할 수 있습니다.

## 저장 폴더 선택

Chrome이나 Edge의 **옵션 → 저장 및 파일**에서는 기본적으로 브라우저의 다운로드 폴더에 저장됩니다. 원하는 폴더에 바로 저장하려면 **폴더에 저장**을 켜고 **폴더 선택**을 클릭한 뒤 **변경 사항 저장**을 누르고, 안내에 따라 폴더 접근 설정을 마치세요. [폴더 접근 도움말](Permissions.ko#폴더-접근)

데스크톱 Firefox에서는 [Firefox 다운로드 설정](https://support.mozilla.org/kb/where-find-and-manage-downloaded-files-firefox)의 ‘저장 위치’에서 폴더를 바꾸세요.

다운로드 중에도 기본값을 바꿀 수 있습니다. 대기열에 이미 있는 작업은 재시도하거나 다시 시작할 때도 원래 폴더와 지정된 파일 이름을 유지합니다. Chrome과 Edge에서는 작업을 만들 때 다른 이름으로 저장 창을 표시할지도 함께 기록합니다. 다른 위치에 저장하려면 기본값을 바꾸고 새 작업을 만드세요.

**폴더를 사용할 수 없으면 브라우저 다운로드 사용**은 기본적으로 꺼져 있습니다. 이 설정을 켜면 새 작업에서 지정한 폴더를 사용할 수 없을 때 브라우저 다운로드로 전환할 수 있습니다. 해당 폴더에 파일 쓰기를 시작한 뒤에는 전환할 수 없습니다.

## 다운로드 관리

다른 작품을 열거나 현재 작품에서 챕터를 더 고른 뒤 **다운로드**를 다시 클릭하세요. Tako는 대기열에 있는 챕터를 하나씩 처리합니다. 저장하는 동안 브라우저를 실행해 두세요. **대기열**에서 기다리는 작업의 순서를 바꾸려면 정렬 버튼을 끌거나, 버튼을 누르고 원하는 순번을 입력하세요.

- **실패한 챕터 재시도**로 아직 완료되지 않은 챕터를 다시 시도하세요. 일부만 저장된 챕터는 처음부터 다시 시작합니다.
- **작업 다시 시작**으로 해당 작업의 모든 챕터를 다시 다운로드하세요.
- **다운로드 취소**로 남은 작업을 중단하세요. 이미 저장한 파일은 그대로 남습니다. 브라우저에 이미 넘긴 다운로드도 계속 진행됩니다.
- **옵션 → 활동 및 기록**에서 보관된 작업을 모두 확인할 수 있습니다. **챕터 기록**에서 **이전 기록**을 선택하면 이전 챕터를 20개씩 볼 수 있습니다. 작업 기록을 삭제해도 챕터 기록은 남습니다.

폴더 접근 오류, 중단된 작업, **이전 처리 기록** 결과는 [문제 해결](Troubleshooting.ko)을 참고하세요.
