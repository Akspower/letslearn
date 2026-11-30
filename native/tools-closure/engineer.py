"""Run: python engineer.py samples.jsonl result.json"""
import argparse, json, pathlib, sys
from contracts import read_samples, atomic_json

def main():
    parser = argparse.ArgumentParser(description='Validate ordered telemetry and summarize it')
    parser.add_argument('input', type=pathlib.Path)
    parser.add_argument('output', type=pathlib.Path)
    args = parser.parse_args()
    try:
        count = 0
        first = last = None
        for sample in read_samples(args.input):
            first = sample.timestamp_ms if first is None else first
            last = sample.timestamp_ms
            count += 1
        result = {'schema': 1, 'count': count, 'span_ms': 0 if first is None else last-first}
        atomic_json(args.output, result)
        print(json.dumps(result))
        return 0
    except (OSError, ValueError) as error:
        print(f'validation: {error}', file=sys.stderr)
        return 2
if __name__ == '__main__':
    raise SystemExit(main())
