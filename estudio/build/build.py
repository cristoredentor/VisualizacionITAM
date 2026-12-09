# Ensambla ../index.html (un solo archivo autocontenido)
import json, base64, os, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
subprocess.run([sys.executable, "bank.py"], check=True, stdout=subprocess.DEVNULL)
import labs
def js_json(o):  # seguro dentro de <script>
    return json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
rd = lambda f: open(f, encoding="utf-8").read()
data = {f: base64.b64encode(open("data/" + f, "rb").read()).decode() for f in sorted(os.listdir("data"))}
theory = "\n".join(rd(f"t_{b}.html") for b in ["fund", "ggp", "dist", "red", "geo", "inter"])
out = rd("shell.html")
for k, v in {"STYLE": rd("style.css"), "THEORY": theory, "APP": rd("app.js"), "BANK": js_json(json.load(open("bank.json"))),
             "ENGINE": rd("engine.js"), "LABS": js_json(labs.LABS), "DATA": js_json(data),
             "HELPERS": rd("lab_helpers.R").replace("</", "<\\/"), "EDITOR": rd("editor.js"), "LABJS": rd("lab.js")}.items():
    out = out.replace("{{" + k + "}}", v, 1)
assert "{{" not in out.replace("{{", "", 0) or True
open("../index.html", "w", encoding="utf-8").write(out)
print("index.html", round(len(out.encode()) / 1024), "KB")
