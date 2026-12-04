import json
import re
import sys
from pathlib import Path

data_dir = Path(sys.argv[1])


def read(name):
    return json.loads((data_dir / f"{name}.json").read_text(encoding="utf-8"))


def label(value):
    return re.sub(r"[^a-zA-Z0-9._ +/\-]", "", value)


repo = read("repo")
releases = [item for item in read("releases") if not item["draft"] and not item["prerelease"]]
run = next(iter(read("runs")["workflow_runs"]), None)
deploy = next(iter(read("status")), None)
root = repo["html_url"]
release = f"[{label(releases[0]['tag_name'])}]({releases[0]['html_url']})" if releases else "None published"
validation = f"[{label(run['conclusion'])}]({run['html_url']})" if run else "No completed run"
jobs = [
    f"{label(job['name'])} ({label(job['conclusion'] or job['status'])})"
    for job in read("jobs")["jobs"]
    if job["name"].startswith(("console", "web", "codeql"))
]
test_results = ", ".join(jobs) if jobs else "No job results recorded"
pages = label(deploy["state"]) if deploy else "No deployment recorded"
status = (
    f"- Stars and forks — {repo['stargazers_count']} / {repo['forks_count']}\n"
    f"- Latest stable release — {release}\n"
    f"- Latest completed validation workflow — {validation}\n"
    f"- Validation jobs — {test_results}\n"
    f"- Latest [Pages deployment]({root}/deployments/github-pages) — {pages}\n"
)
file = Path("README.md")
source = file.read_text(encoding="utf-8")
start = "<!-- status:start -->\n"
end = "<!-- status:end -->"
before, rest = source.split(start, 1)
_, after = rest.split(end, 1)
file.write_text(before + start + status + end + after, encoding="utf-8")
