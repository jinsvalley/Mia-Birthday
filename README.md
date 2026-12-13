# 경민(Mia Jin) 생일 축하 페이지

엄마, 아빠와 보스턴에 있는 언니가 UC San Diego에서 마지막 대학 학기를 보내는 경민이에게 전하는 생일 축하 웹페이지입니다.

공개 웹페이지: https://jinsvalley.github.io/Mia-Birthday/

## 실행하기

```sh
npm install
npm run dev
```

## 사용 기술

- React + Vite
- Framer Motion (`framer-motion`)
- `canvas-confetti` 생일 축하 효과
- Swiper 무한 사진 갤러리

사진은 `public/photos/`의 웹용 JPG를 사용합니다. 업로드한 원본은 EXIF 위치 정보 등이 공개되지 않도록 Git에서 제외합니다.

`npm run build`로 배포용 파일을 생성하고, `npm run lint`로 코드를 검사할 수 있습니다.
