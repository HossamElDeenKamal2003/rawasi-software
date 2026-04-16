<template>
  <div class="software-page">
    <!-- Hero Section with Parallax -->
    <section class="hero">
      <div class="hero-bg-animation"></div>
      <div class="hero-content">
        <div class="hero-badge animate-slide-down">
          <i class="fas fa-star"></i> {{ $t('software.hero_badge') }}
        </div>
        <h1 class="animate-slide-left">{{ $t('software.hero_title') }}</h1>
        <p class="animate-slide-left delay-1">{{ $t('software.hero_desc') }}</p>
        <div class="hero-buttons animate-slide-up delay-2">
          <button @click="scrollToContact" class="btn-primary">
            <i class="fas fa-comment-dots"></i> {{ $t('contact.title') }}
            <i class="fas fa-arrow-left"></i>
          </button>
          <button class="btn-outline" @click="scrollToServices">
            <i class="fas fa-play"></i> عرض الخدمات
          </button>
        </div>
      </div>
      <div class="hero-visual animate-float">
        <div class="floating-icon icon-1">
          <i class="fas fa-code"></i>
        </div>
        <div class="floating-icon icon-2">
          <i class="fas fa-database"></i>
        </div>
        <div class="floating-icon icon-3">
          <i class="fas fa-cloud-upload-alt"></i>
        </div>
        <div class="floating-icon icon-4">
          <i class="fas fa-mobile-alt"></i>
        </div>
        <div class="hero-glow"></div>
      </div>
    </section>

    <!-- Stats Counter Section -->
    <section class="stats-section">
      <div class="stats-container">
        <div class="stat-item" v-for="(stat, index) in stats" :key="index">
          <div class="stat-number">
            <span class="counter" :data-target="stat.value">0</span>
            <span class="stat-symbol">{{ stat.symbol }}</span>
          </div>
          <p class="stat-label">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <!-- Services Section with 3D Cards -->
    <section class="services" id="services-section">
      <div class="section-header">
        <span class="section-subtitle">{{ $t('software.services_subtitle') }}</span>
        <h2 class="section-title">{{ $t('software.services_title') }}</h2>
        <p class="section-desc">{{ $t('software.services_desc') }}</p>
      </div>
      
      <div class="services-grid">
        <div class="service-card" v-for="(service, idx) in servicesList" :key="service.id" 
             :style="{ animationDelay: `${idx * 0.1}s` }">
          <div class="card-glow"></div>
          <div class="service-icon-wrapper">
            <i :class="service.icon" class="service-icon"></i>
          </div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.desc }}</p>
          <div class="service-features">
            <span v-for="feature in service.features" :key="feature">
              <i class="fas fa-check-circle"></i> {{ feature }}
            </span>
          </div>
          <!-- <a href="#" class="service-link">اقرأ المزيد <i class="fas fa-arrow-left"></i></a> -->
        </div>
      </div>
    </section>

    <!-- Testimonials Carousel -->
    <section class="testimonials">
      <div class="section-header">
        <span class="section-subtitle">{{ $t('software.op') }}</span>
        <h2 class="section-title">{{ $t('software.testimonials_title') }}</h2>
      </div>
      
      <div class="testimonial-carousel">
        <button class="carousel-btn prev" @click="prevTestimonial">
          <i class="fas fa-chevron-right"></i>
        </button>
        <div class="testimonial-container">
          <div class="testimonial-card" v-for="(test, idx) in testimonials" 
               :key="idx" :class="{ active: currentTestimonial === idx }">
            <div class="quote-icon"><i class="fas fa-quote-right"></i></div>
            <p class="testimonial-text">{{ test.text }}</p>
            <div class="testimonial-author">
              <div class="author-avatar">
                <i class="fas fa-user-circle"></i>
              </div>
              <div>
                <h4>{{ test.name }}</h4>
                <span>{{ test.position }}</span>
              </div>
            </div>
            <div class="rating">
              <i class="fas fa-star" v-for="n in 5" :key="n"></i>
            </div>
          </div>
        </div>
        <button class="carousel-btn next" @click="nextTestimonial">
          <i class="fas fa-chevron-left"></i>
        </button>
      </div>
      <div class="carousel-dots">
        <span v-for="(_, idx) in testimonials" :key="idx" 
              :class="{ active: currentTestimonial === idx }"
              @click="currentTestimonial = idx"></span>
      </div>
    </section>

    <!-- Contact Form -->
    <ContactForm />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ContactForm from '../components/ContactForm.vue'

