---
hide:
  - navigation
  - toc
---

{% set lang = 'ru' %}
{% set en = (lang == 'en') %}
{% set categories = config.extra.project_categories %}
{% set projects = config.extra.projects %}
{% set about = '/en/about/' if en else '/about/' %}

<link rel="stylesheet" href="/stylesheets/projects.css">

<div class="pj">
<div class="pj-prompt"><span>splaidex@portfolio:~$</span> ls ./projects <i class="pj-caret"></i></div>
<h1 class="pj-h1">{{ 'Projects' if en else 'Проекты' }}<b>_</b></h1>
<p class="pj-sub">{% if en %}Services and apps that <em>save time</em>: a website builder, backup power monitoring, data collection from websites, keeping files in order, photo and video processing. I built every project myself — from idea to finished product.{% else %}Сервисы и программы, которые <em>экономят время</em>: конструктор сайтов, контроль резервного питания, сбор данных с сайтов, порядок в файлах, обработка фото и видео. Каждый проект я сделал сам — от идеи до готового продукта.{% endif %}</p>
<div class="pj-layout">
<div class="pj-list">
{% for p in projects %}
{% set pname = p.name_en if en and p.name_en else p.name %}
{% set cat = categories | selectattr('id', 'equalto', p.category) | first %}
{% set imgs = p.images or [] %}
<article class="pj-item" data-cat="{{ p.category }}">
<div class="pj-slider{% if imgs | length > 1 %} multi{% endif %}">
<div class="pj-viewport">
<div class="pj-bar"><span>{{ p.url | replace('https://', '') if p.url else pname }}</span>{% if imgs | length > 1 %}<span class="pj-n"><b>1</b> / {{ imgs | length }}</span>{% else %}<span class="pj-dots3"></span>{% endif %}</div>
<div class="pj-track">{% for img in imgs %}<div class="pj-slide{% if loop.first %} on{% endif %}"><img src="{{ img }}" alt="{{ pname }} — {{ 'screenshot' if en else 'скриншот' }} {{ loop.index }}" loading="lazy" draggable="false"></div>{% endfor %}</div>
</div>
{% if imgs | length > 1 %}<button type="button" class="pj-arrow prev" aria-label="{{ 'Back' if en else 'Назад' }}" disabled>‹</button><button type="button" class="pj-arrow next" aria-label="{{ 'Next' if en else 'Вперёд' }}">›</button>
<div class="pj-dots">{% for img in imgs %}<button type="button" aria-label="{{ loop.index }}" aria-current="{{ 'true' if loop.first else 'false' }}"></button>{% endfor %}<span class="pj-hint">{{ 'swipe ←→' if en else 'листайте ←→' }}</span></div>{% endif %}
</div>
<div class="pj-info">
<div class="pj-cat">{{ cat.title_en if en and cat.title_en else cat.title }}</div>
<h2 class="pj-title">{{ p.title_en if en and p.title_en else p.title }}</h2>
<div class="pj-name">{{ pname }}{% if p.url %}<a href="{{ p.url }}" target="_blank" rel="noopener">{{ 'open website ↗' if en else 'открыть сайт ↗' }}</a>{% endif %}{% if p.github %}<a href="{{ p.github }}" target="_blank" rel="noopener">GitHub ↗</a>{% endif %}</div>
<div class="pj-ps">
<div><b>{{ 'Problem' if en else 'Задача' }}</b><p>{{ p.problem_en if en and p.problem_en else p.problem }}</p></div>
<div class="sol"><b>{{ 'Solution' if en else 'Решение' }}</b><p>{{ p.solution_en if en and p.solution_en else p.solution }}</p></div>
</div>
<ul class="pj-feats">{% for f in (p.features_en if en and p.features_en else p.features) %}<li>{{ f }}</li>{% endfor %}</ul>
{% set aud = p.audience_en if en and p.audience_en else p.audience %}
{% if aud %}<div class="pj-fit"><b>{{ 'Useful for:' if en else 'Кому пригодится:' }}</b>{% for a in aud %}<span>{{ a }}</span>{% endfor %}</div>{% endif %}
{% if p.stack %}<details class="pj-dev"><summary>{{ 'For developers: stack and code' if en else 'Для разработчиков: технологии и код' }}</summary>
<div class="pj-stack">{% for s in p.stack.split(',') %}<span>{{ s | trim }}</span>{% endfor %}</div>
{% if p.code %}<div class="pj-code"><header>{{ 'code sample' if en else 'пример кода' }}</header><pre>{{ p.code | e }}</pre></div>{% endif %}
</details>{% endif %}
</div>
</article>
{% endfor %}
<section class="pj-cta">
<div><h3>{{ 'Need a similar tool for your task?' if en else 'Нужна похожая программа под вашу задачу?' }}</h3>
<p>{{ 'Describe what you currently do by hand — I will tell you whether it can be automated and how.' if en else 'Опишите, что сейчас приходится делать вручную, — подскажу, можно ли это автоматизировать и как.' }}</p></div>
<a class="pj-btn" href="{{ about }}">{{ 'Discuss a task' if en else 'Обсудить задачу' }}</a>
</section>
</div>
<aside class="pj-side" aria-label="{{ 'Project filter' if en else 'Фильтр проектов' }}">
<h4><span>//</span> {{ 'Categories' if en else 'Категории' }}</h4>
<div class="pj-flags">
<button type="button" class="pj-flag" data-f="all" aria-pressed="true">{{ 'All projects' if en else 'Все проекты' }}<i>{{ projects | length }}</i></button>
{% for c in categories %}{% set n = projects | selectattr('category', 'equalto', c.id) | list | length %}{% if n %}<button type="button" class="pj-flag" data-f="{{ c.id }}" aria-pressed="false">{{ c.title_en if en and c.title_en else c.title }}<i>{{ n }}</i></button>{% endif %}{% endfor %}
</div>
<a class="pj-cta-mini" href="{{ about }}">{{ 'Discuss a task' if en else 'Обсудить задачу' }}</a>
</aside>
</div>
</div>

<script src="/javascripts/projects.js" defer></script>
