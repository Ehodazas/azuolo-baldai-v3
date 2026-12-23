# Sumažina „Mona Sans“ (OFL) iki lietuviškų rašmenų ir naudojamų ašių. Naudojimas: python subset.py <latin.woff2> <latin-ext.woff2> <out dir>
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset
lat,ext,out=sys.argv[1:4]
base=set(range(0x20,0x7f))|{0xA0,0xAB,0xBB,0xB0,0xB2,0xB7,0xD7,0xD8,0xE9,0x2013,0x2014,0x2018,0x2019,0x201C,0x201D,0x201E,0x2026,0x2022,0x20AC,0x2212}
lt={ord(c) for c in 'ĄČĘĖĮŠŲŪŽąčęėįšųūž'}
for src,cps,name in((lat,base,'mona-lt-1'),(ext,lt,'mona-lt-2')):
    f=TTFont(src); f=instantiateVariableFont(f,{'wght':(400,600),'wdth':(100,118)})
    have=set(f.getBestCmap()); print(name,'truksta:',[hex(c) for c in cps-have])
    o=subset.Options(); o.layout_features=['kern','mark','mkmk','ccmp','locl','tnum','liga','calt']; o.flavor='woff2'
    s=subset.Subsetter(o); s.populate(unicodes=cps); s.subset(f); f.flavor='woff2'; f.save(f'{out}/{name}.woff2')