const { t } = useI18n()

// Stats counter
const stats = [
  { value: 150, symbol: '+', label: 'عميل سعيد' },
  { value: 320, symbol: '+', label: 'مشروع مكتمل' },
  // { value: 25, symbol: '', label: 'سنوات خبرة' },
  { value: 15, symbol: '', label: 'جائزة تقنية' }
]

// Services list from i18n
const servicesList = computed(() => [
  { 
    id: 1, 
    icon: 'fas fa-globe', 
    title: t('software.service1'),
    desc: t('software.service1_desc'),
    features: [t('software.service1_feature1'), t('software.service1_feature2'), t('software.service1_feature3')]
  },
  { 
    id: 2, 
    icon: 'fas fa-mobile-alt', 
    title: t('software.service2'),
    desc: t('software.service2_desc'),
    features: [t('software.service2_feature1'), t('software.service2_feature2'), t('software.service2_feature3')]
  },
  { 
    id: 3, 
    icon: 'fas fa-cloud-upload-alt', 
    title: t('software.service3'),
    desc: t('software.service3_desc'),
    features: [t('software.service3_feature1'), t('software.service3_feature2'), t('software.service3_feature3')]
  },
  { 
    id: 4, 
    icon: 'fas fa-brain', 
    title: t('software.service4'),
    desc: t('software.service4_desc'),
    features: [t('software.service4_feature1'), t('software.service4_feature2'), t('software.service4_feature3')]
  },
  { 
    id: 5, 
    icon: 'fas fa-chart-line', 
    title: t('software.service5'),
    desc: t('software.service5_desc'),
    features: [t('software.service5_feature1'), t('software.service5_feature2'), t('software.service5_feature3')]
  },
  { 
    id: 6, 
    icon: 'fas fa-shield-alt', 
    title: t('software.service6'),
    desc: t('software.service6_desc'),
    features: [t('software.service6_feature1'), t('software.service6_feature2'), t('software.service6_feature3')]
  }
])

// Testimonials
const testimonials = [
  {
    text: 'رواسي سوفت وير غيرت طريقة عملنا بالكامل! فريق محترف وجودة استثنائية.',
    name: 'أحمد المنصور',
    position: 'CEO, شركة المنصور القابضة'
  },
  {
    text: 'أفضل شركة برمجيات تعاملت معها. التزام بالمواعيد ودقة في التنفيذ.',
    name: 'سارة الخالدي',
    position: 'مديرة التسويق, تكامل'
  },
  {
    text: 'حلول مبتكرة وأفكار خارج الصندوق. أنصح بالتعامل معهم بشدة.',
    name: 'محمد العتيبي',
    position: 'مؤسس, شركة ابتكار'
  }
]

const currentTestimonial = ref(0)

const nextTestimonial = () => {
  currentTestimonial.value = (currentTestimonial.value + 1) % testimonials.length
}

const prevTestimonial = () => {
  currentTestimonial.value = (currentTestimonial.value - 1 + testimonials.length) % testimonials.length
}

const scrollToContact = () => {
  const contactSection = document.querySelector('.contact-form-wrapper')
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' })
  }
}

const scrollToServices = () => {
  const servicesSection = document.querySelector('.services')
  if (servicesSection) {
    servicesSection.scrollIntoView({ behavior: 'smooth' })
  }
}

// Auto slide testimonials
let autoSlideInterval
let counterObserver = null

onMounted(() => {
  autoSlideInterval = setInterval(() => {
    nextTestimonial()
  }, 5000)
  
  // Counter animation on scroll
  counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counters = document.querySelectorAll('.counter')
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'))
          let current = 0
          const increment = target / 50
          const updateCounter = () => {
            if (current < target) {
              current += increment
              counter.innerText = Math.ceil(current)
              setTimeout(updateCounter, 20)
            } else {
              counter.innerText = target
            }
          }
          updateCounter()
        })
        counterObserver.unobserve(entry.target)
      }
    })
  }, { threshold: 0.5 })
  
  const statsSection = document.querySelector('.stats-section')
  if (statsSection) counterObserver.observe(statsSection)
})

