from os import*
system('cd /input;for f in *;do printf "%s\\n" "`tr a-zA-Z A-Za-z<$f`">/output/${f%in}out;done')