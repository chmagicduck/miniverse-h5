from __future__ import annotations

import json
import time
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://game.rpcx.io/"
DATA_DIR = ROOT / "public" / "data"
THUMB_DIR = ROOT / "public" / "assets" / "thumbs"
USER_AGENT = "MiniVerse-H5/1.0 (local catalog asset fetch)"


def fetch(url: str) -> bytes:
    request = Request(url, headers={"User-Agent": USER_AGENT})
    with urlopen(request, timeout=30) as response:
        return response.read()


def main() -> None:
    source = json.loads(fetch(BASE + "data/games-trace.json"))
    downloaded = 0
    missing = []
    games = []
    for game in source["games"]:
        if not game.get("play") or not game.get("url"):
            continue
        item = dict(game)
        thumb = game.get("thumb")
        if thumb:
            filename = f"{game['slug']}.jpg"
            destination = THUMB_DIR / filename
            if not destination.exists() or destination.stat().st_size == 0:
                try:
                    destination.write_bytes(fetch(BASE + thumb))
                    downloaded += 1
                    time.sleep(0.06)
                except (HTTPError, URLError, TimeoutError, OSError) as error:
                    missing.append({"slug": game["slug"], "error": str(error)})
                    item["thumb_local"] = None
                    games.append(item)
                    continue
            item["thumb_local"] = f"/assets/thumbs/{filename}"
        else:
            item["thumb_local"] = None
        games.append(item)

    catalog = {
        "source": "https://game.rpcx.io/",
        "source_data": "https://game.rpcx.io/data/games-trace.json",
        "fetched_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "total_games": len(games),
        "playable_games": sum(bool(game.get("play")) for game in games),
        "games": games,
    }
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    THUMB_DIR.mkdir(parents=True, exist_ok=True)
    serialized = json.dumps(catalog, ensure_ascii=False, indent=2)
    (DATA_DIR / "games.json").write_text(serialized, encoding="utf-8")
    (DATA_DIR / "games.js").write_text(f"window.GAME_CATALOG = {serialized};\n", encoding="utf-8")
    print(f"saved {len(games)} game records; downloaded {downloaded} thumbnails; {len(missing)} thumbnails unavailable")
    if missing:
        (DATA_DIR / "missing-thumbnails.json").write_text(json.dumps(missing, ensure_ascii=False, indent=2), encoding="utf-8")
        for item in missing:
            print(f"missing {item['slug']}: {item['error']}")


if __name__ == "__main__":
    main()
