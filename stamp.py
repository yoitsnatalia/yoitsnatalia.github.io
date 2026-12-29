# Run before publishing: python3 stamp.py
# Tags each file link in index.html with its contents, so browsers load updates right away.
import hashlib, re
page = open("index.html").read()
tag = lambda m: f'{m[1]}="{m[2]}?v={hashlib.sha256(open(m[2], "rb").read()).hexdigest()[:8]}"'
open("index.html", "w").write(re.sub(r'(src|href)="([\w-]+\.(?:js|css))(?:\?v=\w+)?"', tag, page))
