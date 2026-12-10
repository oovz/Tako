<div align="center">

<img src="public/icon/128.png" alt="Tako 로고" width="112" />

# Tako Manga Downloader

**웹에서 읽던 만화, 내 기기에 저장하세요.**

Chrome, Microsoft Edge, Firefox용 무료 오픈 소스 만화 다운로더입니다. 19개 지원 사이트에서 사이드 패널이나 사이드바로 챕터를 묶어 고르고, 표지와 `ComicInfo.xml`이 담긴 CBZ, ZIP 또는 페이지별 이미지 파일로 저장할 수 있습니다.

<a href="https://chromewebstore.google.com/detail/tako-manga-downloader/hlodmckfkmbenkknmailfekehgajpmbb"><img src="assets/readme/chrome-web-store-badge.png" alt="Chrome 및 Edge에 Tako 추가" width="206" /></a>
<a href="https://addons.mozilla.org/ko/firefox/addon/tako-manga-downloader/"><img src="assets/readme/firefox-add-ons-badge.svg" alt="Firefox에 Tako 추가" width="167" /></a>

Chrome 및 Microsoft Edge(150 이상) · 데스크톱 Firefox(153 이상) · [기타 브라우저](#tako는-어떤-브라우저를-지원하나요)

[![GitHub release](https://img.shields.io/github/v/release/oovz/Tako?style=flat-square)](https://github.com/oovz/Tako/releases/latest) [![CI](https://img.shields.io/github/actions/workflow/status/oovz/Tako/ci.yml?branch=main&style=flat-square)](https://github.com/oovz/Tako/actions/workflows/ci.yml) [![MIT License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[빠른 시작](https://github.com/oovz/Tako/wiki/Quick-Start.ko) · [사용 안내](https://github.com/oovz/Tako/wiki/Home.ko)

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

<picture>
  <source media="(prefers-reduced-motion: no-preference)" srcset="assets/readme/tako-overview.ko.webp" />
  <img src="assets/store/ko/screenshot-01-selection-1280x800.png" alt="챕터를 골라 다운로드하면 Tako가 대기열로 전환해 진행 상황을 보여 줍니다. 저장된 CBZ 파일을 열어 오프라인에서 읽습니다." />
</picture>

[Tako 소개 영상 보기(MP4)](assets/readme/tako-overview.ko.mp4)

</div>

## 읽고 싶은 챕터를 보관하세요

사이드 패널이나 사이드바에서 여러 작품의 챕터를 회차별·권별로 묶어 대기열에 담을 수 있습니다. 브라우저 로그인 상태를 그대로 써서 다운로드하는 동안 다른 작품을 둘러볼 수 있으며, 광고나 추적 기능은 없습니다.

- 📚 **즐겨 쓰는 뷰어에 바로 추가.** 기본 형식인 CBZ에는 작품 표지와 함께 사이트가 제공하는 챕터 제목·번호·공개일 등의 `ComicInfo.xml` 메타데이터를 담을 수 있습니다. 압축을 풀 ZIP이나 페이지별 이미지 저장도 지원합니다.
- 📁 **라이브러리 폴더로 자동 정리.** **저장 및 파일**에서 폴더와 파일 이름 규칙을 미리 확인한 뒤 적용할 수 있습니다. Chrome과 Edge에서는 다운로드 폴더를 거치지 않고 원하는 폴더에 바로 저장됩니다.
- 🔄 **대기열 관리와 실패 챕터 재시도.** **대기열**에서 작업 순서를 바꾸고, 이미 받은 챕터는 그대로 둔 채 실패한 챕터만 다시 받을 수 있습니다. 완료된 챕터는 **최근**에 모입니다.

## 만화 챕터 일괄 다운로드

1. [사용하는 브라우저에 Tako를 설치하세요](#tako는-어떤-브라우저를-지원하나요).
2. [사이트별 안내](https://github.com/oovz/Tako/wiki/Supported-Sites.ko)를 보고 작품 페이지나 개별 회차 페이지를 여세요.
3. Tako 아이콘을 누르고 사이드 패널의 **만화** 탭에서 챕터를 선택한 다음 **다운로드**를 누르세요.
4. 저장이 끝날 때까지 브라우저를 켜 두세요. 진행 상황은 **대기열**에서, 저장한 챕터는 **최근**에서 확인할 수 있습니다.

사이트의 웹 뷰어에서 직접 읽을 수 있고 저장 권한이 있는 챕터만 저장하세요. 기본 형식은 CBZ입니다. 저장 형식이나 폴더를 바꾸려면 새 챕터를 대기열에 넣기 전에 **옵션 → 저장 및 파일**에서 설정하고 **변경 사항 저장**을 누르세요.

## 즐겨 쓰는 만화 뷰어에서 읽기

CBZ로 라이브러리를 구성할 때는 작품마다 폴더를 만들고 그 안에 챕터별 파일을 넣으세요.

- **Komga, Kavita** — 작품 폴더를 라이브러리 폴더 안에 넣고 새 챕터를 스캔하세요.
- **Mihon, Tachiyomi** — 작품 폴더를 로컬 소스 폴더에 복사하세요.
- **Panels, YACReader, CDisplayEx** — 뷰어에서 CBZ 파일을 여세요.

[뷰어에 맞게 폴더와 파일 이름 설정하기](https://github.com/oovz/Tako/wiki/Reader-Libraries.ko)

## 지원 사이트

Tako는 아래 19개 사이트를 지원합니다. 사이트마다 어느 페이지를 열어야 하는지는 [지원 사이트 안내](https://github.com/oovz/Tako/wiki/Supported-Sites.ko)에서 확인하세요.

<details>
<summary>지원하는 사이트 19곳 모두 보기</summary>

| 영문 이름                                                                        | 원래 이름              |
| -------------------------------------------------------------------------------- | ---------------------- |
| [aimanhua](https://github.com/oovz/Tako/wiki/Save-From-aimanhua)                 | 我爱漫画               |
| [COMIC nettai](https://github.com/oovz/Tako/wiki/Save-From-COMIC-nettai)         | COMIC熱帯              |
| [Coolmic](https://github.com/oovz/Tako/wiki/Save-From-Coolmic)                   | Coolmic                |
| [copy3000](https://github.com/oovz/Tako/wiki/Save-From-copy3000)                 | 拷貝漫畫               |
| [DM5](https://github.com/oovz/Tako/wiki/Save-From-DM5)                           | 动漫屋                 |
| [FUHOUSE](https://github.com/oovz/Tako/wiki/Save-From-FUHOUSE)                   | 香香腐宅               |
| [MANGA MILLION](https://github.com/oovz/Tako/wiki/Save-From-MANGA-MILLION)       | MANGA MILLION          |
| [MANGA Plus by SHUEISHA](https://github.com/oovz/Tako/wiki/Save-From-MANGA-Plus) | MANGA Plus by SHUEISHA |
| [mangabz](https://github.com/oovz/Tako/wiki/Save-From-mangabz)                   | Māngabz                |
| [MangaDex](https://github.com/oovz/Tako/wiki/Save-From-MangaDex#한국어)          | MangaDex               |
| [Mangago](https://github.com/oovz/Tako/wiki/Save-From-Mangago)                   | Mangago                |
| [MangaHere](https://github.com/oovz/Tako/wiki/Save-From-MangaHere)               | MangaHere              |
| [MangaKakalot](https://github.com/oovz/Tako/wiki/Save-From-MangaKakalot)         | MangaKakalot           |
| [MangaNato](https://github.com/oovz/Tako/wiki/Save-From-MangaNato)               | MangaNato              |
| [ManHuaGui](https://github.com/oovz/Tako/wiki/Save-From-ManHuaGui)               | 看漫画/漫画柜          |
| [MYCOMIC](https://github.com/oovz/Tako/wiki/Save-From-MYCOMIC)                   | 我的漫畫               |
| [pixiv COMIC](https://github.com/oovz/Tako/wiki/Save-From-pixiv-COMIC)           | pixivコミック          |
| [Shonen Jump+](https://github.com/oovz/Tako/wiki/Save-From-Shonen-Jump-Plus)     | 少年ジャンプ＋         |
| [zaimanhua](https://github.com/oovz/Tako/wiki/Save-From-zaimanhua)               | 再漫画                 |

</details>

## 자주 묻는 질문

### Tako는 어떤 브라우저를 지원하나요?

- **Chrome 및 Microsoft Edge(150 이상).** Chrome 웹 스토어에서 설치하거나 GitHub Releases의 Chrome ZIP을 불러오세요. [설치 방법](https://github.com/oovz/Tako/wiki/Quick-Start.ko#tako-설치)
- **데스크톱 Firefox(153 이상).** Firefox 부가 기능 사이트에서 Tako를 설치하세요. 일반 창과 기본 컨테이너를 사용하세요. [Firefox 부가 기능 사이트의 Tako](https://addons.mozilla.org/ko/firefox/addon/tako-manga-downloader/)
- **기타 Chromium 기반 브라우저.** 다른 Chromium 계열 브라우저에서도 사용할 수 있으며, 사이드 패널과 사용자 지정 폴더 지원 여부는 브라우저에 따라 달라집니다.

인터페이스는 한국어, 영어, 일본어, 중국어 간체와 번체를 지원합니다.

### **만화** 탭이 보이지 않아요

**만화** 탭은 현재 탭이 Tako가 인식하는 만화 페이지일 때만 나타납니다(챕터 목록을 불러오는 중에도 탭이 먼저 보일 수 있습니다). 예를 들어 pixiv COMIC은 작품 페이지를, 소년 점프 플러스(少年ジャンプ＋)는 개별 회차 페이지를 여세요. 맞는 페이지인데도 탭이 보이지 않으면 **옵션 → 사이트 연동**에서 해당 사이트가 켜져 있는지 확인하세요. [사이트별로 여는 페이지](https://github.com/oovz/Tako/wiki/Supported-Sites.ko)

### MangaDex의 챕터는 어떻게 저장하나요?

MangaDex는 기본적으로 꺼져 있습니다. **옵션 → 사이트 연동**에서 켜고 사이트 접근을 허용한 다음 **변경 사항 저장**을 누르세요. Firefox에서는 이미지 다운로드 결과를 MangaDex에 보낼 권한도 필요합니다. 설정을 마치면 MangaDex 작품 페이지에서 챕터를 고르세요. [MangaDex 설정과 언어 필터](https://github.com/oovz/Tako/wiki/Save-From-MangaDex#한국어)

### 다운로드한 파일은 어디에 있나요?

기본 설정에서는 브라우저 다운로드 폴더 아래에 `TMD/<작품 제목>/<챕터 제목>.cbz`로 저장됩니다. Chrome과 Edge에서는 **옵션 → 저장 및 파일**에서 새 작업에 사용할 폴더를 고를 수 있습니다. 이미 대기열에 있는 작업은 원래 폴더에 저장됩니다. Firefox에서는 브라우저 설정에서 다운로드 위치를 바꾸세요.

### 읽거나 다운로드한 작품 정보가 개발자에게 전송되나요?

아니요. 설정, 대기열, 다운로드 기록은 브라우저에 저장됩니다. Tako는 광고를 표시하거나 개발자에게 이용 통계를 보내지 않습니다. 다운로드할 때는 만화 사이트와 이미지 서버에 직접 접속합니다. MangaDex의 이미지 배포망인 MangaDex@Home에서 이미지를 받으면 다운로드 결과를 MangaDex에 직접 보냅니다. [개인정보 처리방침(영문)](PRIVACY.md)

## 도움이 필요할 때

[첫 다운로드](https://github.com/oovz/Tako/wiki/Quick-Start.ko) · [폴더와 파일 이름](https://github.com/oovz/Tako/wiki/Template-Macros.ko) · [다운로드 문제 해결](https://github.com/oovz/Tako/wiki/Troubleshooting.ko) · [권한](https://github.com/oovz/Tako/wiki/Permissions.ko) · [개인정보 처리방침(영문)](PRIVACY.md)

[문제를 제보하거나 사이트 지원을 요청하세요](https://github.com/oovz/Tako/issues/new/choose). 로컬 설치와 개발 방법은 [기여 가이드(영문)](CONTRIBUTING.md)를 참고하세요.

[소프트웨어 라이선스(MIT)](LICENSE) · 만화 원작 [Give My Regards to Black Jack — SHUHO SATO](https://www.densho810.com/free/)
