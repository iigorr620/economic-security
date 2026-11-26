// =========================================================
// Інтерактивна аналітика економічної безпеки Словенії
// Автор: Васильєв Ігор Андрійович (2026)
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  // Мобільне меню навігації
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Якщо ми на сторінці country.html — ініціалізуємо інтерактивні блоки
  const tabsContainer = document.getElementById('componentTabs');
  const panelContainer = document.getElementById('componentPanel');
  const matrixBody = document.getElementById('summaryMatrixBody');
  const levelFilter = document.getElementById('levelFilter');

  if (!tabsContainer || !panelContainer) return;

  const SECURITY_COMPONENTS = [
    {
      id: 'macro',
      title: '1. Макроекономічна безпека',
      badge: 'Змішаний стан (2 оптимальні, 1 задовільний, 1 незадовільний, 1 небезпечний)',
      summary:
        'Макроекономічна ситуація в Словенії характеризується рекордно низьким безробіттям (3,18% у 2025 р.) та поверненням інфляції до цільового діапазону (2,37%) після інфляційного сплеску 2022–2023 рр. Водночас збереження значного тіньового сектору (середнє 22,84% ВВП) та скорочення профіциту поточного рахунку стримують інтегральну оцінку.',
      indicators: [
        {
          name: 'Розмір тіньової економіки, % офіційного ВВП',
          years: [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022],
          values: [23.1, 23.5, 23.3, 23.0, 22.6, 22.4, 22.0, 23.6, 22.8, 22.1],
          avg: 22.84,
          threshold: '[22; 25]',
          levelKey: 'danger',
          levelLabel: 'Небезпечний',
          trend: 'Спадання (позитивний тренд)'
        },
        {
          name: 'Сальдо поточного рахунку платіжного балансу, % ВВП',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [5.29, 6.82, 6.52, 6.45, 7.67, 3.37, -1.03, 4.47, 4.55, 3.55],
          avg: 4.77,
          threshold: '(3; 5]',
          levelKey: 'unsatisfactory',
          levelLabel: 'Незадовільний',
          trend: 'Спадання (коригування профіциту)'
        },
        {
          name: 'Рівень безробіття, % робочої сили',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [8.0, 6.56, 5.11, 4.45, 4.97, 4.74, 4.01, 3.65, 3.7, 3.18],
          avg: 4.84,
          threshold: '[0; 5]',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Стійке спадання (позитивний)'
        },
        {
          name: 'Рівень інфляції, %',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [-0.05, 1.43, 1.74, 1.63, -0.05, 1.92, 8.83, 7.45, 1.97, 2.37],
          avg: 2.72,
          threshold: '[2; 3]',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Зростання на 10-річному відрізку (стабілізація у 2024–2025 рр.)'
        },
        {
          name: 'Валові заощадження, % ВНД',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [24.73, 27.5, 28.4, 27.61, 27.9, 25.6, 24.16, 27.66, 26.47, 25.65],
          avg: 26.57,
          threshold: '[25; 30)',
          levelKey: 'satisfactory',
          levelLabel: 'Задовільний',
          trend: 'Помірне спадання (негативний тренд)'
        }
      ]
    },
    {
      id: 'finance',
      title: '2. Фінансова безпека',
      badge: 'Зона підвищеного ризику (2 абсолютно небезпечні індикатори)',
      summary:
        'Борг центрального уряду Словенії після пандемічного стрибка у 2020 р. (73,4% ВВП) поступово знижувався до 61,6% у 2024 р. та 63,7% у 2025 р., але залишається вище порогу 60% ВВП. Валові міжнародні резерви (0,68 міс. імпорту) формально нижчі за норматив 1,5 міс., що пояснюється участю країни в Єврозоні.',
      indicators: [
        {
          name: 'Борг центрального уряду, % від ВВП',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [67.8, 67.4, 64.2, 59.3, 73.4, 69.0, 66.5, 62.3, 61.6, 63.7],
          avg: 65.52,
          threshold: '>= 60',
          levelKey: 'danger-abs',
          levelLabel: 'Абсолютно небезпечний',
          trend: 'Спадання (позитивний тренд фіскальної консолідації)'
        },
        {
          name: 'Валові міжнародні резерви, місяців імпорту',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [0.27, 0.28, 0.26, 0.28, 0.4, 0.53, 0.46, 0.5, 0.58, 0.68],
          avg: 0.42,
          threshold: '[0; 1,5)',
          levelKey: 'danger-abs',
          levelLabel: 'Абсолютно небезпечний',
          trend: 'Зростання (позитивний тренд)'
        }
      ]
    },
    {
      id: 'foreign',
      title: '3. Зовнішньоекономічна безпека',
      badge: 'Поєднання профіцитної торгівлі та високої відкритості',
      summary:
        'Словенія стабільно підтримує додатне зовнішньоторговельне сальдо: коефіцієнт покриття експортом імпорту протягом усього десятиріччя перебував в оптимальному інтервалі [1; 1,2] (середнє 1,094). Водночас відкритість економіки (середнє 308,15%) свідчить про високу залежність від зовнішніх ринків ЄС.',
      indicators: [
        {
          name: 'Відкритість економіки, %',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [370.6, 372.54, 357.39, 332.04, 315.95, 311.13, 328.03, 249.86, 230.6, 213.36],
          avg: 308.15,
          threshold: '>= 100',
          levelKey: 'danger-abs',
          levelLabel: 'Абсолютно небезпечний',
          trend: 'Спадання (зниження надмірної залежності)'
        },
        {
          name: 'Коефіцієнт покриття експортом імпорту, разів',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [1.124, 1.121, 1.111, 1.115, 1.13, 1.072, 1.022, 1.088, 1.083, 1.073],
          avg: 1.094,
          threshold: '[1; 1,2]',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Помірне спадання в межах норми'
        }
      ]
    },
    {
      id: 'invest',
      title: '4. Інвестиційно-інноваційна безпека',
      badge: 'Сильний науковий потенціал, але слабкий приплив ПІІ',
      summary:
        'Кадрова база науки (5616 дослідників на 1 млн осіб у 2023 р.) відповідає оптимальному рівню, а видатки на R&D (2,11% ВВП) — задовільному. Проникнення інтернету зросло до 90,76%. Головне вузьке місце — низький приплив прямих іноземних інвестицій (2,77% ВВП) та помірна норма валового нагромадження (20,04% ВВП).',
      indicators: [
        {
          name: 'Валове нагромадження основного капіталу, % ВВП',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [17.78, 18.49, 19.53, 19.76, 19.02, 20.2, 21.99, 21.6, 20.92, 21.13],
          avg: 20.04,
          threshold: '[20; 23)',
          levelKey: 'danger',
          levelLabel: 'Небезпечний',
          trend: 'Зростання (позитивний тренд)'
        },
        {
          name: 'Відношення чистого приросту ПІІ до ВВП, %',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [3.27, 2.48, 2.86, 3.99, 0.95, 3.61, 3.64, 2.09, 2.56, 2.26],
          avg: 2.77,
          threshold: '<= 4',
          levelKey: 'danger-abs',
          levelLabel: 'Абсолютно небезпечний',
          trend: 'Спадання (негативний тренд)'
        },
        {
          name: 'Витрати на дослідження і розробки (R&D), % ВВП',
          years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
          values: [2.39, 2.22, 2.03, 1.88, 1.96, 2.06, 2.16, 2.14, 2.1, 2.13],
          avg: 2.11,
          threshold: '[2; 3)',
          levelKey: 'satisfactory',
          levelLabel: 'Задовільний',
          trend: 'Помірне спадання відносно 2014 р.'
        },
        {
          name: 'Кількість дослідників у сфері R&D, осіб на 1 млн нас.',
          years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
          values: [4166.9, 3836.5, 3939.8, 4510.8, 4880.5, 5060.6, 5187.2, 5235.2, 5370.4, 5616.3],
          avg: 4780.42,
          threshold: '>= 4000',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Впевнене зростання (позитивний тренд)'
        },
        {
          name: 'Частка населення, яке користується інтернетом, %',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [73.1, 75.5, 78.89, 79.75, 83.11, 86.6, 89.0, 88.91, 90.38, 90.76],
          avg: 83.6,
          threshold: '[75; 85)',
          levelKey: 'unsatisfactory',
          levelLabel: 'Незадовільний',
          trend: 'Стрімке зростання (у 2023–2024 рр. понад 90%)'
        }
      ]
    },
    {
      id: 'production',
      title: '5. Виробнича безпека',
      badge: 'Задовільний та стабільний рівень продуктивності',
      summary:
        'Урожайність зернових культур у Словенії впродовж 2015–2024 рр. утримувалася на задовільному рівні (середнє значення 63,55 ц/га або 6355,2 кг/га в інтервалі (55; 75] ц/га). Показник демонструє стійкість до кліматичних коливань (пік 73,86 ц/га у 2020 р. та 65,86 ц/га у 2024 р.).',
      indicators: [
        {
          name: 'Урожайність зернових культур, ц/га',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [62.84, 64.65, 55.4, 60.72, 65.03, 73.86, 68.65, 55.65, 62.87, 65.86],
          avg: 63.55,
          threshold: '(55; 75]',
          levelKey: 'satisfactory',
          levelLabel: 'Задовільний',
          trend: 'Слабка висхідна тенденція'
        }
      ]
    },
    {
      id: 'energy',
      title: '6. Енергетична безпека',
      badge: 'Задовільна енергоефективність за імпортозалежності ~46%',
      summary:
        'Словенія послідовно знижує енергоємність ВВП (з 4,31 у 2013 р. до 3,15 МДж/дол. США у 2022 р.) та нарощує частку відновлюваної енергії (до 23,4%). Втрати енергії в мережах помірні (5,35%). Головний виклик — власне забезпечення енергоносіями (середнє 50,26%, у 2024 р. — 54,01%), що відповідає небезпечному діапазону [50; 60)%.',
      indicators: [
        {
          name: 'Власне забезпечення енергоносіями, %',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [50.92, 50.82, 48.9, 47.8, 47.15, 54.2, 51.28, 46.43, 51.06, 54.01],
          avg: 50.26,
          threshold: '[50; 60)',
          levelKey: 'danger',
          levelLabel: 'Небезпечний',
          trend: 'Слабка висхідна (незначущо позитивний)'
        },
        {
          name: 'Енергоємність ВВП, МДж/дол. США',
          years: [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022],
          values: [4.31, 4.08, 3.94, 3.94, 3.86, 3.66, 3.48, 3.44, 3.26, 3.15],
          avg: 3.71,
          threshold: '(3; 4]',
          levelKey: 'satisfactory',
          levelLabel: 'Задовільний',
          trend: 'Систематичне падіння (позитивний тренд)'
        },
        {
          name: 'Частка відновлювальної енергії, %',
          years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021],
          values: [20.2, 22.5, 22.9, 21.4, 21.0, 19.7, 20.6, 20.9, 22.7, 23.4],
          avg: 21.53,
          threshold: '[20; 30)',
          levelKey: 'satisfactory',
          levelLabel: 'Задовільний',
          trend: 'Зростання (позитивний тренд)'
        },
        {
          name: 'Втрати енергії при передачі та розподілі, %',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [5.31, 5.47, 5.38, 5.33, 4.93, 5.27, 6.21, 4.8, 5.09, 5.67],
          avg: 5.35,
          threshold: '(5; 7]',
          levelKey: 'satisfactory',
          levelLabel: 'Задовільний',
          trend: 'Стабільний рівень із незначними коливаннями'
        }
      ]
    },
    {
      id: 'food',
      title: '7. Продовольча безпека',
      badge: 'Висока калорійність та профіцит молока за імпортозалежності в інших групах',
      summary:
        'Добова забезпеченість населення харчовою енергією є оптимальною (3200,29 ккал/добу у 2023 р.), а самозабезпеченість молочною продукцією сягає 129% (середнє 130,9%). Натомість за свининою (35%), картоплею (40%), зерном (0,315 т/особу) та цукром (0% після закриття єдиного цукрового заводу за даними ARSO) зафіксовано абсолютно небезпечний рівень.',
      indicators: [
        {
          name: 'Добова забезпеченість харчовою енергією, ккал/особу',
          years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
          values: [3262.5, 3229.9, 3227.7, 3259.6, 3250.1, 3192.8, 3147.6, 3089.1, 3130.7, 3200.3],
          avg: 3199.02,
          threshold: '[3100; 3400]',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Стабільний рівень (незначуще коливання)'
        },
        {
          name: 'Самозабезпеченість молочною продукцією, %',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [125, 132, 134, 129, 127, 133, 135, 134, 131, 129],
          avg: 130.9,
          threshold: '>= 105',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Зростання (позитивний тренд)'
        },
        {
          name: 'Самозабезпеченість яйцями, %',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [93, 95, 90, 96, 95, 95, 97, 94, 95, 87],
          avg: 93.7,
          threshold: '[90; 95)',
          levelKey: 'unsatisfactory',
          levelLabel: 'Незадовільний',
          trend: 'Спадання у 2024 р. (негативний тренд)'
        },
        {
          name: 'Самозабезпеченість свининою, %',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [35, 34, 38, 38, 40, 40, 43, 41, 37, 35],
          avg: 38.1,
          threshold: '[0; 80)',
          levelKey: 'danger-abs',
          levelLabel: 'Абсолютно небезпечний',
          trend: 'Помірне зростання в середині періоду, повернення до 35%'
        },
        {
          name: 'Самозабезпеченість картоплею, %',
          years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
          values: [68, 68, 69, 68, 66, 64, 54, 44, 36, 40],
          avg: 57.7,
          threshold: '[0; 80)',
          levelKey: 'danger-abs',
          levelLabel: 'Абсолютно небезпечний',
          trend: 'Стійке спадання (негативний тренд)'
        },
        {
          name: 'Виробництво зерна на особу на рік, тонн',
          years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
          values: [0.317, 0.305, 0.311, 0.267, 0.288, 0.308, 0.357, 0.332, 0.273, 0.315],
          avg: 0.307,
          threshold: '[0; 0,6)',
          levelKey: 'danger-abs',
          levelLabel: 'Абсолютно небезпечний',
          trend: 'Слабке зростання (незначущо позитивний)'
        },
        {
          name: 'Самозабезпеченість цукром, %',
          years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
          values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          avg: 0,
          threshold: '[0; 80)',
          levelKey: 'danger-abs',
          levelLabel: 'Абсолютно небезпечний',
          trend: 'Відсутнє промислове виробництво (за даними ARSO)'
        }
      ],
      note: 'Примітка: щодо соняшникової олії в офіційній статистиці Словенії дані відсутні через природно-кліматичну специфіку аграрного сектору країни.'
    },
    {
      id: 'social',
      title: '8. Соціальна безпека',
      badge: 'Високі соціальні стандарти та низька нерівність',
      summary:
        'Соціальна безпека є однією з найсильніших сторін Словенії: крайня бідність відсутня (0%), частка витрат домогосподарств на продукти харчування становить лише 14,24% (оптимально), а захворюваність на ВІЛ (0,1 на 1000 осіб) і туберкульоз (4,7 на 100 тис. осіб) перебувають на мінімальному рівні. Потребує уваги рівень державних видатків на освіту (5,14% ВВП).',
      indicators: [
        {
          name: 'Частка населення за межею крайньої бідності, %',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          avg: 0.0,
          threshold: '[0; 3]',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Нульовий рівень (стабільно оптимально)'
        },
        {
          name: 'Співвідношення доходів найбільш і найменш забезпечених 10%, разів',
          years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
          values: [5.58, 5.38, 5.15, 4.98, 5.0, 4.93, 4.88, 4.9, 4.93, 5.02],
          avg: 5.08,
          threshold: '(5; 5,5]',
          levelKey: 'unsatisfactory',
          levelLabel: 'Незадовільний',
          trend: 'Спадання нерівності (позитивний тренд)'
        },
        {
          name: 'Частка витрат на продукти харчування у споживчих витратах, %',
          years: [2021, 2022, 2023, 2024, 2025],
          values: [14.87, 14.11, 13.94, 14.35, 14.24],
          avg: 14.3,
          threshold: '[0; 20]',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Спадання (позитивний тренд)'
        },
        {
          name: 'Внутрішні державні видатки на охорону здоров’я, % ВВП',
          years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
          values: [6.05, 6.12, 6.2, 5.93, 6.05, 6.2, 6.89, 6.98, 7.07, 6.8],
          avg: 6.43,
          threshold: '[5,5; 6,5)',
          levelKey: 'unsatisfactory',
          levelLabel: 'Незадовільний',
          trend: 'Зростання (позитивний тренд фінансування медицини)'
        },
        {
          name: 'Державні видатки на освіту, % ВВП',
          years: [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022],
          values: [5.47, 5.34, 4.96, 4.84, 4.82, 4.98, 4.93, 5.42, 5.39, 5.28],
          avg: 5.14,
          threshold: '[4,5; 5,5)',
          levelKey: 'danger',
          levelLabel: 'Небезпечний',
          trend: 'Зростання наприкінці періоду (позитивний тренд)'
        },
        {
          name: 'Захворюваність на ВІЛ, осіб на 1000 людей',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1],
          avg: 0.1,
          threshold: '[0; 0,1]',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Стабільний мінімальний рівень'
        },
        {
          name: 'Захворюваність на туберкульоз, випадків на 100 тис. нас.',
          years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
          values: [8.7, 7.8, 7.0, 6.5, 5.6, 5.5, 4.2, 4.4, 4.0, 4.7],
          avg: 5.84,
          threshold: '[0; 10]',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Суттєве спадання (позитивний тренд)'
        },
        {
          name: 'Рівень зайнятості населення віком 15+ років, %',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [52.3, 54.71, 55.94, 55.79, 54.94, 55.61, 56.68, 55.94, 55.81, 55.74],
          avg: 55.34,
          threshold: '[55; 58)',
          levelKey: 'unsatisfactory',
          levelLabel: 'Незадовільний',
          trend: 'Зростання (позитивний тренд)'
        }
      ]
    },
    {
      id: 'demo',
      title: '9. Демографічна безпека',
      badge: 'Висока тривалість життя за посилення демографічного старіння',
      summary:
        'Очікувана тривалість життя в Словенії зросла до 85,0 років для жінок та 79,7 років для чоловіків, а дитяча смертність є однією з найнижчих у Європі (1,7‰ у дівчат і 3,0‰ у хлопчиків). Головним викликом залишається швидке старіння населення: частка осіб віком 65+ досягла 22,21%, а демографічне навантаження зросло до 57,96% (критичний рівень).',
      indicators: [
        {
          name: 'Очікувана тривалість життя жінок, років',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [83.9, 84.3, 84.0, 84.4, 84.5, 83.4, 83.8, 84.1, 84.9, 85.0],
          avg: 84.23,
          threshold: '>= 78',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Зростання (позитивний тренд)'
        },
        {
          name: 'Очікувана тривалість життя чоловіків, років',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [77.8, 78.2, 78.2, 78.5, 78.7, 77.8, 77.7, 78.6, 79.1, 79.7],
          avg: 78.43,
          threshold: '>= 78',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Зростання (позитивний тренд)'
        },
        {
          name: 'Коефіцієнт дитячої смертності дівчаток (до 1 року на 1000)',
          years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
          values: [2.0, 1.9, 1.9, 1.8, 1.8, 1.8, 1.7, 1.7, 1.7, 1.7],
          avg: 1.8,
          threshold: '[0; 4]',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Спадання (позитивний тренд)'
        },
        {
          name: 'Коефіцієнт дитячої смертності хлопчиків (до 1 року на 1000)',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [1.9, 2.0, 2.2, 2.5, 2.5, 2.2, 3.2, 2.1, 1.5, 3.0],
          avg: 2.31,
          threshold: '[0; 4]',
          levelKey: 'optimal',
          levelLabel: 'Оптимальний',
          trend: 'Незначні коливання в оптимальній зоні'
        },
        {
          name: 'Частка населення віком 65 років і старше, %',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [18.51, 19.0, 19.46, 19.85, 20.12, 20.43, 20.88, 21.33, 21.77, 22.21],
          avg: 20.36,
          threshold: '(20; 21]',
          levelKey: 'satisfactory',
          levelLabel: 'Задовільний',
          trend: 'Стабільне зростання (негативний тренд старіння)'
        },
        {
          name: 'Демографічне навантаження, %',
          years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
          values: [50.22, 51.55, 52.78, 53.75, 54.46, 55.26, 56.19, 56.89, 57.45, 57.96],
          avg: 54.65,
          threshold: '(53; 55]',
          levelKey: 'critical',
          levelLabel: 'Критичний',
          trend: 'Безперервне зростання (негативний тренд)'
        }
      ]
    }
  ];

  let activeChart = null;
  let currentComponentIdx = 0;

  function formatNum(val) {
    if (val === null || val === undefined) return '—';
    return Number(val).toLocaleString('uk-UA', { maximumFractionDigits: 3 });
  }

  // Побудова вкладок
  SECURITY_COMPONENTS.forEach((comp, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab-btn' + (idx === 0 ? ' active' : '');
    btn.textContent = comp.title;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    btn.addEventListener('click', () => {
      currentComponentIdx = idx;
      document.querySelectorAll('.tab-btn').forEach((b, i) => {
        b.classList.toggle('active', i === idx);
        b.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });
      renderComponent(idx);
    });
    tabsContainer.appendChild(btn);
  });

  function renderChart(indicator) {
    const canvas = document.getElementById('componentChart');
    if (!canvas || typeof Chart === 'undefined') return;

    if (activeChart) {
      activeChart.destroy();
    }

    const avgLine = indicator.years.map(() => indicator.avg);

    activeChart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: indicator.years,
        datasets: [
          {
            label: indicator.name,
            data: indicator.values,
            borderColor: '#1d4ed8',
            backgroundColor: 'rgba(29, 78, 216, 0.1)',
            borderWidth: 2.5,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: '#1d4ed8',
            fill: true,
            tension: 0.25
          },
          {
            label: `Середнє значення (${formatNum(indicator.avg)})`,
            data: avgLine,
            borderColor: '#64748b',
            borderDash: [6, 6],
            borderWidth: 1.8,
            pointRadius: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              boxWidth: 8,
              font: { family: 'Inter, sans-serif', size: 12 }
            }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.dataset.label}: ${formatNum(ctx.parsed.y)}`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { family: 'Inter, sans-serif', size: 12 } }
          },
          y: {
            grid: { color: '#e2e8f0' },
            ticks: { font: { family: 'Inter, sans-serif', size: 12 } }
          }
        }
      }
    });
  }

  function renderComponent(idx) {
    const comp = SECURITY_COMPONENTS[idx];

    const optionsHtml = comp.indicators
      .map((ind, i) => `<option value="${i}">${ind.name}</option>`)
      .join('');

    const rowsHtml = comp.indicators
      .map((ind) => {
        const firstYear = ind.years[0];
        const lastYear = ind.years[ind.years.length - 1];
        const firstVal = ind.values[0];
        const lastVal = ind.values[ind.values.length - 1];
        return `
          <tr>
            <td><strong>${ind.name}</strong></td>
            <td class="num-cell">${firstYear}–${lastYear}</td>
            <td class="num-cell">${formatNum(firstVal)}</td>
            <td class="num-cell"><strong>${formatNum(lastVal)}</strong></td>
            <td class="num-cell">${formatNum(ind.avg)}</td>
            <td class="num-cell">${ind.threshold}</td>
            <td><span class="status-pill status-${ind.levelKey}">${ind.levelLabel}</span></td>
            <td>${ind.trend}</td>
          </tr>
        `;
      })
      .join('');

    panelContainer.innerHTML = `
      <div class="comp-header">
        <h3>${comp.title}</h3>
        <span class="tag">${comp.badge}</span>
      </div>
      <p class="comp-summary">${comp.summary}</p>

      <div class="chart-box">
        <div class="chart-controls">
          <label for="indicatorSelect" style="font-weight:600; font-size:0.9rem;">Графік динаміки індикатора:</label>
          <select id="indicatorSelect" class="select-control">${optionsHtml}</select>
        </div>
        <div class="chart-canvas-wrap">
          <canvas id="componentChart"></canvas>
        </div>
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Показник</th>
              <th>Період</th>
              <th>Початкове</th>
              <th>Останнє</th>
              <th>Середнє</th>
              <th>Поріг</th>
              <th>Рівень безпеки</th>
              <th>Динаміка та тренд</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
      ${comp.note ? `<div class="note-box">${comp.note}</div>` : ''}
    `;

    const indicatorSelect = document.getElementById('indicatorSelect');
    if (indicatorSelect) {
      indicatorSelect.addEventListener('change', (e) => {
        const selectedInd = comp.indicators[Number(e.target.value)];
        renderChart(selectedInd);
      });
    }

    renderChart(comp.indicators[0]);
  }

  // Зведена матриця усіх 32 оцінених індикаторів
  function renderSummaryMatrix(filterKey = 'all') {
    if (!matrixBody) return;
    const rows = [];

    SECURITY_COMPONENTS.forEach((comp) => {
      comp.indicators.forEach((ind) => {
        if (filterKey !== 'all' && ind.levelKey !== filterKey) return;
        const lastYear = ind.years[ind.years.length - 1];
        const lastVal = ind.values[ind.values.length - 1];
        rows.push(`
          <tr>
            <td>${comp.title}</td>
            <td><strong>${ind.name}</strong></td>
            <td class="num-cell">${ind.years[0]}–${lastYear}</td>
            <td class="num-cell">${formatNum(lastVal)} (${lastYear})</td>
            <td class="num-cell"><strong>${formatNum(ind.avg)}</strong></td>
            <td class="num-cell">${ind.threshold}</td>
            <td><span class="status-pill status-${ind.levelKey}">${ind.levelLabel}</span></td>
            <td>${ind.trend}</td>
          </tr>
        `);
      });
    });

    matrixBody.innerHTML = rows.join('');
  }

  if (levelFilter) {
    levelFilter.addEventListener('change', (e) => {
      renderSummaryMatrix(e.target.value);
    });
  }

  renderComponent(currentComponentIdx);
  renderSummaryMatrix('all');
});
