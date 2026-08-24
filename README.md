# 세계수 (The Erdtree)

> *Three.js로 재현한 엘든링(Elden Ring)의 거대한 황금 세계수.*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Three.js](https://img.shields.io/badge/Three.js-r182-black?logo=three.js)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![WebGL](https://img.shields.io/badge/WebGL-2.0-orange)](https://www.khronos.org/webgl/)
[![GLSL](https://img.shields.io/badge/GLSL-Shaders-red)](https://www.khronos.org/opengl/wiki/Core_Language_(GLSL))
[![Live Demo](https://img.shields.io/badge/GitHub%20Pages-Live%20Demo-brightgreen)](https://sigco3111.github.io/The-Erdtree/)

**[🌳 라이브 데모 보기](https://sigco3111.github.io/The-Erdtree/)** *(데스크탑 브라우저 최적화, 가로 1080px 이상 권장)*

---

## 📖 프로젝트 소개

**세계수(The Erdtree)** 는 [SahilK-027/The-Erdtree](https://github.com/SahilK-027/The-Erdtree)의 한글화 포크입니다.
FromSoftware의 액션 RPG **엘든링(Elden Ring)** 세계관의 중심에 있는 거대한 황금 세계수(Erdtree)를
**Three.js + WebGL + GLSL 커스텀 셰이더**로 브라우저에서 실시간 렌더링하는 인터랙티브 비주얼 데모입니다.

원작자의 19개 GitHub 스타와 10개 포크를 기록한 작품의 **한국어 인터페이스 번역판**으로,
모든 UI 라벨·인트로 내레이션·크레딧이 한글로 표시됩니다.

### ✨ 핵심 특징

- 🌳 **거대한 황금 세계수**: 절차적 잎사귀, 프레넬 글로우, 줄기 페이딩
- ✨ **신의 광선 (Godrays)**: 회전 가능한 볼류메트릭 라이트 샤프트
- 🍃 **낙엽 파티클 시스템**: GPU 입자 시뮬레이션 + 흐름장(Flowfield) + 반짝임
- 💨 **바람과 돌풍**: 표면하 산란(Subsurface Scattering) + 자연스러운 흔들림
- 🌫️ **대기 효과**: 연기(Smoke), 표면하 왜곡, 신비로운 안개
- 🏛️ **폐허(Ruins)**: "Desert Ruins" 3D 모델 (CC BY 4.0)
- 🎬 **인트로 시퀀스**: 카메라 무빙 + 자막 내레이션 (한글)
- 🎵 **환경 음악**: Pixabay + ElevenLabs 나레이션 (선택 가능)
- 🎛️ **실시간 디버그 패널**: Tweakpane + lil-gui (한글화된 100+ 컨트롤)
- 📊 **성능 모니터**: FPS, 메모리 사용량, Bloom/Glow 효과 실시간 조절

---

## 🖼️ 미리보기

![The Erdtree Screenshot](./thumbnail.png)

---

## 🚀 빠른 시작

### 로컬 개발

```bash
# 저장소 클론
git clone https://github.com/sigco3111/The-Erdtree.git
cd The-Erdtree

# 의존성 설치
npm install

# 개발 서버 시작 (기본 포트 5173)
npm run dev

# 브라우저에서 http://localhost:5173 열기
```

### 프로덕션 빌드

```bash
# 빌드 (dist/ 생성)
npm run build

# 빌드 결과 미리보기
npm run preview
```

### 디버그 모드

URL 끝에 `?mode=debug` 쿼리 파라미터를 추가하면 디버그 콘솔 로그가 활성화됩니다:

```
http://localhost:5173/?mode=debug
```

또한 우측 상단의 **Tweakpane 패널**에서 100+ 시각 효과 파라미터를 실시간으로 조정할 수 있습니다.

---

## 🎮 인터랙션 가이드

| 조작 | 동작 |
|------|------|
| 🖱️ **마우스 드래그** | 카메라 회전 (오빗) |
| 🖱️ **마우스 휠** | 줌 인/아웃 |
| 🖱️ **마우스 우클릭 드래그** | 카메라 패닝 |
| ⌨️ **R 키** | 카메라 리셋 |
| ⌨️ **H 키** | HUD 표시/숨기기 |
| 🎚️ **Tweakpane 슬라이더** | 시각 효과 실시간 조절 |

---

## 🏗️ 기술 스택

### 핵심 라이브러리

| 라이브러리 | 버전 | 용도 |
|-----------|------|------|
| [Three.js](https://threejs.org/) | r182 | WebGL 3D 렌더링 엔진 |
| [Vite](https://vitejs.dev/) | 7 | 빌드 도구 + 개발 서버 |
| [Tweakpane](https://tweakpane.github.io/) | 4.0.5 | 디버그 패널 UI |
| [lil-gui](https://lil-gui.georgealways.com/) | 0.20.0 | 경량 GUI 라이브러리 |
| [vite-plugin-glsl](https://github.com/UstymUkhman/vite-plugin-glsl) | 1.5.1 | GLSL 셰이더 임포트 |
| [mersennetwister](https://github.com/dworthen/mersennetwister) | 0.2.3 | 결정적 난수 생성기 |
| [three-perf](https://github.com/onesandzeroes/three-perf) | 1.0.11 | 성능 모니터링 |
| [Sass](https://sass-lang.com/) | 1.89 | CSS 전처리기 |

### 렌더링 파이프라인

```
┌──────────────────────────────────────────────────┐
│  Geometry (Procedural Trees, GLB Ruins)          │
└──────────────────┬───────────────────────────────┘
                   ↓
┌──────────────────────────────────────────────────┐
│  Shader Programs (GLSL)                          │
│  ├─ Vertex Shader (변환, 애니메이션)              │
│  └─ Fragment Shader (조명, 셰이딩, 노이즈)       │
└──────────────────┬───────────────────────────────┘
                   ↓
┌──────────────────────────────────────────────────┐
│  Post-Processing                                  │
│  ├─ Bloom Pass (글로우)                           │
│  └─ Composite Pass (최종 합성)                    │
└──────────────────┬───────────────────────────────┘
                   ↓
                  GPU → 화면
```

---

## 📂 프로젝트 구조

```
The-Erdtree/
├── public/                          # 정적 자산 (GLB 모델, 텍스처, 음악)
│   ├── erdtree.png                  # 파비콘
│   ├── title.png                    # 타이틀 이미지
│   └── assets/                      # 텍스처, 모델, 음악
│       ├── music/                   # 배경 음악 (jungle-forest-wildlife)
│       ├── textures/                # 지면/연기/신의 광선 텍스처
│       ├── models/                  # 3D 모델 (Desert Ruins)
│       └── research/                # 제작 레퍼런스
├── src/
│   ├── index.js                     # 메인 엔트리포인트
│   ├── Config/
│   │   └── assets.js                # 자산 경로/메타데이터
│   └── Game/
│       ├── Core/                    # 카메라, 렌더러, 파이프라인
│       ├── World/
│       │   ├── Components/
│       │   │   ├── Erdtree/         # 황금 세계수 (메인 오브젝트)
│       │   │   ├── Leaves/          # 절차적 잎사귀
│       │   │   ├── FallingLeaves/   # 낙엽 시스템
│       │   │   ├── FlowfieldParticles/ # GPU 입자 시뮬레이션
│       │   │   ├── Godrays/         # 신의 광선 효과
│       │   │   ├── Smoke/           # 연기 효과
│       │   │   ├── Ground/          # 지면 텍스처
│       │   │   ├── Ruins/           # 폐허 3D 모델
│       │   │   ├── Lighting/        # 조명 시스템
│       │   │   └── IntroSequence/   # 인트로 카메라 + 자막
│       │   └── World.scene.js       # 씬 조립
│       ├── Utils/                   # 매니저, 헬퍼, 디버그 GUI
│       │   ├── DebugGUI.class.js    # lil-gui 래퍼 (한글)
│       │   ├── DebugPane.class.js   # Tweakpane 래퍼 (한글)
│       │   ├── AudioManager.class.js # 오디오 관리
│       │   ├── ResourceLoader.class.js # 자산 로더
│       │   └── ...
│       └── PostProcessing/
│           └── Passes/              # Bloom/Composite 셰이더 패스
├── index.html                       # HTML 엔트리 (한글 UI)
├── vite.config.js                   # Vite 설정 (base: '/The-Erdtree/')
├── package.json
└── README.md
```

---

## 🌍 한글화 (Korean Localization)

이 포크는 원작의 **UI/문자열을 모두 한국어로 번역**했습니다:

### 번역 범위

| 영역 | 항목 수 | 예시 |
|------|---------|------|
| **HTML 정적 UI** | 11건 | "소리와 함께 탐험", "품질", "크레딧" |
| **IntroSequence** | 21건 | "낙엽이 이야기를 전하노라.", "영원한 여왕 마리카는 어디에도 없고..." |
| **Tweakpane 폴더명** | 9건 | "카메라", "세계수", "흐름장 입자", "신의 광선" |
| **Tweakpane 라벨** | 105건 | "기본 색상", "프레넬 지수", "표면하 산란" |
| **버튼 / 액션** | 1건 | "입자 재생성" |

### 번역 정책

- **고유명사 보존**: "Erdtree", "Demi-God", "Godwyn", "Marika", "Ranni", "Lands Between" 등
- **식별자 절대 보존**: `add(obj, 'propertyKey', { label: '한글라벨' })` 패턴에서
  `propertyKey`(property 이름)는 절대 한글화하지 않음 — 런타임 크래시 방지
- **일관성**: 모든 UI 섹션(메뉴/라벨/크레딧)을 한글로 통일 (영문/한글 혼용 X)

---

## 🎨 주요 렌더링 기법

### 1. 절차적 세계수 (Procedural Erdtree)
- **GLSL 지오메트리 셰이더**로 줄기 + 잔가지를 절차적으로 생성
- 정점 변위(Vertex Displacement)로 자연스러운 곡선 표현
- 프레넬(Fresnel) 효과로 가장자리 글로우

### 2. GPU 입자 시뮬레이션
- **Compute Shader** 기반 흐름장(Flowfield) 입자 시스템
- Mersenne Twister 난수로 결정적 분포 보장
- 반짝임(Sparkle) 입자 + GPU 파티클 합성

### 3. 신의 광선 (Godrays)
- 회전 가능한 볼류메트릭 라이트 샤프트
- 페더링(Feathering) + 컷오프(Cutoff)로 자연스러운 광원

### 4. 표면하 산란 (Subsurface Scattering)
- 잎사귀의 투과광 표현 (Backlit Translucency)
- Fresnel Power + Wind Strength로 자연스러운 흔들림

### 5. Post-Processing 파이프라인
- **Bloom Pass**: 강도/반경/임계값/스무딩 조절 가능
- **Composite Pass**: Bloom + Glow 합성

---

## ⚡ 성능 최적화

- **GPU 인스턴싱**: 동일한 잎사귀 메쉬의 대량 렌더링
- **Frustum Culling**: Three.js 기본 컬링
- **LOD (Level of Detail)**: 원거리 오브젝트 단순화 (필요 시)
- **Lazy Loading**: 자산 비동기 로딩 + 진행률 표시
- **Shader Caching**: GLSL 컴파일 결과 캐싱

권장 사양:
- **GPU**: WebGL 2.0 지원 (대부분의 2015년 이후 GPU)
- **RAM**: 4GB 이상
- **브라우저**: Chrome 90+, Firefox 88+, Safari 14+ (모바일 Safari 포함)

---

## 🔧 트러블슈팅

### 자산이 로드되지 않을 때

`?mode=debug` 쿼리 파라미터를 추가하여 콘솔에서 어떤 자산이 실패했는지 확인:

```
https://sigco3111.github.io/The-Erdtree/?mode=debug
```

### 검은 화면이 표시될 때

1. 브라우저 콘솔(F12) → WebGL 오류 확인
2. 하드웨어 가속 활성화 확인 (`chrome://settings/system`)
3. 시크릿 창에서 재시도 (확장 프로그램 충돌 가능성)

### 성능이 낮을 때

1. Tweakpane 패널에서 다음 값을 낮춰보세요:
   - **잎 개수 (Leaf Count)**: 5000 → 2000
   - **블룸 강도 (Bloom Strength)**: 1.5 → 0.8
   - **신의 광선 (Godrays)**: 비활성화

---

## 📜 크레딧

### 음악
- **배경 음악**: Ievgen Poltavskyi — [Pixabay](https://pixabay.com/music/)
- **나레이션 음악**: ElevenLabs

### 3D 모델
- **Desert Ruins**: Inknot — [Sketchfab](https://skfb.ly/6Xt9x) (CC BY 4.0)

### 셰이더
- **로더 셰이더**: Jan Mróz (jaszunio15) — CC BY 3.0

### 원작자
- **Sahil Kulkarni** — [GitHub @SahilK-027](https://github.com/SahilK-027)

---

## 📄 라이선스

이 프로젝트는 **MIT 라이선스**를 따릅니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

원작자 표시 및 라이선스 조건 하에 자유롭게 사용, 수정, 배포할 수 있습니다.

---

## 🤝 기여 방법

1. 이 저장소를 포크합니다
2. 기능 브랜치를 생성합니다 (`git checkout -b feature/AmazingFeature`)
3. 변경 사항을 커밋합니다 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 푸시합니다 (`git push origin feature/AmazingFeature`)
5. Pull Request를 엽니다

---

## 📞 연락처

질문이나 제안은 [GitHub Issues](https://github.com/sigco3111/The-Erdtree/issues)에 남겨주세요.

---

<div align="center">

**🌳 세계수와 함께, 엘든링의 세계로 🌳**

[⬆ 맨 위로](#세계수-the-erdtree)

</div>
