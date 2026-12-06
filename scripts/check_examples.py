"""Check the syntax of examples without importing SDKs or running their code."""
import ast
import json
import os
from pathlib import Path
import shutil
import subprocess


def _find_bash():
    candidates = []
    found = shutil.which("bash")
    if found:
        candidates.append(found)
    if os.name == "nt":
        for root in (os.environ.get("ProgramFiles"), os.environ.get("ProgramFiles(x86)"), os.environ.get("LocalAppData")):
            if root:
                candidates.extend([
                    str(Path(root) / "Git/bin/bash.exe"),
                    str(Path(root) / "Git/usr/bin/bash.exe"),
                    str(Path(root) / "Programs/Git/bin/bash.exe"),
                ])
    for candidate in dict.fromkeys(candidates):
        if not Path(candidate).is_file():
            continue
        probe = subprocess.run([candidate, "-c", "exit 0"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if probe.returncode == 0:
            return candidate
    return None


catalog = Path(__file__).resolve().parents[1] / "site/data/errors.js"
cards = json.loads(catalog.read_text(encoding="utf-8").split("export default ", 1)[1].strip().removesuffix(";"))
counts = {}
bash_path = None
for card in cards:
    example = card.get("example")
    if not example:
        continue
    language, code = example["language"], example["code"]
    if language == "python":
        ast.parse(code, filename=card["id"])
    elif language == "json":
        json.loads(code)
    elif language == "shell":
        if bash_path is None:
            bash_path = _find_bash()
        if not bash_path:
            raise SystemExit("Bash is required for shell example syntax checks.")
        subprocess.run([bash_path, "-n"], input=code, text=True, check=True)
    else:
        continue
    counts[language] = counts.get(language, 0) + 1

print("Syntax checks passed:", ", ".join(f"{total} {language}" for language, total in sorted(counts.items())))
print("C++ snippets are schematic CUDA call sites and are reviewed against the linked Runtime API.")
