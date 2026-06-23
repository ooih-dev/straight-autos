export type Locale = 'de' | 'en' | 'es' | 'fr' | 'ru'

export type AuthStrings = {
  loginTitle: string
  loginSubtitle: string
  emailLabel: string
  passwordLabel: string
  loginButton: string
  loggingIn: string
  noAccount: string
  registerLink: string
  registerTitle: string
  registerSubtitle: string
  nameLabel: string
  namePlaceholder: string
  passwordMinHint: string
  privacyLabel: string
  privacyLink: string
  registerButton: string
  registering: string
  hasAccount: string
  loginLink: string
  accountTitle: string
  profileSection: string
  ordersSection: string
  ordersEmpty: string
  founderSection: string
  founderEmpty: string
  vouchersSection: string
  vouchersEmpty: string
  wishlistSection: string
  wishlistEmpty: string
  logoutButton: string
  errorInvalidCredentials: string
  errorLocked: string
  errorSetupRequired: string
  errorEmailExists: string
  errorServer: string
  errorEmailInvalid: string
  errorPasswordTooShort: string
  errorPrivacyRequired: string
  successRegistered: string
  notLoggedIn: string
  goToLogin: string
}

const de: AuthStrings = {
  loginTitle: 'Anmelden',
  loginSubtitle: 'Willkommen zuruck bei Straight Autos.',
  emailLabel: 'E-Mail',
  passwordLabel: 'Passwort',
  loginButton: 'Anmelden',
  loggingIn: 'Wird angemeldet...',
  noAccount: 'Noch kein Konto?',
  registerLink: 'Registrieren',
  registerTitle: 'Konto erstellen',
  registerSubtitle: 'Werde Teil der Straight-Family.',
  nameLabel: 'Name (optional)',
  namePlaceholder: 'Dein Name oder Nickname',
  passwordMinHint: 'Mindestens 8 Zeichen',
  privacyLabel: 'Ich habe die',
  privacyLink: 'Datenschutzerklarung',
  registerButton: 'Konto erstellen',
  registering: 'Wird registriert...',
  hasAccount: 'Bereits registriert?',
  loginLink: 'Anmelden',
  accountTitle: 'Mein Konto',
  profileSection: 'Profil',
  ordersSection: 'Meine Bestellungen',
  ordersEmpty: 'Noch keine Bestellungen.',
  founderSection: 'Founder-Status',
  founderEmpty: 'Kein Founder-Status aktiv.',
  vouchersSection: 'Gutscheine',
  vouchersEmpty: 'Keine Gutscheine vorhanden.',
  wishlistSection: 'Wunschliste',
  wishlistEmpty: 'Deine Wunschliste ist leer.',
  logoutButton: 'Abmelden',
  errorInvalidCredentials: 'E-Mail oder Passwort falsch.',
  errorLocked: 'Konto temporar gesperrt. Bitte 15 Minuten warten.',
  errorSetupRequired: 'Registrierung wird gerade eingerichtet. Komm bald zuruck.',
  errorEmailExists: 'Diese E-Mail ist bereits registriert.',
  errorServer: 'Serverfehler. Bitte nochmal versuchen.',
  errorEmailInvalid: 'Bitte eine gultige E-Mail eingeben.',
  errorPasswordTooShort: 'Passwort muss mindestens 8 Zeichen haben.',
  errorPrivacyRequired: 'Bitte die Datenschutzerklarung akzeptieren.',
  successRegistered: 'Konto erstellt! Du kannst dich jetzt anmelden.',
  notLoggedIn: 'Du bist nicht angemeldet.',
  goToLogin: 'Zum Login',
}

