// ============================================================================
// Synchro-Note Web — Dictionnaire de traductions (FR / EN)
// ============================================================================

window.TRANSLATIONS = {
  fr: {
    // ==========================================
    // GLOBAL & NAVIGATION (index.html / home_page.html)
    // ==========================================
    app_title: 'Synchro-Note',
    menu_title: 'Navigation',
    nav_home: 'Accueil',
    nav_privacy: 'Confidentialité',
    nav_terms: 'Conditions',
    nav_contact: 'Contact',

    // Boutons d'action partagés
    cta_privacy: 'Politique de confidentialité',
    cta_contact: 'Nous contacter',

    // ==========================================
    // PAGE ACCUEIL (pages/accueil.html)
    // ==========================================
    welcome_badge: 'Bienvenue sur Synchro-Note',
    welcome_title: 'Organisez vos notes, votre agenda et votre planning en toute simplicité',
    welcome_subtitle: "Retrouvez l'essentiel de votre organisation au quotidien dans une interface claire, rapide et respectueuse de vos données.",
    feat_notes_title: 'Notes & Agenda',
    feat_notes_desc: 'Gardez vos idées, tâches et rendez-vous structurés au même endroit.',
    feat_schedule_title: 'Calendrier & Planning',
    feat_schedule_desc: 'Visualisez vos journées et vos échéances sans vous perdre.',

    // ==========================================
    // PAGE CONFIDENTIALITÉ (pages/privacy.html)
    // ==========================================
    privacy_badge: 'Protection des données',
    privacy_title: 'Politique de Confidentialité — Synchro-Note',
    privacy_updated: 'Dernière mise à jour : Juin 2026',

    privacy_s1_title: '1. Respect total de votre vie privée',
    privacy_s1_body: "L'application Synchro-Note ne collecte, ne vend, ni ne partage aucune donnée personnelle. Nous n'avons aucun serveur externe : toutes vos notes restent exclusivement les vôtres.",

    privacy_s2_title: '2. Thèmes visuels et dynamiques (Fonctionnement hors ligne)',
    privacy_s2_body: "L'application intègre des thèmes visuels et des illustrations dynamiques (liés aux saisons, aux mois et aux fêtes calendaires) au niveau du calendrier. Ces éléments graphiques sont entièrement embarqués et gérés localement sur votre appareil. Ils s'activent de manière autonome sans aucune connexion à un serveur externe et ne collectent aucune information.",

    privacy_s3_title: '3. Authentification et Stockage Google Drive',
    privacy_s3_intro: 'Pour synchroniser vos notes, Synchro-Note utilise votre espace personnel Google Drive :',
    privacy_s3_item1: 'Synchro-Note accède uniquement à votre adresse e-mail afin de vous identifier.',
    privacy_s3_item2: 'Nous ne voyons et ne stockons jamais votre mot de passe Google.',
    privacy_s3_item3: "Lorsque vous choisissez de sauvegarder vos notes sur votre espace Google Drive, vos données sont protégées et chiffrées (brouillées de manière sécurisée) afin que personne d'autre que vous ne puisse y accéder.",

    privacy_s4_title: '4. Déconnexion et Gestion de vos Données',
    privacy_s4_logout_label: 'Déconnexion :',
    privacy_s4_logout_text: "Vous pouvez vous déconnecter de votre compte à tout moment depuis les paramètres de l'application.",
    privacy_s4_keep_label: 'Conservation :',
    privacy_s4_keep_text: 'Lors de la déconnexion, vos données restent stockées sur votre espace Drive. Elles ne sont pas supprimées automatiquement.',
    privacy_s4_delete_label: 'Suppression manuelle :',
    privacy_s4_delete_text: "Si vous souhaitez supprimer définitivement vos notes du cloud, vous pouvez le faire directement et à tout moment depuis les paramètres de l'application.",

    privacy_s5_title: '5. Contact',
    privacy_s5_body: 'Pour toute question concernant cette politique de confidentialité ou la gestion de vos données, vous pouvez nous joindre directement depuis la rubrique Contact.',

    // ==========================================
    // PAGE CONDITIONS D'UTILISATION (pages/terms.html)
    // ==========================================
    terms_badge: "Cadre d'utilisation",
    terms_title: "Conditions d'Utilisation — Synchro-Note",
    terms_updated: 'Dernière mise à jour : Juin 2026',

    terms_s1_title: "1. Objet de l'application",
    terms_s1_body: "Synchro-Note est une application d'organisation personnelle permettant de rédiger et gérer des notes, un agenda et un planning, avec la possibilité de synchroniser ses sauvegardes via l'espace Google Drive de l'utilisateur.",

    terms_s2_title: '2. Compte Google, sauvegardes et suppression',
    terms_s2_item1: 'L\'utilisation de la synchronisation repose sur votre propre compte Google et votre espace Google Drive personnel.',
    terms_s2_item2: "Vous restez seul responsable de vos notes, de vos sauvegardes et des actions effectuées depuis votre compte ou les paramètres de l'application.",
    terms_s2_item3: "La déconnexion n'efface pas automatiquement vos sauvegardes existantes sur Google Drive, tandis que la suppression manuelle depuis les paramètres de l'application supprime définitivement les notes synchronisées du cloud.",

    terms_s3_title: '3. Usage autorisé et fonctionnement local',
    terms_s3_body: "Vous vous engagez à utiliser Synchro-Note de manière légale et conforme à sa destination. Les thèmes visuels et illustrations saisonnières fonctionnent localement sur l'appareil sans dépendre d'un serveur externe. L'éditeur peut faire évoluer, modifier ou mettre à jour l'application et ce site vitrine à tout moment.",

    terms_s4_title: '4. Limitation de responsabilité et contact',
    terms_s4_body: "Synchro-Note est fournie « en l'état » selon la disponibilité de l'appareil, du système d'exploitation et des services tiers tels que Google Drive. Pour toute question ou demande d'assistance, rendez-vous sur la page Contact.",

    // ==========================================
    // PAGE CONTACT (pages/contact.html)
    // ==========================================
    contact_badge: 'Assistance & Échanges',
    contact_title: "Contactez l'équipe Synchro-Note",
    contact_subtitle: "Une question sur l'application, la synchronisation Google Drive ou vos données ? Écrivez-nous directement par e-mail.",
    contact_email_title: 'Adresse e-mail officielle',
    contact_email_desc: "Pour toute demande d'assistance, suggestion ou question relative à la confidentialité :",
    contact_send_btn: 'Envoyer un e-mail',
    contact_copy_btn: "Copier l'adresse",
    contact_tips_title: 'Pour une réponse plus rapide',
    contact_tip1: "Précisez l'objet de votre message (question générale, synchronisation Google Drive, bug ou suggestion).",
    contact_tip2: "Indiquez si besoin le modèle de votre appareil ou la version de l'application utilisée.",
    contact_tip3: 'Ne communiquez jamais votre mot de passe Google : nous ne vous le demanderons jamais.',
  },

  en: {
    // ==========================================
    // GLOBAL & NAVIGATION (index.html / home_page.html)
    // ==========================================
    app_title: 'Synchro-Note',
    menu_title: 'Navigation',
    nav_home: 'Home',
    nav_privacy: 'Privacy',
    nav_terms: 'Terms',
    nav_contact: 'Contact',

    // Shared action buttons
    cta_privacy: 'Privacy Policy',
    cta_contact: 'Contact Us',

    // ==========================================
    // HOME PAGE (pages/accueil.html)
    // ==========================================
    welcome_badge: 'Welcome to Synchro-Note',
    welcome_title: 'Organize your notes, agenda, and schedule with ease',
    welcome_subtitle: 'Find everything you need for your daily organization in a clean, fast interface that respects your data.',
    feat_notes_title: 'Notes & Agenda',
    feat_notes_desc: 'Keep your ideas, tasks, and appointments structured in one place.',
    feat_schedule_title: 'Calendar & Schedule',
    feat_schedule_desc: 'View your days and deadlines without losing track.',

    // ==========================================
    // PRIVACY PAGE (pages/privacy.html)
    // ==========================================
    privacy_badge: 'Data Protection',
    privacy_title: 'Privacy Policy — Synchro-Note',
    privacy_updated: 'Last updated: June 2026',

    privacy_s1_title: '1. Total Respect for Your Privacy',
    privacy_s1_body: 'The Synchro-Note app does not collect, sell, or share any personal data. We have no external servers: all your notes remain exclusively yours.',

    privacy_s2_title: '2. Dynamic Visual Themes (Offline Operation)',
    privacy_s2_body: 'The app includes dynamic visual themes and illustrations (linked to seasons, months, and calendar holidays) on the calendar. These graphic assets are fully bundled and managed locally on your device. They activate autonomously with no connection to an external server and collect no information.',

    privacy_s3_title: '3. Authentication and Google Drive Storage',
    privacy_s3_intro: 'To sync your notes, Synchro-Note uses your personal Google Drive space:',
    privacy_s3_item1: 'Synchro-Note accesses only your email address to identify you.',
    privacy_s3_item2: 'We never see or store your Google password.',
    privacy_s3_item3: 'When you choose to back up your notes to your Google Drive space, your data is protected and encrypted (securely scrambled) so that no one else can access it.',

    privacy_s4_title: '4. Sign Out and Data Management',
    privacy_s4_logout_label: 'Sign out:',
    privacy_s4_logout_text: 'You can sign out of your account at any time from the app settings.',
    privacy_s4_keep_label: 'Retention:',
    privacy_s4_keep_text: 'When you sign out, your data remains stored in your Drive space. It is not deleted automatically.',
    privacy_s4_delete_label: 'Manual deletion:',
    privacy_s4_delete_text: 'If you want to permanently delete your notes from the cloud, you can do so directly at any time from the app settings.',

    privacy_s5_title: '5. Contact',
    privacy_s5_body: 'For any questions regarding this privacy policy or how your data is handled, you can reach us directly from the Contact section.',

    // ==========================================
    // TERMS OF USE PAGE (pages/terms.html)
    // ==========================================
    terms_badge: 'Terms of Use',
    terms_title: 'Terms of Use — Synchro-Note',
    terms_updated: 'Last updated: June 2026',

    terms_s1_title: '1. Purpose of the App',
    terms_s1_body: "Synchro-Note is a personal organization app for writing and managing notes, an agenda, and a schedule, with the option to sync backups via the user's Google Drive space.",

    terms_s2_title: '2. Google Account, Backups, and Deletion',
    terms_s2_item1: 'Using synchronization relies on your own Google account and personal Google Drive space.',
    terms_s2_item2: 'You remain solely responsible for your notes, backups, and actions taken from your account or app settings.',
    terms_s2_item3: 'Signing out does not automatically delete your existing backups on Google Drive, while manually deleting from the app settings permanently removes synced notes from the cloud.',

    terms_s3_title: '3. Permitted Use and Local Operation',
    terms_s3_body: 'You agree to use Synchro-Note lawfully and in accordance with its intended purpose. Visual themes and seasonal illustrations run locally on the device without relying on an external server. The publisher may evolve, modify, or update the app and this showcase site at any time.',

    terms_s4_title: '4. Limitation of Liability and Contact',
    terms_s4_body: 'Synchro-Note is provided "as is" depending on device availability, operating system, and third-party services such as Google Drive. For any questions or support requests, visit the Contact page.',

    // ==========================================
    // CONTACT PAGE (pages/contact.html)
    // ==========================================
    contact_badge: 'Support & Feedback',
    contact_title: 'Contact the Synchro-Note Team',
    contact_subtitle: 'Have a question about the app, Google Drive sync, or your data? Write to us directly by email.',
    contact_email_title: 'Official Email Address',
    contact_email_desc: 'For any support request, suggestion, or privacy question:',
    contact_send_btn: 'Send an email',
    contact_copy_btn: 'Copy address',
    contact_tips_title: 'For a Faster Reply',
    contact_tip1: 'Specify the subject of your message (general question, Google Drive sync, bug, or suggestion).',
    contact_tip2: 'Include your device model or app version if helpful.',
    contact_tip3: 'Never share your Google password: we will never ask for it.',
  },
};