onUnmounted(() => {
  if (autoSlideInterval) clearInterval(autoSlideInterval)
  if (counterObserver) counterObserver.disconnect()
})
</script>

<style scoped>
.software-page {
  overflow-x: hidden;
}

/* Hero Section Enhanced */
.hero {
  position: relative;
  min-height: 90vh;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%);
  border-radius: 0 0 48px 48px;
  overflow: hidden;
}

.hero-bg-animation {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 20% 50%, rgba(44,155,142,0.15) 0%, transparent 50%);
  animation: pulse 4s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.1); }
}

.hero-content {
  flex: 1;
  z-index: 2;
  position: relative;
}

.hero-badge {
  display: inline-block;
  background: rgba(44,155,142,0.2);
  backdrop-filter: blur(10px);
  color: #2C9B8E;
  padding: 0.5rem 1.2rem;
  border-radius: 40px;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  border: 1px solid rgba(44,155,142,0.3);
}

.hero h1 {
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #FFFFFF 0%, #2C9B8E 100%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.hero p {
  font-size: 1.2rem;
  color: #94A3B8;
  margin-bottom: 2rem;
  max-width: 550px;
  line-height: 1.6;
}

/* Animations */
@keyframes slideDown {
  from { opacity: 0; transform: translateY(-30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideLeft {
  from { opacity: 0; transform: translateX(50px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.animate-slide-down { animation: slideDown 0.6s ease forwards; }
.animate-slide-left { animation: slideLeft 0.6s ease forwards; }
.animate-slide-up { animation: slideUp 0.6s ease forwards; }
.delay-1 { animation-delay: 0.2s; opacity: 0; animation-fill-mode: forwards; }
.delay-2 { animation-delay: 0.4s; opacity: 0; animation-fill-mode: forwards; }

.animate-float { animation: float 6s ease-in-out infinite; }

/* Floating Icons */
.hero-visual {
  position: relative;
  flex: 0.6;
  height: 400px;
}

.floating-icon {
  position: absolute;
  width: 80px;
  height: 80px;
  background: rgba(44,155,142,0.1);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  color: #2C9B8E;
  border: 1px solid rgba(44,155,142,0.3);
  animation: float 3s ease-in-out infinite;
}

.icon-1 { top: 20%; left: 10%; animation-delay: 0s; }
.icon-2 { top: 60%; left: 30%; animation-delay: 0.5s; }
.icon-3 { top: 30%; left: 60%; animation-delay: 1s; }
.icon-4 { top: 70%; left: 70%; animation-delay: 1.5s; }

.hero-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(44,155,142,0.3) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  animation: pulse 2s ease-in-out infinite;
}

/* Stats Section */
.stats-section {
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%);
}

.stats-container {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 3rem;
  text-align: center;
}

.stat-item {
  padding: 2rem;
  background: white;
  border-radius: 24px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  transition: all 0.3s;
}

.stat-item:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(44,155,142,0.15);
}

.stat-number {
  font-size: 3rem;
  font-weight: 800;
  color: #2C9B8E;
}

.stat-symbol {
  font-size: 2rem;
}

.stat-label {
  color: #64748B;
  font-weight: 600;
  margin-top: 0.5rem;
}

/* Services Grid Enhanced */
.services {
  padding: 4rem 2rem;
  max-width: 1280px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-subtitle {
  display: inline-block;
  background: linear-gradient(135deg, #2C9B8E20, #2C9B8E10);
  padding: 0.3rem 1rem;
  border-radius: 40px;
  color: #2C9B8E;
  font-weight: 600;
  font-size: 0.85rem;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  color: #1E293B;
}

.section-desc {
  color: #64748B;
  max-width: 600px;
  margin: 0 auto;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.service-card {
  position: relative;
  background: white;
  padding: 2rem;
  border-radius: 28px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 1px solid #E5E9F0;
  animation: slideUp 0.6s ease forwards;
  opacity: 0;
}

.service-card:hover {
  transform: translateY(-15px) scale(1.02);
  box-shadow: 0 30px 50px rgba(44,155,142,0.2);
  border-color: #2C9B8E;
}

.card-glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #2C9B8E, #1E6B61, #2C9B8E);
  transform: translateX(-100%);
  transition: transform 0.4s;
}

.service-card:hover .card-glow {
  transform: translateX(0);
}

.service-icon-wrapper {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #2C9B8E20, #2C9B8E10);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  transition: all 0.3s;
}

.service-card:hover .service-icon-wrapper {
  transform: scale(1.1) rotate(5deg);
  background: linear-gradient(135deg, #2C9B8E, #1E6B61);
}

.service-icon {
  font-size: 2.5rem;
  color: #2C9B8E;
  transition: all 0.3s;
}

.service-card:hover .service-icon {
  color: white;
}

.service-card h3 {
  font-size: 1.5rem;
  margin-bottom: 0.8rem;
  color: #1E293B;
}

.service-card p {
  color: #64748B;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.service-features {
  margin: 1rem 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.service-features span {
  font-size: 0.8rem;
  background: #F1F5F9;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  color: #475569;
}

.service-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #2C9B8E;
  text-decoration: none;
  font-weight: 600;
  margin-top: 1rem;
  transition: gap 0.3s;
}

.service-link:hover {
  gap: 0.8rem;
}

/* Testimonials Carousel */
.testimonials {
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 100%);
}

.testimonial-carousel {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.carousel-btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: white;
  border: 1px solid #E5E9F0;
  cursor: pointer;
  transition: all 0.3s;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.carousel-btn:hover {
  background: #2C9B8E;
  color: white;
  border-color: #2C9B8E;
}

.testimonial-container {
  flex: 1;
  overflow: hidden;
}

.testimonial-card {
  background: white;
  padding: 2.5rem;
  border-radius: 32px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.05);
  text-align: center;
  transition: all 0.3s;
  display: none;
}

.testimonial-card.active {
  display: block;
  animation: slideUp 0.5s ease;
}

.quote-icon {
  font-size: 3rem;
  color: #2C9B8E;
  opacity: 0.3;
  margin-bottom: 1rem;
}

.testimonial-text {
  font-size: 1.2rem;
  line-height: 1.6;
  color: #334155;
  margin-bottom: 1.5rem;
}

.testimonial-author {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.author-avatar {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #2C9B8E, #1E6B61);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
}

.testimonial-author h4 {
  font-size: 1.1rem;
  margin-bottom: 0.2rem;
}

.testimonial-author span {
  font-size: 0.85rem;
  color: #64748B;
}

.rating i {
  color: #FBBF24;
  margin: 0 2px;
}

.carousel-dots {
  display: flex;
  justify-content: center;
  gap: 0.8rem;
  margin-top: 2rem;
}

.carousel-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #CBD5E1;
  cursor: pointer;
  transition: all 0.3s;
}

.carousel-dots span.active {
  width: 30px;
  border-radius: 10px;
  background: #2C9B8E;
}

/* Buttons */
.btn-primary {
  background: linear-gradient(135deg, #2C9B8E 0%, #1E6B61 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(44,155,142,0.4);
}

.btn-outline {
  background: transparent;
  color: #2C9B8E;
  border: 2px solid #2C9B8E;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
}

.btn-outline:hover {
  background: #2C9B8E;
  color: white;
  transform: translateY(-3px);
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

/* Responsive */
@media (max-width: 1024px) {
  .services-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 2rem 1rem;
    min-height: auto;
  }
  
  .hero h1 { 
    font-size: 2rem; 
  }
  
  .hero p {
    font-size: 1rem;
  }
  
  .hero-visual {
    display: none;
  }
  
  .services-grid { 
    grid-template-columns: 1fr; 
  }
  
  .stats-container { 
    gap: 1rem; 
  }
  
  .carousel-btn { 
    width: 35px; 
    height: 35px; 
  }
  
  .section-title {
    font-size: 1.8rem;
  }
  
  .stat-number {
    font-size: 2rem;
  }
  
  .testimonial-card {
    padding: 1.5rem;
  }
  
  .testimonial-text {
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .hero-buttons {
    flex-direction: column;
  }
  
  .btn-primary, .btn-outline {
    width: 100%;
    justify-content: center;
  }
  
  .stats-container {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .service-card {
    padding: 1.5rem;
  }
}
</style>