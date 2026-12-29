mkdir -p /home/claude/ned/out/k; cd /home/claude/kino/fr
for p in 0*.png; do n=$(basename $p .png); o=/home/claude/ned/out/k/${n:1}.webp; [ $o -nt $p ] || ffmpeg -v error -y -i $p -vf "unsharp=5:5:.55:5:5:0,noise=alls=3:allf=t" -c:v libwebp -quality 76 -compression_level 6 $o; done; ls ../../ned/out/k | wc -l; du -sh /home/claude/ned/out/k
