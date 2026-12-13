'use client';

import { useEffect, useRef, useState } from 'react';
import { useBiosphere } from '../ui/BiosphereContext';

const BIO_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  float bioField(vec3 p, float t) {
    float a = sin(p.x * 2.1 + t * 0.85) * cos(p.y * 1.85 - t * 0.65) * sin(p.z * 2.25 + t * 0.55);
    float b = sin(p.y * 3.3 - t * 1.1 + p.x * 1.2) * cos(p.z * 2.7 + t * 0.8);
    float c = cos(length(p.xy) * 2.5 - t * 0.75) * 0.4;
    return a * 0.52 + b * 0.28 + c * 0.2;
  }

  void main() {
    vec3 dir = normalize(position);
    float field = bioField(dir * 1.3, uTime);
    float pointerAffinity = max(0.0, dot(normalize(vec3(uPointer.x, uPointer.y, 0.7)), dir));
    float pointerPull = pow(pointerAffinity, 3.0) * 0.22;
    float ripple = sin(dir.y * 8.0 - uTime * 7.0) * uPulse * 0.22;

    float disp = field * (0.34 + uPulse * 0.16) + pointerPull + ripple;
    vec3 displaced = position + normal * disp;

    float eps = 0.035;
    vec3 t1 = normalize(cross(normal, abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 t2 = normalize(cross(normal, t1));
    vec3 n1 = normalize(position + t1 * eps);
    vec3 n2 = normalize(position + t2 * eps);
    float d1 = bioField(n1 * 1.3, uTime) * 0.34;
    float d2 = bioField(n2 * 1.3, uTime) * 0.34;
    vec3 p1 = (n1 * length(position)) + n1 * d1;
    vec3 p2 = (n2 * length(position)) + n2 * d2;
    vec3 computedNormal = normalize(cross(p1 - displaced, p2 - displaced));

    vNormal = normalize(normalMatrix * mix(normal, computedNormal, 0.65));
    vec4 wp = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = wp.xyz;
    vDisplacement = disp;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const BIO_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L1 = normalize(vec3(2.4 + uPointer.x * 2.0, 2.2 + uPointer.y * 1.5, 3.4));
    vec3 L2 = normalize(vec3(-2.6, -1.8, 1.4));

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    vec3 H = normalize(L1 + V);
    float spec = pow(max(dot(N, H), 0.0), 40.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.35);

    vec3 obsidian = vec3(0.055, 0.039, 0.035);
    vec3 lacquer = vec3(0.38, 0.078, 0.045);
    vec3 vermilion = vec3(1.0, 0.294, 0.208);
    vec3 coral = vec3(1.0, 0.56, 0.45);
    vec3 bone = vec3(0.95, 0.92, 0.87);

    float fold = smoothstep(-0.22, 0.32, vDisplacement);
    vec3 base = mix(obsidian, lacquer, diff2 * 0.7 + fold * 0.45);
    base = mix(base, vermilion, pow(diff1, 1.35) * 0.85 + fold * 0.42);

    float pulseGlow = uPulse * (0.45 + 0.55 * fold);
    vec3 rim = mix(vermilion, coral, fresnel);
    vec3 color = base + rim * fresnel * (1.25 + pulseGlow);
    color += mix(coral, bone, 0.5) * spec * 0.65;
    color += vermilion * pulseGlow * 0.35;

    float contour = smoothstep(0.92, 0.99, abs(sin(vDisplacement * 26.0 + uTime * 0.75)));
    color += coral * contour * 0.14;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function AtlasWorld() {
  const hostRef = useRef(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const {
    pulseSignal,
    activeSkillIndex,
    activeProjectIndex,
    activeExperienceIndex,
    discoverAnomaly,
    triggerCorePulse,
    selectSkillIndex,
    selectProjectIndex,
    selectExperienceIndex,
  } = useBiosphere();

  const stateRef = useRef({
    pulse: 0,
    activeSkillIndex: 0,
    activeProjectIndex: 0,
    activeExperienceIndex: 0,
  });

  useEffect(() => {
    if (pulseSignal > 0) stateRef.current.pulse = 1.0;
  }, [pulseSignal]);

  useEffect(() => {
    stateRef.current.activeSkillIndex = activeSkillIndex;
  }, [activeSkillIndex]);

  useEffect(() => {
    stateRef.current.activeProjectIndex = activeProjectIndex;
  }, [activeProjectIndex]);

  useEffect(() => {
    stateRef.current.activeExperienceIndex = activeExperienceIndex;
  }, [activeExperienceIndex]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    let disposed = false;
    let renderer;
    let frameId;
    let gsapCtx;
    const disposables = [];

    const track = (item) => {
      disposables.push(item);
      return item;
    };

    const init = async () => {
      try {
        const [THREE, gsapMod, stMod] = await Promise.all([
          import('three'),
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (disposed || !container) return;

        const gsap = gsapMod.default || gsapMod;
        const ScrollTrigger = stMod.ScrollTrigger || stMod.default;
        gsap.registerPlugin(ScrollTrigger);

        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        renderer = new THREE.WebGLRenderer({
          antialias: !isMobile,
          alpha: false,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.1;

        container.innerHTML = '';
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.display = 'block';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const bgColor = new THREE.Color('#0D0A09');
        scene.background = bgColor;
        scene.fog = new THREE.FogExp2('#0D0A09', 0.017);

        const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 180);
        camera.position.set(0.42, 0.28, 6.25);

        // Soft Sculptural Museum Lighting radiating from the Core outward
        const ambient = new THREE.AmbientLight(0xf5efe6, 0.48);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xfff1e4, 1.45);
        keyLight.position.set(12, 20, 14);
        scene.add(keyLight);

        const coreLight = new THREE.PointLight(0xff4b35, 7.5, 55);
        coreLight.position.set(0, 0.4, 0);
        scene.add(coreLight);

        const portalLight = new THREE.PointLight(0xff4b35, 5.5, 45);
        portalLight.position.set(0, 1.5, 36);
        scene.add(portalLight);

        // Shared Material Vocabulary: Travertine, Volcanic Basalt, Translucent Vermilion, Aged Brass
        const travertineMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xded3c3,
            roughness: 0.88,
            metalness: 0.05,
          })
        );
        const basaltMat = track(
          new THREE.MeshStandardMaterial({
            color: 0x1b1513,
            roughness: 0.78,
            metalness: 0.18,
          })
        );
        const vermilionMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xff4b35,
            emissive: 0x9c1e10,
            emissiveIntensity: 0.6,
            roughness: 0.34,
            metalness: 0.12,
          })
        );
        const translucentMembraneMat = track(
          new THREE.MeshPhysicalMaterial({
            color: 0xff4b35,
            emissive: 0x5c1108,
            emissiveIntensity: 0.38,
            roughness: 0.2,
            metalness: 0.06,
            transparent: true,
            opacity: 0.68,
          })
        );
        const patinaMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xd9b68c,
            roughness: 0.42,
            metalness: 0.72,
          })
        );
        const orbitTrackMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xd9b68c,
            emissive: 0x2a140f,
            emissiveIntensity: 0.35,
            roughness: 0.55,
            metalness: 0.6,
            transparent: true,
            opacity: 0.42,
          })
        );

        const interactiveMeshes = [];

        // =========================================================================
        // 01 — THE CORE: IDENTITY (Center Origin 0,0,0)
        // Monumental organic energy core + nested concentric architectural orbit rings
        // =========================================================================
        const coreGroup = new THREE.Group();
        scene.add(coreGroup);

        const heroGeo = track(new THREE.IcosahedronGeometry(1.42, isMobile ? 28 : 48));
        const bioUniforms = {
          uTime: { value: 0 },
          uPulse: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
        };
        const bioShaderMat = track(
          new THREE.ShaderMaterial({
            vertexShader: BIO_VERTEX,
            fragmentShader: BIO_FRAGMENT,
            uniforms: bioUniforms,
          })
        );
        const coreOrganism = new THREE.Mesh(heroGeo, bioShaderMat);
        coreOrganism.userData = { zone: 'core', action: 'pulse' };
        coreGroup.add(coreOrganism);
        interactiveMeshes.push(coreOrganism);

        const innerCoreRing = new THREE.Mesh(
          track(new THREE.TorusGeometry(2.35, 0.03, 16, 110)),
          travertineMat
        );
        innerCoreRing.rotation.set(1.18, 0.35, 0.2);
        coreGroup.add(innerCoreRing);

        const outerCoreRing = new THREE.Mesh(
          track(new THREE.TorusGeometry(2.85, 0.016, 12, 110)),
          patinaMat
        );
        outerCoreRing.rotation.set(-0.92, 0.72, -0.35);
        coreGroup.add(outerCoreRing);

        // Nested Concentric Sculptural Orbit Tracks (visible as camera spirals outward)
        const orbitRadii = [
          { r: 10.5, rx: Math.PI / 2 - 0.14, rz: 0.12, tube: 0.035 },
          { r: 22.5, rx: Math.PI / 2 + 0.18, rz: -0.15, tube: 0.045 },
          { r: 30.5, rx: Math.PI / 2 - 0.12, rz: 0.2, tube: 0.05 },
          { r: 41.0, rx: Math.PI / 2 + 0.1, rz: -0.08, tube: 0.06 },
        ];
        const orbitRings = orbitRadii.map((cfg) => {
          const ring = new THREE.Mesh(
            track(new THREE.TorusGeometry(cfg.r, cfg.tube, 12, isMobile ? 90 : 150)),
            orbitTrackMat
          );
          ring.rotation.set(cfg.rx, 0, cfg.rz);
          scene.add(ring);
          return ring;
        });

        // Sculptural Architectural Gateways placed between orbits along the flight path
        const buildGateway = (pos, rotY) => {
          const gate = new THREE.Group();
          gate.position.copy(pos);
          gate.rotation.y = rotY;
          const arch = new THREE.Mesh(
            track(new THREE.TorusGeometry(4.2, 0.24, 16, 72, Math.PI)),
            travertineMat
          );
          const rib = new THREE.Mesh(
            track(new THREE.TorusGeometry(3.6, 0.06, 12, 72, Math.PI)),
            vermilionMat
          );
          gate.add(arch, rib);
          scene.add(gate);
          return gate;
        };

        buildGateway(new THREE.Vector3(5.6, -0.4, 3.6), 0.75);
        buildGateway(new THREE.Vector3(10.8, 0.4, -14.2), 2.15);
        buildGateway(new THREE.Vector3(-14.2, 0.6, -15.6), 3.45);
        buildGateway(new THREE.Vector3(-23.5, 0.4, 14.2), 4.85);

        // =========================================================================
        // 02 — FIRST ORBIT: ABOUT
        // Interconnected floating arches & suspended Vermilion sanctuary orb
        // =========================================================================
        const firstOrbitGroup = new THREE.Group();
        firstOrbitGroup.position.set(8.2, 0.0, -6.2);
        firstOrbitGroup.rotation.y = -0.65;
        scene.add(firstOrbitGroup);

        const sanctuaryArchGeo = track(new THREE.TorusGeometry(3.2, 0.22, 18, 76, Math.PI));
        for (let i = 0; i < 3; i++) {
          const arch = new THREE.Mesh(
            sanctuaryArchGeo,
            i % 2 === 0 ? travertineMat : basaltMat
          );
          arch.position.set((i - 1) * 1.35, -1.0 + i * 0.22, -i * 1.8);
          arch.rotation.y = (i - 1) * 0.34;
          firstOrbitGroup.add(arch);
        }

        const sanctuarySlab = new THREE.Mesh(
          track(new THREE.CylinderGeometry(2.3, 2.7, 0.26, 36)),
          basaltMat
        );
        sanctuarySlab.position.set(0, -1.25, -1.2);
        firstOrbitGroup.add(sanctuarySlab);

        const landscapeOrb = new THREE.Mesh(
          track(new THREE.SphereGeometry(0.76, 32, 32)),
          vermilionMat
        );
        landscapeOrb.position.set(0, 0.65, -1.2);
        landscapeOrb.userData = { zone: 'about', action: 'oculus' };
        firstOrbitGroup.add(landscapeOrb);
        interactiveMeshes.push(landscapeOrb);

        // =========================================================================
        // 03 — SECOND ORBIT: SKILLS
        // 5 irregular orbital installations arranged along Second Orbit arc
        // =========================================================================
        const secondOrbitGroup = new THREE.Group();
        secondOrbitGroup.position.set(0.0, 0.0, -22.5);
        scene.add(secondOrbitGroup);

        const skillStructures = [];
        const skillGeos = [
          track(new THREE.OctahedronGeometry(0.92, 0)), // Cybersecurity
          track(new THREE.TorusKnotGeometry(0.64, 0.19, 90, 14)), // AI / ML
          track(new THREE.IcosahedronGeometry(0.86, 1)), // Data Science
          track(new THREE.TorusGeometry(0.85, 0.12, 14, 60)), // Networking
          track(new THREE.BoxGeometry(1.12, 1.5, 0.42)), // Engineering
        ];

        for (let i = 0; i < 5; i++) {
          const pedGroup = new THREE.Group();
          const spreadAngle = (i - 2) * 0.28;
          pedGroup.position.set(
            Math.sin(spreadAngle) * 10.5,
            Math.sin(i * 1.1) * 0.4,
            -Math.cos(spreadAngle) * 2.2 + 1.8
          );
          pedGroup.rotation.y = -spreadAngle * 0.45;

          const baseDisc = new THREE.Mesh(
            track(new THREE.CylinderGeometry(0.78, 0.92, 0.2, 24)),
            basaltMat
          );
          baseDisc.position.y = -1.2;
          pedGroup.add(baseDisc);

          const halo = new THREE.Mesh(
            track(new THREE.TorusGeometry(1.18, 0.025, 10, 48)),
            patinaMat
          );
          halo.rotation.x = Math.PI / 2 + 0.35;
          halo.position.y = -0.3;
          pedGroup.add(halo);

          const mat = track(
            new THREE.MeshStandardMaterial({
              color: i === 0 ? 0xff4b35 : 0xded3c3,
              emissive: i === 0 ? 0x8f1f12 : 0x1a0c0a,
              emissiveIntensity: i === 0 ? 0.55 : 0.15,
              roughness: 0.45,
              metalness: 0.25,
            })
          );
          const totem = new THREE.Mesh(skillGeos[i], mat);
          totem.userData = { zone: 'skills', skillIndex: i };
          pedGroup.add(totem);
          interactiveMeshes.push(totem);

          secondOrbitGroup.add(pedGroup);
          skillStructures.push({ group: pedGroup, mesh: totem, mat });
        }

        // =========================================================================
        // 04 — THIRD ORBIT: PROJECTS
        // 6 individual miniature floating worlds arrayed across a sweeping arc
        // =========================================================================
        const thirdOrbitGroup = new THREE.Group();
        thirdOrbitGroup.position.set(-28.0, 0.0, -4.0);
        thirdOrbitGroup.rotation.y = Math.PI / 2;
        scene.add(thirdOrbitGroup);

        const projectTotems = [];
        const projGeos = [
          track(new THREE.BoxGeometry(0.9, 1.6, 0.9)), // Project Shrink
          track(new THREE.TorusGeometry(0.85, 0.16, 16, 64)), // SARDET
          track(new THREE.OctahedronGeometry(0.9, 1)), // InfoOS
          track(new THREE.CylinderGeometry(0.28, 0.72, 1.5, 6)), // RailQR
          track(new THREE.DodecahedronGeometry(0.82, 0)), // WOFO
          track(new THREE.TorusKnotGeometry(0.58, 0.16, 72, 12)), // COSO
        ];

        for (let i = 0; i < 6; i++) {
          const pav = new THREE.Group();
          const spreadAngle = ((i - 2.5) / 2.5) * 0.72;
          pav.position.set(
            Math.sin(spreadAngle) * 6.4,
            i % 2 === 0 ? 0.4 : -0.3,
            -Math.cos(spreadAngle) * 2.6 + 2.0
          );

          const plinth = new THREE.Mesh(
            track(new THREE.CylinderGeometry(0.7, 0.85, 0.24, 24)),
            travertineMat
          );
          plinth.position.y = -1.25;
          pav.add(plinth);

          const worldRing = new THREE.Mesh(
            track(new THREE.TorusGeometry(1.15, 0.025, 10, 48)),
            orbitTrackMat
          );
          worldRing.rotation.x = Math.PI / 2 - 0.25;
          pav.add(worldRing);

          const pMat = track(
            new THREE.MeshStandardMaterial({
              color: i === 0 ? 0xff4b35 : 0x261d1b,
              emissive: i === 0 ? 0x992012 : 0x2b100b,
              emissiveIntensity: i === 0 ? 0.65 : 0.2,
              roughness: 0.35,
              metalness: 0.3,
            })
          );
          const sculpt = new THREE.Mesh(projGeos[i], pMat);
          sculpt.userData = { zone: 'projects', projectIndex: i };
          pav.add(sculpt);
          interactiveMeshes.push(sculpt);

          thirdOrbitGroup.add(pav);
          projectTotems.push({ group: pav, mesh: sculpt, mat: pMat });
        }

        // =========================================================================
        // 05 — OUTER ORBIT: EXPERIENCE, HACKATHONS & SEAL ARCHIVE
        // Distributed sculptural platforms + brass seal polyhedra along outer ring
        // =========================================================================
        const outerOrbitGroup = new THREE.Group();
        outerOrbitGroup.position.set(-10.0, 0.0, 31.0);
        outerOrbitGroup.rotation.y = 0.52;
        scene.add(outerOrbitGroup);

        const outerNodes = [];
        const stepPoints = [];
        for (let i = 0; i < 6; i++) {
          const sx = (i - 2.5) * 1.9;
          const sy = Math.sin(i * 0.7) * 0.85;
          const sz = Math.cos(i * 0.5) * -1.8;
          stepPoints.push(new THREE.Vector3(sx, sy, sz));

          const stepMesh = new THREE.Mesh(
            track(new THREE.BoxGeometry(1.2, 0.22, 1.2)),
            i % 2 === 0 ? travertineMat : basaltMat
          );
          stepMesh.position.set(sx, sy, sz);
          stepMesh.rotation.z = Math.sin(i) * 0.08;
          stepMesh.userData = { zone: 'experience', experienceIndex: i };
          outerOrbitGroup.add(stepMesh);
          interactiveMeshes.push(stepMesh);

          const nodeMat = track(
            new THREE.MeshStandardMaterial({
              color: i === 0 ? 0xff4b35 : 0xd9b68c,
              emissive: i === 0 ? 0x9c1e10 : 0x2b100b,
              emissiveIntensity: i === 0 ? 0.65 : 0.22,
              roughness: 0.36,
              metalness: 0.16,
            })
          );
          const node = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.24, 0)), nodeMat);
          node.position.set(sx, sy + 0.42, sz);
          node.userData = { zone: 'experience', experienceIndex: i };
          outerOrbitGroup.add(node);
          interactiveMeshes.push(node);
          outerNodes.push({ mesh: node, mat: nodeMat, baseY: sy + 0.42 });
        }

        const passageCurve = new THREE.CatmullRomCurve3(stepPoints);
        const tubeGeo = track(new THREE.TubeGeometry(passageCurve, 64, 0.032, 8, false));
        outerOrbitGroup.add(new THREE.Mesh(tubeGeo, vermilionMat));

        // =========================================================================
        // 06 — BEYOND THE ORBIT: CONTACT PORTAL
        // Monumental organic arch looking back through the concentric orbits to the Core
        // =========================================================================
        const portalGroup = new THREE.Group();
        portalGroup.position.set(0.0, 0.4, 34.0);
        scene.add(portalGroup);

        const outerPortal = new THREE.Mesh(
          track(new THREE.TorusGeometry(3.45, 0.36, 24, 100)),
          travertineMat
        );
        outerPortal.scale.set(0.95, 1.24, 1);
        portalGroup.add(outerPortal);

        const innerPortal = new THREE.Mesh(
          track(new THREE.TorusGeometry(2.8, 0.09, 20, 100)),
          translucentMembraneMat
        );
        innerPortal.scale.set(0.95, 1.24, 1);
        portalGroup.add(innerPortal);

        const portalCore = new THREE.Mesh(
          track(new THREE.IcosahedronGeometry(0.92, 2)),
          vermilionMat
        );
        portalCore.userData = { zone: 'contact', action: 'monolith' };
        portalGroup.add(portalCore);
        interactiveMeshes.push(portalCore);

        // =========================================================================
        // SCULPTURAL ORBITAL DUST ACROSS THE ENTIRE ATLAS SPHERE
        // =========================================================================
        const dustCount = isMobile ? 220 : 480;
        const dustPositions = new Float32Array(dustCount * 3);
        for (let i = 0; i < dustCount; i++) {
          const r = 4 + Math.random() * 52;
          const theta = Math.random() * Math.PI * 2;
          dustPositions[i * 3] = Math.cos(theta) * r;
          dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
          dustPositions[i * 3 + 2] = Math.sin(theta) * r;
        }
        const dustGeo = track(new THREE.BufferGeometry());
        dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
        const dustMat = track(
          new THREE.PointsMaterial({
            color: 0xff6e5a,
            size: isMobile ? 0.065 : 0.055,
            transparent: true,
            opacity: 0.62,
          })
        );
        const dust = new THREE.Points(dustGeo, dustMat);
        scene.add(dust);

        // =========================================================================
        // ORBITAL SPIRAL CURVE & DOM-KEYFRAMED GSAP SCROLLTRIGGER CHOREOGRAPHY
        // Using getPoint(t) so even waypoints t = 0, 0.2, 0.4, 0.6, 0.8, 1.0
        // hit the exact sculptural framing positions while odd waypoints bank through gateways
        // =========================================================================
        const posCurve = new THREE.CatmullRomCurve3(
          [
            new THREE.Vector3(0.42, 0.28, 6.25),   // t = 0.0 : Orbit 00 (Core)
            new THREE.Vector3(6.8, 1.4, 4.4),      // t = 0.1 : Gateway I
            new THREE.Vector3(14.0, 1.5, -1.6),    // t = 0.2 : Orbit I (About)
            new THREE.Vector3(11.6, 2.2, -13.6),   // t = 0.3 : Gateway II
            new THREE.Vector3(1.2, 1.15, -12.6),   // t = 0.4 : Orbit II (Skills)
            new THREE.Vector3(-13.8, 2.4, -15.4),  // t = 0.5 : Gateway III
            new THREE.Vector3(-17.8, 1.3, -4.0),   // t = 0.6 : Orbit III (Projects)
            new THREE.Vector3(-23.0, 2.2, 13.8),   // t = 0.7 : Gateway IV
            new THREE.Vector3(-16.2, 1.5, 22.8),   // t = 0.8 : Orbit IV (Outer Orbit)
            new THREE.Vector3(-7.0, 1.3, 41.0),    // t = 0.9 : Beyond Orbit Bank
            new THREE.Vector3(0.0, 0.75, 43.2),    // t = 1.0 : Orbit V (Portal looking inward to Core)
          ],
          false,
          'catmullrom',
          0.45
        );

        const lookCurve = new THREE.CatmullRomCurve3(
          [
            new THREE.Vector3(0.1, 0.0, 0.0),      // t = 0.0
            new THREE.Vector3(5.0, 0.2, 0.2),      // t = 0.1
            new THREE.Vector3(8.2, 0.1, -6.2),     // t = 0.2
            new THREE.Vector3(4.5, 0.2, -17.5),    // t = 0.3
            new THREE.Vector3(0.0, -0.35, -22.5),  // t = 0.4
            new THREE.Vector3(-18.0, 0.3, -10.0),  // t = 0.5
            new THREE.Vector3(-28.0, -0.25, -4.0), // t = 0.6
            new THREE.Vector3(-16.0, 0.3, 23.0),   // t = 0.7
            new THREE.Vector3(-10.0, 0.2, 31.0),   // t = 0.8
            new THREE.Vector3(0.0, 0.5, 34.0),     // t = 0.9
            new THREE.Vector3(0.0, 0.38, 32.0),    // t = 1.0 (frames Portal + looks back toward Core!)
          ],
          false,
          'catmullrom',
          0.45
        );

        const scrollTarget = document.getElementById('atlas-scroll-root') || document.body;

        const sectionRatio = (id, fallback) => {
          const el = document.getElementById(id);
          const maxScroll = Math.max(1, scrollTarget.scrollHeight - window.innerHeight);
          if (!el) return fallback;
          const raw = (el.offsetTop - window.innerHeight * 0.18) / maxScroll;
          return Math.min(0.99, Math.max(0.02, raw));
        };

        const rAbout = sectionRatio('about', 0.14);
        const rSkills = Math.max(rAbout + 0.05, sectionRatio('skills', 0.28));
        const rProjects = Math.max(rSkills + 0.05, sectionRatio('projects', 0.48));
        const rOuter = Math.max(rProjects + 0.05, sectionRatio('internships', 0.72));
        const rPortal = 1.0;

        const flightProxy = {
          t: 0,
          bgR: 0.051,
          bgG: 0.039,
          bgB: 0.035,
        };

        gsapCtx = gsap.context(() => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: scrollTarget,
              start: 'top top',
              end: 'bottom bottom',
              scrub: prefersReducedMotion ? false : 0.95,
              invalidateOnRefresh: true,
            },
          });

          tl.to(flightProxy, {
            t: 0.2,
            bgR: 0.088,
            bgG: 0.062,
            bgB: 0.055,
            duration: rAbout,
            ease: 'power1.inOut',
          })
            .to(flightProxy, {
              t: 0.4,
              bgR: 0.062,
              bgG: 0.044,
              bgB: 0.039,
              duration: Math.max(0.05, rSkills - rAbout),
              ease: 'power1.inOut',
            })
            .to(flightProxy, {
              t: 0.6,
              bgR: 0.055,
              bgG: 0.039,
              bgB: 0.035,
              duration: Math.max(0.05, rProjects - rSkills),
              ease: 'power1.inOut',
            })
            .to(flightProxy, {
              t: 0.8,
              bgR: 0.105,
              bgG: 0.041,
              bgB: 0.034,
              duration: Math.max(0.05, rOuter - rProjects),
              ease: 'power1.inOut',
            })
            .to(flightProxy, {
              t: 1.0,
              bgR: 0.051,
              bgG: 0.039,
              bgB: 0.035,
              duration: Math.max(0.05, rPortal - rOuter),
              ease: 'power1.inOut',
            });
        });

        // Pointer + Direct 3D Raycast Interaction
        const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
        const raycaster = new THREE.Raycaster();
        const ndc = new THREE.Vector2();

        const handlePointerMove = (e) => {
          pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
          pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
        };

        const handleCanvasClick = (e) => {
          const targetEl = e.target;
          if (
            targetEl &&
            typeof targetEl.closest === 'function' &&
            targetEl.closest('a, button, input, textarea, [data-ui-interactive]')
          ) {
            return;
          }
          ndc.x = (e.clientX / window.innerWidth) * 2 - 1;
          ndc.y = -(e.clientY / window.innerHeight) * 2 + 1;
          raycaster.setFromCamera(ndc, camera);
          const hits = raycaster.intersectObjects(interactiveMeshes, false);
          if (hits.length > 0) {
            const data = hits[0].object.userData;
            if (data.action === 'pulse') {
              triggerCorePulse();
            } else if (data.action === 'oculus') {
              discoverAnomaly('oculus-sun');
            } else if (data.action === 'monolith') {
              discoverAnomaly('monolith-seal');
            } else if (typeof data.skillIndex === 'number') {
              selectSkillIndex(data.skillIndex);
            } else if (typeof data.projectIndex === 'number') {
              selectProjectIndex(data.projectIndex);
            } else if (typeof data.experienceIndex === 'number') {
              selectExperienceIndex(data.experienceIndex);
            }
          }
        };

        const handleResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        window.addEventListener('click', handleCanvasClick);
        window.addEventListener('resize', handleResize);

        const posVec = new THREE.Vector3();
        const lookVec = new THREE.Vector3();
        const camRight = new THREE.Vector3();
        const forward = new THREE.Vector3();
        const up = new THREE.Vector3(0, 1, 0);
        const tempScale = new THREE.Vector3();

        const startTime = performance.now();
        let lastTime = startTime;

        const renderFrame = (now) => {
          if (disposed) return;
          frameId = requestAnimationFrame(renderFrame);
          if (document.hidden) return;

          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;
          const elapsed = (now - startTime) / 1000;

          pointer.x += (pointer.targetX - pointer.x) * 0.06;
          pointer.y += (pointer.targetY - pointer.y) * 0.06;
          stateRef.current.pulse = Math.max(0, stateRef.current.pulse - dt * 0.9);

          const clampedT = Math.max(0, Math.min(1, flightProxy.t));
          posCurve.getPoint(clampedT, posVec);
          lookCurve.getPoint(clampedT, lookVec);

          // Screen-relative subtle parallax float perpendicular to current orbital gaze
          const sway = prefersReducedMotion ? 0 : 1;
          forward.subVectors(lookVec, posVec).normalize();
          camRight.crossVectors(forward, up).normalize();
          camera.position
            .copy(posVec)
            .addScaledVector(camRight, pointer.x * 0.55 * sway)
            .addScaledVector(up, pointer.y * 0.35 * sway);
          camera.lookAt(
            lookVec.x + camRight.x * pointer.x * 0.22 * sway,
            lookVec.y + pointer.y * 0.16 * sway,
            lookVec.z + camRight.z * pointer.x * 0.22 * sway
          );

          bgColor.setRGB(flightProxy.bgR, flightProxy.bgG, flightProxy.bgB);
          scene.fog.color.copy(bgColor);

          bioUniforms.uTime.value = prefersReducedMotion ? 1.2 : elapsed;
          bioUniforms.uPulse.value = stateRef.current.pulse;
          bioUniforms.uPointer.value.set(pointer.x, pointer.y);

          if (!prefersReducedMotion) {
            coreGroup.rotation.y = elapsed * 0.12;
            innerCoreRing.rotation.z += dt * 0.24;
            outerCoreRing.rotation.x -= dt * 0.16;
            orbitRings.forEach((ring, idx) => {
              ring.rotation.z += dt * (idx % 2 === 0 ? 0.025 : -0.02);
            });

            landscapeOrb.position.y = 0.65 + Math.sin(elapsed * 1.1) * 0.18;
            portalCore.rotation.y += dt * 0.45;
            portalCore.rotation.x += dt * 0.25;
            innerPortal.rotation.z -= dt * 0.12;
            dust.rotation.y = elapsed * 0.018;
          }

          // Orbit II: Skills Structures Focus
          skillStructures.forEach((s, idx) => {
            const isSelected = idx === stateRef.current.activeSkillIndex;
            const targetScale = isSelected ? 1.24 : 0.92;
            tempScale.set(targetScale, targetScale, targetScale);
            s.group.scale.lerp(tempScale, 0.08);
            if (!prefersReducedMotion) {
              s.mesh.rotation.y += dt * (isSelected ? 0.85 : 0.25);
              s.mesh.rotation.x = Math.sin(elapsed * 0.7 + idx) * 0.15;
            }
            s.mat.color.setHex(isSelected ? 0xff4b35 : 0xded3c3);
            s.mat.emissive.setHex(isSelected ? 0x992012 : 0x1a0c0a);
            s.mat.emissiveIntensity = isSelected ? 0.65 : 0.14;
          });

          // Orbit III: Floating Project Worlds Focus
          projectTotems.forEach((p, idx) => {
            const isSelected = idx === stateRef.current.activeProjectIndex;
            const targetScale = isSelected ? 1.28 : 0.9;
            tempScale.set(targetScale, targetScale, targetScale);
            p.group.scale.lerp(tempScale, 0.08);
            if (!prefersReducedMotion) {
              p.mesh.rotation.y += dt * (isSelected ? 0.9 : 0.22);
            }
            p.mat.color.setHex(isSelected ? 0xff4b35 : 0x261d1b);
            p.mat.emissive.setHex(isSelected ? 0xaa2312 : 0x2b100b);
            p.mat.emissiveIntensity = isSelected ? 0.75 : 0.18;
          });

          // Orbit IV: Outer Orbit Milestones & Seals Focus
          outerNodes.forEach((n, idx) => {
            const isSelected = idx === stateRef.current.activeExperienceIndex;
            const targetScale = isSelected ? 1.45 : 0.95;
            tempScale.set(targetScale, targetScale, targetScale);
            n.mesh.scale.lerp(tempScale, 0.08);
            if (!prefersReducedMotion) {
              n.mesh.position.y = n.baseY + Math.sin(elapsed * 1.4 + idx * 0.8) * 0.07;
              n.mesh.rotation.y += dt * 0.45;
            }
            n.mat.color.setHex(isSelected ? 0xff4b35 : 0xd9b68c);
            n.mat.emissive.setHex(isSelected ? 0x9c1e10 : 0x2b100b);
            n.mat.emissiveIntensity = isSelected ? 0.8 : 0.22;
          });

          renderer.render(scene, camera);
        };

        if (prefersReducedMotion) {
          posCurve.getPoint(0, posVec);
          lookCurve.getPoint(0, lookVec);
          camera.position.copy(posVec);
          camera.lookAt(lookVec);
          renderer.render(scene, camera);
        } else {
          frameId = requestAnimationFrame(renderFrame);
        }

        return () => {
          window.removeEventListener('pointermove', handlePointerMove);
          window.removeEventListener('click', handleCanvasClick);
          window.removeEventListener('resize', handleResize);
          gsapCtx?.revert();
          if (frameId) cancelAnimationFrame(frameId);
          disposables.forEach((d) => d?.dispose?.());
          renderer?.dispose();
        };
      } catch {
        setWebglUnavailable(true);
      }
    };

    let innerCleanup;
    init().then((fn) => {
      innerCleanup = fn;
    });

    return () => {
      disposed = true;
      if (typeof innerCleanup === 'function') innerCleanup();
    };
  }, [discoverAnomaly, triggerCorePulse, selectSkillIndex, selectProjectIndex, selectExperienceIndex]);

  if (webglUnavailable) {
    return (
      <div
        className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center bg-[#0D0A09]"
        aria-hidden="true"
      >
        <div
          className="w-[420px] h-[420px] organic-membrane opacity-35"
          style={{
            background:
              'radial-gradient(circle at 40% 35%, #FF4B35 0%, #8F1F12 58%, transparent 82%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className="fixed inset-0 z-0 pointer-events-auto touch-pan-y"
      aria-hidden="true"
    />
  );
}
