import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Line } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

const destinations = [
  {
    label: 'India',
    flag: '🇮🇳',
    lat: 20.5937,
    lon: 78.9629,
    title: 'Home',
    story: 'A lifetime of ambition started in India, where every lesson became a compass for what came next.',
    lesson: 'Rooted in identity, driven by vision.',
    date: 'Ongoing',
    photo: '/images/WhatsApp Image 2026-07-11 at 11.07.33 PM.jpeg'
  },
  {
    label: 'France',
    flag: '🇫🇷',
    lat: 48.8566,
    lon: 2.3522,
    title: 'NEOMA Business School',
    story: 'France became the classroom for global perspective, collaboration and creative leadership.',
    lesson: 'Growth emerges from crossing borders.',
    date: '2026',
    photo: '/images/WhatsApp Image 2026-07-11 at 11.11.08 PM.jpeg'
  },
  {
    label: 'Spain',
    flag: '🇪🇸',
    lat: 41.3851,
    lon: 2.1734,
    title: 'Barcelona',
    story: 'Barcelona taught me to see stories in light, architecture and rhythm.',
    lesson: 'Design reveals meaning in every moment.',
    date: '2026',
    photo: '/images/WhatsApp Image 2026-07-11 at 11.02.29 PM (1).jpeg'
  },
  {
    label: 'Switzerland',
    flag: '🇨🇭',
    lat: 46.8182,
    lon: 8.2275,
    title: 'Swiss Alps',
    story: 'The mountains became a quiet teacher in perspective, pace and presence.',
    lesson: 'Clarity arrives at altitude.',
    date: '2026',
    photo: '/images/WhatsApp Image 2026-07-11 at 11.02.31 PM (1).jpeg'
  }
];

const futureDestinations = [
  { label: 'Next', lat: 55.0, lon: 10.0 },
  { label: 'Future', lat: 35.0, lon: -120.0 }
];

function latLonToVector3(lat, lon, radius = 2.45) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function EarthGrid() {
  const lines = useMemo(() => {
    const latitudes = Array.from({ length: 7 }, (_, index) => -60 + index * 20);
    const longitudes = Array.from({ length: 12 }, (_, index) => index * 30);
    return {
      latitudes: latitudes.map((lat) => Array.from({ length: 128 }, (_, i) => latLonToVector3(lat, (i / 128) * 360, 2.47))),
      longitudes: longitudes.map((lon) => Array.from({ length: 128 }, (_, i) => latLonToVector3(-90 + (i / 128) * 180, lon, 2.47)))
    };
  }, []);

  return (
    <group>
      {lines.latitudes.map((points, index) => (
        <Line
          key={`lat-${index}`}
          points={points}
          color="#7FDBFF"
          lineWidth={0.2}
          transparent
          opacity={0.06}
        />
      ))}
      {lines.longitudes.map((points, index) => (
        <Line
          key={`lon-${index}`}
          points={points}
          color="#7FDBFF"
          lineWidth={0.2}
          transparent
          opacity={0.06}
        />
      ))}
    </group>
  );
}

function Marker({ marker, selected, hovered, onHover, onClick, index }) {
  const meshRef = useRef();
  useFrame(({ clock }) => {
    const scale = 1 + Math.sin(clock.elapsedTime * 4 + index * 0.9) * 0.08;
    if (meshRef.current) {
      meshRef.current.scale.setScalar(selected?.label === marker.label ? 1.4 : scale);
    }
  });

  return (
    <group position={marker.position}>
      <mesh
        ref={meshRef}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(marker);
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          onHover(null);
        }}
        onClick={(event) => {
          event.stopPropagation();
          onClick(marker);
        }}
      >
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial
          color={selected?.label === marker.label ? '#D4AF37' : '#7FDBFF'}
          emissive={selected?.label === marker.label ? '#D4AF37' : '#4AC1FF'}
          emissiveIntensity={0.9}
        />
      </mesh>
      {(selected?.label === marker.label || hovered?.label === marker.label) && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.14, 0.2, 48]} />
          <meshBasicMaterial color="#D4AF37" transparent opacity={0.18} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

