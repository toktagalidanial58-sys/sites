set -e
cd /home/claude/kar; O=/home/claude/sites/karaoke; mkdir -p $O/fonts
npx esbuild src/app.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --outfile=$O/app.js --log-level=error
F=node_modules/@fontsource-variable; for s in cyrillic cyrillic-ext latin; do cp $F/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-$s-wght-italic.woff2 $O/fonts/sofia-$s-italic.woff2; done
for s in cyrillic cyrillic-ext latin latin-ext; do cp $F/golos-text/files/golos-text-$s-wght-normal.woff2 $O/fonts/golos-$s.woff2; done
for s in cyrillic cyrillic-ext latin; do cp node_modules/@fontsource/fira-sans-extra-condensed/files/fira-sans-extra-condensed-$s-800-italic.woff2 $O/fonts/fira-$s-italic.woff2; done
mkdir -p $O/img; cp img/*.webp $O/img/
cp index.html style.css $O/; ls -la $O | awk '{print $5,$9}'
