/**
 * Glossary of Technical Terms, Frameworks & Concepts
 * Централізований словник технічних термінів для тултипів у дашборді AQA.
 */

export interface GlossaryTerm {
	id: string;
	name: string;
	category:
		| 'Automation Framework'
		| 'Programming Language'
		| 'Mobile & Web Tech'
		| 'AI & Agentic Tools'
		| 'Database & BaaS'
		| 'CI/CD & DevOps'
		| 'Management & Project Tools'
		| 'QA Architecture & Defect';
	whatIsIt: string;
	howItWorks: string;
	badgeColor?: string;
}

export const glossaryData: Record<string, GlossaryTerm> = {
	// ==========================================
	// 1. AUTOMATION FRAMEWORKS
	// ==========================================
	selenium: {
		id: 'selenium',
		name: 'Selenium WebDriver',
		category: 'Automation Framework',
		whatIsIt:
			'Міжнародний стандарт (W3C Recommendation) для автоматизації взаємодії з веб-браузерами (Chrome, Firefox, Safari, Edge).',
		howItWorks:
			'Клієнтська бібліотека (на C#, Java, Python) формує HTTP REST-запити за протоколом W3C WebDriver до виконуваного файлу драйвера (chromedriver, geckodriver), який безпосередньо керує нативним рушієм браузера.'
	},
	playwright: {
		id: 'playwright',
		name: 'Playwright',
		category: 'Automation Framework',
		whatIsIt:
			'Сучасний E2E тестовий фреймворк від Microsoft для швидкої, стабільної та кросбраузерної автоматизації вебдодатків.',
		howItWorks:
			'Підключається напряму до рушіїв браузерів (Chromium, WebKit, Firefox) через єдине WebSocket-зʼєднання (Chrome DevTools Protocol). Має автоматичне очікування (auto-waiting), ізоляцію браузерних контекстів (BrowserContext) та вбудоване трасування тестів.'
	},
	winappdriver: {
		id: 'winappdriver',
		name: 'WinAppDriver (Windows Application Driver)',
		category: 'Automation Framework',
		whatIsIt:
			'Офіційний сервіс від Microsoft для автоматизації нативних десктопних застосунків Windows (WPF, WinForms, Win32, UWP).',
		howItWorks:
			'Реалізує протокол WebDriver, транслюючи тестові команди (click, sendKeys, findElement) у нативні виклики Windows UI Automation (UIA) API. Дозволяє шукати елементи за AutomationId, Name, ClassName або XPath.'
	},
	appium: {
		id: 'appium',
		name: 'Appium (Server & Inspector)',
		category: 'Automation Framework',
		whatIsIt:
			'Відкритий кросплатформовий стандарт для автоматизації мобільних додатків на Android та iOS без необхідності модифікувати код додатка.',
		howItWorks:
			'Працює як проксі-сервер: отримує Selenium WebDriver команди від тесту і транслює їх у нативні тестові рушії вендорів — Google UIAutomator2 для Android та Apple XCUITest для iOS.'
	},

	// ==========================================
	// 2. LANGUAGES & RUNTIMES
	// ==========================================
	csharp: {
		id: 'csharp',
		name: 'C# / .NET',
		category: 'Programming Language',
		whatIsIt:
			'Сучасна суворо типізована обʼєктно-орієнтована мова програмування загального призначення, розроблена Microsoft.',
		howItWorks:
			'Код компілюється в проміжний байт-код Common Intermediate Language (CIL/MSIL), який виконується віртуальною машиною Common Language Runtime (CLR) з JIT-компіляцією та автоматичним збиранням сміття (Garbage Collector).'
	},
	java: {
		id: 'java',
		name: 'Java',
		category: 'Programming Language',
		whatIsIt:
			'Класична обʼєктно-орієнтована мова програмування, де-факто промисловий стандарт мобільної автоматизації (Appium/Android).',
		howItWorks:
			'Компілюється у платформно-незалежний байт-код (.class), який виконується віртуальною машиною Java Virtual Machine (JVM) за принципом "Write Once, Run Anywhere".'
	},
	typescript: {
		id: 'typescript',
		name: 'TypeScript',
		category: 'Programming Language',
		whatIsIt:
			'Сувора типізована надбудова над JavaScript від Microsoft, що додає статичну типізацію та інтерфейси.',
		howItWorks:
			'Під час розробки забезпечує компіляторну перевірку типів (type checking) та автодоповнення, після чого транспілюється в чистий ванільний JavaScript, зрозумілий будь-якому рушію браузера чи Node.js.'
	},
	c_lang: {
		id: 'c_lang',
		name: 'Мова C (Embedded / System)',
		category: 'Programming Language',
		whatIsIt:
			'Фундаментальна низькорівнева мова програмування з прямим доступом до оперативної памʼяті та регістрів апаратного забезпечення.',
		howItWorks:
			'Компілюється безпосередньо в машинний код під конкретну архітектуру мікропроцесора (ARM, x86). Використовується для розробки прошивок, драйверів і вбудованих систем (embedded hardware).'
	},
	vbscript: {
		id: 'vbscript',
		name: 'VBScript',
		category: 'Programming Language',
		whatIsIt:
			'Скриптова мова програмування на базі Visual Basic, що історично використовувалася для автоматизації в ОС Windows та HP QTP/UFT.',
		howItWorks:
			'Інтерпретується системним компонентом Windows Script Host (WSH) або рушієм Internet Explorer з прямим зверненням до COM/ActiveX обʼєктів операційної системи.'
	},
	godot_gdscript: {
		id: 'godot_gdscript',
		name: 'Godot (GDScript)',
		category: 'Programming Language',
		whatIsIt:
			'Високопродуктивна високорівнева динамічна мова зі синтаксисом, схожим на Python, оптимізована для рушія Godot.',
		howItWorks:
			'Тісно інтегрована в C++ ядро рушія Godot: працює з деревом вузлів (SceneTree & Nodes), сигналами (Signals) та математикою векторів з мінімальним оверхедом памʼяті.'
	},
	svelte: {
		id: 'svelte',
		name: 'Svelte 5 & SvelteKit',
		category: 'Mobile & Web Tech',
		whatIsIt:
			'Інноваційний реактивний компонентний веб-фреймворк, що працює як компілятор без використання Virtual DOM.',
		howItWorks:
			'На етапі збірки трансформує декларативний код у крихітні ультрашвидкі JS-інструкції, які точково оновлюють реальний DOM через механізм рун ($state, $derived, $effect) без посередників.'
	},

	// ==========================================
	// 3. MOBILE & WEB TECH
	// ==========================================
	flutter: {
		id: 'flutter',
		name: 'Flutter (Dart)',
		category: 'Mobile & Web Tech',
		whatIsIt:
			'Кросплатформовий UI-фреймворк від Google для створення скомпільованих мобільних додатків (iOS, Android), вебу та десктопу.',
		howItWorks:
			'Не використовує нативні системні UI-віджети ОС. Замість цього рушій (Impeller/Skia) малює кожен піксель самостійно на Canvas, а взаємодія з нативним API пристрою відбувається через асинхронні Platform Channels.'
	},

	// ==========================================
	// 4. CLOUD, DATABASE & CI/CD
	// ==========================================
	firebase: {
		id: 'firebase',
		name: 'Firebase / Firestore',
		category: 'Database & BaaS',
		whatIsIt:
			'Хмарна BaaS (Backend-as-a-Service) екосистема від Google для швидкої розробки мобільних та вебдодатків.',
		howItWorks:
			'Надає NoSQL документоорієнтовану базу Cloud Firestore з автоматичною синхронізацією в реальному часі через WebSocket, аутентифікацію користувачів, хостинг та хмарні функції (Cloud Functions).'
	},
	postgresql: {
		id: 'postgresql',
		name: 'PostgreSQL',
		category: 'Database & BaaS',
		whatIsIt:
			'Найпотужніша реляційна система управління базами даних (RDBMS) корпоративного рівня з відкритим кодом.',
		howItWorks:
			'Повністю відповідає стандартам ACID-транзакцій, підтримує паралельні складні SQL-запити, індекси B-Tree/GIN/GiST, партиціювання таблиць та нативне зберігання/пошук по JSONB документах.'
	},
	hasura: {
		id: 'hasura',
		name: 'Hasura (GraphQL Engine)',
		category: 'Database & BaaS',
		whatIsIt:
			'Високопродуктивний сервер, що миттєво генерує масштабований GraphQL та REST API поверх баз даних PostgreSQL.',
		howItWorks:
			'Аналізує схему БД і компілює вхідні клієнтські GraphQL-запити напряму в єдиний високоефективний SQL-запит (без проблеми N+1), забезпечуючи контроль доступу на рівні рядків (Role-Based Access Control).'
	},
	codemagic: {
		id: 'codemagic',
		name: 'Codemagic CI/CD',
		category: 'CI/CD & DevOps',
		whatIsIt:
			'Спеціалізована хмарна платформа неперервної інтеграції та доставки (CI/CD), оптимізована для мобільних додатків (Flutter, iOS, Android).',
		howItWorks:
			'Запускає пайплайни у виділених віртуальних машинах macOS/Linux: підтягує код із Git, запускає юніт/інтеграційні автотести, автоматично підписує білд сертифікатами (Provisioning Profiles / Keystore) та пушить реліз у Google Play Console і Apple TestFlight.'
	},

	// ==========================================
	// 5. AI ENGINEERING & AGENTIC TOOLS
	// ==========================================
	claude_code: {
		id: 'claude_code',
		name: 'Claude Code (CLI Agent)',
		category: 'AI & Agentic Tools',
		whatIsIt:
			'Автономний агентний інструмент командного рядка (CLI) від компанії Anthropic для взаємодії з кодовою базою.',
		howItWorks:
			'Агент самостійно досліджує архітектуру проєкту, знаходить файли, читає та редагує код за допомогою LLM (Claude 3.7 Sonnet), запускає термінальні команди, тести та git-операції в інтерактивному циклі.'
	},
	antigravity: {
		id: 'antigravity',
		name: 'Google Antigravity (IDE / CLI)',
		category: 'AI & Agentic Tools',
		whatIsIt:
			'Передова агентна система розробки від Google DeepMind з підтримкою мультиагентних оркестрацій та глибокої інтеграції в робоче оточення.',
		howItWorks:
			'Оркеструє автономних агентів для паралельного виконання досліджень, кодогенерації, аналізу дефектів та запуску фонових воркфлоу з фіксацією артефактів.'
	},
	gemini_cli: {
		id: 'gemini_cli',
		name: 'Gemini CLI & Studio',
		category: 'AI & Agentic Tools',
		whatIsIt:
			'Набір розробницьких інструментів від Google для використання моделей Gemini безпосередньо в терміналі та скриптах.',
		howItWorks:
			'Забезпечує роботу з надвеликими контекстними вікнами (до 2 млн токенів), дозволяючи аналізувати цілі репозиторії, логи автотестів та дампи памʼяті в один запит.'
	},
	cursor_ide: {
		id: 'cursor_ide',
		name: 'Cursor IDE',
		category: 'AI & Agentic Tools',
		whatIsIt:
			'AI-first інтегроване середовище розробки на базі кодової бази VS Code з глибокою інтеграцією контексту всього проєкту.',
		howItWorks:
			'Індексує репозиторій за допомогою векторних ембедингів, дозволяючи виконувати Composer-правки у багатьох файлах одночасно та передбачати наступні редагування (Cursor Tab).'
	},
	groq_whisper: {
		id: 'groq_whisper',
		name: 'Groq Whisper STT',
		category: 'AI & Agentic Tools',
		whatIsIt:
			'Надшвидкий сервіс транскрипції мови в текст (Speech-to-Text) на базі моделі OpenAI Whisper, розгорнутий на інфраструктурі Groq.',
		howItWorks:
			'Працює на унікальних процесорах LPU (Language Processing Unit) від Groq, досягаючи швидкості генерації в сотні токенів за секунду і затримки всього в десятки мілісекунд, що дозволяє будувати діалоги з AI в реальному часі.'
	},
	edge_tts: {
		id: 'edge_tts',
		name: 'Edge TTS (Neural Voice)',
		category: 'AI & Agentic Tools',
		whatIsIt:
			'Технологія високоякісного синтезу мовлення (Text-to-Speech) від Microsoft на базі нейронних мереж.',
		howItWorks:
			'Перетворює текст на аудіопотік через хмарний протокол WebSocket, генеруючи природні інтонації та вимову на десятках мов із мінімальним споживанням обчислювальних ресурсів клієнта.'
	},
	fsm_agents: {
		id: 'fsm_agents',
		name: 'FSM (Finite State Machine / Скінченний автомат)',
		category: 'AI & Agentic Tools',
		whatIsIt:
			'Математична та архітектурна модель поведінки автономних агентів або ігрових персонажів (NPC).',
		howItWorks:
			'Система перебуває строго в одному стані з фіксованого набору (наприклад: Пошук ресурсів, Робота, Діалог, Сон) і переходить у новий стан лише за настання визначених умов або тригерів (подій).'
	},

	// ==========================================
	// 6. MANAGEMENT, RETAIL & TOOLS
	// ==========================================
	sap_hybris: {
		id: 'sap_hybris',
		name: 'SAP Hybris (SAP Commerce Cloud)',
		category: 'Management & Project Tools',
		whatIsIt:
			'Провідна корпоративна омніканальна платформа електронної комерції (B2B та B2C) для масштабованого бізнесу.',
		howItWorks:
			'Обʼєднує управління каталогами товарів (PIM), замовленнями (OMS), користувацькими акаунтами, ціноутворенням та бек-офісними інструментами в єдину модульну Java-орієнтовану екосистему.'
	},
	targetprocess: {
		id: 'targetprocess',
		name: 'Targetprocess',
		category: 'Management & Project Tools',
		whatIsIt:
			'Корпоративна система візуального управління проєктами, адаптована під гнучкі методології (Agile, Scrum, Kanban, SAFe).',
		howItWorks:
			'Візуалізує багаторівневі звʼязки між бізнес-епіками, призначеними фічами, багами та тест-кейсами через кастомні інтерактивні дошки та звіти.'
	},
	postman_insomnia: {
		id: 'postman_insomnia',
		name: 'Postman & Insomnia',
		category: 'Management & Project Tools',
		whatIsIt:
			'Галузеві інструменти для ручного та автоматизованого тестування REST, GraphQL та gRPC API.',
		howItWorks:
			'Дозволяють створювати колекції HTTP-запитів, конфігурувати змінні середовища (Environments), налаштовувати ланцюжки авторизації (OAuth2, Bearer) та автоматизувати асерти за допомогою вбудованих JS-скриптів перевірки відповідей.'
	},

	// ==========================================
	// 7. QA ARCHITECTURE & DEFECTS
	// ==========================================
	race_conditions: {
		id: 'race_conditions',
		name: 'Race Condition (Стан гонитви)',
		category: 'QA Architecture & Defect',
		whatIsIt:
			'Складний недетермінований дефект багатопотокового або асинхронного ПЗ, що виникає при одночасному доступі до спільного ресурсу.',
		howItWorks:
			'Помилка проявляється, коли кінцевий результат операції залежить від непередбачуваного порядку або таймінгу виконання потоків процесора (Thread A vs Thread B) без належного блокування (lock / mutex / monitor).'
	},
	memory_leaks: {
		id: 'memory_leaks',
		name: 'Memory Leak (Витік памʼяті)',
		category: 'QA Architecture & Defect',
		whatIsIt:
			'Дефект, за якого додаток виділяє оперативну памʼять під обʼєкти, але не звільняє її після завершення їхнього використання.',
		howItWorks:
			'У керованих середовищах (.NET CLR, JVM) обʼєкти залишаються недосяжними для збирача сміття (GC) через незакриті event subscriptions, статичні посилання або невивільнені дескриптори ресурсів (невиклик IDisposable.Dispose), що з часом призводить до OutOfMemoryException.'
	},
	flaky_tests: {
		id: 'flaky_tests',
		name: 'Flaky Tests (Нестабільні тести)',
		category: 'QA Architecture & Defect',
		whatIsIt:
			'Автотести, які за однакового коду та однакового тестового середовища періодично падають і періодично проходять без видимих причин.',
		howItWorks:
			'Основні причини: жорсткі тайм-аути (Thread.Sleep замість Explicit Wait), асинхронні затримки рендерингу UI, стан попередніх тестів у БД (відсутність ізоляції) або збої мережі.'
	},
	greenfield: {
		id: 'greenfield',
		name: 'Greenfield-проєкт (QA з нуля)',
		category: 'QA Architecture & Defect',
		whatIsIt:
			'Розробка або побудова інфраструктури якості "з чистого аркуша", без обмежень успадкованим кодом чи застарілими процесами.',
		howItWorks:
			'Інженер самостійно обирає технологічний стек, архітектуру тестового фреймворку (Page Object, Screenplay, Fixtures), налаштовує підключення до CI/CD пайплайнів та формує регламент тестової документації.'
	}
};
