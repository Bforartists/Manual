#!/usr/bin/env python3
"""Check the Cloudflare docs copy against Webflow's own pages, page by page.

    python3 docs2/tools/clone_check.py <folder of Webflow pages: <slug>.html> <clone.py output folder> [slug ...]

Both pages are read as HTML and compared after ignoring what can't be seen: file addresses
(cdn.prod.website-files.com / img.bforartists.co / GitHub), attribute order, integrity hashes and
how characters are written. Prints how many pages are identical and lists every other difference.
"""
import lxml.html as LH, re, sys, html as H, glob, difflib, collections, os
from urllib.parse import unquote
def imgkey(src):
    n=unquote(unquote(src.split('?')[0].rsplit('/',1)[-1])); n=re.sub(r'^([0-9a-f]{24}_)+','',n); return 'F:'+n.lower()
URLATTR=('src','href','data-img','poster','content','data-src')
def canon(path):
    r=LH.parse(path).getroot()
    r.attrib.pop('data-wf-domain',None)
    for e in r.iter():
        if not isinstance(e.tag,str):
            continue
        e.attrib.pop('integrity',None)
        for a in URLATTR:
            v=e.get(a)
            if v and re.search(r'website-files\.com|img\.bforartists\.co|githubusercontent|/docs/_repo/',v): e.set(a,imgkey(v))
        if e.get('srcset'): e.set('srcset','SRCSET')
    for s in r.xpath('//script[@type="application/ld+json"]'):
        s.text=re.sub(r'https://(cdn\.prod\.website-files\.com|img\.bforartists\.co)/','CDN/',s.text or '')
    for e in r.iter():
        if isinstance(e.tag,str) and len(e.attrib)>1:
            items=sorted(e.attrib.items()); e.attrib.clear(); [e.set(k,v) for k,v in items]
    s=LH.tostring(r,encoding='unicode'); s=H.unescape(s)
    s=re.sub(r'\s+',' ',s)
    return re.findall(r'<[^>]+>|[^<]+',s)
def diff(a,b,limit=6):
    sm=difflib.SequenceMatcher(None,a,b,autojunk=False); out=[]
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        if op!='equal': out.append((op,''.join(a[i1:i2])[:160],''.join(b[j1:j2])[:160]))
    return out
if __name__=='__main__':
    wf,cl=sys.argv[1],sys.argv[2]; only=sys.argv[3:]
    same=0; kinds=collections.Counter(); ex={}; pages=0
    for f in sorted(glob.glob(wf+'/*.html')):
        slug=os.path.basename(f)[:-5]
        if slug.startswith('_') or (only and slug not in only): continue
        pages+=1
        a=canon(f); b=canon(os.path.join(cl,'docs',slug+'.html'))
        if a==b: same+=1; continue
        dd=diff(a,b)
        if all(re.fullmatch(r'(<img [^>]*>)+',x[1]) and re.fullmatch(r'(<img [^>]*>)+',x[2]) and re.sub(r'src="F:[^"]*"','',x[1])==re.sub(r'src="F:[^"]*"','',x[2]) for x in dd):
            kinds[('same picture, other file name (Webflow reuses identical uploads / renames .jpg)','','')]+=1; ex.setdefault(('same picture, other file name (Webflow reuses identical uploads / renames .jpg)','',''),(slug,dd[0])); continue
        for d in dd:
            k=(d[0],re.sub(r'\d+','#',d[1][:70]),re.sub(r'\d+','#',d[2][:70])); kinds[k]+=1; ex.setdefault(k,(slug,d))
    print(f'IDENTICAL {same}/{pages}')
    for k,v in kinds.most_common(25): print(v, ex[k][0], ex[k][1])
