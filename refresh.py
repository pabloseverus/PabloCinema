"""Maintain public Rex film rows. Run from repository root."""
import datetime as dt
import json, os, re, time, urllib.request
from pathlib import Path
from urllib.parse import quote
from bs4 import BeautifulSoup

today = dt.datetime.now(dt.timezone(dt.timedelta(hours=8))).date()
path = Path('collections.json')
data = json.loads(path.read_text())
# The historical winner must be in the same column as any new winner.
sources = {
 'program29': ("Palme_d'Or", 'Anora'),
 'program30': ('Golden_Lion', 'Poor Things'),
 'program31': ('Golden_Bear', 'Dahomey'),
 'program51': ('Academy_Award_for_Best_Picture', 'Oppenheimer'),
 'program52': ('Golden_Horse_Award_for_Best_Narrative_Feature', 'An Unfinished Film'),
 'program53': ("Toronto_International_Film_Festival_People's_Choice_Award", 'American Fiction'),
 'program54': ('Grand_Jury_Prize_Dramatic', 'CODA'),
 'selection16': ('List_of_Mubi_films', None),
 'program17': ('List_of_Searchlight_Pictures_films', None),
 'program50': ('List_of_Bleecker_Street_films', None),
 'selection32': ('List_of_films_in_the_Criterion_Collection', None),
 'program49': ('Janus_Films', None),
}
def text(cell):
 return ' '.join(cell.stripped_strings)
def year(s):
 m=re.search(r'(?<!\d)((?:19|20)\d\d)(?!\d)',s)
 return int(m[1]) if m else 0
def clean(s):
 return re.sub(r'\s+',' ',s).strip(' *†‡§#★').replace('’',"'").replace(':',' ')
def rows(table):
 for r in table.select('tr'):
  cells=r.find_all(['th','td'],recursive=False)
  if len(cells)<2:continue
  yield cells
def eligible(c):
 s=text(c)
 if re.search(r'\b(TBA|TBD)\b',s):return False
 for fmt,pattern in [('%B %d, %Y',r'[A-Z][a-z]+ \d{1,2}, \d{4}'),('%d %B %Y',r'\d{1,2} [A-Z][a-z]+ \d{4}')]:
  m=re.search(pattern,s)
  if m:
   try:return dt.datetime.strptime(m[0],fmt).date()<=today
   except ValueError:pass
 return 1900<year(s)<today.year
def extract(html,anchor,key):
 soup=BeautifulSoup(html,'html.parser')
 for x in soup.select('sup, .sortkey, .reference, .mw-editsection'):x.decompose()
 found=[]
 if key=='selection32':
  for table in soup.select('table.wikitable'):
   for cells in rows(table):
    if len(cells)<3:continue
    number=re.match(r'^(1[1-9]\d{2}|[2-9]\d{3})\b',text(cells[0]).replace(',',''))
    if not number:continue
    title=cells[1].find('i') or cells[1].find('a')
    stamp=next((year(text(c)) for c in cells[2:5] if re.fullmatch(r'\d{4}',text(c))),0)
    if title and 1880<stamp<=today.year:found.append((int(number[1]),clean(text(title)),stamp))
  return [f'{n}:{y}' for _,n,y in sorted(found,reverse=True)[:14] if n]
 for table in soup.select('table.wikitable'):
  if anchor and anchor not in text(table):continue
  records=list(rows(table))
  if not records:continue
  headers=[text(c).lower() for c in records[0]]
  if anchor:
   indexes=[i for cells in records for i,c in enumerate(cells) if clean(text(c))==anchor and i>0]
   if not indexes:continue
   col=indexes[0]
  else:
   col=next((i for i,t in enumerate(headers) if re.match(r'^(film|title|english title|movie)(\b|$)',t)),None)
   if col is None:continue
  for cells in records[1:]:
   if len(cells)<=col:continue
   if anchor:
    y=year(text(cells[0]))
    if not 2024<=y<=today.year:continue
    if key=='program53' and any('runner' in text(c).lower() for c in cells[:col]):continue
    if key in ('program51','program52') and not (cells[col].find(['b','strong']) or re.search('[†★‡]',text(cells[col])) or 'faeb86' in str(cells[col]).lower()):continue
   else:
    dates=[c for i,c in enumerate(cells) if i<len(headers) and 'release' in headers[i] and i!=col]
    if not dates:dates=cells[:col]
    if not any(eligible(c) and year(text(c))>=2024 for c in dates):continue
    y=next((year(text(c)) for c in dates if year(text(c))>=2024),0)
   c=cells[col]
   label=c.find('i') or c.find('a')
   if not label:continue
   name=clean(text(label))
   if not 1<=len(name)<160 or name.lower() in ('film','title','none','tba','not awarded'):continue
   link=c.find('a',href=True)
   if link:
    match=re.search(r'\(((?:19|20)\d\d)[_ ](?:[^)]*?)film\)',link['href'])
    if match:y=int(match[1])
   if not anchor:
    for i,h in enumerate(headers):
     if h in ('year','film year','original year') and len(cells)>i and year(text(cells[i])):y=year(text(cells[i]))
   if 1880<y<=today.year:found.append((y,name))
 if anchor:
  # Keep only one winner per year, never runners-up or nominees.
  winners={}
  for y,n in found:winners.setdefault(y,n)
  return [f'{winners[y]}:{y}' for y in sorted(winners,reverse=True)]
 return [f'{n}:{y}' for y,n in sorted(found,reverse=True)[:14]]

