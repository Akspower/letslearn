"""Optional CARLA 0.9.15 lab; requires an already running disposable server.
Changes world stepping temporarily. Owns only its created RGB sensor.
No vehicle control, hardware, cloud provisioning or server startup.
"""
import argparse
import queue
import time
from contracts import FrameBuffer


def main():
    import carla
    parser = argparse.ArgumentParser()
    parser.add_argument('--host', default='127.0.0.1')
    parser.add_argument('--port', type=int, default=2000)
    parser.add_argument('--frames', type=int, default=20)
    args = parser.parse_args()
    if not 1 <= args.frames <= 10000:
        parser.error('--frames must be in [1, 10000]')
    client = carla.Client(args.host, args.port)
    client.set_timeout(10.0)
    world = client.get_world()
    original = world.get_settings()
    camera = None
    incoming = queue.Queue(maxsize=32)
    future = FrameBuffer(32)

    def receive(image):
        try:
            incoming.put_nowait(image)
        except queue.Full:
            # Explicit freshness policy, never block the callback thread.
            try:
                incoming.get_nowait()
            except queue.Empty:
                pass
            try:
                incoming.put_nowait(image)
            except queue.Full:
                pass

    try:
        settings = world.get_settings()
        settings.synchronous_mode = True
        settings.fixed_delta_seconds = .05
        settings.substepping = True
        settings.max_substep_delta_time = .01
        settings.max_substeps = 10  # .05 <= .01 * 10
        world.apply_settings(settings)
        blueprint = world.get_blueprint_library().find('sensor.camera.rgb')
        for key, value in {'image_size_x': '320', 'image_size_y': '240', 'sensor_tick': '0.0'}.items():
            blueprint.set_attribute(key, value)
        camera = world.spawn_actor(blueprint, carla.Transform(carla.Location(z=3)))
        camera.listen(receive)
        for _ in range(args.frames):
            target = world.tick()
            deadline = time.monotonic() + 5.0
            image = future.take(target)
            while image is None:
                remaining = deadline - time.monotonic()
                if remaining <= 0:
                    raise TimeoutError(f'No RGB frame {target}; no substitute accepted')
                try:
                    candidate = incoming.get(timeout=remaining)
                except queue.Empty as exc:
                    raise TimeoutError(f'No RGB frame {target}') from exc
                if candidate.frame >= target:
                    future.put(candidate.frame, candidate)
                image = future.take(target)
            print(f'world={target} sensor={image.frame} stamp={image.timestamp:.3f}')
    finally:
        try:
            if camera is not None:
                try:
                    camera.stop()
                finally:
                    camera.destroy()
        finally:
            world.apply_settings(original)


if __name__ == '__main__':
    main()
