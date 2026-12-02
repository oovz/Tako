# Tako로 저장한 CBZ를 Komga, Kavita, Mihon에서 읽기

<a name="cbz-파일을-만화-서재에서-읽기"></a>

[English](Reader-Libraries) · [日本語](Reader-Libraries.ja) · [简体中文](Reader-Libraries.zh-CN) · [繁體中文](Reader-Libraries.zh-TW) · [한국어](Reader-Libraries.ko)

Komga, Kavita 또는 Mihon에서 읽으려면 Tako에서 챕터를 CBZ로 저장하고 같은 작품의 파일을 한 폴더에 모으세요. Komga와 Kavita에서는 라이브러리를 스캔합니다. Mihon에서는 작품 폴더를 Android 기기의 로컬 소스에 복사하세요.

## 파일 이름에 챕터 번호 넣기

1. Tako의 **옵션 → 저장 및 파일**에서 **CBZ**를 선택하세요. **ComicInfo.xml 포함**을 켜 두면 리더가 챕터 정보를 읽을 수 있습니다. **작품 표지 포함**을 켜면 사이트에서 가져올 수 있는 표지도 함께 저장됩니다.
2. **저장 하위 폴더 경로**에는 `TMD/<SERIES_TITLE>`을, **압축 파일 이름**에는 `<SERIES_TITLE> ch<CHAPTER_NUMBER_PAD3>`을 입력하세요. 사이트에 챕터 제목만 있고 번호가 없다면 파일 이름에 `<CHAPTER_TITLE>`을 쓰세요. 확장자는 Tako가 붙입니다.
3. **변경 사항 저장**을 누른 뒤 챕터를 대기열에 추가하세요. 예를 들어 《Give My Regards to Black Jack》의 1~3화는 아래처럼 저장됩니다.

```text
TMD/
└── Give My Regards to Black Jack/
    ├── Give My Regards to Black Jack ch001.cbz
    ├── Give My Regards to Black Jack ch002.cbz
    └── Give My Regards to Black Jack ch003.cbz
```

## 리더에 작품 추가하기

- **Komga**에서는 서버가 접근할 수 있는 위치에 `TMD`를 두고 이 폴더를 라이브러리로 스캔하세요. 작품 폴더 안의 파일이 한 작품으로 묶입니다. [Komga 라이브러리 스캔 안내](https://komga.org/docs/guides/scan-analysis-refresh/)
- **Kavita**에서는 Manga 유형의 라이브러리에 `TMD`를 추가하고 스캔하세요. 메타데이터에 챕터 번호가 없어도 파일 이름에 `ch001`이 있으면 Kavita가 번호를 읽을 수 있습니다. [Kavita 파일 이름 안내](https://wiki.kavitareader.com/guides/scanner/managefiles/)
- **Mihon**에서는 Android 기기의 Mihon 저장 위치 아래에 있는 `local`에 작품 폴더만 복사하세요. **찾아보기 → 소스 → 로컬 저장소**에서 작품을 열 수 있습니다. 나중에 챕터를 더 넣으면 챕터 목록을 아래로 당겨 새로 고치세요. [Mihon 로컬 소스 안내](https://mihon.app/docs/guides/local-source/)

![《Give My Regards to Black Jack》의 CBZ 파일 세 개와 첫 번째 챕터 파일에 들어 있는 메타데이터와 이미지](https://raw.githubusercontent.com/oovz/Tako/main/assets/store/ko/screenshot-03-library-1280x800.png)

## ComicInfo.xml에 담기는 정보

CBZ 최상위에 있는 `ComicInfo.xml`에는 작품명(`Series`), 챕터 제목(`Title`), 출처 주소(`Web`), 페이지 수(`PageCount`), 형식(`Format`), 만화 읽기 방향 정보(`Manga`), 파일 생성 기록(`Notes`)이 들어갑니다. 작품 표지가 있으면 `Pages`의 첫 이미지에 `FrontCover` 표시가 붙습니다.

다음 항목은 사이트가 정보를 제공할 때 기록됩니다.

- 챕터 번호, 전체 챕터 수, 권 번호, 날짜에는 `Number`, `Count`, `Volume`, `Year`, `Month`, `Day`를 씁니다. 챕터 공개일이 있으면 작품 연도보다 우선합니다.
- 글 작가, 그림 작가, 출판사, 출판 브랜드, 스캔 정보는 `Writer`, `Penciller`, `Publisher`, `Imprint`, `ScanInformation`에 담깁니다.
- 줄거리, 장르, 언어, 연령 등급, 독자 평점, 흑백 여부는 `Summary`, `Genre`, `LanguageISO`, `AgeRating`, `CommunityRating`, `BlackAndWhite`에 담깁니다.

리더마다 화면에 표시하는 항목이 다릅니다. 다른 정리 방법은 [폴더 및 파일 이름 템플릿](Template-Macros.ko)을 참고하세요.
