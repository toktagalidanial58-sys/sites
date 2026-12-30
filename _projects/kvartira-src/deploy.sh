set -e
cd /home/claude/ned; bash build.sh
V=$(cat out/app.js out/style.css | md5sum | cut -c1-6); sed -i -E "s/style\.css(\?v=[0-9a-f]+)?\"/style.css?v=$V\"/;s/app\.js(\?v=[0-9a-f]+)?\"/app.js?v=$V\"/" out/index.html
D=/home/claude/sites; mkdir -p $D/kvartira/f6 $D/kvartira/v $D/kvartira/i $D/_projects/kvartira-src/film
cp out/index.html out/style.css out/app.js out/CREDITS.txt $D/kvartira/; cp out/f6/*.webp $D/kvartira/f6/; cp out/v/*.webp $D/kvartira/v/; cp out/i/a?.webp out/i/office.webp out/i/og.jpg $D/kvartira/i/
cp src/app.js build.sh deploy.sh page.py func.py $D/_projects/kvartira-src/; cp /home/claude/kino/{film3.py,view.py,pack.py,film2.py,film.py,doc.py,stills.py,tag3.json,list.txt} $D/_projects/kvartira-src/film/
cd $D; git rm -q --sparse --ignore-unmatch kvartira/scene-WIYTQFMR.js kvartira/LICENSE-three.txt kvartira/i/w.webp kvartira/i/p.webp kvartira/i/map.webp
git rm -rq --sparse --ignore-unmatch kvartira/k kvartira/f4 kvartira/f5
git add --sparse kvartira _projects/kvartira-src; git -c user.name="toktagalidanial58-sys" -c user.email="toktagalidanial58@gmail.com" commit -qm "$1"; git push -q origin HEAD:main; git status -sb | head -1
