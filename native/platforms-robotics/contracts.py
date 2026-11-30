"""Portable original models. No vendor SDK, ROS, simulator or hardware API."""
import math


def validate_manifest(data):
    required = ('board', 'soc', 'carrier_revision', 'bsp', 'runtime', 'model_sha256')
    errors = [f'missing {key}' for key in required
              if not isinstance(data.get(key), str) or not data[key].strip()]
    digest = data.get('model_sha256', '')
    if not isinstance(digest, str) or len(digest) != 64 or any(c not in '0123456789abcdef' for c in digest):
        errors.append('model_sha256 must be 64 lowercase hex characters')
    return errors  # Schema only; actual version compatibility is a separate review.


def quantize(x, scale, zero):
    if not math.isfinite(x) or not math.isfinite(scale) or scale <= 0:
        raise ValueError('finite input and positive finite scale required')
    if type(zero) is not int or not 0 <= zero <= 255:
        raise ValueError('unsigned zero point required')
    ratio = x / scale
    if not math.isfinite(ratio):
        raise ValueError('quantization ratio overflow')
    q = math.copysign(math.floor(abs(ratio) + .5), ratio) + zero
    return int(max(0, min(255, q)))


def optical_to_base(p):
    if len(p) != 3 or not all(math.isfinite(x) for x in p):
        raise ValueError('finite 3D point required')
    return (p[2] + 1, -p[0], 1 - p[1])


def replay(rows):
    gaps = jumps = 0
    for previous, current in zip(rows, rows[1:]):
        gaps += max(0, current['sequence'] - previous['sequence'] - 1)
        jumps += current['stamp'] < previous['stamp']
    return {'gaps': gaps, 'backward_jumps': jumps}


class FrameBuffer:
    """Retain bounded future frames; never return a frame with the wrong ID."""
    def __init__(self, capacity=8):
        if type(capacity) is not int or capacity < 1:
            raise ValueError('positive capacity required')
        self.capacity = capacity
        self.frames = {}

    def put(self, frame, value):
        self.frames[frame] = value
        while len(self.frames) > self.capacity:
            del self.frames[min(self.frames)]

    def take(self, target):
        self.frames = {k: v for k, v in self.frames.items() if k >= target}
        return self.frames.pop(target, None)

    def reset(self):
        self.frames.clear()


def noise(seed, count):
    """Specified LCG for a reproducible teaching stream, not sensor realism."""
    result = []
    state = seed & 0xffffffff
    for _ in range(count):
        state = (1664525 * state + 1013904223) & 0xffffffff
        result.append(state / 2**32 - .5)
    return result
