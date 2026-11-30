"""Original bench/software models. No physical interfaces or device controls."""
import math


def energy(samples):
    """Left-constant voltage/current between strictly increasing timestamps."""
    if any(len(row) != 3 or not all(math.isfinite(v) for v in row) for row in samples):
        raise ValueError('finite timestamp, voltage and current required')
    joules = 0.0
    for a, b in zip(samples, samples[1:]):
        if b[0] <= a[0]:
            raise ValueError('timestamps must increase')
        joules += (b[0]-a[0])*a[1]*a[2]
    return joules


def uart_wave(byte, samples_per_bit=16, bad_stop=False):
    if type(byte) is not int or not 0 <= byte <= 255 or type(samples_per_bit) is not int or samples_per_bit < 4:
        raise ValueError('one byte and at least four samples per bit required')
    bits = [1, 1, 0] + [(byte >> i) & 1 for i in range(8)] + [0 if bad_stop else 1, 1]
    return [bit for bit in bits for _ in range(samples_per_bit)]


def decode_uart(samples, samples_per_bit=16):
    if type(samples_per_bit) is not int or samples_per_bit < 4 or any(x not in (0, 1) for x in samples):
        raise ValueError('invalid digital acquisition')
    start = next((i for i in range(1, len(samples)) if samples[i-1] == 1 and samples[i] == 0), None)
    if start is None:
        raise ValueError('no falling start edge')
    indices = [start + ((3+2*i)*samples_per_bit)//2 for i in range(8)]
    stop = start + (19*samples_per_bit)//2
    if stop >= len(samples):
        raise ValueError('truncated frame')
    if samples[stop] != 1:
        raise ValueError('bad stop bit')
    return sum(samples[j] << i for i, j in enumerate(indices))


def preflight(identity, recovery, backup, artifact):
    return all(x is True for x in (identity, recovery, backup, artifact))


def rms_per_point(residuals):
    if not residuals or any(len(r) != 2 or not all(math.isfinite(x) for x in r) for r in residuals):
        raise ValueError('finite nonempty 2D residuals required')
    return math.sqrt(sum(x*x+y*y for x,y in residuals)/len(residuals))


def affected(changed, edges):
    result = {changed}
    todo = [changed]
    while todo:
        for target in edges.get(todo.pop(), ()):
            if target not in result:
                result.add(target)
                todo.append(target)
    return sorted(result)


def controller(error):
    if not math.isfinite(error):
        raise ValueError('finite error required')
    return max(-1, min(1, 2*error))


def age(capture, ready, finish, applied):
    values = (capture, ready, finish, applied)
    if not all(math.isfinite(v) for v in values) or any(a>b for a,b in zip(values, values[1:])):
        raise ValueError('ordered common-clock events required')
    return {'queue': ready-capture, 'compute': finish-ready, 'transport': applied-finish, 'total': applied-capture}
