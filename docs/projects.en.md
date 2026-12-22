---
hide:
  - navigation
  - toc
---

{% set lang = 'en' %}
{% set sfx = '' if lang == 'ru' else '_' ~ lang %}
{% set T = {
  'ru': {'h1': 'Проекты', 'sub': 'Сервисы и программы, которые <em>экономят время</em>: конструктор сайтов, контроль резервного питания, сбор данных с сайтов, порядок в файлах, обработка фото и видео. Каждый проект я сделал сам — от идеи до готового продукта.', 'shot': 'скриншот', 'back': 'Назад', 'next': 'Вперёд', 'swipe': 'листайте ←→', 'open': 'открыть сайт ↗', 'problem': 'Задача', 'solution': 'Решение', 'fit': 'Кому пригодится:', 'dev': 'Для разработчиков: технологии и код', 'code': 'пример кода', 'cta_h': 'Нужна похожая программа под вашу задачу?', 'cta_p': 'Опишите, что сейчас приходится делать вручную, — подскажу, можно ли это автоматизировать и как.', 'cta_btn': 'Обсудить задачу', 'filter': 'Фильтр проектов', 'cats': 'Категории', 'all': 'Все проекты', 'about': '/about/'},
  'en': {'h1': 'Projects', 'sub': 'Services and apps that <em>save time</em>: a website builder, backup power monitoring, data collection from websites, keeping files in order, photo and video processing. I built every project myself — from idea to finished product.', 'shot': 'screenshot', 'back': 'Back', 'next': 'Next', 'swipe': 'swipe ←→', 'open': 'open website ↗', 'problem': 'Problem', 'solution': 'Solution', 'fit': 'Useful for:', 'dev': 'For developers: stack and code', 'code': 'code sample', 'cta_h': 'Need a similar tool for your task?', 'cta_p': 'Describe what you currently do by hand — I will tell you whether it can be automated and how.', 'cta_btn': 'Discuss a task', 'filter': 'Project filter', 'cats': 'Categories', 'all': 'All projects', 'about': '/en/about/'},
  'uk': {'h1': 'Проєкти', 'sub': 'Сервіси та програми, які <em>економлять час</em>: конструктор сайтів, контроль резервного живлення, збір даних із сайтів, порядок у файлах, обробка фото й відео. Кожен проєкт я зробив сам — від ідеї до готового продукту.', 'shot': 'скриншот', 'back': 'Назад', 'next': 'Вперед', 'swipe': 'гортайте ←→', 'open': 'відкрити сайт ↗', 'problem': 'Задача', 'solution': 'Рішення', 'fit': 'Кому знадобиться:', 'dev': 'Для розробників: технології та код', 'code': 'приклад коду', 'cta_h': 'Потрібна схожа програма під ваше завдання?', 'cta_p': 'Опишіть, що зараз доводиться робити вручну, — підкажу, чи можна це автоматизувати і як.', 'cta_btn': 'Обговорити задачу', 'filter': 'Фільтр проєктів', 'cats': 'Категорії', 'all': 'Усі проєкти', 'about': '/uk/about/'}
}[lang] %}
{% set categories = config.extra.project_categories %}
{% set projects = config.extra.projects %}

<link rel="stylesheet" href="/stylesheets/projects.css">

