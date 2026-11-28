"""Synthetic-only JSONL benchmark; no API import, secrets, SMTP or supplied paths."""
import argparse
import json
from pathlib import Path
import statistics
import sys
import tempfile
import time

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import submission_logs as logs  # noqa: E402


def benchmark(size, repeats):
    with tempfile.TemporaryDirectory(prefix='vet-jsonl-benchmark-') as directory:
        path = Path(directory) / 'synthetic.jsonl'
        with path.open('w', encoding='utf-8') as stream:
            for i in range(size):
                stream.write(json.dumps({'email': f'seed-{i}@example.test', 'submission_id': f'synthetic-{i}'}) + '\n')
        last = {'email': f'seed-{size - 1}@example.test', 'submission_id': f'synthetic-{size - 1}'}
        started = time.perf_counter()
        assert logs.append_record(path, last, ('email',)) == 'duplicate'
        bootstrap_ms = (time.perf_counter() - started) * 1000
        output = {'records': size, 'bootstrap_ms': round(bootstrap_ms, 3)}
        original = logs.json.loads
        for operation in ('duplicate', 'append'):
            parsed = 0
            def counted(*args, **kwargs):
                nonlocal parsed
                parsed += 1
                return original(*args, **kwargs)
            logs.json.loads = counted
            timings = []
            try:
                for i in range(repeats):
                    record = last if operation == 'duplicate' else {'email': f'new-{i}@example.test', 'submission_id': f'new-{i}'}
                    started = time.perf_counter()
                    result = logs.append_record(path, record, ('email',))
                    timings.append((time.perf_counter() - started) * 1000)
                    assert result == ('duplicate' if operation == 'duplicate' else 'created')
            finally:
                logs.json.loads = original
            output[operation] = {'median_ms': round(statistics.median(timings), 3), 'json_decodes_per_call': parsed / repeats}
        return output


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sizes', type=int, nargs='+', default=[1000, 50000])
    parser.add_argument('--repeats', type=int, default=5)
    args = parser.parse_args()
    if not all(1 <= size <= 500000 for size in args.sizes) or not 1 <= args.repeats <= 50 or len(args.sizes) > 5:
        parser.error('Use at most five sizes of 1..500000 and 1..50 repeats')
    print(json.dumps([benchmark(size, args.repeats) for size in args.sizes], indent=2))
