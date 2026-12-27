# снимки сцены → запасные картинки и картинка для ссылки
from PIL import Image; import os
O='/home/claude/inst/web/i/'
Image.open('/tmp/snap_still.png').convert('RGB').save(O+'still.webp',quality=80,method=6); Image.open('/tmp/snap_still-w.png').convert('RGB').save(O+'still-w.webp',quality=80,method=6); Image.open('/tmp/snap_og.png').convert('RGB').save(O+'og.jpg',quality=88,optimize=True,progressive=True)
for f in ('still.webp','still-w.webp','og.jpg','icon.png','icon.svg'): print(f,os.path.getsize(O+f)//1024,'КБ')