<div class="pj">
<div class="pj-prompt"><span>splaidex@portfolio:~$</span> ls ./projects <i class="pj-caret"></i></div>
<h1 class="pj-h1">{{ T.h1 }}<b>_</b></h1>
<p class="pj-sub">{{ T.sub }}</p>
<div class="pj-layout">
<div class="pj-list">
{% for p in projects %}
{% set pname = p['name' ~ sfx] or p.name %}
{% set cat = categories | selectattr('id', 'equalto', p.category) | first %}
{% set imgs = p.images or [] %}
<article class="pj-item" data-cat="{{ p.category }}">
<div class="pj-slider{% if imgs | length > 1 %} multi{% endif %}">
<div class="pj-viewport">
<div class="pj-bar"><span>{{ p.url | replace('https://', '') if p.url else pname }}</span>{% if imgs | length > 1 %}<span class="pj-n"><b>1</b> / {{ imgs | length }}</span>{% else %}<span class="pj-dots3"></span>{% endif %}</div>
<div class="pj-track">{% for img in imgs %}<div class="pj-slide{% if loop.first %} on{% endif %}"><img src="{{ img }}" alt="{{ pname }} — {{ T.shot }} {{ loop.index }}" loading="lazy" draggable="false"></div>{% endfor %}</div>
</div>
{% if imgs | length > 1 %}<button type="button" class="pj-arrow prev" aria-label="{{ T.back }}" disabled>‹</button><button type="button" class="pj-arrow next" aria-label="{{ T.next }}">›</button>
<div class="pj-dots">{% for img in imgs %}<button type="button" aria-label="{{ loop.index }}" aria-current="{{ 'true' if loop.first else 'false' }}"></button>{% endfor %}<span class="pj-hint">{{ T.swipe }}</span></div>{% endif %}
</div>
<div class="pj-info">
<div class="pj-cat">{{ cat['title' ~ sfx] or cat.title }}</div>
<h2 class="pj-title">{{ p['title' ~ sfx] or p.title }}</h2>
<div class="pj-name">{{ pname }}{% if p.url %}<a href="{{ p.url }}" target="_blank" rel="noopener">{{ T.open }}</a>{% endif %}{% if p.github %}<a href="{{ p.github }}" target="_blank" rel="noopener">GitHub ↗</a>{% endif %}</div>
<div class="pj-ps">
<div><b>{{ T.problem }}</b><p>{{ p['problem' ~ sfx] or p.problem }}</p></div>
<div class="sol"><b>{{ T.solution }}</b><p>{{ p['solution' ~ sfx] or p.solution }}</p></div>
</div>
<ul class="pj-feats">{% for f in (p['features' ~ sfx] or p.features) %}<li>{{ f }}</li>{% endfor %}</ul>
{% set aud = p['audience' ~ sfx] or p.audience %}
{% if aud %}<div class="pj-fit"><b>{{ T.fit }}</b>{% for a in aud %}<span>{{ a }}</span>{% endfor %}</div>{% endif %}
{% if p.stack %}<details class="pj-dev"><summary>{{ T.dev }}</summary>
<div class="pj-stack">{% for s in p.stack.split(',') %}<span>{{ s | trim }}</span>{% endfor %}</div>
{% if p.code %}<div class="pj-code"><header>{{ T.code }}</header><pre>{{ p.code | e }}</pre></div>{% endif %}
</details>{% endif %}
</div>
</article>
{% endfor %}
<section class="pj-cta">
<div><h3>{{ T.cta_h }}</h3>
<p>{{ T.cta_p }}</p></div>
<a class="pj-btn" href="{{ T.about }}">{{ T.cta_btn }}</a>
</section>
</div>
<aside class="pj-side" aria-label="{{ T.filter }}">
<h4><span>//</span> {{ T.cats }}</h4>
<div class="pj-flags">
<button type="button" class="pj-flag" data-f="all" aria-pressed="true">{{ T.all }}<i>{{ projects | length }}</i></button>
{% for c in categories %}{% set n = projects | selectattr('category', 'equalto', c.id) | list | length %}{% if n %}<button type="button" class="pj-flag" data-f="{{ c.id }}" aria-pressed="false">{{ c['title' ~ sfx] or c.title }}<i>{{ n }}</i></button>{% endif %}{% endfor %}
</div>
<a class="pj-cta-mini" href="{{ T.about }}">{{ T.cta_btn }}</a>
</aside>
</div>
</div>

<script src="/javascripts/projects.js" defer></script>
