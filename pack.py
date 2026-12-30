import base64,json,os
v=[];fs=[];g=''
for l in open('look/head.obj'):
 s=l.split()
 if not s:continue
 if s[0]=='v':v.append(list(map(float,s[1:])))
 if s[0]=='g':g=s[1]
 if s[0]=='f' and g=='body':
  f=[int(i.split('/')[0])-1 for i in s[1:]]
  if all(v[i][1]>5.86 and abs(v[i][0])<.91 for i in f):fs.append(f)
ids=sorted(set(i for f in fs for i in f));m={p:i for i,p in enumerate(ids)}
head=[[round(j,4) for i in ids for j in [v[i][0]*.105,(v[i][1]-6.16)*.105,(v[i][2]-.65)*.105]],[m[t] for f in fs for i in range(1,len(f)-1) for t in [f[0],f[i],f[i+1]]]]
html=open('page.html').read().replace('THREE_LICENSE',open('THREE-LICENSE.txt').read()).replace('THREE_CODE',open('three.js').read()).replace('JS_CODE',open('mall.js').read()).replace('TAILOR_DATA',open('look/tailoring.json').read()).replace('HEAD_DATA',json.dumps(head,separators=(',',':'))).replace('BRUSH_DATA',base64.b64encode(open('look/brush.bin','rb').read()).decode())
open('legacy.html','w').write(html)
