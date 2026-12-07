"""Check generated navigation, assets and resume integrity without a browser."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import hashlib

root = Path(__file__).resolve().parents[1]
export = root / 'out'

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.references, self.anchors = [], [], []
        self.h1_count = 0
        self.images, self.social_urls = [], []
    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if 'id' in values:
            self.ids.append(values['id'])
        if tag == 'img':
            self.images.append(values)
            for candidate in values.get('srcset', '').split(','):
                if candidate.strip():
                    self.references.append(candidate.strip().split()[0])
        if tag == 'meta' and values.get('property', '').startswith('og:'):
            self.social_urls.append(values.get('content', ''))
        if tag == 'meta' and values.get('name') == 'twitter:image':
            self.social_urls.append(values.get('content', ''))
        if tag == 'h1':
            self.h1_count += 1
        for key in ['href', 'src']:
            if values.get(key):
                self.references.append(values[key])
        if tag == 'a':
            self.anchors.append(values)

page = Page()
page.feed((export / 'index.html').read_text())
assert page.h1_count == 1, 'Expected exactly one main heading'
assert len(page.ids) == len(set(page.ids)), 'Duplicate IDs'
required = {'main','home','about','work','architecture','expertise','experience','education','contact'}
assert required <= set(page.ids), 'Missing required sections'
for reference in page.references:
    url = urlsplit(reference)
    if url.scheme or url.netloc:
        continue
    if url.fragment and not url.path:
        assert url.fragment in page.ids, f'Broken anchor {reference}'
    if url.path and url.path != '/':
        assert (export / unquote(url.path.lstrip('/'))).exists(), f'Missing asset {reference}'
original = root / 'resources/Girendra_Sinsinwar_Systems_Backend_29_sept.pdf'
resume = export / 'Girendra-Sinsinwar-Resume.pdf'
assert hashlib.sha256(original.read_bytes()).digest() == hashlib.sha256(resume.read_bytes()).digest(), 'Resume content differs'
assert any(a.get('href') == '/Girendra-Sinsinwar-Resume.pdf' and 'download' in a for a in page.anchors)
assert any(a.get('href') == 'https://github.com/girendra003' for a in page.anchors)
assert any(a.get('href') == 'https://www.linkedin.com/in/girendra-sinsinwar-ba987a257/' for a in page.anchors)
assert any(a.get('href') == 'mailto:sinsinwargirendra003@gmail.com' for a in page.anchors)
html = (export / 'index.html').read_text()
assert '7017319719' not in html, 'Phone number exposed on the page'
assert not list(export.rglob('*.mp4')), 'Reference video must not ship in the export'
print(f'PASS: {len(page.anchors)} links, {len(page.ids)} unique IDs, local assets, resume integrity, contact URLs and phone omission.')
print('Browser rendering, interaction, WebGL and Lighthouse are not covered by this check.')

portrait = next(image for image in page.images if image.get('alt') == 'Girendra Sinsinwar')
assert portrait.get('loading') == 'lazy'
assert portrait.get('width') == portrait.get('height') == '640'
assert '320w' in portrait.get('srcset', '') and '640w' in portrait.get('srcset', '')
assert 'about-head-stage' not in html, 'Unapproved head should not appear in recruiter-facing About'
assert not (export / 'portrait-review.html').exists(), 'Abandoned review page should not ship'
assert not (export / 'models/girendra-head.json').exists(), 'Abandoned model should not ship'
assert {p.name for p in (export / 'images').iterdir() if p.is_file()} == {'girendra-320.webp', 'girendra-640.webp'}, 'Unexpected public image asset'
assert 'portrait-toggle' not in html
assert 'Rotate 3D portrait' not in html
assert not any('localhost' in value or '127.0.0.1' in value for value in page.social_urls), 'Local origin in social metadata'
print('PASS: responsive portrait assets, reserved dimensions, lazy loading, alt text and localhost-free social metadata.')
