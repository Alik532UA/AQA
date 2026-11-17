# QA Interview & Senior Consultant Presentation — Markdown Slides

Колекція всіх матеріалів та слайдів у форматі Markdown, структурована за категоріями у точному порядку сайту.

---

## Зміст

### Manual QA (Теорія тестування)

1. [Основи тестування](./01_manual_qa/01_Основи_тестування.md) — *Що таке тестування, STLC, Тест-план, Тест-дизайн*
2. [Test Types](./01_manual_qa/02_Test_Types.md) — *Типи (види) тестування*
3. [Верифікація / Валідація](./01_manual_qa/03_Верифікація_Валідація.md) — *Техніки тест-дизайну, Severity vs Priority*
4. [Test Case | Документація](./01_manual_qa/04_Test_Case_Документація.md) — *Check list, Bug / Error / Failure, Bug Report*
5. [Рівні тестування](./01_manual_qa/05_Рівні_тестування.md) — *Levels of testing*

### Automation QA (.NET / C#)

1. [Skills Cheatsheet](./02_automation_qa/01_Skills_Cheatsheet.md) — *Шпаргалка вмінь та стеку (Alik Zapolnov)*
2. [CI/CD Practices](./02_automation_qa/02_CICD_Practices.md) — *Неперервна інтеграція та доставка (.NET)*
3. [Design Principles & Approaches](./02_automation_qa/03_Design_Principles_and_Approaches.md) — *Принципи та підходи до проектування*
4. [Platform Specific Test Automation](./02_automation_qa/04_Platform_Specific_Test_Automation.md) — *Автоматизація для конкретної платформи (.NET)*
5. [Refactoring](./02_automation_qa/05_Refactoring.md) — *Рефакторинг тестового коду*
6. [Test Automation Framework](./02_automation_qa/06_Test_Automation_Framework.md) — *Фреймворк для автоматизації тестування*
7. [Test Automation Infrastructure](./02_automation_qa/07_Test_Automation_Infrastructure.md) — *Інфраструктура для автоматизації тестування*
8. [Test Automation Patterns](./02_automation_qa/08_Test_Automation_Patterns.md) — *Шаблони для автоматизації тестування*
9. [Version Control Systems](./02_automation_qa/09_Version_Control_Systems.md) — *Системи контролю версій (Git)*
10. [Data Storages](./02_automation_qa/10_Data_Storages.md) — *Сховища даних та TDM*
11. [SQL](./02_automation_qa/11_SQL.md) — *Найчастіше використовувані команди SQL*
12. [SOLID](./02_automation_qa/12_SOLID.md) — *5 принципів ООП у C# / .NET*

### Senior AQA Consultant (Desktop / Electron / Windows)

1. [Consulting Strategy & PoC](./03_senior_consultant/01_Consulting_Strategy_and_PoC.md) — *План 4-тижневого консалтингу: від аудиту до фундаменту*
2. [Electron vs Native Windows](./03_senior_consultant/02_Electron_vs_Native_Windows.md) — *Демаркація меж Playwright vs нативні Windows інструменти*
3. [Minimal Toolset Architecture](./03_senior_consultant/03_Minimal_Toolset_Architecture.md) — *Мінімальний набір інструментів: Playwright TS + C#/.NET FlaUI*
4. [Visual Regression & OCR](./03_senior_consultant/04_Visual_Regression_and_OCR.md) — *Тестування скріншотами, OCR та комп'ютерний зір*
5. [Upgrades, Installers & Services](./03_senior_consultant/05_Upgrades_Installers_and_Services.md) — *Тестування інсталяторів (MSI/NSIS/Squirrel), апдейтів та фонових служб*
6. [Multi-Monitor & DPI Matrix](./03_senior_consultant/06_Multi-Monitor_and_DPI_Matrix.md) — *Тестова матриця: Windows 10/11, Per-Monitor DPI та дисплеї*
7. [CI/CD on Windows Runners](./03_senior_consultant/07_CICD_on_Windows_Runners.md) — *Вирішення проблеми Session 0, запуск тестів, фікстури та логи*
8. [Architecture & Handover](./03_senior_consultant/08_Architecture_and_Handover.md) — *Структура репозиторію, ADR (Architecture Decision Records) та передача*
9. [Senior Consultant Interview Q&A](./03_senior_consultant/09_Senior_Consultant_Interview_QandA.md) — *Топ-питань на співбесіді для Senior Desktop AQA Consultant*

### Middle Manual QA Engineer (Flutter / Mobile — Nayax)

