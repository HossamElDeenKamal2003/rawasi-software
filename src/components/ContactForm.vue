<template>
  <div class="contact-form-wrapper">
    <h3 class="form-title">
      <i class="fas fa-paper-plane"></i> {{ $t('contact.title') }}
    </h3>
    
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <input 
          type="text" 
          v-model="form.name" 
          :placeholder="$t('contact.name')"
          required
        />
      </div>
      
      <div class="form-group">
        <input 
          type="tel" 
          v-model="form.phone" 
          :placeholder="$t('contact.phone')"
          required
        />
      </div>
      
      <div class="form-group">
        <input 
          type="text" 
          v-model="form.subject" 
          :placeholder="$t('contact.subject')"
          required
        />
      </div>
      
      <div class="form-group">
        <textarea 
          v-model="form.message" 
          rows="5" 
          :placeholder="$t('contact.message')"
          required
        ></textarea>
      </div>
      
      <button type="submit" class="btn-submit" :disabled="loading">
        <i v-if="loading" class="fas fa-spinner fa-spin"></i>
        <i v-else class="fas fa-envelope"></i>
        {{ loading ? $t('contact.sending') : $t('contact.send') }}
      </button>
      
      <div v-if="statusMessage" :class="['status-msg', statusType]">
        <i :class="statusType === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'"></i>
        {{ statusMessage }}
      </div>
    </form>

    <!-- Contact Info -->
    <div class="contact-info">
      <div class="info-item">
        <i class="fas fa-phone-alt"></i>
        <div>
          <h4>{{ $t('contact.call_us') }}</h4>
          <a href="tel:+966501234567">+966 50 123 4567</a>
        </div>
      </div>
      <div class="info-item">
        <i class="fas fa-envelope"></i>
        <div>
          <h4>{{ $t('contact.email_us') }}</h4>
          <a href="mailto:info@rawasisoft.com">info@rawasisoft.com</a>
        </div>
      </div>
      <div class="info-item">
        <i class="fas fa-clock"></i>
        <div>
          <h4>{{ $t('contact.working_hours') }}</h4>
          <span>الأحد - الخميس 9ص - 6م</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  phone: '',
  subject: '',
  message: ''
})

const loading = ref(false)
const statusMessage = ref('')
const statusType = ref('')

const handleSubmit = async () => {
  loading.value = true
  statusMessage.value = ''
  
  // محاكاة إرسال - بدل EmailJS (لأن الـ Template مش شغال صح)
  setTimeout(() => {
    // تسجيل البيانات في Console للاختبار
    console.log('📧 ===== رسالة جديدة من الموقع =====')
    console.log('👤 الاسم:', form.value.name)
    console.log('📞 رقم الهاتف:', form.value.phone)
    console.log('📌 الموضوع:', form.value.subject)
    console.log('💬 الرسالة:', form.value.message)
    console.log('🕐 الوقت:', new Date().toLocaleString('ar-EG'))
    console.log('=====================================')
    
    // فتح Gmail تلقائياً مع البيانات (حل بديل)
    const subject = encodeURIComponent(`تواصل من الموقع: ${form.value.subject}`)
    const body = encodeURIComponent(
      `الاسم: ${form.value.name}\n` +
      `رقم الهاتف: ${form.value.phone}\n` +
      `الموضوع: ${form.value.subject}\n\n` +
      `الرسالة:\n${form.value.message}\n\n` +
      `---\nتم الإرسال من موقع رواسي سوفت وير`
    )
    
    // فتح Gmail في نافذة جديدة
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=engmohamedkamal360@gmail.com&su=${subject}&body=${body}`, '_blank')
    
    statusType.value = 'success'
    statusMessage.value = '✅ تم فتح Gmail! راجع البيانات وأرسل الإيميل'
    
    // تفريغ الفورم
    form.value = { name: '', phone: '', subject: '', message: '' }
    
    loading.value = false
    
    setTimeout(() => {
      statusMessage.value = ''
    }, 5000)
  }, 500)
}
</script>

<style scoped>
.contact-form-wrapper {
  background: #FFFFFF;
  border-radius: 48px;
  padding: 2.5rem;
  margin: 2rem 0;
  box-shadow: 0 20px 35px -8px rgba(0,0,0,0.05);
  border: 1px solid #E5E9F0;
  transition: all 0.3s;
}

.contact-form-wrapper:hover {
  box-shadow: 0 25px 45px -12px rgba(44,155,142,0.15);
}

.form-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: #1F2937;
  display: flex;
  align-items: center;
  gap: 12px;
}

.form-title i {
  background: linear-gradient(135deg, #2C9B8E, #1E6B61);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.form-group {
  margin-bottom: 1.5rem;
}

input, textarea {
  width: 100%;
  padding: 14px 20px;
  border-radius: 28px;
  border: 1.5px solid #E2E8F0;
  font-family: 'Cairo', sans-serif;
  font-size: 1rem;
  transition: all 0.2s;
  background: #FEFEFE;
}

input:focus, textarea:focus {
  outline: none;
  border-color: #2C9B8E;
  box-shadow: 0 0 0 3px rgba(44,155,142,0.1);
}

.btn-submit {
  width: 100%;
  background: linear-gradient(135deg, #2C9B8E 0%, #1E6B61 100%);
  color: white;
  border: none;
  padding: 14px;
  border-radius: 40px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(44,155,142,0.3);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.status-msg {
  margin-top: 1rem;
  padding: 12px;
  border-radius: 28px;
  text-align: center;
  font-weight: 500;
}

.status-msg.success {
  background: #E0F2EF;
  color: #1E6F64;
}

.status-msg.error {
  background: #FFECEE;
  color: #C53A47;
}

.contact-info {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #E5E9F0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #F8FAFC;
  border-radius: 20px;
  transition: all 0.3s;
}

.info-item:hover {
  background: #E6F4F1;
  transform: translateY(-5px);
}

.info-item i {
  font-size: 1.8rem;
  color: #2C9B8E;
}

.info-item h4 {
  font-size: 0.85rem;
  color: #64748B;
  margin-bottom: 0.2rem;
}

.info-item a, .info-item span {
  font-size: 0.9rem;
  font-weight: 600;
  color: #1F2937;
  text-decoration: none;
}

.info-item a:hover {
  color: #2C9B8E;
}

@media (max-width: 768px) {
  .contact-form-wrapper {
    padding: 1.5rem;
  }
  
  .contact-info {
    grid-template-columns: 1fr;
  }
}
</style>