function GlobeScene({ selected, setSelected, hovered, setHovered }) {
  const earthRef = useRef();

  const markers = useMemo(
    () => destinations.map((destination) => ({
      ...destination,
      position: latLonToVector3(destination.lat, destination.lon)
    })),
    []
  );

  const routes = useMemo(
    () => [
      [destinations[0], destinations[1]],
      [destinations[1], destinations[2]],
      [destinations[1], destinations[3]]
    ].map(([from, to]) => {
      const fromV = latLonToVector3(from.lat, from.lon);
      const toV = latLonToVector3(to.lat, to.lon);
      const mid = fromV.clone().add(toV).multiplyScalar(0.5).normalize().multiplyScalar(2.8);
      const curve = new THREE.CatmullRomCurve3([fromV, mid, toV]);
      return curve.getPoints(80);
    }),
    []
  );

  useFrame(({ clock }) => {
    if (earthRef.current) {
      earthRef.current.rotation.y = clock.elapsedTime * 0.03;
    }
  });

  return (
    <group ref={earthRef}>
      <mesh>
        <sphereGeometry args={[2.45, 80, 80]} />
        <meshStandardMaterial color="#08121f" roughness={0.82} metalness={0.15} emissive="#03101a" emissiveIntensity={0.18} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.475, 80, 80]} />
        <meshBasicMaterial color="#4994c6" transparent opacity={0.08} />
      </mesh>
      <EarthGrid />
      {markers.map((marker, index) => (
        <Marker
          key={marker.label}
          marker={marker}
          index={index}
          selected={selected}
          hovered={hovered}
          onHover={setHovered}
          onClick={setSelected}
        />
      ))}
      {routes.map((points, index) => (
        <Line key={`route-${index}`} points={points} color="#7ecaff" lineWidth={1} transparent opacity={0.6} />
      ))}
    </group>
  );
}

export default function InteractiveGlobe() {
  const [selected, setSelected] = useState(destinations[0]);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    document.body.style.setProperty('--globe-overlay', 'radial-gradient(circle at top, rgba(212,175,55,0.12), transparent 28%), radial-gradient(circle at 80% 20%, rgba(0,85,164,0.14), transparent 20%)');
  }, []);

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-card backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.08),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(0,85,164,0.08),_transparent_25%)]" />
      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-2 text-xs uppercase tracking-[0.28em] text-[var(--muted)] shadow-sm">
            Interactive journey globe
          </div>
          <h2 className="text-3xl font-semibold leading-tight text-[var(--text)] md:text-4xl">A premium globe of travel, discovery and light.</h2>
          <p className="max-w-xl text-base leading-8 text-[var(--muted)]">
            Drag the world, zoom into a destination, and explore the milestones that shaped each chapter of the story.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl backdrop-blur-2xl">
          <div className="relative h-[420px] w-full overflow-hidden rounded-[1.75rem] bg-[var(--surface)]">
            <Canvas camera={{ position: [0, 0, 8], fov: 30 }}>
              <ambientLight intensity={0.9} />
              <directionalLight position={[5, 5, 5]} intensity={0.8} />
              <Stars radius={50} depth={50} count={2000} factor={6} saturation={0} fade speed={0.2} />
              <GlobeScene selected={selected} setSelected={setSelected} hovered={hovered} setHovered={setHovered} />
              <OrbitControls enablePan={false} enableZoom enableRotate minDistance={5} maxDistance={10} rotateSpeed={0.45} zoomSpeed={0.8} />
            </Canvas>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mt-5 rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-5 text-[var(--text)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-[var(--muted)]">{selected.title}</p>
                <p className="mt-2 text-lg font-semibold text-[var(--text)]">{selected.flag} {selected.label}</p>
              </div>
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[var(--muted)]">{selected.date}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{selected.story}</p>
            <p className="mt-4 text-sm uppercase tracking-[0.28em] text-[var(--accent)]">Lesson — {selected.lesson}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
