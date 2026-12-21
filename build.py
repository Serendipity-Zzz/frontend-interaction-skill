"""Build the offline atlas using only Python's standard library."""
import base64
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent

def read(path):
    return (ROOT / path).read_text(encoding="utf-8-sig")

def script_json(value):
    return json.dumps(value, ensure_ascii=False).replace("</", "<\\/")

def build():
    data = json.loads(read("scripts/catalog.json"))
    ids = {item["id"] for item in data}
    if len(ids) != len(data):
        raise ValueError("Duplicate catalogue ID")
    assets = {}
    for path in sorted((ROOT / "assets").glob("*.jpg")):
        assets[int(path.stem)] = "data:image/jpeg;base64," + base64.b64encode(path.read_bytes()).decode()
    assets[8] = json.loads(read("assets/lake.js").split("=",1)[1])
    sites = {}
    for key in sorted(i for i in ids if i.startswith("P")):
        page = read("examples/" + key + ".html")
        page = page.replace('<script src="../assets/lake.js"></script>', '')
        names = [int(i) for i in re.findall(r"--img(\d+):url\(", page)]
        if names:
            page = re.sub(r":root\{--img\d+:url\(.*?\}", "ASSETBLOCK", page, count=1)
        sites[key] = [page, names]
    css = read("src/atlas.css")
    css += ":root{" + "".join(f"--img{k}:url({v});" for k, v in assets.items()) + "}"
    parts = {
        "STYLE": css,
        "CATALOG": script_json(data),
        "SEARCH": read("scripts/search.cjs"),
        "DEMOS": read("src/demos.js"),
        "SITES": "const templates=" + script_json(sites) + ";",
    }
    template = read("src/atlas.html")
    for key, value in parts.items():
        token = f"/*{key}*/"
        if template.count(token) != 1:
            raise ValueError(token)
        template = template.replace(token, value)
    (ROOT / "交互图鉴.html").write_bytes(template.encode())
    print(f"{len(ids)} entries, {len(sites)} sites")

if __name__ == "__main__":
    build()