def fetch(slug):
 url='https://en.wikipedia.org/wiki/'+quote(slug,safe="_'")
 req=urllib.request.Request(url,headers={'User-Agent':'PabloCinema/2.0 (https://github.com/pabloseverus/PabloCinema)'})
 with urllib.request.urlopen(req,timeout=15) as response:return response.read().decode('utf-8')
def merge(old,films):
 result=[];seen=set()
 for f in films+old:
  k=clean(f.rsplit(':',1)[0]).casefold()
  if k not in seen:seen.add(k);result.append(f)
 return result[:480]

def weekly():
 # Keep the original hand-picked titles and feature a different film each week.
 extras={
  'program19':['The Player:1992','Pierrot le Fou:1965','The Big Short:2015','Wayne’s World:1992','The Holy Mountain:1973','Kiss Kiss Bang Bang:2005'],
  'selection20':['Tropical Malady:2004','Love Is Strange:2014','The Handmaiden:2016','My Beautiful Laundrette:1985','Happy Together:1997','The Watermelon Woman:1996'],
  'selection21':['Perfect Days:2023','Frances Ha:2012','Taipei Story:1985','The Lonely Guy:1984','The Green Ray:1986','Chungking Express:1994'],
  'program22':['Eraserhead:1977','Cure:1997','Nope:2022','The Sound of Music:1965','The Guilty:2018','The Zone of Interest:2023'],
  'program23':['Vagabond:1985','Never Rarely Sometimes Always:2020','The Headless Woman:2008','Certain Women:2016','Fish Tank:2009','The Piano:1993'],
  'program24':['The Wrestler:2008','Fox and His Friends:1975','The Swimmer:1968','The Rider:2017','Magic Mike:2012','Beau Travail:1999'],
  'program25':['Stray Dogs:2013','The Turin Horse:2011','An Elephant Sitting Still:2018','The Death of Mr. Lazarescu:2005','Gerry:2002','The River:1997'],
  'program26':['Fat Girl:2001','Frontier(s):2007','Calvaire:2004','Twentynine Palms:2003','Romance:1999','Inside:2007'],
  'program27':['The Babadook:2014','Get Out:2017','Saint Maud:2019','The Others:2001','The Wailing:2016','Nope:2022'],
  'program28':['Paprika:2006','Lost Highway:1997','The Science of Sleep:2006','Belle de Jour:1967','Holy Motors:2012','The Fall:2006']}
 slot=(today.toordinal()-1)//7
 for k,options in extras.items():
  row=data[k]
  if 'editorial' not in row:row['editorial']=row['films'][:]
  row['films']=merge(row['editorial'],[options[slot%len(options)]])
  row['week']=today.strftime('%G-W%V')
def main():
 ok=0
 for key,(slug,anchor) in sources.items():
  try:
   films=extract(fetch(slug),anchor,key)
   if not films:raise ValueError('no validated rows')
   row=data[key]
   if key=='selection16':films=[f.replace('La bola negra:2027','La bola negra:2026') for f in films]
   row['films']=merge(row['films'],films)
   ok+=1
   print(key,len(films),ascii(films[:3]),flush=True)
  except Exception as e:
   print(f'::warning::{key} kept previous films ({type(e).__name__} {e})',flush=True)
  time.sleep(0.6)
 weekly()
 assert all(r['films'] and all(re.fullmatch(r'.+:\d{4}',n) for n in r['films']) for r in data.values())
 print('Successful source checks:',ok,'of',len(sources))
 path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
if __name__=='__main__':main()
