"""Execute original host contracts; parse optional sources without running them."""
import ast
import csv
import hashlib
import io
import json
import math
from pathlib import Path
import platform
import xml.etree.ElementTree as ET
from contracts import validate_manifest, quantize, optical_to_base, replay, FrameBuffer, noise

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
checks = []


def check(name, condition):
    if not condition:
        raise AssertionError(name)
    checks.append(name)


def rejects(name, fn):
    try:
        fn()
    except ValueError:
        checks.append(name)
    else:
        raise AssertionError(name)


template = json.loads((HERE / 'manifest.example.json').read_text())
check('empty deployment template is rejected', len(validate_manifest(template)) >= 6)
filled = {k: 'observed' for k in ('board', 'soc', 'carrier_revision', 'bsp', 'runtime')}
filled['model_sha256'] = hashlib.sha256(b'original synthetic model fixture').hexdigest()
check('complete synthetic manifest passes schema only', validate_manifest(filled) == [])
for key in ('board', 'soc', 'carrier_revision', 'bsp', 'runtime', 'model_sha256'):
    mutated = dict(filled, **{key: ''})
    check('reject missing ' + key, bool(validate_manifest(mutated)))
check('reject invalid model hash characters', bool(validate_manifest(dict(filled, model_sha256='z'*64))))
check('quantized zero point', quantize(0, .1, 128) == 128)
check('positive half rounds away from zero', quantize(.25, .1, 128) == 131)
check('negative half rounds away from zero', quantize(-.25, .1, 128) == 125)
check('high saturation', quantize(20, .1, 128) == 255)
check('low saturation', quantize(-20, .1, 128) == 0)
for scale in (0, -1, float('inf'), float('nan')):
    rejects('invalid scale ' + str(scale), lambda scale=scale: quantize(1, scale, 128))
rejects('reject nonfinite input', lambda: quantize(float('nan'), .1, 128))
rejects('reject out-of-range zero point', lambda: quantize(1, .1, 256))
check('optical point becomes expected base point', optical_to_base((.2, .1, 2)) == (3, -.2, .9))
rejects('reject incomplete point', lambda: optical_to_base((1, 2)))
rejects('reject nonfinite point', lambda: optical_to_base((1, 2, float('inf'))))

urdf = ET.parse(HERE / 'ros_ws/src/fieldwork_lab/urdf/camera.urdf').getroot()
links = {e.attrib['name'] for e in urdf.findall('link')}
check('URDF has all frame names', links == {'base_link', 'camera_link', 'camera_optical'})
parents = {}
for j in urdf.findall('joint'):
    parent, child = j.find('parent').attrib['link'], j.find('child').attrib['link']
    check('URDF joint links resolve: ' + j.attrib['name'], parent in links and child in links and child not in parents)
    parents[child] = parent
check('URDF tree matches frame chain', parents == {'camera_link': 'base_link', 'camera_optical': 'camera_link'})
r, p, y = map(float, urdf.findall('joint')[1].find('origin').attrib['rpy'].split())
# Check Rz(yaw) Ry(pitch) Rx(roll) for all three basis vectors.
def rotate(v):
    x, yy, z = v
    yy, z = math.cos(r)*yy-math.sin(r)*z, math.sin(r)*yy+math.cos(r)*z
    x, z = math.cos(p)*x+math.sin(p)*z, -math.sin(p)*x+math.cos(p)*z
    return math.cos(y)*x-math.sin(y)*yy, math.sin(y)*x+math.cos(y)*yy, z
for v in ((1, 0, 0), (0, 1, 0), (0, 0, 1)):
    check('URDF optical basis ' + str(v), all(abs(a-b) < 1e-12 for a,b in zip(rotate(v),(v[2],-v[0],-v[1]))))

csv_text = 'sequence,stamp\n10,1.0\n11,1.1\n14,0.9\n'
rows = [{'sequence': int(r['sequence']), 'stamp': float(r['stamp'])} for r in csv.DictReader(io.StringIO(csv_text))]
check('CSV replay finds both missing IDs and time jump', replay(rows) == {'gaps': 2, 'backward_jumps': 1})
check('empty replay has no invented failures', replay([]) == {'gaps': 0, 'backward_jumps': 0})
buffer = FrameBuffer(3)
for k in (40, 42, 41):
    buffer.put(k, {'frame': k})
check('out-of-order exact frame is returned', buffer.take(41) == {'frame': 41})
check('future frame is retained', buffer.take(42) == {'frame': 42})
check('missing frame remains missing', buffer.take(43) is None)
for k in range(10):
    buffer.put(k, k)
check('future buffer stays bounded', len(buffer.frames) == 3)
check('overflow discards oldest keys', set(buffer.frames) == {7, 8, 9})
buffer.reset()
check('new epoch clears retained frames', not buffer.frames)
rejects('invalid frame capacity rejected', lambda: FrameBuffer(0))
check('specified random stream repeats exactly', noise(17, 100) == noise(17, 100))
check('different seeds change the stream', noise(17, 100) != noise(18, 100))
check('noise remains in declared range', all(-.5 <= x < .5 for x in noise(1, 1000)))

# Parse optional artifacts. This does not import ROS or CARLA, compile C++
# against ROS headers, load SDF plugins or run a simulation engine.
for file in sorted(HERE.rglob('*.py')):
    ast.parse(file.read_text(), filename=str(file))
    checks.append('Python syntax parsed: ' + str(file.relative_to(HERE)))
package = ET.parse(HERE / 'ros_ws/src/fieldwork_lab/package.xml').getroot()
check('ROS package manifest has no stray text', not (package.text or '').strip())
check('ROS package declares rclcpp', 'rclcpp' in [e.text for e in package.findall('depend')])
sdf = ET.parse(HERE / 'box.sdf').getroot()
inertia = float(sdf.find('.//model[@name="box"]/link/inertial/inertia/ixx').text)
check('cube inertia agrees with mass and side length', abs(inertia-(.5**2+.5**2)/12) < 1e-9)
check('world step and gravity declared', sdf.find('.//max_step_size').text == '0.001' and sdf.find('.//gravity').text == '0 0 -9.81')
source_hashes = {str(p.relative_to(HERE)): hashlib.sha256(p.read_bytes()).hexdigest()
                 for p in sorted(HERE.rglob('*')) if p.is_file() and '__pycache__' not in p.parts}
result = dict(passed=len(checks), checks=checks, source_hashes=source_hashes,
              environment=dict(python=platform.python_version(), machine=platform.machine()),
              executed=['portable Python manifest/numeric/transform/replay/frame-buffer/noise checks',
                        'Python AST and XML parsing; URDF rotation and SDF inertia math'],
              not_executed=['ROS 2 C++ build or middleware execution', 'Gazebo, CARLA or Isaac runtime',
                            'vendor SDK/compiler/runtime execution', 'real board boot/camera/accelerator/thermal profiling'],
              observations=dict(replay=replay(rows), noise_count=1000, manifest_scope='schema, not compatibility'))
(ROOT / 'project/platforms-robotics/native-results.json').write_text(json.dumps(result, indent=2) + '\n')
print(json.dumps(result, indent=2))
