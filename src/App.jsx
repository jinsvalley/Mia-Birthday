import { useRef } from 'react'
import confetti from 'canvas-confetti'
import { motion, useReducedMotion } from 'framer-motion'
import { Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import './App.css'
import 'swiper/css'

const familyMessages = [
  {
    label: '엄마 & 아빠',
    place: 'KOREA',
    message: '멀리 있어도 늘 네 편이야. 언제나 사랑하고 응원해!',
    icon: '♡',
  },
  {
    label: '언니',
    place: 'BOSTON',
    message: '보스턴에서 제일 크게 축하할게. 우리 경민이 최고!',
    icon: '✳',
  },
]

const decemberMemories = [
  {
    year: '2023',
    image: `${import.meta.env.BASE_URL}photos/december-2023.jpg`,
    alt: '2023년 12월, 장미 꽃다발과 케이크 옆에서 찍은 가족사진',
    caption: '꽃과 웃음으로 가득한 연말',
    location: 'DECEMBER 2023',
  },
  {
    year: '2024',
    image: `${import.meta.env.BASE_URL}photos/december-2024.jpg`,
    alt: '2024년 12월, 집에서 함께 식사하는 가족사진',
    caption: '함께 둘러앉은 겨울 저녁',
    location: 'FAMILY DINNER',
  },
  {
    year: '2025',
    image: `${import.meta.env.BASE_URL}photos/december-2025-family.jpg`,
    alt: '2025년 12월, 기념일 장식 앞에서 함께한 가족사진',
    caption: '함께 기념한 특별한 날',
    location: 'FAMILY DAY',
  },
  {
    year: '2025',
    image: `${import.meta.env.BASE_URL}photos/december-2025-dinner.jpg`,
    alt: '2025년 12월, 크리스마스 트리 앞에서 찍은 가족사진',
    caption: '크리스마스 불빛 아래 함께한 날',
    location: 'DECEMBER IN KOREA',
  },
  {
    year: '2025',
    image: `${import.meta.env.BASE_URL}photos/december-2025-flowers.jpg`,
    alt: '2025년 12월, 함께 웃으며 남긴 가족 셀카',
    caption: '함께 웃으며 남긴 겨울 셀카',
    location: 'A WINTER TOGETHER',
  },
]

function App() {
  const shouldReduceMotion = useReducedMotion()
  const memorySwiper = useRef(null)

  const celebrate = (event) => {
    if (shouldReduceMotion) return

    const bounds = event.currentTarget.getBoundingClientRect()
    const origin = {
      x: (bounds.left + bounds.width / 2) / window.innerWidth,
      y: (bounds.top + bounds.height / 2) / window.innerHeight,
    }

    confetti({
      particleCount: 110,
      spread: 78,
      startVelocity: 38,
      origin,
      colors: ['#f08b72', '#f4c96b', '#a8b7a0', '#f8ede3', '#475d52'],
      disableForReducedMotion: true,
    })
  }

  return (
    <div className="birthday-page">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Mia, with love">
          <span className="wordmark-heart" aria-hidden="true">♥</span>
          <span>MIA, WITH LOVE</span>
        </a>
        <span className="topbar-note">A little note from your family</span>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <motion.p
              className="eyebrow"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              TODAY IS ALL ABOUT YOU
            </motion.p>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12 }}
            >
              <h1>
                사랑하는 우리의
                <br />
                둘째 딸, <span className="name-highlight">경민아</span>
              </h1>
              <p className="hero-english">
                Happy birthday,
                <br />
                <span>Mia Jin!</span>
              </p>
            </motion.div>

            <motion.p
              className="hero-message"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              UC San Diego에서의 마지막 대학 학기도 멋지게 마무리하고,
              <br className="desktop-break" />
              너답게 빛나는 어른으로 펼쳐갈 새로운 날들을 응원해.
              <br />
              엄마, 아빠와 언니는 언제나 네 곁에 있어.
            </motion.p>

            <motion.button
              className="celebrate-button"
              type="button"
              onClick={celebrate}
              whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.48 }}
            >
              <span>축하 폭죽 터뜨리기</span>
              <span aria-hidden="true">↗</span>
            </motion.button>
            <p className="button-caption">누르면 축하가 더 크게 팡!</p>
          </div>

          <motion.div
            className="birthday-art"
            aria-label="Mia를 위한 생일 케이크와 축하 카드 그림"
            role="img"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          >
            <span className="art-sparkle sparkle-one" aria-hidden="true">✳</span>
            <span className="art-sparkle sparkle-two" aria-hidden="true">✦</span>
            <span className="art-sparkle sparkle-three" aria-hidden="true">✧</span>
            <motion.div
              className="postcard"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -9, 0], rotate: [0, 0.7, 0] }
              }
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="postcard-topline">
                <span>FOR OUR DEAR MIA</span>
                <span>♡</span>
              </div>
              <div className="cake-scene" aria-hidden="true">
                <span className="cake-star cake-star-left">✦</span>
                <span className="cake-star cake-star-right">✧</span>
                <div className="candle">
                  <span className="flame" />
                </div>
                <div className="cake cake-top">
                  <span className="icing-drip drip-one" />
                  <span className="icing-drip drip-two" />
                  <span className="icing-drip drip-three" />
                </div>
                <div className="cake cake-bottom" />
                <div className="cake-plate" />
              </div>
              <div className="postcard-caption">
                <span className="postcard-script">another lovely year</span>
                <span className="postcard-name">MIA JIN</span>
              </div>
            </motion.div>
            <span className="art-sticker sticker-top">MADE WITH ♡</span>
            <span className="art-sticker sticker-bottom">YOUR FAMILY, ALWAYS</span>
          </motion.div>
        </section>

        <section className="memory-section" aria-labelledby="memory-heading">
          <div className="memory-heading">
            <div>
              <p className="eyebrow">DECEMBER, TOGETHER</p>
              <h2 id="memory-heading">12월, 우리가 함께한 날들</h2>
              <p className="memory-intro">
                2023년부터 2025년까지, 사진 속에 담긴 우리 가족의 겨울 이야기
              </p>
            </div>
            <div className="memory-controls" aria-label="사진 갤러리 조작">
              <button
                type="button"
                aria-label="이전 사진"
                onClick={() => memorySwiper.current?.slidePrev()}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="다음 사진"
                onClick={() => memorySwiper.current?.slideNext()}
              >
                →
              </button>
            </div>
          </div>

          <Swiper
            className="memory-swiper"
            modules={[Autoplay]}
            loop
            speed={5600}
            slidesPerView={1.08}
            spaceBetween={14}
            autoplay={
              shouldReduceMotion
                ? false
                : {
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            breakpoints={{
              600: { slidesPerView: 2, spaceBetween: 18 },
              900: { slidesPerView: 2.7, spaceBetween: 20 },
            }}
            onSwiper={(swiper) => {
              memorySwiper.current = swiper
            }}
          >
            {decemberMemories.map((memory) => (
              <SwiperSlide key={memory.image}>
                <article className="memory-card">
                  <div className="memory-photo">
                    <img
                      src={memory.image}
                      alt={memory.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="memory-year">DECEMBER {memory.year}</span>
                  </div>
                  <div className="memory-caption">
                    <h3>{memory.caption}</h3>
                    <span>{memory.location}</span>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        <section className="family-section" aria-labelledby="family-heading">
          <div className="section-heading">
            <p className="eyebrow">THREE CITIES, ONE BIG HUG</p>
            <h2 id="family-heading">멀리 있어도, 마음은 늘 곁에.</h2>
            <p>각자의 도시에서 보내는 세상 가장 따뜻한 축하</p>
          </div>

          <div className="family-grid">
            {familyMessages.map((family, index) => (
              <motion.article
                className="family-card"
                key={family.place}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
              >
                <span className="family-icon" aria-hidden="true">{family.icon}</span>
                <div>
                  <p className="family-place">{family.place}</p>
                  <h3>{family.label}</h3>
                  <p className="family-message">{family.message}</p>
                </div>
                <span className="family-arrow" aria-hidden="true">↗</span>
              </motion.article>
            ))}
            <motion.article
              className="family-card ucsd-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: 0.24 }}
            >
              <span className="family-icon trident-icon" aria-hidden="true">✦</span>
              <div>
                <p className="family-place">LA JOLLA, CALIFORNIA</p>
                <h3>경민이의 다음 챕터</h3>
                <p className="family-message">
                  UC San Diego 마지막 학기, 끝까지 힘내! 너의 반짝이는 앞날을 응원해.
                </p>
              </div>
              <span className="family-arrow" aria-hidden="true">✦</span>
            </motion.article>
          </div>
        </section>

        <motion.section
          className="closing-note"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
        >
          <span className="closing-heart" aria-hidden="true">♡</span>
          <p>생일 축하해, 우리 딸.</p>
          <h2>네가 어디에 있든<br />우리 사랑은 늘 너와 함께야.</h2>
          <span className="closing-signature">엄마, 아빠, 그리고 언니가</span>
        </motion.section>
      </main>

      <footer className="footer">
        <span>MADE WITH LOVE, JUST FOR MIA</span>
        <span>SEOUL <i>·</i> BOSTON <i>·</i> SAN DIEGO</span>
      </footer>
    </div>
  )
}

export default App
