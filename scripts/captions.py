"""Create UTF-8 YouTube subtitles from ElevenLabs word timings."""
import json
import sys
from pathlib import Path


def timestamp(seconds):
    minutes, ms = divmod(round(seconds * 1000), 60000)
    hours, minutes = divmod(minutes, 60)
    return f"{hours:02}:{minutes:02}:{ms // 1000:02},{ms % 1000:03}"


def write_captions(folder):
    words = json.loads((folder / "transcript.json").read_text(encoding="utf8"))
    cues, group = [], []
    for i, word in enumerate(words):
        group.append(word)
        line = " ".join(w["word"] for w in group)
        if (i + 1 == len(words) or line.endswith((".", "?", "!"))
                or (line.endswith(",") and len(group) >= 4)
                or len(line) + 1 + len(words[i + 1]["word"]) > 54):
            start = timestamp(group[0]["start"])
            end = timestamp(word["end"])
            if len(line) > 36: line = line.replace("about ", "about\n", 1)
            cues.append(f"{len(cues)+1}\n{start} --> {end}\n{line}\n")
            group = []
    (folder / "voiced.srt").write_text("\n".join(cues), encoding="utf8")


if __name__ == "__main__":
    write_captions(Path(sys.argv[1]))

