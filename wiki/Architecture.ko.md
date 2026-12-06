# Tako 확장 프로그램의 구조

<a name="아키텍처"></a>

[English](Architecture) · [日本語](Architecture.ja) · [简体中文](Architecture.zh-CN) · [繁體中文](Architecture.zh-TW) · [한국어](Architecture.ko)

Tako Manga Downloader는 WXT와 Manifest V3로 빌드하며 데스크톱 Chrome과 Edge 150 이상, Firefox 153 이상을 지원합니다. 두 빌드 모두 다운로드 대기열을 브라우저에 저장합니다. Chrome과 Edge는 같은 빌드를 사용합니다. 서비스 워커가 대기열을 관리하고 오프스크린 문서가 챕터를 처리합니다. Firefox에서는 백그라운드 이벤트 페이지가 대기열을 관리하고 그 안의 숨겨진 프레임이 챕터를 처리합니다.

다운로드 방법은 [빠른 시작](Quick-Start.ko)과 [문제 해결](Troubleshooting.ko)을 참고하세요.

## 확장 프로그램 구성

| 구성 요소          | 역할                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------ |
| 사이드 패널과 옵션 | 챕터 선택, 다운로드 진행 상황, 기록, 설정                                            |
| 백그라운드         | 대기열, 저장된 상태, 권한 및 브라우저 다운로드 관리                                  |
| 챕터 처리          | 페이지 이미지 가져오기 및 처리, 압축 파일 생성, Chrome과 Edge에서 지정한 폴더에 저장 |
| 사이트 연동        | 사이트 인식, 작품 정보, 챕터 목록, 이미지 처리                                       |

## 소스 안내

| 작업 대상           | 시작 위치                                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 사이드 패널과 옵션  | [`entrypoints/sidepanel/`](https://github.com/oovz/Tako/tree/main/entrypoints/sidepanel), [`entrypoints/options/`](https://github.com/oovz/Tako/tree/main/entrypoints/options) |
| 백그라운드 작업     | [`entrypoints/background/`](https://github.com/oovz/Tako/tree/main/entrypoints/background)                                                                                     |
| 이미지 처리 및 압축 | [`entrypoints/offscreen/`](https://github.com/oovz/Tako/tree/main/entrypoints/offscreen)                                                                                       |
| 사이트 지원         | [`src/site-integrations/`](https://github.com/oovz/Tako/tree/main/src/site-integrations)                                                                                       |
| 도메인 로직         | [`src/domain/`](https://github.com/oovz/Tako/tree/main/src/domain)                                                                                                             |
| 설정 및 기록 저장   | [`src/storage/`](https://github.com/oovz/Tako/tree/main/src/storage)                                                                                                           |
| 공통 런타임 서비스  | [`src/runtime/`](https://github.com/oovz/Tako/tree/main/src/runtime)                                                                                                           |
| 연동 인터페이스     | [`src/types/site-integrations.ts`](https://github.com/oovz/Tako/blob/main/src/types/site-integrations.ts)                                                                      |

개발 환경 설정과 테스트는 [기여 가이드](https://github.com/oovz/Tako/blob/main/CONTRIBUTING.md)를, 사이트 추가는 [사이트 연동 가이드](Site-Integration-Guide.ko)를 참고하세요.

## 참고 자료

- [Chrome 확장 프로그램 Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate)
- [Chrome 사이드 패널 API](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)
- [Chrome 오프스크린 API](https://developer.chrome.com/docs/extensions/reference/api/offscreen)
- [Chrome 다운로드 API](https://developer.chrome.com/docs/extensions/reference/api/downloads)
- [Microsoft Edge API](https://learn.microsoft.com/en-us/microsoft-edge/extensions/developer-guide/api-support)
- [Firefox 백그라운드 스크립트](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Background_scripts)
- [Firefox 사이드바](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/user_interface/Sidebars)
