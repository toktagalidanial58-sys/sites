# Прокат строительного инструмента (демо sites/instrument)

Концепция «место инструмента»: у каждого инструмента своё нарисованное место (стена или пол). Пустое место = в аренде.

- `src/` — сайт: `data.js` тексты и цены (русский, казахский), `tpl.js` разметка, `main.js` логика, `stage.js` живая 3D-сцена первого экрана и разборки, `viewer.js` просмотр инструмента, `map.js` карта, `style.css`.
- `m3d/` — свои 3D-модели (поля расстояний на C++): `perf` перфоратор с начинкой, `grinder`, `breaker`, `gen`, `mixer`, `welder`, `vac`, `plate`, `heater`, `laser`, `comp`, `ladder`, `scaf`, `tape` рулетка, `level` уровень, `van`, `vanw`.
- `m3d/cat.py` — фото каталога (Blender Cycles): `python3 cat.py gen f` фото, `ef` пустое место, `af` вырезка. `misc.py` рулетка, уровень, фургон. `runcat.sh` всё подряд.
- `m3d/glb.py` + `pack.mjs` — сетки для браузера.
- Сборка: `npm i`, `python3 assets.py`, `node build.mjs web`.
- Параметры ссылки: `n` название, `wa` WhatsApp, `r` рейтинг, `c` отзывы, `g=1` если из Google, `a` адрес, `p=широта,долгота`, `l=kz`.
