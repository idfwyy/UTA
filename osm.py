import xml.etree.ElementTree as etree
o=etree.parse("refs/map.xml")
def tags(e):return {t.get('k'):t.get('v') for t in e.findall('tag')}
nodes={e.get("id"):(float(e.get("lat")),float(e.get("lon"))) for e in o.findall('node')}
def pts(w):return [nodes[n.get('ref')] for n in w.findall('nd')]
ways=o.findall('way')
if __name__=='__main__':
 for e in ways:
  t=tags(e)
  if 'building' in t and 'name' in t:print(e.get('id'),t.get('name'),t.get('building:levels'),pts(e)[0])
def xyz(ll):
 a,b=ll
 return (round((32.7297-a)*110900,2),round((-97.1136-b)*93734,2))
