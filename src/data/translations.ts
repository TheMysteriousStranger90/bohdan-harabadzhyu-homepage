export type Language = 'en' | 'ru';

const translations = {
  en: {
    heroSubtitle: 'Full-Stack .NET Developer',
    // Accessible names. A label for a control with visible text starts with that text
    // (WCAG 2.5.3 "label in name"): the language button shows "RU".
    ui: {
      switchLanguage: 'RU — switch to Russian',
      toggleTheme: 'Toggle theme',
      articlesMenu: 'Articles',
      youtube: 'YouTube channel',
      contacts: 'Contact information',
      profilePhotoLink: 'Bohdan Harabadzhyu — poems and music',
    },
    reachMe: 'How to reach me ...',
    factsAboutMe: '...a few facts about me...',
    quickFacts: {
      title: 'IN BRIEF',
      experience: { label: 'EXPERIENCE', values: ['3+ years'] },
      employment: { label: 'EMPLOYMENT', values: ['Full-time', 'Part-time', 'Project-based'] },
      format: { label: 'WORK FORMAT', values: ['Remote'] },
      languages: {
        label: 'LANGUAGES',
        values: ['Russian — native', 'English — B1/B2', 'Italian — A1/A2'],
      },
    },
    footerRights: 'All rights reserved.',
    notFound: {
      title: 'Page not found',
      text: "This page doesn't exist or has moved.",
      home: 'Back to the home page',
    },
    infoTitles: {
      aboutMe: 'ABOUT ME',
      education: 'EDUCATION',
      skills: 'SKILLS',
      personalProjects: 'PERSONAL PROJECTS',
    },
    infoContent: {
      aboutMe: "I'm a C# / .NET developer who enjoys turning complex requirements into clean, maintainable solutions. My background spans microservices, REST APIs, web front-ends built with Angular and Blazor, and desktop apps — including several titles published in the Microsoft Store. I'm always looking for opportunities to build something meaningful.",      education: '|| First Higher Education - V.O. Sukhomlynskyi Mykolaiv National University (Ethnology. Obtained qualification: Master Degree. 2017) || Second Higher Education - Admiral Makarov National University of Shipbuilding (Computer sciences. Obtained qualification: Bachelor Degree. 2021) ||',
      skills: '|| Programming languages: C#, TypeScript, SQL || Frameworks: ASP.NET Core, Entity Framework, Blazor, Angular, Avalonia UI || Database: MSSQL ||',
    },
    arts: {
      poems: 'POEMS',
      music: 'MUSIC',
      backToMain: 'Back to main page',
      readOn: 'Read on poeziya.ru',
      listenOn: 'Listen on SoundCloud',
      playerUnavailable: 'The player could not be loaded. You can still listen on SoundCloud.',
      navLabel: 'Poems and music',
      openList: 'Open poems list',
      play: 'Play',
      pause: 'Pause',
      seek: 'Seek',
      timeOf: 'of',
    },
  },
  ru: {
    heroSubtitle: 'Full-Stack .NET Developer',
    ui: {
      switchLanguage: 'EN — переключить на английский',
      toggleTheme: 'Сменить тему',
      articlesMenu: 'Статьи',
      youtube: 'YouTube-канал',
      contacts: 'Контакты',
      profilePhotoLink: 'Bohdan Harabadzhyu — стихи и музыка',
    },
    reachMe: 'Как связаться со мной ...',
    factsAboutMe: '...несколько фактов обо мне...',
    quickFacts: {
      title: 'КОРОТКО',
      experience: { label: 'ОПЫТ', values: ['3+ года'] },
      employment: { label: 'ЗАНЯТОСТЬ', values: ['Полная', 'Частичная', 'Проектная'] },
      format: { label: 'ФОРМАТ', values: ['Удалённо'] },
      languages: {
        label: 'ЯЗЫКИ',
        values: ['Русский — родной', 'Английский — B1/B2', 'Итальянский — A1/A2'],
      },
    },
    footerRights: 'Все права защищены.',
    notFound: {
      title: 'Страница не найдена',
      text: 'Такой страницы нет или она переехала.',
      home: 'Вернуться на главную',
    },
    infoTitles: {
      aboutMe: 'ОБО МНЕ',
      education: 'ОБРАЗОВАНИЕ',
      skills: 'НАВЫКИ',
      personalProjects: 'ЛИЧНЫЕ ПРОЕКТЫ',
    },
    infoContent: {
      aboutMe: 'Я C# / .NET разработчик, которому нравится превращать сложные требования в чистые и поддерживаемые решения. Мой опыт охватывает микросервисы, REST API, веб-интерфейсы на Angular и Blazor, а также настольные приложения — включая несколько проектов, опубликованных в Microsoft Store. Я всегда ищу возможности создавать что-то значимое.',      education: '|| Первое высшее образование - Николаевский национальный университет им. В.А. Сухомлинского (Этнология. Квалификация: Магистр. 2017) || Второе высшее образование - Национальный университет кораблестроения им. адмирала Макарова (Компьютерные науки. Квалификация: Бакалавр. 2021) ||',
      skills: '|| Языки программирования: C#, TypeScript, SQL || Фреймворки: ASP.NET Core, Entity Framework, Blazor, Angular, Avalonia UI || База данных: MSSQL ||',
    },
    arts: {
      poems: 'СТИХИ',
      music: 'МУЗЫКА',
      backToMain: 'Вернуться на главную',
      readOn: 'Читать на poeziya.ru',
      listenOn: 'Слушать на SoundCloud',
      playerUnavailable: 'Не удалось загрузить плеер. Трек можно послушать на SoundCloud.',
      navLabel: 'Стихи и музыка',
      openList: 'Открыть список стихов',
      play: 'Воспроизвести',
      pause: 'Пауза',
      seek: 'Перемотка',
      timeOf: 'из',
    },
  },
} as const;

export default translations;
