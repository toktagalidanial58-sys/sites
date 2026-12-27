# Прокат строительного инструмента (демо sites/instrument)

Концепция «место инструмента»: у каждого инструмента своё нарисованное место (стена или пол). Пустое место = в аренде.

- `src/` — сайт: `data.js` тексты и цены (русский, казахский), `tpl.js` разметка, `main.js` логика, `stage.js` живая 3D-сцена первого экрана и разборки, `viewer.js` просмотр инструмента, `map.js` карта, `style.css`.
- `m3d/` — свои 3D-модели (поля расстояний на C++): `perf` перфоратор с начинкой, `grinder`, `breaker`, `gen`, `mixer`, `welder`, `vac`, `plate`, `heater`, `laser`, `comp`, `ladder`, `scaf`, `tape` рулетка, `level` уровень, `van`, `vanw`.
- `m3d/cat.py` — фото каталога (Blender Cycles): `python3 cat.py gen f` фото, `ef` пустое место, `af` вырезка. `misc.py` рулетка, уровень, фургон. `runcat.sh` всё подряд.
- `m3d/glb.py` + `pack.mjs` — сетки для браузера.
- Сборка: `npm i`, `python3 assets.py`, `node build.mjs web`.
- Параметры ссылки: `t` название латиницей (`src/tr.js`, обратимо) или `n` как есть, `ta` или `a` адрес так же, `wa` WhatsApp, `r` рейтинг, `c` сколько оценок, `g=1` если из Google, `p=широта,долгота`, `l=kz`.
- `letter/` — страница «Письмо прокату» (`_projects/pismo-instrument`): `python3 letter/make.py`.
- Запасные картинки, если нет 3D, и картинка для ссылки: `node snap.mjs && python3 snap.py`.
- На сайт идут только `index.html style.css js f i m` из `web/`.
- Проверки: `act.mjs` телефон, `act2.mjs` компьютер, `act3.mjs` без 3D и инструмент в аренде, `letter.mjs` письмо.
- Для клиента: убрать `noindex` в `build.mjs`, поменять адрес сайта, поставить его инструмент, цены, отзывы.
