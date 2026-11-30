import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, useReducedMotion } from 'framer-motion';
import WebGLErrorBoundary from './WebGLBoundary';
import { isWebGLAvailable } from '../../utils/webgl';

/* ═══════════════════════════════════════════════════
   1. Cast Studio Shadow Shader (Layer behind Meher)
      Grounding shadow that responds realistically to
      cursor light direction across both Ivory & Navy.
   ═══════════════════════════════════════════════════ */

const shadowVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const shadowFragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uDepthMap;
  uniform vec2 uMouse;
  uniform float uOpacity;
  uniform float uDarkMix;

  void main() {
    // Shift cast shadow gently opposite cursor key light
    vec2 shadowUv = vUv + vec2(uMouse.x * 0.03 + 0.025, uMouse.y * 0.02 - 0.015);
    float occ = texture2D(uDepthMap, clamp(shadowUv, 0.0, 1.0)).r;

    // On Ivory: soft warm-slate shadow; on Navy: deep electric-indigo rim ambience
    vec3 lightShadowCol = vec3(0.08, 0.11, 0.19);
    vec3 darkAmbCol = vec3(0.14, 0.28, 0.65);
    vec3 col = mix(lightShadowCol, darkAmbCol, uDarkMix);

    float strength = mix(0.14, 0.30, uDarkMix);
    float alpha = occ * strength * uOpacity;

    // Fade outer bounds cleanly
    float edgeX = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float edgeY = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
    alpha *= edgeX * edgeY;

    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ═══════════════════════════════════════════════════
   2. Upper-Body 2.5D Portrait Shader
      Preserves Meher's face, hairstyle, white polo,
      arms, watch & natural stance with real relief.
   ═══════════════════════════════════════════════════ */

const portraitVertexShader = `
  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vViewPos;

  uniform sampler2D uDepthMap;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uDepthScale;
  uniform float uReducedMotion;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float d = texture2D(uDepthMap, uv).r;
    vDepth = d;

    // Subtle organic breathing motion
    float breath = (1.0 - uReducedMotion) * sin(uTime * 1.1) * 0.007 * d;

    // Subtle cursor-proximity depth response
    vec2 mouseUv = uMouse * 0.25 + 0.5;
    float mDist = distance(uv, mouseUv);
    float mousePush = (1.0 - uReducedMotion) * smoothstep(0.45, 0.0, mDist) * 0.015 * d;

    pos.z += d * uDepthScale + breath + mousePush;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const portraitFragmentShader = `
  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vViewPos;

  uniform sampler2D uTexture;
  uniform sampler2D uDepthMap;
  uniform vec2 uMouse;
  uniform float uOpacity;
  uniform float uDarkMix;

  void main() {
    vec4 tex = texture2D(uTexture, vUv);
    if (tex.a < 0.02) discard;

    // Compute smooth surface normal from upper-body depth map
    vec2 texel = vec2(1.0 / 440.0, 1.0 / 540.0);
    float dL = texture2D(uDepthMap, vUv - vec2(texel.x, 0.0)).r;
    float dR = texture2D(uDepthMap, vUv + vec2(texel.x, 0.0)).r;
    float dD = texture2D(uDepthMap, vUv - vec2(0.0, texel.y)).r;
    float dU = texture2D(uDepthMap, vUv + vec2(0.0, texel.y)).r;

    vec3 normal = normalize(vec3((dL - dR) * 2.0, (dD - dU) * 2.0, 0.62));
    vec3 viewDir = normalize(vViewPos);

    // Cursor-steered studio key light & rim edge
    vec3 keyDir = normalize(vec3(uMouse.x * 0.65 + 0.3, uMouse.y * 0.45 + 0.45, 0.88));
    float keyDiff = max(dot(normal, keyDir), 0.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);
    float rimMask = smoothstep(0.1, 0.45, vDepth) * fresnel;

    // Keep white polo crisp and skin tones completely natural
    vec3 color = tex.rgb;
    color = mix(color, color * (0.93 + 0.12 * keyDiff), 0.25);

    // On Bright Ivory: soft daylight silver rim; on Deep Navy: subtle electric-blue rim highlight
    vec3 ivoryRim = vec3(0.95, 0.96, 1.0);
    vec3 navyRim = vec3(0.38, 0.62, 1.0);
    vec3 rimCol = mix(ivoryRim, navyRim, uDarkMix);
    color += rimCol * rimMask * mix(0.10, 0.32, uDarkMix);

    float finalAlpha = tex.a * uOpacity;
    if (finalAlpha < 0.01) discard;

    gl_FragColor = vec4(color, finalAlpha);
  }
`;

/* ═══════════════════════════════════════════════════
   3. Interactive 3D Brushed-Metallic Sculptures
      Real PBR metallic artifacts reacting to mouse & scroll.
   ═══════════════════════════════════════════════════ */

function MetallicArtifacts({ scrollProgressRef, isMobile, reducedMotion }) {
  const ringRef = useRef();
  const prismRef = useRef();
  const mouseTarget = useRef(new THREE.Vector2(0, 0));
  const mouseCurrent = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();

  useEffect(() => {
    const onMove = (e) => {
      mouseTarget.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;
    const progress = scrollProgressRef?.current ?? 0;
    mouseCurrent.current.lerp(mouseTarget.current, 0.05);

    const fadeOut = 1 - THREE.MathUtils.smoothstep(progress, 0.78, 0.98);
    const tShift = THREE.MathUtils.smoothstep(progress, 0.12, 0.48);

    if (ringRef.current) {
      const rxBase = isMobile ? -viewport.width * 0.22 : THREE.MathUtils.lerp(viewport.width * 0.30, -viewport.width * 0.28, tShift);
      const ryBase = isMobile ? 0.55 : THREE.MathUtils.lerp(0.55, 0.42, tShift);

      ringRef.current.position.x = THREE.MathUtils.lerp(ringRef.current.position.x, rxBase + (reducedMotion ? 0 : mouseCurrent.current.x * 0.14), 0.06);
      ringRef.current.position.y = THREE.MathUtils.lerp(ringRef.current.position.y, ryBase + (reducedMotion ? 0 : mouseCurrent.current.y * 0.1), 0.06);
      ringRef.current.position.z = -0.55 - progress * 0.6;

      if (!reducedMotion) {
        ringRef.current.rotation.x = 0.65 + Math.sin(elapsed * 0.3) * 0.15 + mouseCurrent.current.y * 0.25;
        ringRef.current.rotation.y += delta * 0.22;
      }
      ringRef.current.scale.setScalar(fadeOut);
    }

    if (prismRef.current) {
      const pxBase = isMobile ? viewport.width * 0.26 : THREE.MathUtils.lerp(-viewport.width * 0.04, viewport.width * 0.34, tShift);
      const pyBase = isMobile ? -0.25 : THREE.MathUtils.lerp(-0.42, -0.35, tShift);

      prismRef.current.position.x = THREE.MathUtils.lerp(prismRef.current.position.x, pxBase - (reducedMotion ? 0 : mouseCurrent.current.x * 0.18), 0.06);
      prismRef.current.position.y = THREE.MathUtils.lerp(prismRef.current.position.y, pyBase - (reducedMotion ? 0 : mouseCurrent.current.y * 0.12), 0.06);
      prismRef.current.position.z = 0.28 - progress * 0.9;

      if (!reducedMotion) {
        prismRef.current.rotation.x += delta * 0.28;
        prismRef.current.rotation.y += delta * 0.36;
      }
      prismRef.current.scale.setScalar(fadeOut);
    }
  });

  return (
    <>
      {/* Sleek Brushed Silver / Titanium Orbital Arc behind right shoulder */}
      <mesh ref={ringRef} position={[1.1, 0.5, -0.55]}>
        <torusGeometry args={[isMobile ? 0.34 : 0.56, 0.022, 24, 96]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Faceted Electric-Blue / Chrome Geometric Prism in foreground parallax */}
      <mesh ref={prismRef} position={[-0.15, -0.4, 0.28]}>
        <octahedronGeometry args={[isMobile ? 0.11 : 0.17, 0]} />
        <meshStandardMaterial color="#2563eb" metalness={0.85} roughness={0.15} />
      </mesh>
    </>
  );
}

/* ═══════════════════════════════════════════════════
   4. Main Upper-Body Portrait Rig (Photo 1 Primary)
   ═══════════════════════════════════════════════════ */

function UpperBodyPortraitRig({ scrollProgressRef, isMobile, reducedMotion }) {
  const rigRef = useRef();
  const shadowMatRef = useRef();
  const portraitMatRef = useRef();
  const mouseTarget = useRef(new THREE.Vector2(0, 0));
  const mouseCurrent = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();

  const [colorTex, depthTex] = useLoader(THREE.TextureLoader, [
    '/assets/meher-polo-cutout.png',
    '/assets/meher-polo-depth.png',
  ]);

  const shadowUniforms = useMemo(() => ({
    uDepthMap: { value: depthTex },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uOpacity: { value: 1.0 },
    uDarkMix: { value: 0.0 },
  }), [depthTex]);

  const portraitUniforms = useMemo(() => ({
    uTexture: { value: colorTex },
    uDepthMap: { value: depthTex },
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uDepthScale: { value: 0.26 },
    uOpacity: { value: 1.0 },
    uDarkMix: { value: 0.0 },
    uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
  }), [colorTex, depthTex, reducedMotion]);

  useEffect(() => {
    const onPointerMove = (e) => {
      mouseTarget.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Natural upper-body proportion (~88% of viewport height anchored at bottom edge so shirt, arms, watch & hands are cleanly visible)
  const height = isMobile
    ? Math.min(viewport.height * 0.56, 1.95)
    : Math.min(viewport.height * 0.88, 2.95);
  const width = height * (880 / 1080);

  useFrame((state) => {
    if (!rigRef.current || !portraitMatRef.current || !shadowMatRef.current) return;

    const elapsed = state.clock.elapsedTime;
    const progress = scrollProgressRef?.current ?? 0;

    mouseCurrent.current.lerp(mouseTarget.current, reducedMotion ? 0.15 : 0.055);

    portraitMatRef.current.uniforms.uTime.value = elapsed;
    portraitMatRef.current.uniforms.uMouse.value.copy(mouseCurrent.current);
    portraitMatRef.current.uniforms.uReducedMotion.value = reducedMotion ? 1.0 : 0.0;
    shadowMatRef.current.uniforms.uMouse.value.copy(mouseCurrent.current);

    // Smooth darkMix as scene transitions from Warm Ivory (0.0) into Deep Navy (1.0)
    const darkMix = THREE.MathUtils.smoothstep(progress, 0.24, 0.46);
    portraitMatRef.current.uniforms.uDarkMix.value = darkMix;
    shadowMatRef.current.uniforms.uDarkMix.value = darkMix;

    // Anchor bottom edge cleanly at viewport bottom (-viewport.height * 0.5) in Opening Hero
    const heroAnchorY = -viewport.height * 0.5 + height * 0.49;

    let targetX = isMobile ? 0 : viewport.width * 0.17;
    let targetY = isMobile ? viewport.height * 0.10 : heroAnchorY;
    let targetZ = 0;
    let targetRotY = -0.05;
    let targetRotX = 0;
    let targetScale = 1.0;
    let targetOpacity = 1.0;

    if (!isMobile) {
      if (progress <= 0.48) {
        // Opening Hero (Right-of-center) -> Deep Navy Identity Story (Left)
        const t = THREE.MathUtils.smoothstep(progress, 0.12, 0.46);
        targetX = THREE.MathUtils.lerp(viewport.width * 0.17, -viewport.width * 0.21, t);
        targetY = THREE.MathUtils.lerp(heroAnchorY, heroAnchorY - 0.04, t);
        targetZ = THREE.MathUtils.lerp(0, 0.12, t);
        targetRotY = THREE.MathUtils.lerp(-0.05, 0.16, t);
        targetScale = THREE.MathUtils.lerp(1.0, 0.96, t);
      } else if (progress <= 0.78) {
        targetX = -viewport.width * 0.21;
        targetY = heroAnchorY - 0.04;
        targetZ = 0.12;
        targetRotY = 0.16;
        targetScale = 0.96;
      } else {
        // Recede smoothly into depth into About editorial section
        const t = THREE.MathUtils.smoothstep(progress, 0.78, 1.0);
        targetX = THREE.MathUtils.lerp(-viewport.width * 0.21, -viewport.width * 0.26, t);
        targetZ = THREE.MathUtils.lerp(0.12, -1.45, t);
        targetRotY = THREE.MathUtils.lerp(0.16, 0.30, t);
        targetScale = THREE.MathUtils.lerp(0.96, 0.80, t);
        targetOpacity = THREE.MathUtils.lerp(1.0, 0.0, t);
      }
    } else {
      const t = THREE.MathUtils.smoothstep(progress, 0.15, 0.65);
      targetY = THREE.MathUtils.lerp(viewport.height * 0.10, viewport.height * 0.24, t);
      targetOpacity = THREE.MathUtils.lerp(1.0, 0.0, t);
    }

    const floatY = reducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.014;
    const mouseTiltY = reducedMotion ? 0 : mouseCurrent.current.x * 0.13;
    const mouseTiltX = reducedMotion ? 0 : -mouseCurrent.current.y * 0.07;

    rigRef.current.position.x = THREE.MathUtils.lerp(rigRef.current.position.x, targetX, 0.075);
    rigRef.current.position.y = THREE.MathUtils.lerp(rigRef.current.position.y, targetY + floatY, 0.075);
    rigRef.current.position.z = THREE.MathUtils.lerp(rigRef.current.position.z, targetZ, 0.075);

    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY + mouseTiltY, 0.065);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX + mouseTiltX, 0.065);

    const sc = THREE.MathUtils.lerp(rigRef.current.scale.x, targetScale, 0.08);
    rigRef.current.scale.set(sc, sc, 1);

    // Subtle camera perspective response
    if (!reducedMotion && state.camera) {
      const nextX = THREE.MathUtils.lerp(state.camera.position.x, mouseCurrent.current.x * 0.10, 0.04);
      const nextY = THREE.MathUtils.lerp(state.camera.position.y, mouseCurrent.current.y * 0.06, 0.04);
      state.camera.position.set(nextX, nextY, state.camera.position.z);
      state.camera.lookAt(0, 0, 0);
    }

    const op = THREE.MathUtils.lerp(portraitMatRef.current.uniforms.uOpacity.value, targetOpacity, 0.1);
    portraitMatRef.current.uniforms.uOpacity.value = op;
    shadowMatRef.current.uniforms.uOpacity.value = op;
  });

  return (
    <group ref={rigRef}>
      {/* Cast Studio Shadow Plane behind portrait */}
      <mesh position={[0, 0, -0.22]}>
        <planeGeometry args={[width * 1.15, height * 1.05]} />
        <shaderMaterial
          ref={shadowMatRef}
          vertexShader={shadowVertexShader}
          fragmentShader={shadowFragmentShader}
          uniforms={shadowUniforms}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* 2.5D Depth-Mapped Upper-Body Portrait (Photo 1) */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[width, height, 128, 160]} />
        <shaderMaterial
          ref={portraitMatRef}
          vertexShader={portraitVertexShader}
          fragmentShader={portraitFragmentShader}
          uniforms={portraitUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/* ═══════════════════════════════════════════════════
   Fallback 2.5D CSS Portrait (when WebGL unavailable)
   ═══════════════════════════════════════════════════ */

function PortraitFallback({ isMobile }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e) => {
      setTilt({
        x: -(e.clientY / window.innerHeight - 0.5) * 8,
        y: (e.clientX / window.innerWidth - 0.5) * 10,
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReduced]);

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: isMobile ? 'flex-start' : 'flex-end',
      justifyContent: isMobile ? 'center' : 'flex-end',
      paddingTop: isMobile ? '76px' : 0,
      paddingRight: isMobile ? 0 : '10vw',
      pointerEvents: 'none',
    }}>
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        style={{
          height: isMobile ? '54vh' : '86vh',
          width: 'auto',
          perspective: 1000,
        }}
      >
        <img
          src="/assets/meher-polo-cutout.png"
          alt="Meher Bhoyar"
          style={{
            height: '100%',
            width: 'auto',
            display: 'block',
            filter: 'drop-shadow(18px 24px 36px rgba(12,19,36,0.16))',
          }}
        />
      </motion.div>
    </div>
  );
}

const PortraitScene = ({ scrollProgressRef }) => {
  const prefersReduced = useReducedMotion();
  const [webglOk] = useState(() => isWebGLAvailable());
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 860 : false
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 860);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!webglOk) {
    return <PortraitFallback isMobile={isMobile} />;
  }

  return (
    <WebGLErrorBoundary fallback={<PortraitFallback isMobile={isMobile} />}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 4.3], fov: 40 }}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        {/* Studio Daylight + Cool Silver & Electric Blue Metallic Reflections */}
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#fff7ed" />
        <directionalLight position={[-4, 2, 3]} intensity={1.1} color="#93c5fd" />
        <pointLight position={[0, -2, 3]} intensity={0.8} color="#6d5ce8" />

        <React.Suspense fallback={null}>
          <UpperBodyPortraitRig
            scrollProgressRef={scrollProgressRef}
            isMobile={isMobile}
            reducedMotion={!!prefersReduced}
          />
        </React.Suspense>

        <MetallicArtifacts
          scrollProgressRef={scrollProgressRef}
          isMobile={isMobile}
          reducedMotion={!!prefersReduced}
        />
      </Canvas>
    </WebGLErrorBoundary>
  );
};

export default PortraitScene;
