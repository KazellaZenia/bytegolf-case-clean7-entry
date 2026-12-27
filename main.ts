require('fs').readdirSync('/input').map(f=>require('fs').writeFileSync('/output/'+f.slice(0,-2)+'out',require('fs').readFileSync('/input/'+f).map(b=>b^32*(((b|32)-97)>>>0<26))))
