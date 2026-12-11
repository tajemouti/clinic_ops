export type Locale = 'en' | 'fr' | 'ar';

export interface Translations {
  nav: {
    overview: string;
    queue: string;
    doctors: string;
    clinics: string;
    reviews: string;
    login: string;
    logout: string;
    demoAdmin: string;
    allClinics: string;
    darkMode: string;
    lightMode: string;
    language: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    syncNow: string;
    syncing: string;
    liveSynced: string;
    revenue: string;
    confirmed: string;
    completed: string;
    cancelled: string;
    activeDoctors: string;
    avgRating: string;
    specialtyChart: string;
    statusChart: string;
    clinicChart: string;
    bookings: string;
    revenueLabel: string;
    noData: string;
    signInPrompt: string;
  };
  queue: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allStatuses: string;
    allVisitTypes: string;
    inPerson: string;
    telehealth: string;
    patient: string;
    doctor: string;
    clinic: string;
    schedule: string;
    visitType: string;
    status: string;
    actions: string;
    confirm: string;
    complete: string;
    cancel: string;
    reschedule: string;
    calendar: string;
    empty: string;
    rescheduleTitle: string;
    selectSlot: string;
    save: string;
    close: string;
    statusConfirmed: string;
    statusCompleted: string;
    statusCancelled: string;
  };
  doctors: {
    title: string;
    subtitle: string;
    activeTab: string;
    archivedTab: string;
    addDoctor: string;
    editDoctor: string;
    archive: string;
    restore: string;
    name: string;
    specialty: string;
    city: string;
    fee: string;
    clinic: string;
    address: string;
    bio: string;
    photoTitle: string;
    uploadTab: string;
    urlTab: string;
    uploadHint: string;
    urlPlaceholder: string;
    resetPhoto: string;
    save: string;
    cancel: string;
    empty: string;
    experience: string;
    archivedBadge: string;
    activeBadge: string;
  };
  clinics: {
    title: string;
    subtitle: string;
    registerTitle: string;
    name: string;
    city: string;
    country: string;
    phone: string;
    email: string;
    address: string;
    accentColor: string;
    registerBtn: string;
    active: string;
    inactive: string;
    activate: string;
    deactivate: string;
    doctorsCount: string;
    bookingsCount: string;
    slugLabel: string;
    tokenLabel: string;
    copy: string;
    copied: string;
    snippetTitle: string;
    snippetSubtitle: string;
  };
  reviews: {
    title: string;
    subtitle: string;
    allRatings: string;
    starsAndUp: string;
    empty: string;
  };
  auth: {
    title: string;
    subtitle: string;
    username: string;
    password: string;
    signIn: string;
    demoButton: string;
    demoHint: string;
    orDivider: string;
  };
  wakeUp: {
    title: string;
    body: string;
    dismiss: string;
  };
  footer: {
    creditPrefix: string;
    authorName: string;
    swagger: string;
    installApp: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    nav: {
      overview: 'Overview',
      queue: 'Queue',
      doctors: 'Doctors',
      clinics: 'Clinics',
      reviews: 'Reviews',
      login: 'Sign In',
      logout: 'Sign Out',
      demoAdmin: 'Demo Admin',
      allClinics: 'All Network Clinics',
      darkMode: 'Command Obsidian',
      lightMode: 'Alabaster Light',
      language: 'Language',
    },
    dashboard: {
      title: 'Executive Operations Dashboard',
      subtitle: 'Live revenue, appointment velocity, and specialist utilization synced across the multi-clinic network.',
      syncNow: 'Sync Now',
      syncing: 'Syncing...',
      liveSynced: 'Live DB Sync',
      revenue: 'Estimated Revenue',
      confirmed: 'Confirmed Visits',
      completed: 'Completed Visits',
      cancelled: 'Cancelled',
      activeDoctors: 'Active Specialists',
      avgRating: 'Network Rating',
      specialtyChart: 'Revenue & Bookings by Specialty',
      statusChart: 'Appointment Status Breakdown',
      clinicChart: 'Multi-Clinic Network Comparison',
      bookings: 'Bookings',
      revenueLabel: 'Revenue ($)',
      noData: 'No analytics records available yet.',
      signInPrompt: 'Sign in as a Clinic Manager to unlock live multi-clinic analytics and reception desk controls.',
    },
    queue: {
      title: 'Reception Desk & Live Queue',
      subtitle: 'Manage patient appointments across all connected clinics with instant status transitions and rescheduling.',
      searchPlaceholder: 'Search patient, doctor, or city...',
      allStatuses: 'All Statuses',
      allVisitTypes: 'All Visit Types',
      inPerson: 'In-Person',
      telehealth: 'Telehealth',
      patient: 'Patient',
      doctor: 'Specialist',
      clinic: 'Clinic',
      schedule: 'Date & Slot',
      visitType: 'Mode',
      status: 'Status',
      actions: 'Actions',
      confirm: 'Confirm',
      complete: 'Complete',
      cancel: 'Cancel',
      reschedule: 'Reschedule',
      calendar: '.ics',
      empty: 'No appointments match your current queue filters.',
      rescheduleTitle: 'Reschedule Appointment',
      selectSlot: 'Select Available Slot',
      save: 'Save Schedule',
      close: 'Close',
      statusConfirmed: 'Confirmed',
      statusCompleted: 'Completed',
      statusCancelled: 'Cancelled',
    },
    doctors: {
      title: 'Doctor Roster & Lifecycle',
      subtitle: 'Onboard new specialists, assign clinic tenants, manage photos, and archive or restore profiles.',
      activeTab: 'Active Specialists',
      archivedTab: 'Archived',
      addDoctor: 'Add Doctor',
      editDoctor: 'Edit Doctor',
      archive: 'Archive',
      restore: 'Restore',
      name: 'Doctor Full Name',
      specialty: 'Specialization (e.g., Cardiology)',
      city: 'City (e.g., Casablanca)',
      fee: 'Consultation Fee ($)',
      clinic: 'Assigned Clinic',
      address: 'Clinic Address',
      bio: 'Clinical Biography',
      photoTitle: 'Doctor Photo',
      uploadTab: 'Upload File',
      urlTab: 'Image URL',
      uploadHint: 'JPEG, PNG, or WebP (max 5MB, auto-compressed)',
      urlPlaceholder: 'https://example.com/doctor.jpg',
      resetPhoto: 'Reset',
      save: 'Save Specialist',
      cancel: 'Cancel',
      empty: 'No specialists found in this view.',
      experience: 'yrs',
      archivedBadge: 'Archived',
      activeBadge: 'Active',
    },
    clinics: {
      title: 'Connected Clinics & Interop Hub',
      subtitle: 'Manage multi-clinic tenants sharing the Health Clinic Rails API and onboard external clinic frontends.',
      registerTitle: 'Register External Clinic Tenant',
      name: 'Clinic Name',
      city: 'City',
      country: 'Country',
      phone: 'Phone',
      email: 'Contact Email',
      address: 'Street Address',
      accentColor: 'Brand Accent',
      registerBtn: 'Register Clinic & Generate Token',
      active: 'Active',
      inactive: 'Paused',
      activate: 'Activate',
      deactivate: 'Pause',
      doctorsCount: 'Specialists',
      bookingsCount: 'Active Bookings',
      slugLabel: 'X-Clinic-Slug',
      tokenLabel: 'API Token',
      copy: 'Copy',
      copied: 'Copied',
      snippetTitle: 'External Clinic Integration Snippet',
      snippetSubtitle: 'Any external clinic web or mobile app can query scoped doctors & create synced reservations using the tenant header:',
    },
    reviews: {
      title: 'Patient Reviews & Quality Monitor',
      subtitle: 'Cross-clinic patient feedback feed for clinical quality assurance.',
      allRatings: 'All Ratings',
      starsAndUp: '★ & up',
      empty: 'No patient reviews match the selected filter.',
    },
    auth: {
      title: 'Clinic Operations Portal',
      subtitle: 'Sign in with your clinic manager credentials or enter instantly with the demo admin account.',
      username: 'Username',
      password: 'Password',
      signIn: 'Sign In to Ops Desk',
      demoButton: 'Enter as Demo Clinic Manager',
      demoHint: '1-click JWT authentication as clinic_admin with full network access.',
      orDivider: 'or sign in with credentials',
    },
    wakeUp: {
      title: 'Waking up the shared Rails API server...',
      body: 'The Render free-tier API is starting up from cold sleep. Data will sync automatically in 15–30 seconds.',
      dismiss: 'Dismiss',
    },
    footer: {
      creditPrefix: 'Designed & Built by',
      authorName: 'Ajrass Tajemouti',
      swagger: 'API Docs (Swagger)',
      installApp: 'Install App',
    },
  },
  fr: {
    nav: {
      overview: 'Tableau',
      queue: 'File',
      doctors: 'Médecins',
      clinics: 'Cliniques',
      reviews: 'Avis',
      login: 'Connexion',
      logout: 'Sortir',
      demoAdmin: 'Démo Admin',
      allClinics: 'Toutes les Cliniques',
      darkMode: 'Mode Obsidienne',
      lightMode: 'Mode Albâtre',
      language: 'Langue',
    },
    dashboard: {
      title: 'Tableau de Bord Exécutif',
      subtitle: 'Revenus estimés, volume de consultations et activité médicale synchronisés sur tout le réseau.',
      syncNow: 'Synchroniser',
      syncing: 'Synchro...',
      liveSynced: 'Synchro BD Directe',
      revenue: 'Revenu Estimé',
      confirmed: 'Confirmés',
      completed: 'Terminés',
      cancelled: 'Annulés',
      activeDoctors: 'Spécialistes Actifs',
      avgRating: 'Note Réseau',
      specialtyChart: 'Revenus & RDV par Spécialité',
      statusChart: 'Répartition par Statut',
      clinicChart: 'Comparatif Multi-Cliniques',
      bookings: 'Rendez-vous',
      revenueLabel: 'Revenu ($)',
      noData: 'Aucune donnée analytique disponible.',
      signInPrompt: 'Connectez-vous en tant que responsable clinique pour accéder aux analyses et au bureau d\'accueil.',
    },
    queue: {
      title: 'Bureau d\'Accueil & File Active',
      subtitle: 'Pilotez les rendez-vous de toutes les cliniques connectées avec actions rapides et reprogrammation.',
      searchPlaceholder: 'Rechercher patient, médecin ou ville...',
      allStatuses: 'Tous Statuts',
      allVisitTypes: 'Tous Modes',
      inPerson: 'En Cabinet',
      telehealth: 'Téléconsultation',
      patient: 'Patient',
      doctor: 'Spécialiste',
      clinic: 'Clinique',
      schedule: 'Date & Créneau',
      visitType: 'Mode',
      status: 'Statut',
      actions: 'Actions',
      confirm: 'Confirmer',
      complete: 'Terminer',
      cancel: 'Annuler',
      reschedule: 'Reporter',
      calendar: '.ics',
      empty: 'Aucun rendez-vous ne correspond à ces filtres.',
      rescheduleTitle: 'Reprogrammer le Rendez-vous',
      selectSlot: 'Choisir un Créneau Libre',
      save: 'Enregistrer',
      close: 'Fermer',
      statusConfirmed: 'Confirmé',
      statusCompleted: 'Terminé',
      statusCancelled: 'Annulé',
    },
    doctors: {
      title: 'Annuaire & Cycle de Vie Médecins',
      subtitle: 'Ajoutez des spécialistes, assignez leur clinique, gérez les photos et archivez ou restaurez des profils.',
      activeTab: 'Spécialistes Actifs',
      archivedTab: 'Archivés',
      addDoctor: 'Ajouter Médecin',
      editDoctor: 'Modifier Médecin',
      archive: 'Archiver',
      restore: 'Restaurer',
      name: 'Nom Complet du Médecin',
      specialty: 'Spécialité (ex : Cardiologie)',
      city: 'Ville (ex : Casablanca)',
      fee: 'Tarif ($)',
      clinic: 'Clinique Assignée',
      address: 'Adresse du Cabinet',
      bio: 'Biographie Clinique',
      photoTitle: 'Photo du Médecin',
      uploadTab: 'Importer Fichier',
      urlTab: 'URL Image',
      uploadHint: 'JPEG, PNG ou WebP (max 5 Mo, compressé automatiquement)',
      urlPlaceholder: 'https://exemple.com/medecin.jpg',
      resetPhoto: 'Réinitialiser',
      save: 'Enregistrer',
      cancel: 'Annuler',
      empty: 'Aucun spécialiste dans cette vue.',
      experience: 'ans',
      archivedBadge: 'Archivé',
      activeBadge: 'Actif',
    },
    clinics: {
      title: 'Cliniques Connectées & Interopérabilité',
      subtitle: 'Gérez les cliniques partageant l\'API Rails Health Clinic et intégrez de nouvelles applications externes.',
      registerTitle: 'Enregistrer une Clinique Partenaire',
      name: 'Nom de la Clinique',
      city: 'Ville',
      country: 'Pays',
      phone: 'Téléphone',
      email: 'Email de Contact',
      address: 'Adresse',
      accentColor: 'Couleur Accent',
      registerBtn: 'Créer la Clinique & Générer le Jeton',
      active: 'Active',
      inactive: 'En Pause',
      activate: 'Activer',
      deactivate: 'Mettre en Pause',
      doctorsCount: 'Spécialistes',
      bookingsCount: 'RDV Actifs',
      slugLabel: 'X-Clinic-Slug',
      tokenLabel: 'Jeton API',
      copy: 'Copier',
      copied: 'Copié',
      snippetTitle: 'Extrait d\'Intégration API Externe',
      snippetSubtitle: 'Toute application clinique externe peut consommer le réseau partagé via l\'en-tête tenant :',
    },
    reviews: {
      title: 'Avis Patients & Suivi Qualité',
      subtitle: 'Flux consolidé des retours patients sur l\'ensemble des cliniques.',
      allRatings: 'Toutes Notes',
      starsAndUp: '★ et plus',
      empty: 'Aucun avis ne correspond au filtre sélectionné.',
    },
    auth: {
      title: 'Portail des Opérations Cliniques',
      subtitle: 'Connectez-vous avec vos identifiants ou accédez en 1 clic avec le compte responsable démo.',
      username: 'Nom d\'utilisateur',
      password: 'Mot de passe',
      signIn: 'Se Connecter',
      demoButton: 'Entrer en Responsable Démo',
      demoHint: 'Authentification JWT instantanée en tant que clinic_admin.',
      orDivider: 'ou se connecter avec vos identifiants',
    },
    wakeUp: {
      title: 'Démarrage du serveur API Rails partagé...',
      body: 'Le serveur Render sort de veille. La synchronisation reprendra dans 15 à 30 secondes.',
      dismiss: 'Fermer',
    },
    footer: {
      creditPrefix: 'Conçu et développé par',
      authorName: 'Ajrass Tajemouti',
      swagger: 'Docs API (Swagger)',
      installApp: 'Installer l\'App',
    },
  },
  ar: {
    nav: {
      overview: 'الرئيسية',
      queue: 'الاستقبال',
      doctors: 'الأطباء',
      clinics: 'العيادات',
      reviews: 'التقييمات',
      login: 'دخول',
      logout: 'خروج',
      demoAdmin: 'دخول إداري',
      allClinics: 'جميع عيادات الشبكة',
      darkMode: 'الوضع الليلي',
      lightMode: 'الوضع النهاري',
      language: 'اللغة',
    },
    dashboard: {
      title: 'لوحة القيادة التنفيذية',
      subtitle: 'متابعة فورية للإيرادات التقديرية وحركة المواعيد ونشاط الأطباء عبر شبكة العيادات المتصلة.',
      syncNow: 'مزامنة الآن',
      syncing: 'جارٍ المزامنة...',
      liveSynced: 'مزامنة مباشرة',
      revenue: 'الإيرادات التقديرية',
      confirmed: 'مواعيد مؤكدة',
      completed: 'مواعيد مكتملة',
      cancelled: 'ملغاة',
      activeDoctors: 'أطباء نشطون',
      avgRating: 'متوسط التقييم',
      specialtyChart: 'الإيرادات والمواعيد حسب التخصص',
      statusChart: 'توزيع حالات المواعيد',
      clinicChart: 'مقارنة العيادات المتصلة',
      bookings: 'المواعيد',
      revenueLabel: 'الإيرادات ($)',
      noData: 'لا توجد بيانات تحليلية حالياً.',
      signInPrompt: 'سجل الدخول كمدير عيادة للوصول إلى التحليلات المباشرة ومكتب الاستقبال.',
    },
    queue: {
      title: 'مكتب الاستقبال وطابور المواعيد',
      subtitle: 'إدارة مواعيد المرضى عبر جميع العيادات مع تغيير فوري للحالة وإعادة الجدولة.',
      searchPlaceholder: 'ابحث عن مريض أو طبيب أو مدينة...',
      allStatuses: 'جميع الحالات',
      allVisitTypes: 'جميع الأنواع',
      inPerson: 'حضوري',
      telehealth: 'عن بُعد',
      patient: 'المريض',
      doctor: 'الطبيب',
      clinic: 'العيادة',
      schedule: 'التاريخ والوقت',
      visitType: 'النوع',
      status: 'الحالة',
      actions: 'الإجراءات',
      confirm: 'تأكيد',
      complete: 'إتمام',
      cancel: 'إلغاء',
      reschedule: 'جدولة',
      calendar: '.ics',
      empty: 'لا توجد مواعيد تطابق معايير البحث الحالية.',
      rescheduleTitle: 'إعادة جدولة الموعد',
      selectSlot: 'اختر وقتاً متاحاً',
      save: 'حفظ الموعد',
      close: 'إغلاق',
      statusConfirmed: 'مؤكد',
      statusCompleted: 'مكتمل',
      statusCancelled: 'ملغى',
    },
    doctors: {
      title: 'إدارة الأطباء ودورة العمل',
      subtitle: 'أضف أطباء جدد، اربطهم بالعيادات، ارفع صورهم، وأرشف أو استعد الملفات بسهولة.',
      activeTab: 'الأطباء النشطون',
      archivedTab: 'المؤرشفون',
      addDoctor: 'إضافة طبيب',
      editDoctor: 'تعديل الطبيب',
      archive: 'أرشفة',
      restore: 'استعادة',
      name: 'الاسم الكامل للطبيب',
      specialty: 'التخصص الطبي (مثال: طب القلب)',
      city: 'المدينة (مثال: الدار البيضاء)',
      fee: 'رسوم الاستشارة ($)',
      clinic: 'العيادة المرتبطة',
      address: 'عنوان العيادة',
      bio: 'نبذة مهنية',
      photoTitle: 'صورة الطبيب',
      uploadTab: 'رفع صورة',
      urlTab: 'رابط صورة',
      uploadHint: 'JPEG أو PNG أو WebP (حد أقصى 5 ميجابايت)',
      urlPlaceholder: 'https://example.com/doctor.jpg',
      resetPhoto: 'إعادة ضبط',
      save: 'حفظ الطبيب',
      cancel: 'إلغاء',
      empty: 'لا يوجد أطباء في هذا العرض.',
      experience: 'سنة',
      archivedBadge: 'مؤرشف',
      activeBadge: 'نشط',
    },
    clinics: {
      title: 'العيادات المتصلة ومركز التكامل',
      subtitle: 'أدر العيادات المتصلة بواجهة Health Clinic API وقم بتسجيل تطبيقات عيادات خارجية.',
      registerTitle: 'تسجيل عيادة شريكة جديدة',
      name: 'اسم العيادة',
      city: 'المدينة',
      country: 'الدولة',
      phone: 'الهاتف',
      email: 'البريد الإلكتروني',
      address: 'العنوان',
      accentColor: 'اللون المميز',
      registerBtn: 'تسجيل العيادة وتوليد المفتاح',
      active: 'نشطة',
      inactive: 'متوقفة',
      activate: 'تفعيل',
      deactivate: 'إيقاف مؤقت',
      doctorsCount: 'الأطباء',
      bookingsCount: 'المواعيد النشطة',
      slugLabel: 'X-Clinic-Slug',
      tokenLabel: 'مفتاح API',
      copy: 'نسخ',
      copied: 'تم النسخ',
      snippetTitle: 'مثال ربط تطبيق عيادة خارجي',
      snippetSubtitle: 'يمكن لأي تطبيق عيادة خارجي الاتصال بقاعدة البيانات المشتركة عبر ترويسة العيادة:',
    },
    reviews: {
      title: 'تقييمات المرضى ومراقبة الجودة',
      subtitle: 'متابعة آراء المرضى عبر جميع العيادات لضمان أعلى معايير الرعاية.',
      allRatings: 'جميع التقييمات',
      starsAndUp: '★ فأعلى',
      empty: 'لا توجد تقييمات تطابق الفلتر المحدد.',
    },
    auth: {
      title: 'بوابة إدارة عمليات العيادات',
      subtitle: 'سجل الدخول بحسابك الإداري أو استكشف المنصة فوراً عبر حساب المدير التجريبي.',
      username: 'اسم المستخدم',
      password: 'كلمة المرور',
      signIn: 'تسجيل الدخول',
      demoButton: 'الدخول كمدير عيادة تجريبي',
      demoHint: 'دخول فوري بصلاحيات clinic_admin لإدارة جميع العيادات.',
      orDivider: 'أو سجل الدخول ببياناتك',
    },
    wakeUp: {
      title: 'جارٍ تشغيل خادم API المشترك...',
      body: 'يستيقظ خادم Rails على Render من وضع السكون. ستتم المزامنة خلال 15 إلى 30 ثانية.',
      dismiss: 'إغلاق',
    },
    footer: {
      creditPrefix: 'تصميم وتطوير',
      authorName: 'أجرس التجمعتي',
      swagger: 'توثيق API (Swagger)',
      installApp: 'تثبيت التطبيق',
    },
  },
};
