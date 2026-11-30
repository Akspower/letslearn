"""Small boundary contracts; no implicit coercion of external records."""
from dataclasses import dataclass
import json, math, os, pathlib, tempfile

@dataclass(frozen=True)
class Sample:
    seq: int
    timestamp_ms: float

def validate_sample(record: dict) -> Sample:
    if not isinstance(record, dict):
        raise ValueError('record must be an object')
    seq, stamp = record.get('seq'), record.get('timestamp_ms')
    if type(seq) is not int or seq < 0:
        raise ValueError('seq must be a nonnegative integer')
    if type(stamp) not in (int, float) or not math.isfinite(stamp) or stamp < 0:
        raise ValueError('timestamp_ms must be finite and nonnegative')
    return Sample(seq, float(stamp))

def read_samples(path: pathlib.Path, max_line=4096):
    with path.open('r', encoding='utf-8') as stream:
        previous = None
        line_number = 0
        while True:
            line = stream.readline(max_line + 1)
            if not line:
                break
            line_number += 1
            if len(line) > max_line:
                raise ValueError(f'line {line_number}: too long')
            try:
                sample = validate_sample(json.loads(line))
                if previous and (sample.seq <= previous.seq or sample.timestamp_ms < previous.timestamp_ms):
                    raise ValueError('sequence/time must advance monotonically')
            except (ValueError, TypeError) as error:
                raise ValueError(f'line {line_number}: {error}') from error
            previous = sample
            yield sample

def atomic_json(path: pathlib.Path, value):
    """Atomic replacement on same filesystem; not a crash-durability promise."""
    name = None
    try:
        with tempfile.NamedTemporaryFile(mode='w', encoding='utf-8', dir=path.parent, delete=False) as stream:
            name = stream.name
            json.dump(value, stream, allow_nan=False, sort_keys=True)
            stream.write('\n')
        os.replace(name, path)
    finally:
        if name and os.path.exists(name):
            os.unlink(name)

def fresh(stamp, now, budget):
    if not all(type(x) in (int, float) and math.isfinite(x) for x in (stamp, now, budget)) or budget < 0:
        raise ValueError('invalid common-clock freshness inputs')
    return 0 <= now - stamp <= budget
