cd /home/claude/krov
for k in 1 2 3 4 5; do python3 film60.py 540x960 4 $(python3 -c "print(','.join(f'{n}.5' for n in range(304)))") /home/claude/krov/fh >> film60.log 2>&1; [ $(ls fh | wc -l) -ge 304 ] && break; done
echo ALL60 >> film60.log
