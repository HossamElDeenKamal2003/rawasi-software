<template>
  <div id="app">
    <!-- Navbar Professional with Mobile Drawer -->
    <nav class="navbar">
      <div class="nav-container">
        <!-- Logo Area - Professional 3D Logo -->
        <div class="logo-area">
          <router-link to="/" class="logo-wrapper">
            <div class="logo-icon">
              <img src="../public/logo.jpeg" alt="" width="50" style="border-radius: 50%;">
              <!-- <svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="45" height="45" rx="12" fill="url(#logoGradient)"/>
                <path d="M22.5 11L28.5 17L22.5 23L16.5 17L22.5 11Z" fill="white"/>
                <path d="M14 20L20 26L14 32L8 26L14 20Z" fill="white" opacity="0.85"/>
                <path d="M31 20L37 26L31 32L25 26L31 20Z" fill="white" opacity="0.85"/>
                <circle cx="22.5" cy="32" r="4" fill="white" opacity="0.7"/>
                <defs>
                  <linearGradient id="logoGradient" x1="0" y1="0" x2="45" y2="45" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#2C9B8E"/>
                    <stop offset="1" stop-color="#1E6B61"/>
                  </linearGradient>
                </defs>
              </svg> -->
            </div>
            <div class="logo-text">
              <h1>رواسي سوفت وير</h1>
              <span>RAWASI SOFT</span>
            </div>
          </router-link>
        </div>

        <!-- Desktop Navigation Links -->
        <div class="nav-links desktop-nav">
          <router-link to="/" class="nav-link" active-class="active">
            <i class="fas fa-laptop-code"></i>
            <span>{{ $t('nav.software') }}</span>
          </router-link>
          <router-link to="/contracting" class="nav-link" active-class="active">
            <i class="fas fa-hard-hat"></i>
            <span>{{ $t('nav.contracting') }}</span>
          </router-link>
        </div>

        <!-- Right Side Actions -->
        <div class="nav-actions">
          <!-- Language Switcher -->
          <button @click="toggleLang" class="lang-btn">
            <i class="fas fa-globe"></i>
            <span>{{ currentLang === 'ar' ? 'EN' : 'AR' }}</span>
          </button>
          
          <!-- Mobile Drawer Button (Hamburger) -->
          <button class="drawer-btn" @click="toggleDrawer" :class="{ active: drawerOpen }">
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Drawer Menu - Sidebar (الدروير) -->
    <transition name="drawer">
      <div class="drawer-overlay" v-if="drawerOpen" @click="closeDrawer">
        <div class="drawer" @click.stop>
          <!-- Drawer Header -->
          <div class="drawer-header">
            <div class="drawer-logo">
              <i class="fas fa-code"></i>
              <span>رواسي سوفت وير</span>
            </div>
            <button class="close-drawer" @click="closeDrawer">
              <i class="fas fa-times"></i>
            </button>
          </div>
          
          <!-- Drawer Navigation Links -->
          <div class="drawer-nav-links">
            <router-link to="/" class="drawer-nav-link" @click="closeDrawer" active-class="active">
              <i class="fas fa-laptop-code"></i>
              <span>{{ $t('nav.software') }}</span>
              <i class="fas fa-arrow-left arrow-icon"></i>
            </router-link>
            <router-link to="/contracting" class="drawer-nav-link" @click="closeDrawer" active-class="active">
              <i class="fas fa-hard-hat"></i>
              <span>{{ $t('nav.contracting') }}</span>
              <i class="fas fa-arrow-left arrow-icon"></i>
            </router-link>
          </div>
          
          <!-- Contact Information -->
          <div class="drawer-contact-info">
            <div class="contact-item">
              <i class="fas fa-phone-alt"></i>
              <a href="tel:+96877300224">+968 77 300 224</a>
            </div>
            <div class="contact-item">
              <i class="fas fa-envelope"></i>
              <a href="mailto:info@rawasisoft.com">boshtahoma@gmail.com</a>
            </div>
            <div class="contact-item">
              <i class="fas fa-map-marker-alt"></i>
          <span>شارع مزون،الخوض السابعه، مسقط</span>
            </div>
          </div>
          
          <!-- Social Media Links -->
          <div class="drawer-social">
            <a href="#"><i class="fab fa-linkedin-in"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-github"></i></a>
          </div>
        </div>
      </div>
    </transition>

    <!-- Main Content -->
    <main>
      <router-view />
    </main>

    <!-- Footer -->
    <footer>
      <p>© 2024 رواسي سوفت وير - جميع الحقوق محفوظة</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { locale } = useI18n()
const route = useRoute()
const currentLang = computed(() => locale.value)
const drawerOpen = ref(false)

const toggleLang = () => {
  const newLang = locale.value === 'ar' ? 'en' : 'ar'
  locale.value = newLang
  document.documentElement.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr')
  document.documentElement.setAttribute('lang', newLang)
}

