# 카카오 주소 검색 프로그램

카카오(Daum) 주소 검색 API를 이용하여 주소를 검색하고, 선택한 주소의 상세 정보를 표시하는 웹 애플리케이션입니다.

## 주요 기능

- 🔍 **주소 검색**: 카카오 주소 검색 API를 통한 주소 검색
- 📍 **주소 선택**: 검색 결과에서 원하는 주소 선택
- ✏️ **상세 주소 입력**: 동/호수, 건물명 등 상세 주소 입력
- 📋 **주소 정보 표시**: 선택한 주소의 상세 정보 표시
  - 우편번호
  - 도로명 주소
  - 지번 주소
  - 건물명
  - 시/도, 시/군/구
  - 법정동/리
  - 지번
  - 전체 주소 (상세 주소 포함)

## 사용 방법

### 중요: 로컬 서버 필요

카카오 주소 검색 API는 보안 정책으로 인해 `file://` 프로토콜에서 작동하지 않습니다. 
반드시 로컬 서버를 통해 실행해야 합니다.

### 로컬 서버 실행 방법

#### 방법 1: Python 사용 (권장)

1. Python이 설치되어 있어야 합니다 (Python 3.x)
   - 설치 확인: `python --version`
   - 설치: https://www.python.org/downloads/

2. 서버 실행:
   ```bash
   python server.py
   ```
   
   또는 Windows에서는:
   ```bash
   server.bat
   ```

3. 브라우저에서 `http://localhost:8000` 접속

#### 방법 2: Node.js 사용

1. Node.js가 설치되어 있어야 합니다
   - 설치: https://nodejs.org/

2. 서버 실행:
   ```bash
   node server.js
   ```

3. 브라우저에서 `http://localhost:8000` 접속

#### 방법 3: 다른 도구 사용

- **VS Code Live Server**: VS Code 확장 프로그램 설치 후 "Go Live" 클릭
- **http-server** (Node.js): `npx http-server` 실행
- **PHP**: `php -S localhost:8000` 실행

### 프로그램 사용

1. 로컬 서버 실행 후 브라우저에서 `http://localhost:8000` 접속
2. "검색" 버튼을 클릭하거나 주소 검색 입력란을 클릭
3. 주소 검색 레이어에서 원하는 주소 검색 및 선택
4. 선택한 주소 정보가 자동으로 표시됨
5. 필요시 상세 주소(동/호수, 건물명 등) 입력
6. 전체 주소가 자동으로 업데이트됨

## 기술 스택

- HTML5
- CSS3 (그라디언트, 반응형 디자인)
- JavaScript (Vanilla JS)
- 카카오(Daum) 주소 검색 API

## 파일 구조

```
address/
├── index.html      # 메인 HTML 파일
├── style.css       # 스타일시트
├── script.js       # JavaScript 로직
├── server.py       # Python 로컬 서버 스크립트
├── server.js       # Node.js 로컬 서버 스크립트
├── server.bat      # Windows용 서버 실행 배치 파일
└── README.md       # 프로젝트 설명서
```

## 카카오 주소 검색 API

이 프로그램은 카카오(Daum)에서 제공하는 무료 주소 검색 서비스를 사용합니다.

- API 문서: https://postcode.map.daum.net/guide
- 별도의 API 키가 필요하지 않습니다.
- 클라이언트 사이드에서 직접 사용 가능합니다.

## 브라우저 호환성

- Chrome (권장)
- Firefox
- Safari
- Edge

## 라이선스

이 프로젝트는 자유롭게 사용 및 수정 가능합니다.

