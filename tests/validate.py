import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

root = Path(__file__).resolve().parents[1]
issues = []


def check(source, value, ids=None):
    parsed = urlsplit(value)
    if parsed.scheme or parsed.netloc:
        return
    target = source.parent / unquote(parsed.path) if parsed.path else source
    if not target.exists():
        issues.append(f"{source.relative_to(root)}: missing {value}")
    elif ids is not None and target == source and parsed.fragment and parsed.fragment not in ids:
        issues.append(f"{source.relative_to(root)}: missing anchor {value}")


class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.labels = []

    def handle_starttag(self, tag, items):
        attrs = dict(items)
        if "id" in attrs:
            if attrs["id"] in self.ids:
                issues.append(f"Duplicate id: {attrs['id']}")
            self.ids.add(attrs["id"])
        self.links.extend(attrs[key] for key in ("src", "href") if key in attrs)
        for attr in ("for", "aria-labelledby", "aria-describedby"):
            if attr in attrs:
                self.labels.extend(attrs[attr].split())
        if tag == "img" and "alt" not in attrs:
            issues.append("Image requires an alt attribute")


page = root / "site" / "index.html"
parser = SiteParser()
parser.feed(page.read_text(encoding="utf-8"))
for link in parser.links:
    check(page, link, parser.ids)
for label in set(parser.labels) - parser.ids:
    issues.append(f"Missing label target: {label}")

for path in [*root.glob("*.md"), *(root / "docs").rglob("*.md")]:
    for link in re.findall(r"\]\(([^\s)]+)\)", path.read_text(encoding="utf-8")):
        check(path, link)

if issues:
    raise SystemExit("\n".join(issues))
print("Documentation links and site assets validated.")