const toggleDrawer = () => {
  drawerOpen.value = !drawerOpen.value
  if (drawerOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const closeDrawer = () => {
  drawerOpen.value = false
  document.body.style.overflow = ''
}
</script>

<style scoped>
.navbar {
  background: #FFFFFF;
  box-shadow: 0 2px 20px rgba(0,0,0,0.05);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #E5E9F0;
}

.nav-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

/* ========== Logo Area ========== */
.logo-area {
  flex-shrink: 0;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}

.logo-icon {
  transition: transform 0.3s ease;
}

.logo-wrapper:hover .logo-icon {
  transform: scale(1.05) rotate(5deg);
}

.logo-text h1 {
  font-size: 1.3rem;
  font-weight: 800;
  background: linear-gradient(135deg, #1E293B 0%, #2C9B8E 100%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  line-height: 1.2;
}

.logo-text span {
  font-size: 0.65rem;
  color: #94A3B8;
  letter-spacing: 1.5px;
  font-weight: 500;
}

/* ========== Desktop Navigation ========== */
.nav-links {
  display: flex;
  gap: 1rem;
}

.nav-link {
  padding: 0.5rem 1.5rem;
  border-radius: 40px;
  text-decoration: none;
  font-weight: 600;
  color: #4B5563;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link:hover {
  background: #F0F4F8;
  color: #2C9B8E;
}

.nav-link.active {
  background: #2C9B8E;
  color: white;
}

/* ========== Nav Actions ========== */
.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.lang-btn {
  background: #F0F2F5;
  border: none;
  padding: 0.5rem 1.2rem;
  border-radius: 40px;
  cursor: pointer;
  font-weight: 600;
  font-family: 'Cairo', sans-serif;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}

.lang-btn:hover {
  background: #2C9B8E;
  color: white;
}

/* ========== Drawer Button (Hamburger) ========== */
.drawer-btn {
  display: none;
  flex-direction: column;
  gap: 6px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 12px;
  transition: all 0.3s;
}

.hamburger-line {
  width: 25px;
  height: 2.5px;
  background: #2C9B8E;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.drawer-btn.active .hamburger-line:nth-child(1) {
  transform: rotate(45deg) translate(6px, 6px);
}

.drawer-btn.active .hamburger-line:nth-child(2) {
  opacity: 0;
}

.drawer-btn.active .hamburger-line:nth-child(3) {
  transform: rotate(-45deg) translate(6px, -6px);
}

/* ========== Drawer Overlay & Sidebar ========== */
.drawer-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.drawer {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 85%;
  max-width: 350px;
  background: linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%);
  box-shadow: -5px 0 30px rgba(0, 0, 0, 0.15);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  animation: slideInRight 0.3s ease;
}

.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #E2E8F0;
  margin-bottom: 1.5rem;
}

.drawer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.2rem;
  font-weight: 700;
  color: #2C9B8E;
}

.drawer-logo i {
  font-size: 1.5rem;
}

.close-drawer {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #F1F5F9;
  border: none;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-drawer:hover {
  background: #2C9B8E;
  color: white;
}

/* Drawer Navigation Links */
.drawer-nav-links {
  flex: 1;
}

.drawer-nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 1rem;
  border-radius: 16px;
  text-decoration: none;
  color: #1E293B;
  font-weight: 600;
  transition: all 0.3s;
  margin-bottom: 0.5rem;
}

.drawer-nav-link i:first-child {
  width: 24px;
  color: #2C9B8E;
}

.drawer-nav-link .arrow-icon {
  margin-right: auto;
  opacity: 0;
  transition: opacity 0.3s;
}

.drawer-nav-link:hover,
.drawer-nav-link.active {
  background: linear-gradient(135deg, rgba(44, 155, 142, 0.1), rgba(30, 107, 97, 0.05));
  color: #2C9B8E;
  transform: translateX(-5px);
}

.drawer-nav-link:hover .arrow-icon,
.drawer-nav-link.active .arrow-icon {
  opacity: 1;
}

/* Drawer Contact Info */
.drawer-contact-info {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #E2E8F0;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0.8rem 0;
  color: #64748B;
  font-size: 0.85rem;
}

.contact-item i {
  width: 24px;
  color: #2C9B8E;
}

.contact-item a {
  color: #64748B;
  text-decoration: none;
  transition: color 0.3s;
}

.contact-item a:hover {
  color: #2C9B8E;
}

/* Drawer Social */
.drawer-social {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
  padding-top: 1rem;
  justify-content: center;
}

.drawer-social a {
  width: 40px;
  height: 40px;
  background: #F1F5F9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2C9B8E;
  text-decoration: none;
  transition: all 0.3s;
}

.drawer-social a:hover {
  background: #2C9B8E;
  color: white;
  transform: translateY(-3px);
}

/* ========== Animations ========== */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.drawer-enter-active,
.drawer-leave-active {
  transition: all 0.3s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-from .drawer,
.drawer-leave-to .drawer {
  transform: translateX(100%);
}

/* ========== Main Content ========== */
main {
  min-height: calc(100vh - 140px);
}

/* ========== Footer ========== */
footer {
  text-align: center;
  padding: 2rem;
  color: #6C757D;
  border-top: 1px solid #E5E9F0;
  background: #FAFBFC;
}

/* ========== Responsive Design ========== */
@media (max-width: 768px) {
  .nav-container {
    padding: 0.8rem 1rem;
  }
  
  .desktop-nav {
    display: none;
  }
  
  .drawer-btn {
    display: flex;
  }
  
  .lang-btn span {
    display: none;
  }
  
  .lang-btn {
    padding: 0.5rem;
  }
  
  .logo-text h1 {
    font-size: 1rem;
  }
  
  .logo-text span {
    font-size: 0.55rem;
  }
}
</style>