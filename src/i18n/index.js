import { createI18n } from 'vue-i18n'

const messages = {
  ar: {
    nav: {
      software: 'رواسي سوفت وير',
      contracting: 'المقاولات'
    },
    software: {
      op: "آراء العملاء",
      hero_badge: 'رواد في عالم البرمجيات',
      hero_title: 'نحو مستقبل رقمي متكامل',
      hero_desc: 'رواسي سوفت وير تقدم أحدث الحلول البرمجية للشركات والمؤسسات',
      services_subtitle: 'ما نقدمه لكم',
      services_title: 'خدماتنا الاحترافية',
      services_desc: 'نقدم مجموعة متكاملة من الحلول البرمجية التي تلبي احتياجات عملك',
      // الخدمات - 6 خدمات كاملة
      service1: 'تطوير تطبيقات الويب',
      service1_desc: 'مواقع ويب ديناميكية واحترافية بأحدث التقنيات مثل Vue.js و React',
      service1_feature1: 'Vue.js / React',
      service1_feature2: 'Node.js / Laravel',
      service1_feature3: 'تطبيقات PWA',
      service2: 'تطبيقات الجوال',
      service2_desc: 'تطبيقات أصلية وهجينة لأجهزة iOS و Android بتجربة مستخدم مميزة',
      service2_feature1: 'Flutter / React Native',
      service2_feature2: 'iOS & Android',
      service2_feature3: 'UI/UX احترافي',
      service3: 'الحلول السحابية',
      service3_desc: 'استضافة وإدارة سحابية متكاملة بأعلى معايير الأمان',
      service3_feature1: 'AWS / Azure',
      service3_feature2: 'سحابة خاصة',
      service3_feature3: 'نسخ احتياطي',
      service4: 'الذكاء الاصطناعي',
      service4_desc: 'حلول ذكاء اصطناعي وتحليل بيانات لتحسين أداء عملك',
      service4_feature1: 'تحليل البيانات',
      service4_feature2: 'تشات بوتس',
      service4_feature3: 'تعلم آلي',
      service5: 'التسويق الرقمي',
      service5_desc: 'استراتيجيات تسويق إلكتروني مبتكرة لزيادة مبيعاتك',
      service5_feature1: 'SEO',
      service5_feature2: 'إعلانات مدفوعة',
      service5_feature3: 'تحليلات متقدمة',
      service6: 'الأمن السيبراني',
      service6_desc: 'حماية أنظمتك وبياناتك من الاختراقات والهجمات الإلكترونية',
      service6_feature1: 'اختبار اختراق',
      service6_feature2: 'تشفير بيانات',
      service6_feature3: 'مراقبة 24/7',
      testimonials_title: 'ماذا يقول عملاؤنا'
    },
    contact: {
      title: 'تواصل معنا',
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الجوال',
      subject: 'الموضوع',
      message: 'رسالتك',
      send: 'إرسال الرسالة',
      sending: 'جاري الإرسال...',
      success: 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً',
      error: 'حدث خطأ، يرجى المحاولة مرة أخرى'
    }
  },
  en: {
    nav: {
      software: 'Rawasi Software',
      contracting: 'Contracting'
    },
    software: {
        op: "Client Testimonials",
      hero_badge: 'Pioneers in Software World',
      hero_title: 'Towards an Integrated Digital Future',
      hero_desc: 'Rawasi Soft provides cutting-edge software solutions for businesses and organizations',
      services_subtitle: 'What We Offer',
      services_title: 'Our Professional Services',
      services_desc: 'We provide a comprehensive set of software solutions that meet your business needs',
      // Services - 6 full services
      service1: 'Web Development',
      service1_desc: 'Dynamic & professional websites with latest technologies like Vue.js & React',
      service1_feature1: 'Vue.js / React',
      service1_feature2: 'Node.js / Laravel',
      service1_feature3: 'PWA Applications',
      service2: 'Mobile Apps',
      service2_desc: 'Native & hybrid applications for iOS and Android with exceptional UX',
      service2_feature1: 'Flutter / React Native',
      service2_feature2: 'iOS & Android',
      service2_feature3: 'Professional UI/UX',
      service3: 'Cloud Solutions',
      service3_desc: 'Integrated cloud hosting & management with highest security standards',
      service3_feature1: 'AWS / Azure',
      service3_feature2: 'Private Cloud',
      service3_feature3: 'Backup Solutions',
      service4: 'Artificial Intelligence',
      service4_desc: 'AI and data analytics solutions to improve your business performance',
      service4_feature1: 'Data Analytics',
      service4_feature2: 'Chatbots',
      service4_feature3: 'Machine Learning',
      service5: 'Digital Marketing',
      service5_desc: 'Innovative digital marketing strategies to increase your sales',
      service5_feature1: 'SEO Optimization',
      service5_feature2: 'Paid Ads',
      service5_feature3: 'Advanced Analytics',
      service6: 'Cybersecurity',
      service6_desc: 'Protect your systems and data from breaches and cyber attacks',
      service6_feature1: 'Penetration Testing',
      service6_feature2: 'Data Encryption',
      service6_feature3: '24/7 Monitoring',
      testimonials_title: 'What Our Clients Say'
    },
    contact: {
      title: 'Contact Us',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      subject: 'Subject',
      message: 'Your Message',
      send: 'Send Message',
      sending: 'Sending...',
      success: 'Message sent successfully! We will contact you soon',
      error: 'Error occurred, please try again'
    }
  }
}

const i18n = createI18n({
  legacy: false,
  locale: 'ar',
  fallbackLocale: 'en',
  messages
})

export default i18n