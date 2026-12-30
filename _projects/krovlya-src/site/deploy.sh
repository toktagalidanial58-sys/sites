set -e
cd /home/claude/krov/site; bash build.sh
V=$(cat out/app.js out/style.css | md5sum | cut -c1-6); sed -i -E "s/style\.css(\?v=[0-9a-f]+)?\"/style.css?v=$V\"/;s/app\.js(\?v=[0-9a-f]+)?\"/app.js?v=$V\"/" out/index.html
D=/home/claude/sites; S=$D/_projects/krovlya-src; mkdir -p $D/krovlya $S/site $S/film
cp -r out/. $D/krovlya/; cp -r src *.sh *.py $S/site/; rm -f $S/site/src/app.b.js
cp ../{film.py,house.py,lib.py,tape.py,tape.png,tag.json,run.sh,run2.sh,film60.py,run60.sh,tag60.py,tag60.json} $S/film/
cd $D; git add --sparse krovlya _projects/krovlya-src; git -c user.name="toktagalidanial58-sys" -c user.email="toktagalidanial58@gmail.com" commit -qm "$1"
git pull -q --rebase origin main || true; git push -q origin HEAD:main; git status -sb | head -1
