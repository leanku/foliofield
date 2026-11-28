import * as THREE from 'three';

export function startParticleField(canvas: HTMLCanvasElement) {
	const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(45, 1, .1, 100);
	camera.position.z = 7;
	const count = matchMedia('(max-width: 640px)').matches ? 500 : 1400;
	const positions = new Float32Array(count * 3);
	for (let i = 0; i < positions.length; i += 3) {
		const radius = 1.8 + Math.random() * 2.3;
		const angle = Math.random() * Math.PI * 2;
		positions[i] = Math.cos(angle) * radius;
		positions[i + 1] = Math.sin(angle) * radius * .58;
		positions[i + 2] = (Math.random() - .5) * 1.8;
	}
	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
	const material = new THREE.PointsMaterial({ color: '#d4f36a', size: .018, transparent: true, opacity: .7, sizeAttenuation: true });
	const points = new THREE.Points(geometry, material);
	scene.add(points);
	let visible = true;
	let frame = 0;
	const resize = () => {
		const { width, height } = canvas.getBoundingClientRect();
		renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
		renderer.setSize(width, height, false);
		camera.aspect = width / height;
		camera.updateProjectionMatrix();
	};
	new ResizeObserver(resize).observe(canvas);
	new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);
	addEventListener('visibilitychange', () => { visible = !document.hidden; });
	addEventListener('pointermove', (event) => { points.rotation.y = (event.clientX / innerWidth - .5) * .24; }, { passive: true });
	const render = () => {
		frame = requestAnimationFrame(render);
		if (!visible) return;
		points.rotation.z += .00055;
		renderer.render(scene, camera);
	};
	resize();
	render();
	return () => cancelAnimationFrame(frame);
}