const en: AuthStrings = {
  loginTitle: 'Sign In',
  loginSubtitle: 'Welcome back to Straight Autos.',
  emailLabel: 'Email',
  passwordLabel: 'Password',
  loginButton: 'Sign In',
  loggingIn: 'Signing in...',
  noAccount: 'No account yet?',
  registerLink: 'Register',
  registerTitle: 'Create Account',
  registerSubtitle: 'Join the Straight Family.',
  nameLabel: 'Name (optional)',
  namePlaceholder: 'Your name or nickname',
  passwordMinHint: 'At least 8 characters',
  privacyLabel: 'I have read the',
  privacyLink: 'Privacy Policy',
  registerButton: 'Create Account',
  registering: 'Creating account...',
  hasAccount: 'Already registered?',
  loginLink: 'Sign In',
  accountTitle: 'My Account',
  profileSection: 'Profile',
  ordersSection: 'My Orders',
  ordersEmpty: 'No orders yet.',
  founderSection: 'Founder Status',
  founderEmpty: 'No founder status active.',
  vouchersSection: 'Vouchers',
  vouchersEmpty: 'No vouchers available.',
  wishlistSection: 'Wishlist',
  wishlistEmpty: 'Your wishlist is empty.',
  logoutButton: 'Sign Out',
  errorInvalidCredentials: 'Email or password incorrect.',
  errorLocked: 'Account temporarily locked. Please wait 15 minutes.',
  errorSetupRequired: 'Registration is being set up. Please check back soon.',
  errorEmailExists: 'This email is already registered.',
  errorServer: 'Server error. Please try again.',
  errorEmailInvalid: 'Please enter a valid email address.',
  errorPasswordTooShort: 'Password must be at least 8 characters.',
  errorPrivacyRequired: 'Please accept the privacy policy.',
  successRegistered: 'Account created! You can now sign in.',
  notLoggedIn: 'You are not signed in.',
  goToLogin: 'Go to Login',
}

const es: AuthStrings = {
  loginTitle: 'Iniciar sesion',
  loginSubtitle: 'Bienvenido de nuevo a Straight Autos.',
  emailLabel: 'Correo electronico',
  passwordLabel: 'Contrasena',
  loginButton: 'Iniciar sesion',
  loggingIn: 'Iniciando sesion...',
  noAccount: 'No tienes cuenta?',
  registerLink: 'Registrarse',
  registerTitle: 'Crear cuenta',
  registerSubtitle: 'Unete a la Straight Family.',
  nameLabel: 'Nombre (opcional)',
  namePlaceholder: 'Tu nombre o apodo',
  passwordMinHint: 'Minimo 8 caracteres',
  privacyLabel: 'He leido la',
  privacyLink: 'Politica de privacidad',
  registerButton: 'Crear cuenta',
  registering: 'Creando cuenta...',
  hasAccount: 'Ya registrado?',
  loginLink: 'Iniciar sesion',
  accountTitle: 'Mi cuenta',
  profileSection: 'Perfil',
  ordersSection: 'Mis pedidos',
  ordersEmpty: 'Sin pedidos aun.',
  founderSection: 'Estado Founder',
  founderEmpty: 'Sin estado founder activo.',
  vouchersSection: 'Cupones',
  vouchersEmpty: 'Sin cupones disponibles.',
  wishlistSection: 'Lista de deseos',
  wishlistEmpty: 'Tu lista de deseos esta vacia.',
  logoutButton: 'Cerrar sesion',
  errorInvalidCredentials: 'Correo o contrasena incorrectos.',
  errorLocked: 'Cuenta bloqueada temporalmente. Espera 15 minutos.',
  errorSetupRequired: 'El registro esta siendo configurado. Vuelve pronto.',
  errorEmailExists: 'Este correo ya esta registrado.',
  errorServer: 'Error del servidor. Intenta de nuevo.',
  errorEmailInvalid: 'Introduce un correo valido.',
  errorPasswordTooShort: 'La contrasena debe tener al menos 8 caracteres.',
  errorPrivacyRequired: 'Por favor acepta la politica de privacidad.',
  successRegistered: 'Cuenta creada. Ya puedes iniciar sesion.',
  notLoggedIn: 'No has iniciado sesion.',
  goToLogin: 'Ir al inicio de sesion',
}