1. [Nayax Domain & Vending CRM](./04_flutter_nayax_qa/01_Nayax_Domain_and_Vending_CRM.md) — *Бізнес-домен Nayax, телеметрія вендингу та CRM флоу*
2. [Flutter Architecture & QA Specifics](./04_flutter_nayax_qa/02_Flutter_Architecture_and_QA_Specifics.md) — *Особливості тестування Flutter: Dart VM, Impeller, Platform Channels*
3. [Android Testing & Studio Toolset](./04_flutter_nayax_qa/03_Android_Testing_and_Studio_Toolset.md) — *Android Studio, Logcat, ADB команди та емулятори*
4. [iOS Testing & Xcode Toolset](./04_flutter_nayax_qa/04_iOS_Testing_and_Xcode_Toolset.md) — *Xcode Console, Devices & Simulators, TestFlight, Crash Logs*
5. [Client-Server, Postman & Sniffing](./04_flutter_nayax_qa/05_Client-Server_Postman_and_Sniffing.md) — *REST API, Swagger, Postman, Charles Proxy, SSL Pinning*
6. [Mobile Test Design & Matrix](./04_flutter_nayax_qa/06_Mobile_Test_Design_and_Matrix.md) — *Тестова матриця девайсів, специфічні мобільні чек-листи*
7. [QA Process: Jira, Xray & Git](./04_flutter_nayax_qa/07_QA_Process_Jira_Xray_and_Git.md) — *Управління тестуванням в Xray, JQL фільтри та Git для QA*
8. [Performance Testing & Profiling](./04_flutter_nayax_qa/08_Performance_Testing_and_Profiling.md) — *Клієнтський перформанс Flutter додатку та API бенчмарки*
9. [Nayax Middle QA Interview Q&A](./04_flutter_nayax_qa/09_Nayax_Middle_QA_Interview_QandA.md) — *Топ технічних та поведінкових запитань з відповідями*

### C# Core & Advanced (.NET / OOP / LINQ / Async)

1. [Типи даних & Базовий синтаксис](./05_csharp_core/01_Типи_даних_and_Базовий_синтаксис.md) — *CTS типи, розрядність, арифметичні оператори, ++i vs i++, логічні оператори & vs &&*
2. [Керування потоком, цикли & Масиви](./05_csharp_core/02_Керування_потоком_цикли_and_Масиви.md) — *if-else, тернарний оператор, switch expressions, цикли, масиви, індекси ^ та діапазони ..*
3. [Методи, параметри & Рекурсія](./05_csharp_core/03_Методи_параметри_and_Рекурсія.md) — *Сигнатура, overloading, ref, out, in, params, optional/named args, рекурсія*
4. [Система типів: Value vs Reference & Null](./05_csharp_core/04_Система_типів_Value_vs_Reference_and_Null.md) — *Stack vs Heap, Nullable, ??, ??=, ?., implicit/explicit casting, checked/unchecked*
5. [4 Принципи ООП (Фундамент)](./05_csharp_core/05_4_Принципи_ООП_(Фундамент).md) — *Інкапсуляція, Абстракція, Наслідування, Поліморфізм (Static vs Dynamic) та POM*
6. [ООП: Класи, Конструктори & Властивості](./05_csharp_core/06_ООП_Класи_Конструктори_and_Властивості.md) — *Модифікатори доступу, інкапсуляція, конструктори, this, auto-properties, init, record*
7. [static, const vs readonly, Extension & Partial](./05_csharp_core/07_static_const_vs_readonly_Extension_and_Partial.md) — *Статичні члени та класи, const vs readonly, методи розширення, partial класи*
8. [Наслідування, Поліморфізм, Abstract & Interfaces](./05_csharp_core/08_Наслідування_Поліморфізм_Abstract_and_Interfaces.md) — *: base, virtual, override, new, abstract class vs interface, явна та дефолтна реалізація*
9. [Пам'ять CLR, Garbage Collector & Рівність](./05_csharp_core/09_Пам'ять_CLR_Garbage_Collector_and_Рівність.md) — *Покоління GC (0, 1, 2, LOH), Mark-Sweep-Compact, IDisposable vs Finalizer, == vs Equals & GetHashCode*
10. [Generics, Делегати, Події & Лямбди](./05_csharp_core/10_Generics_Делегати_Події_and_Лямбди.md) — *Generic constraints (where), delegate, Action, Func, Predicate, event, лямбди =>*
11. [Колекції, Обробка винятків & LINQ](./05_csharp_core/11_Колекції_Обробка_винятків_and_LINQ.md) — *List, Dictionary, HashSet, yield return, try-catch-finally when, First vs Single, Left Join*
12. [Асинхронність, Ресурси & Reflection для AQA](./05_csharp_core/12_Асинхронність_Ресурси_and_Reflection_для_AQA.md) — *async/await, Task, IDisposable, using, HttpClient, JSON, Reflection та атрибути NUnit/xUnit, DI Lifetimes*

