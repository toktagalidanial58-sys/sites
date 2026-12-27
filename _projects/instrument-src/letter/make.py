# Страница «Письмо прокату»: одна фирма за раз, фирму вписывает сам пользователь
import os
tr=open('/home/claude/inst/src/tr.js').read().replace('export ','')
o='/home/claude/sites/_projects/pismo-instrument'; os.makedirs(o,exist_ok=True)
open(o+'/index.html','w').write(open('/home/claude/inst/letter/index.src.html').read().replace('__TR__',tr)); print('готово',os.path.getsize(o+'/index.html')//1024,'КБ')