const fr: AuthStrings = {
  loginTitle: 'Se connecter',
  loginSubtitle: 'Bienvenue sur Straight Autos.',
  emailLabel: 'E-mail',
  passwordLabel: 'Mot de passe',
  loginButton: 'Se connecter',
  loggingIn: 'Connexion en cours...',
  noAccount: 'Pas encore de compte?',
  registerLink: "S'inscrire",
  registerTitle: 'Creer un compte',
  registerSubtitle: 'Rejoins la Straight Family.',
  nameLabel: 'Nom (optionnel)',
  namePlaceholder: 'Ton nom ou pseudo',
  passwordMinHint: 'Au moins 8 caracteres',
  privacyLabel: "J'ai lu la",
  privacyLink: 'Politique de confidentialite',
  registerButton: 'Creer un compte',
  registering: 'Creation en cours...',
  hasAccount: 'Deja inscrit?',
  loginLink: 'Se connecter',
  accountTitle: 'Mon compte',
  profileSection: 'Profil',
  ordersSection: 'Mes commandes',
  ordersEmpty: 'Aucune commande pour le moment.',
  founderSection: 'Statut Fondateur',
  founderEmpty: 'Aucun statut fondateur actif.',
  vouchersSection: 'Bons de reduction',
  vouchersEmpty: 'Aucun bon disponible.',
  wishlistSection: 'Liste de souhaits',
  wishlistEmpty: 'Ta liste de souhaits est vide.',
  logoutButton: 'Se deconnecter',
  errorInvalidCredentials: 'E-mail ou mot de passe incorrect.',
  errorLocked: 'Compte temporairement bloque. Attends 15 minutes.',
  errorSetupRequired: "L'inscription est en cours de configuration. Reviens bientot.",
  errorEmailExists: 'Cet e-mail est deja enregistre.',
  errorServer: 'Erreur serveur. Reessaie.',
  errorEmailInvalid: 'Saisis un e-mail valide.',
  errorPasswordTooShort: 'Le mot de passe doit avoir au moins 8 caracteres.',
  errorPrivacyRequired: 'Veuillez accepter la politique de confidentialite.',
  successRegistered: 'Compte cree. Tu peux te connecter maintenant.',
  notLoggedIn: 'Tu es deconnecte.',
  goToLogin: 'Aller a la connexion',
}

const ru: AuthStrings = {
  loginTitle: 'Войти',
  loginSubtitle: 'Добро пожаловать в Straight Autos.',
  emailLabel: 'E-mail',
  passwordLabel: 'Пароль',
  loginButton: 'Войти',
  loggingIn: 'Вход...',
  noAccount: 'Нет аккаунта?',
  registerLink: 'Зарегистрироваться',
  registerTitle: 'Создать аккаунт',
  registerSubtitle: 'Присоединяйся к Straight Family.',
  nameLabel: 'Имя (необязательно)',
  namePlaceholder: 'Твое имя или ник',
  passwordMinHint: 'Минимум 8 символов',
  privacyLabel: 'Я прочитал(а)',
  privacyLink: 'Политику конфиденциальности',
  registerButton: 'Создать аккаунт',
  registering: 'Создание...',
  hasAccount: 'Уже есть аккаунт?',
  loginLink: 'Войти',
  accountTitle: 'Мой аккаунт',
  profileSection: 'Профиль',
  ordersSection: 'Мои заказы',
  ordersEmpty: 'Заказов пока нет.',
  founderSection: 'Статус Основателя',
  founderEmpty: 'Статус основателя не активен.',
  vouchersSection: 'Купоны',
  vouchersEmpty: 'Купонов нет.',
  wishlistSection: 'Список желаний',
  wishlistEmpty: 'Список желаний пуст.',
  logoutButton: 'Выйти',
  errorInvalidCredentials: 'Неверный e-mail или пароль.',
  errorLocked: 'Аккаунт временно заблокирован. Подождите 15 минут.',
  errorSetupRequired: 'Регистрация настраивается. Вернитесь позже.',
  errorEmailExists: 'Этот e-mail уже зарегистрирован.',
  errorServer: 'Ошибка сервера. Попробуй еще раз.',
  errorEmailInvalid: 'Введите корректный e-mail.',
  errorPasswordTooShort: 'Пароль должен содержать минимум 8 символов.',
  errorPrivacyRequired: 'Пожалуйста, примите политику конфиденциальности.',
  successRegistered: 'Аккаунт создан! Теперь можно войти.',
  notLoggedIn: 'Вы не вошли в систему.',
  goToLogin: 'Войти',
}

export const authI18n: Record<Locale, AuthStrings> = { de, en, es, fr, ru }

export function getAuthLocale(pathname: string): Locale {
  if (pathname.startsWith('/en/') || pathname === '/en') return 'en'
  if (pathname.startsWith('/es/') || pathname === '/es') return 'es'
  if (pathname.startsWith('/fr/') || pathname === '/fr') return 'fr'
  if (pathname.startsWith('/ru/') || pathname === '/ru') return 'ru'
  return 'de'
}

export function getPrivacyPath(locale: Locale): string {
  if (locale === 'de') return '/datenschutz'
  return `/${locale}/datenschutz`
}

export function getLoginPath(locale: Locale): string {
  if (locale === 'de') return '/login'
  return `/${locale}/login`
}

export function getRegisterPath(locale: Locale): string {
  if (locale === 'de') return '/register'
  return `/${locale}/register`
}

export function getKontoPath(locale: Locale): string {
  if (locale === 'de') return '/konto'
  return `/${locale}/konto`
}
