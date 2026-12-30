cd /home/claude/dom; bash build.sh; R=/home/claude/fresh; cd $R; git fetch -q origin main; git reset -q --hard origin/main; git sparse-checkout add dom _projects/dom-src 2>/dev/null
V=$(md5sum /home/claude/dom/out/film.mp4 | cut -c1-6); sed -i -E "s#film\.mp4(\?v=[0-9a-f]+)?\"#film.mp4?v=$V\"#" /home/claude/dom/out/index.html
cp -r /home/claude/dom/out/* dom/; cp /home/claude/dom/{build.sh,deploy.sh,mp4.py,pack.py,vtest.py,src/app.js} _projects/dom-src/; cp /home/claude/dom/kino/{mats.py,dom.py,film.py,half.py,stills.py,tag.json} _projects/dom-src/film/
git add --sparse dom _projects/dom-src; git -c user.name="toktagalidanial58-sys" -c user.email="toktagalidanial58@gmail.com" commit -qm "$1" && git push origin HEAD:main 2>&1 | tail -1
