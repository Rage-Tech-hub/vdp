(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/scene/VillaScene.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VillaScene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/*
 * react-hooks/immutability is disabled for this file: three.js objects are
 * mutable by design and are mutated in-place inside useFrame for performance
 * (materials, lights, fog, camera). Recreating them per frame would be a
 * serious regression, so this is deliberate rather than an oversight.
 */ /* eslint-disable react-hooks/immutability */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@react-three/postprocessing/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/postprocessing/build/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scene$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/scene-store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/scene/helpers.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$textures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/scene/textures.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$pbr$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/scene/pbr.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature(), _s7 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
/* ------------------------------------------------------------------ */ /* Geometry: world-space UVs so photographic textures keep a constant  */ /* scale no matter the size of the face they land on.                  */ /* ------------------------------------------------------------------ */ /** Rebuilds UVs from world position using the dominant normal axis. */ function worldUV(geo, scale = 1 / 4) {
    const pos = geo.attributes.position;
    const nor = geo.attributes.normal;
    const uv = new Float32Array(pos.count * 2);
    for(let i = 0; i < pos.count; i++){
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const nx = Math.abs(nor.getX(i));
        const ny = Math.abs(nor.getY(i));
        const nz = Math.abs(nor.getZ(i));
        let u;
        let v;
        if (ny >= nx && ny >= nz) {
            u = x;
            v = z;
        } else if (nx >= nz) {
            u = z;
            v = y;
        } else {
            u = x;
            v = y;
        }
        uv[i * 2] = u * scale;
        uv[i * 2 + 1] = v * scale;
    }
    geo.setAttribute("uv", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](uv, 2));
    return geo;
}
function Box({ size, pos, mat, radius = 0, uv = 1 / 4, cast = true, receive = true }) {
    _s();
    const [w, h, d] = size;
    const r = radius > 0 ? Math.min(radius, Math.min(w, h, d) / 2 - 0.001) : 0;
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Box.useMemo[geometry]": ()=>{
            const g = r > 0 ? new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBoxGeometry"](w, h, d, 2, r) : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](w, h, d);
            return worldUV(g, uv);
        }
    }["Box.useMemo[geometry]"], [
        w,
        h,
        d,
        r,
        uv
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        geometry: geometry,
        position: pos,
        material: mat,
        castShadow: cast,
        receiveShadow: receive
    }, void 0, false, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 125,
        columnNumber: 5
    }, this);
}
_s(Box, "02hlve5eMynmluEywvGvnlLCucU=");
_c = Box;
/* ------------------------------------------------------------------ */ /* Materials                                                           */ /* ------------------------------------------------------------------ */ function createMaterials() {
    const { map: winMap, emissiveMap: winEmissive } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeWindowTextures"])();
    const waterNormal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$textures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeWaterNormal"])(256);
    waterNormal.repeat.set(3, 3);
    const contact = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$textures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeContactShadow"])(256);
    const std = (color, opts = {})=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            color,
            roughness: 0.85,
            metalness: 0,
            ...opts
        });
    return {
        contactMat: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            map: contact,
            transparent: true,
            opacity: 0.68,
            depthWrite: false
        }),
        waterNormal,
        // --- shell (photographic maps are attached once they arrive)
        stucco: std("#efece6", {
            roughness: 0.92,
            envMapIntensity: 0.35
        }),
        slab: std("#f4f2ee", {
            roughness: 0.72,
            envMapIntensity: 0.5
        }),
        charcoal: std("#191c1e", {
            roughness: 0.62,
            metalness: 0.1,
            envMapIntensity: 0.7
        }),
        concrete: std("#8d8b87", {
            roughness: 0.9,
            envMapIntensity: 0.4
        }),
        wood: std("#8a7a6a", {
            roughness: 0.6,
            envMapIntensity: 0.45
        }),
        stone: std("#b9b5ad", {
            roughness: 0.8,
            envMapIntensity: 0.45
        }),
        terracotta: std("#c0562f", {
            roughness: 0.86,
            envMapIntensity: 0.4
        }),
        frame: std("#101314", {
            roughness: 0.35,
            metalness: 0.7,
            envMapIntensity: 1
        }),
        metal: std("#2c3033", {
            roughness: 0.28,
            metalness: 0.9,
            envMapIntensity: 1.1
        }),
        // --- glazing: reflective and see-through. (MeshPhysicalMaterial with
        // `transmission` was tried first, but it suppresses the emissive interior
        // glow that makes the house read as lived-in at night.)
        glass: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
            color: "#0e1a20",
            roughness: 0.04,
            metalness: 0.3,
            clearcoat: 1,
            clearcoatRoughness: 0.03,
            envMapIntensity: 2.6,
            transparent: true,
            opacity: 0.3,
            depthWrite: false,
            emissive: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#ffd9a0"),
            emissiveIntensity: 0.35,
            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FrontSide"]
        }),
        rail: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
            color: "#dfe7ea",
            transparent: true,
            opacity: 0.18,
            roughness: 0.03,
            metalness: 0.1,
            envMapIntensity: 1.8,
            depthWrite: false
        }),
        // --- water
        water: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
            color: "#8fa6ad",
            roughness: 0.03,
            metalness: 0.1,
            clearcoat: 1,
            clearcoatRoughness: 0.04,
            envMapIntensity: 2.2,
            normalMap: waterNormal,
            normalScale: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](0.5, 0.5),
            transparent: true,
            opacity: 0.93,
            emissive: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#cfdde3"),
            emissiveIntensity: 0.06
        }),
        coping: std("#d8d4cc", {
            roughness: 0.7
        }),
        // --- ground
        deck: std("#a8a49c", {
            roughness: 0.88
        }),
        lawn: std("#7d8a72", {
            roughness: 1
        }),
        path: std("#c6c2ba", {
            roughness: 0.86
        }),
        paving: std("#9a968f", {
            roughness: 0.9
        }),
        road: std("#2a2d2e", {
            roughness: 1
        }),
        // --- interior
        floor: std("#a4937f", {
            roughness: 0.5,
            envMapIntensity: 0.6
        }),
        innerWall: std("#eae6de", {
            roughness: 0.92
        }),
        fabric: std("#3f4347", {
            roughness: 1
        }),
        rug: std("#8b8880", {
            roughness: 1
        }),
        lamp: std("#f6f2ea", {
            emissive: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#ffd9a0"),
            emissiveIntensity: 0.4,
            roughness: 0.4
        }),
        lounger: std("#e8e5df", {
            roughness: 0.8
        }),
        planter: std("#3a3e40", {
            roughness: 0.65,
            metalness: 0.35
        }),
        foliage: std("#6f7d66", {
            roughness: 0.95,
            flatShading: true
        }),
        // --- surroundings
        trunk: std("#4a453f", {
            roughness: 1
        }),
        leaf: std("#ffffff", {
            flatShading: true,
            roughness: 0.92
        }),
        roofTop: std("#8e8b85", {
            roughness: 1
        }),
        wall: std("#e6e2da", {
            roughness: 0.95
        }),
        win: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            map: winMap,
            emissiveMap: winEmissive,
            emissive: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#ffffff"),
            emissiveIntensity: 0,
            roughness: 0.75,
            envMapIntensity: 0.5
        }),
        court: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
            map: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeCourtTexture"])(),
            roughness: 0.85
        })
    };
}
/** material → photographic source → tiling density (tiles per world/4 units) */ const PBR_ASSIGNMENTS = [
    [
        "stucco",
        "stucco",
        1.5
    ],
    [
        "innerWall",
        "stucco",
        2
    ],
    [
        "wall",
        "stucco",
        1.6
    ],
    [
        "charcoal",
        "concrete",
        1
    ],
    [
        "roofTop",
        "concrete",
        1
    ],
    [
        "concrete",
        "concrete",
        1
    ],
    [
        "deck",
        "stone",
        1.4
    ],
    [
        "paving",
        "stone",
        1.4
    ],
    [
        "path",
        "stone",
        2
    ],
    [
        "coping",
        "stone",
        2
    ],
    [
        "stone",
        "stone",
        1.6
    ],
    [
        "floor",
        "wood",
        2
    ],
    [
        "wood",
        "wood",
        2.5
    ],
    [
        "lawn",
        "grass",
        3
    ]
];
function attachPBR(mats, pbr) {
    for (const [matKey, srcKey, repeat] of PBR_ASSIGNMENTS){
        const mat = mats[matKey];
        const set = pbr[srcKey];
        if (!mat || !set) continue;
        for (const [slot, tex] of Object.entries(set)){
            const t = tex.clone();
            t.wrapS = t.wrapT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
            t.repeat.set(repeat, repeat);
            t.anisotropy = 8;
            t.needsUpdate = true;
            mat[slot] = t;
        }
        mat.bumpMap = null; // the derived normal map replaces it
        mat.needsUpdate = true;
    }
}
/* ------------------------------------------------------------------ */ /* Animation wrappers                                                  */ /* ------------------------------------------------------------------ */ function Rise({ anim, delay = 0, from = -8, children }) {
    _s1();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Rise.useFrame": ()=>{
            const g = ref.current;
            if (!g) return;
            const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp01"])((anim.current.intro - delay) / 0.45);
            g.position.y = (1 - (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easeOutCubic"])(t)) * from;
            g.visible = t > 0;
        }
    }["Rise.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: ref,
        "position-y": from,
        visible: false,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 310,
        columnNumber: 5
    }, this);
}
_s1(Rise, "8QVLrcMdYxPUkj6ry5zpyt6J6X8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c1 = Rise;
function Explode({ anim, lift, children }) {
    _s2();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Explode.useFrame": ()=>{
            if (ref.current) ref.current.position.y = anim.current.explode * lift;
        }
    }["Explode.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        ref: ref,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 329,
        columnNumber: 10
    }, this);
}
_s2(Explode, "8QVLrcMdYxPUkj6ry5zpyt6J6X8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c2 = Explode;
/** Glazing bar grid in front of a pane — turns a flat sheet into a window. */ function Mullions({ width, height, cols, rows, pos, mat, depth = 0.07 }) {
    const bars = [];
    for(let i = 1; i < cols; i++){
        bars.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
            size: [
                0.06,
                height,
                depth
            ],
            pos: [
                -width / 2 + width / cols * i,
                0,
                0
            ],
            mat: mat,
            cast: false,
            uv: 0.2
        }, `v${i}`, false, {
            fileName: "[project]/src/components/scene/VillaScene.tsx",
            lineNumber: 353,
            columnNumber: 7
        }, this));
    }
    for(let j = 1; j < rows; j++){
        bars.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
            size: [
                width,
                0.06,
                depth
            ],
            pos: [
                0,
                -height / 2 + height / rows * j,
                0
            ],
            mat: mat,
            cast: false,
            uv: 0.2
        }, `h${j}`, false, {
            fileName: "[project]/src/components/scene/VillaScene.tsx",
            lineNumber: 365,
            columnNumber: 7
        }, this));
    }
    const t = 0.09; // frame member thickness
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: pos,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                size: [
                    width,
                    t,
                    depth
                ],
                pos: [
                    0,
                    height / 2 - t / 2,
                    0
                ],
                mat: mat,
                cast: false,
                uv: 0.2
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 379,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                size: [
                    width,
                    t,
                    depth
                ],
                pos: [
                    0,
                    -height / 2 + t / 2,
                    0
                ],
                mat: mat,
                cast: false,
                uv: 0.2
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 380,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                size: [
                    t,
                    height,
                    depth
                ],
                pos: [
                    -width / 2 + t / 2,
                    0,
                    0
                ],
                mat: mat,
                cast: false,
                uv: 0.2
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 381,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                size: [
                    t,
                    height,
                    depth
                ],
                pos: [
                    width / 2 - t / 2,
                    0,
                    0
                ],
                mat: mat,
                cast: false,
                uv: 0.2
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 382,
                columnNumber: 7
            }, this),
            bars
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 377,
        columnNumber: 5
    }, this);
}
_c3 = Mullions;
function Bollard({ pos, mat, glow }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        position: pos,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                castShadow: true,
                material: mat,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                    args: [
                        0.045,
                        0.055,
                        0.8,
                        10
                    ]
                }, void 0, false, {
                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                    lineNumber: 392,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 391,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                position: [
                    0,
                    0.45,
                    0
                ],
                material: glow,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                    args: [
                        0.075,
                        0.075,
                        0.14,
                        12
                    ]
                }, void 0, false, {
                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                    lineNumber: 395,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 394,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 390,
        columnNumber: 5
    }, this);
}
_c4 = Bollard;
/* ------------------------------------------------------------------ */ /* The villa                                                           */ /* ------------------------------------------------------------------ */ /**
 * The residence, built to the Villas De Paradis specification seen across
 * their own renders: three storeys on pilotis with open parking below, a
 * white rendered body with charcoal accent volumes, recessed balconies with
 * burnt terracotta back walls, frameless glass balustrades, tall dark-framed
 * glazing, horizontal louvre screens and a cantilevered flat roof.
 */ function Villa({ anim, mats }) {
    /* Levels: pilotis 0–3.5 · level 1 3.7–6.9 · level 2 6.9–10.3 · roof to 10.75 */ const GF_T = 3.5;
    const L1_F = 3.7;
    const L1_T = 6.9;
    const L2_T = 10.3;
    const H1 = L1_T - L1_F;
    const H2 = L2_T - L1_T;
    const bollards = [
        [
            6.6,
            0.4,
            11
        ],
        [
            6.6,
            0.4,
            13.6
        ],
        [
            9.4,
            0.4,
            11
        ],
        [
            9.4,
            0.4,
            13.6
        ]
    ];
    /** Horizontal louvre screen — the white slatted shading panels. */ const louvreBay = (x, z, w, y0, h, n = 11)=>Array.from({
            length: n
        }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                size: [
                    w,
                    h / n * 0.42,
                    0.06
                ],
                pos: [
                    x,
                    y0 + h / (n - 1) * i,
                    z
                ],
                mat: mats.slab,
                cast: false
            }, `lv${i}`, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 431,
                columnNumber: 7
            }, this));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rise, {
                anim: anim,
                delay: 0,
                from: -1.2,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        "rotation-x": -Math.PI / 2,
                        position: [
                            0,
                            0.235,
                            1
                        ],
                        material: mats.contactMat,
                        renderOrder: 1,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                            args: [
                                46,
                                42
                            ]
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 450,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 444,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            34,
                            0.2,
                            30.8
                        ],
                        pos: [
                            0,
                            0.1,
                            3.1
                        ],
                        mat: mats.lawn,
                        cast: false
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 452,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            17,
                            0.07,
                            13
                        ],
                        pos: [
                            -0.5,
                            0.2,
                            1.2
                        ],
                        mat: mats.paving,
                        cast: false
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 454,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            3.4,
                            0.05,
                            9.7
                        ],
                        pos: [
                            6.8,
                            0.225,
                            13.9
                        ],
                        mat: mats.path,
                        cast: false
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 455,
                        columnNumber: 9
                    }, this),
                    [
                        [
                            -8.6,
                            8.4
                        ],
                        [
                            -8.6,
                            11.6
                        ],
                        [
                            7.6,
                            8.4
                        ],
                        [
                            7.6,
                            11.6
                        ]
                    ].map(([x, z], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                1.6,
                                0.7,
                                1.6
                            ],
                            pos: [
                                x,
                                0.5,
                                z
                            ],
                            mat: mats.foliage,
                            radius: 0.12
                        }, `h${i}`, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 463,
                            columnNumber: 11
                        }, this)),
                    [
                        [
                            -9.6,
                            6.4
                        ],
                        [
                            9.6,
                            6.4
                        ]
                    ].map(([x, z], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                            position: [
                                x,
                                0.3,
                                z
                            ],
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                    castShadow: true,
                                    material: mats.metal,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                        args: [
                                            0.07,
                                            0.1,
                                            3.4,
                                            8
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                                        lineNumber: 472,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                                    lineNumber: 471,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                    position: [
                                        0,
                                        1.78,
                                        0
                                    ],
                                    material: mats.lamp,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            0.44,
                                            0.16,
                                            0.44
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                                        lineNumber: 475,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                                    lineNumber: 474,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, `sl${i}`, true, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 470,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 443,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rise, {
                anim: anim,
                delay: 0.06,
                from: -3,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            21.7,
                            1.4,
                            0.3
                        ],
                        pos: [
                            -6.15,
                            0.9,
                            18.6
                        ],
                        mat: mats.wall
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 483,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            8.7,
                            1.4,
                            0.3
                        ],
                        pos: [
                            12.65,
                            0.9,
                            18.6
                        ],
                        mat: mats.wall
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 484,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            0.3,
                            1.4,
                            30.9
                        ],
                        pos: [
                            -17,
                            0.9,
                            3.15
                        ],
                        mat: mats.wall
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 485,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            0.3,
                            1.4,
                            30.9
                        ],
                        pos: [
                            17,
                            0.9,
                            3.15
                        ],
                        mat: mats.wall
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 486,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            34.3,
                            1.4,
                            0.3
                        ],
                        pos: [
                            0,
                            0.9,
                            -12.2
                        ],
                        mat: mats.wall
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 487,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            0.6,
                            2.3,
                            0.6
                        ],
                        pos: [
                            4.9,
                            1.35,
                            18.6
                        ],
                        mat: mats.stone,
                        radius: 0.05
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 488,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            0.6,
                            2.3,
                            0.6
                        ],
                        pos: [
                            8.1,
                            1.35,
                            18.6
                        ],
                        mat: mats.stone,
                        radius: 0.05
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 489,
                        columnNumber: 9
                    }, this),
                    [
                        4.9,
                        8.1
                    ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                            position: [
                                x,
                                2.6,
                                18.6
                            ],
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                    castShadow: true,
                                    material: mats.metal,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                                        args: [
                                            0.16,
                                            0.13,
                                            0.14,
                                            14
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                                        lineNumber: 493,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                                    lineNumber: 492,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                    position: [
                                        0,
                                        -0.1,
                                        0
                                    ],
                                    material: mats.lamp,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                                        args: [
                                            0.085,
                                            14,
                                            12
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                                        lineNumber: 496,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                                    lineNumber: 495,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, x, true, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 491,
                            columnNumber: 11
                        }, this)),
                    bollards.map((b, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Bollard, {
                            pos: b,
                            mat: mats.metal,
                            glow: mats.lamp
                        }, i, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 501,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 482,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rise, {
                anim: anim,
                delay: 0.2,
                from: -6,
                children: [
                    [
                        [
                            -6.6,
                            4.0
                        ],
                        [
                            -2.4,
                            4.0
                        ],
                        [
                            1.8,
                            4.0
                        ],
                        [
                            5.8,
                            4.0
                        ],
                        [
                            -6.6,
                            -0.6
                        ],
                        [
                            5.8,
                            -0.6
                        ],
                        [
                            -6.6,
                            -3.6
                        ],
                        [
                            5.8,
                            -3.6
                        ]
                    ].map(([x, z], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                0.55,
                                GF_T,
                                0.55
                            ],
                            pos: [
                                x,
                                GF_T / 2,
                                z
                            ],
                            mat: mats.slab,
                            radius: 0.05
                        }, `c${i}`, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 518,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            3.2,
                            GF_T,
                            2.8
                        ],
                        pos: [
                            -5.6,
                            GF_T / 2,
                            -2.8
                        ],
                        mat: mats.charcoal,
                        radius: 0.05
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 527,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            14.4,
                            GF_T,
                            0.3
                        ],
                        pos: [
                            -0.5,
                            GF_T / 2,
                            -4.35
                        ],
                        mat: mats.charcoal
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 529,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            14.4,
                            0.35,
                            9.2
                        ],
                        pos: [
                            -0.5,
                            L1_F - 0.175,
                            -0.1
                        ],
                        mat: mats.slab,
                        radius: 0.05
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 531,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            13.6,
                            0.05,
                            8.6
                        ],
                        pos: [
                            -0.5,
                            0.16,
                            -0.1
                        ],
                        mat: mats.paving,
                        cast: false
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 533,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 506,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rise, {
                anim: anim,
                delay: 0.3,
                from: -8,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Explode, {
                    anim: anim,
                    lift: 2,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                14.4,
                                H1,
                                0.3
                            ],
                            pos: [
                                -0.5,
                                L1_F + H1 / 2,
                                -4.35
                            ],
                            mat: mats.stucco,
                            radius: 0.04
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 539,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                0.3,
                                H1,
                                9.2
                            ],
                            pos: [
                                -7.55,
                                L1_F + H1 / 2,
                                -0.1
                            ],
                            mat: mats.stucco,
                            radius: 0.04
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 540,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                0.3,
                                H1,
                                9.2
                            ],
                            pos: [
                                6.55,
                                L1_F + H1 / 2,
                                -0.1
                            ],
                            mat: mats.stucco,
                            radius: 0.04
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 541,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                0.9,
                                H1,
                                0.3
                            ],
                            pos: [
                                -7.1,
                                L1_F + H1 / 2,
                                4.45
                            ],
                            mat: mats.stucco,
                            radius: 0.04
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 544,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                5.4,
                                H1,
                                0.25
                            ],
                            pos: [
                                -3.9,
                                L1_F + H1 / 2,
                                2.6
                            ],
                            mat: mats.terracotta,
                            radius: 0.03
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 547,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                0.3,
                                H1,
                                1.85
                            ],
                            pos: [
                                -6.4,
                                L1_F + H1 / 2,
                                3.5
                            ],
                            mat: mats.stucco,
                            radius: 0.03
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 548,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                0.3,
                                H1,
                                1.85
                            ],
                            pos: [
                                -1.4,
                                L1_F + H1 / 2,
                                3.5
                            ],
                            mat: mats.stucco,
                            radius: 0.03
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 549,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                5.4,
                                0.1,
                                1.85
                            ],
                            pos: [
                                -3.9,
                                L1_F + 0.05,
                                3.5
                            ],
                            mat: mats.slab,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 550,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                5.4,
                                2.4,
                                0.1
                            ],
                            pos: [
                                -3.9,
                                L1_F + 1.6,
                                2.75
                            ],
                            mat: mats.glass,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 551,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                5.4,
                                1.0,
                                0.04
                            ],
                            pos: [
                                -3.9,
                                L1_F + 0.6,
                                4.4
                            ],
                            mat: mats.rail,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 553,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                5.4,
                                0.07,
                                0.1
                            ],
                            pos: [
                                -3.9,
                                L1_F + 1.12,
                                4.4
                            ],
                            mat: mats.metal,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 554,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                1.2,
                                0.5,
                                0.5
                            ],
                            pos: [
                                -5.6,
                                L1_F + 0.3,
                                4.15
                            ],
                            mat: mats.planter,
                            radius: 0.06
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 556,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            position: [
                                -5.6,
                                L1_F + 0.72,
                                4.15
                            ],
                            castShadow: true,
                            material: mats.foliage,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("icosahedronGeometry", {
                                args: [
                                    0.4,
                                    1
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/components/scene/VillaScene.tsx",
                                lineNumber: 558,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 557,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                14.2,
                                0.1,
                                8.6
                            ],
                            pos: [
                                -0.5,
                                L1_F + 0.06,
                                -0.1
                            ],
                            mat: mats.floor,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 562,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                14.2,
                                2.9,
                                0.12
                            ],
                            pos: [
                                -0.5,
                                L1_F + 1.6,
                                -4.1
                            ],
                            mat: mats.innerWall,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 563,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                3.6,
                                0.75,
                                1.3
                            ],
                            pos: [
                                -4.4,
                                L1_F + 0.5,
                                1.1
                            ],
                            mat: mats.fabric,
                            cast: false,
                            radius: 0.12
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 564,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                1.4,
                                H1,
                                0.3
                            ],
                            pos: [
                                -0.5,
                                L1_F + H1 / 2,
                                4.45
                            ],
                            mat: mats.stucco,
                            radius: 0.04
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 567,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                2.4,
                                H1,
                                0.3
                            ],
                            pos: [
                                1.9,
                                L1_F + H1 / 2,
                                4.45
                            ],
                            mat: mats.stucco,
                            radius: 0.04
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 570,
                            columnNumber: 11
                        }, this),
                        louvreBay(1.9, 4.62, 2.2, L1_F + 0.4, 2.5, 11),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                3.9,
                                0.55,
                                0.3
                            ],
                            pos: [
                                4.6,
                                L1_T - 0.275,
                                4.45
                            ],
                            mat: mats.stucco
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 574,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                3.9,
                                0.4,
                                0.3
                            ],
                            pos: [
                                4.6,
                                L1_F + 0.2,
                                4.45
                            ],
                            mat: mats.stucco
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 575,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                3.9,
                                2.3,
                                0.1
                            ],
                            pos: [
                                4.6,
                                L1_F + 1.55,
                                4.45
                            ],
                            mat: mats.glass,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 576,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Mullions, {
                            width: 3.9,
                            height: 2.3,
                            cols: 3,
                            rows: 2,
                            pos: [
                                4.6,
                                L1_F + 1.55,
                                4.5
                            ],
                            mat: mats.frame
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 577,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                    lineNumber: 538,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 537,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rise, {
                anim: anim,
                delay: 0.4,
                from: -10,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Explode, {
                    anim: anim,
                    lift: 4.2,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                14.4,
                                H2,
                                0.3
                            ],
                            pos: [
                                -0.5,
                                L1_T + H2 / 2,
                                -4.35
                            ],
                            mat: mats.stucco,
                            radius: 0.04
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 584,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                0.3,
                                H2,
                                9.0
                            ],
                            pos: [
                                -7.55,
                                L1_T + H2 / 2,
                                -0.2
                            ],
                            mat: mats.stucco,
                            radius: 0.04
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 585,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                0.3,
                                H2,
                                9.0
                            ],
                            pos: [
                                6.55,
                                L1_T + H2 / 2,
                                -0.2
                            ],
                            mat: mats.stucco,
                            radius: 0.04
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 586,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                2.2,
                                H2,
                                0.7
                            ],
                            pos: [
                                -6.4,
                                L1_T + H2 / 2,
                                4.5
                            ],
                            mat: mats.charcoal,
                            radius: 0.05
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 589,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                4.2,
                                0.55,
                                0.3
                            ],
                            pos: [
                                -4.2,
                                L2_T - 0.275,
                                4.15
                            ],
                            mat: mats.stucco
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 592,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                4.2,
                                0.4,
                                0.3
                            ],
                            pos: [
                                -4.2,
                                L1_T + 0.2,
                                4.15
                            ],
                            mat: mats.stucco
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 593,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                4.2,
                                2.45,
                                0.1
                            ],
                            pos: [
                                -4.2,
                                L1_T + 1.62,
                                4.15
                            ],
                            mat: mats.glass,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 594,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Mullions, {
                            width: 4.2,
                            height: 2.45,
                            cols: 3,
                            rows: 2,
                            pos: [
                                -4.2,
                                L1_T + 1.62,
                                4.2
                            ],
                            mat: mats.frame
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 595,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                4.6,
                                H2,
                                0.25
                            ],
                            pos: [
                                3.8,
                                L1_T + H2 / 2,
                                2.4
                            ],
                            mat: mats.terracotta,
                            radius: 0.03
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 598,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                0.3,
                                H2,
                                1.75
                            ],
                            pos: [
                                1.5,
                                L1_T + H2 / 2,
                                3.3
                            ],
                            mat: mats.stucco,
                            radius: 0.03
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 599,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                0.3,
                                H2,
                                1.75
                            ],
                            pos: [
                                6.1,
                                L1_T + H2 / 2,
                                3.3
                            ],
                            mat: mats.stucco,
                            radius: 0.03
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 600,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                4.6,
                                0.1,
                                1.75
                            ],
                            pos: [
                                3.8,
                                L1_T + 0.05,
                                3.3
                            ],
                            mat: mats.slab,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 601,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                4.6,
                                2.3,
                                0.1
                            ],
                            pos: [
                                3.8,
                                L1_T + 1.5,
                                2.55
                            ],
                            mat: mats.glass,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 602,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                4.6,
                                1.0,
                                0.04
                            ],
                            pos: [
                                3.8,
                                L1_T + 0.6,
                                4.1
                            ],
                            mat: mats.rail,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 603,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                4.6,
                                0.07,
                                0.1
                            ],
                            pos: [
                                3.8,
                                L1_T + 1.12,
                                4.1
                            ],
                            mat: mats.metal,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 604,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                1.2,
                                0.5,
                                0.5
                            ],
                            pos: [
                                5.3,
                                L1_T + 0.3,
                                3.85
                            ],
                            mat: mats.planter,
                            radius: 0.06
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 605,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            position: [
                                5.3,
                                L1_T + 0.72,
                                3.85
                            ],
                            castShadow: true,
                            material: mats.foliage,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("icosahedronGeometry", {
                                args: [
                                    0.4,
                                    1
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/components/scene/VillaScene.tsx",
                                lineNumber: 607,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 606,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                14.2,
                                0.1,
                                8.6
                            ],
                            pos: [
                                -0.5,
                                L1_T + 0.06,
                                -0.2
                            ],
                            mat: mats.floor,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 611,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                14.2,
                                3.1,
                                0.12
                            ],
                            pos: [
                                -0.5,
                                L1_T + 1.7,
                                -4.1
                            ],
                            mat: mats.innerWall,
                            cast: false
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 612,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                3.4,
                                0.7,
                                1.6
                            ],
                            pos: [
                                -4.2,
                                L1_T + 0.45,
                                -1.2
                            ],
                            mat: mats.fabric,
                            cast: false,
                            radius: 0.12
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 613,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                    lineNumber: 583,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 582,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rise, {
                anim: anim,
                delay: 0.52,
                from: -12,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Explode, {
                    anim: anim,
                    lift: 7.6,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                16,
                                0.45,
                                11.2
                            ],
                            pos: [
                                -0.5,
                                L2_T + 0.225,
                                -0.2
                            ],
                            mat: mats.slab,
                            radius: 0.06
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 620,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                16,
                                0.18,
                                0.35
                            ],
                            pos: [
                                -0.5,
                                L2_T - 0.06,
                                5.35
                            ],
                            mat: mats.slab
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 622,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                            size: [
                                16,
                                0.4,
                                0.25
                            ],
                            pos: [
                                -0.5,
                                L2_T + 0.6,
                                -5.6
                            ],
                            mat: mats.slab
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 624,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                    lineNumber: 619,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 618,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 441,
        columnNumber: 5
    }, this);
}
_c5 = Villa;
function makeTrees() {
    const rnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mulberry32"])(42);
    const out = [];
    const rig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildCameraRig"])();
    const flight = [];
    for (const scale of [
        1,
        1.3,
        2,
        2.7
    ]){
        for(let p = 0; p <= 0.8; p += 0.02){
            const u = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyU"])(p);
            const pos = rig.pos.getPoint(u);
            const tgt = rig.tgt.getPoint(u);
            flight.push(pos.sub(tgt).multiplyScalar(scale).add(tgt));
        }
    }
    const nearCamera = (x, z)=>flight.some((c)=>c.y < 16 && Math.hypot(c.x - x, c.z - z) < 10);
    const zones = [
        [
            -16,
            -10.5,
            -11,
            5
        ],
        [
            9.5,
            15.5,
            -11,
            3
        ],
        [
            -16,
            16,
            -11.5,
            -6.8
        ]
    ];
    let guard = 0;
    while(out.length < 22 && guard++ < 800){
        const [x0, x1, z0, z1] = zones[Math.floor(rnd() * zones.length)];
        const x = x0 + rnd() * (x1 - x0);
        const z = z0 + rnd() * (z1 - z0);
        if (nearCamera(x, z)) continue;
        out.push({
            x,
            z,
            s: 0.75 + rnd() * 0.55,
            c: rnd(),
            y: 0.2
        });
    }
    guard = 0;
    let n = 0;
    while(n < 90 && guard++ < 3000){
        const ang = rnd() * Math.PI * 2;
        const r = 22 + rnd() * 62;
        const x = Math.cos(ang) * r;
        const z = Math.sin(ang) * r;
        if (Math.abs(x) < 21 && z > -17 && z < 22) continue;
        if (z > 19 && z < 31) continue;
        if (x > -33 && x < -17 && z > -8 && z < 14) continue;
        if (nearCamera(x, z)) continue;
        if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BLOCKS"].some(([bx, bz, bw, , bd])=>Math.abs(x - bx) < bw / 2 + 3 && Math.abs(z - bz) < bd / 2 + 3)) continue;
        out.push({
            x,
            z,
            s: 1 + rnd() * 1.1,
            c: rnd(),
            y: 0
        });
        n++;
    }
    return out;
}
function Trees({ anim, mats }) {
    _s3();
    const trunks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const leaves = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Trees.useMemo[data]": ()=>makeTrees()
    }["Trees.useMemo[data]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Trees.useLayoutEffect": ()=>{
            const o = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Object3D"]();
            const col = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]();
            const palette = [
                "#5f6b58",
                "#6c7a62",
                "#545f4d",
                "#74826a"
            ];
            data.forEach({
                "Trees.useLayoutEffect": (t, i)=>{
                    o.position.set(t.x, t.y + 0.8 * t.s, t.z);
                    o.scale.set(t.s, t.s, t.s);
                    o.rotation.set(0, 0, 0);
                    o.updateMatrix();
                    trunks.current?.setMatrixAt(i, o.matrix);
                    const r = t.s * 1.7;
                    o.position.set(t.x, t.y + 1.6 * t.s + r * 0.55, t.z);
                    o.scale.set(r, r * (0.9 + t.c * 0.35), r);
                    o.rotation.set(0, t.c * 6, 0);
                    o.updateMatrix();
                    leaves.current?.setMatrixAt(i, o.matrix);
                    col.set(palette[Math.floor(t.c * palette.length) % palette.length]);
                    col.offsetHSL(0, 0, (t.c - 0.5) * 0.06);
                    leaves.current?.setColorAt(i, col);
                }
            }["Trees.useLayoutEffect"]);
            if (trunks.current) trunks.current.instanceMatrix.needsUpdate = true;
            if (leaves.current) {
                leaves.current.instanceMatrix.needsUpdate = true;
                if (leaves.current.instanceColor) leaves.current.instanceColor.needsUpdate = true;
            }
        }
    }["Trees.useLayoutEffect"], [
        data
    ]);
    const sway = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Trees.useFrame": (st)=>{
            if (!sway.current) return;
            const t = st.clock.elapsedTime;
            sway.current.rotation.z = Math.sin(t * 0.55) * 0.012;
            sway.current.rotation.x = Math.cos(t * 0.42) * 0.01;
        }
    }["Trees.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rise, {
        anim: anim,
        delay: 0.3,
        from: -6,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
            ref: sway,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("instancedMesh", {
                    ref: trunks,
                    args: [
                        undefined,
                        undefined,
                        data.length
                    ],
                    castShadow: true,
                    material: mats.trunk,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("cylinderGeometry", {
                        args: [
                            0.14,
                            0.2,
                            1.6,
                            6
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 733,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                    lineNumber: 727,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("instancedMesh", {
                    ref: leaves,
                    args: [
                        undefined,
                        undefined,
                        data.length
                    ],
                    castShadow: true,
                    receiveShadow: true,
                    material: mats.leaf,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("icosahedronGeometry", {
                        args: [
                            1,
                            1
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 742,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                    lineNumber: 735,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/scene/VillaScene.tsx",
            lineNumber: 726,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 725,
        columnNumber: 5
    }, this);
}
_s3(Trees, "OA5jPYqo9NvYDhkeRlxkFCIkv6c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c6 = Trees;
/* ------------------------------------------------------------------ */ /* Estate                                                              */ /* ------------------------------------------------------------------ */ function Estate({ anim, mats }) {
    _s4();
    const geos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Estate.useMemo[geos]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BLOCKS"].map({
                "Estate.useMemo[geos]": ([, , w, h, d], i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["blockGeometry"])(w, h, d, i + 3)
            }["Estate.useMemo[geos]"])
    }["Estate.useMemo[geos]"], []);
    const matArray = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Estate.useMemo[matArray]": ()=>[
                mats.win,
                mats.win,
                mats.roofTop,
                mats.roofTop,
                mats.win,
                mats.win
            ]
    }["Estate.useMemo[matArray]"], [
        mats
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BLOCKS"].map(([x, z, , h], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rise, {
                    anim: anim,
                    delay: 0.05 + i % 8 * 0.06,
                    from: -(h + 3),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        geometry: geos[i],
                        material: matArray,
                        position: [
                            x,
                            h / 2,
                            z
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 766,
                        columnNumber: 11
                    }, this)
                }, i, false, {
                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                    lineNumber: 765,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rise, {
                anim: anim,
                delay: 0.1,
                from: -1,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            600,
                            0.04,
                            8
                        ],
                        pos: [
                            0,
                            0.02,
                            25
                        ],
                        mat: mats.road,
                        cast: false
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 770,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        size: [
                            12.5,
                            0.03,
                            21.5
                        ],
                        pos: [
                            -25,
                            0.02,
                            3
                        ],
                        mat: mats.paving,
                        cast: false
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 771,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        position: [
                            -25,
                            0.06,
                            3
                        ],
                        "rotation-x": -Math.PI / 2,
                        material: mats.court,
                        receiveShadow: true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                            args: [
                                11,
                                20
                            ]
                        }, void 0, false, {
                            fileName: "[project]/src/components/scene/VillaScene.tsx",
                            lineNumber: 773,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 772,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 769,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 763,
        columnNumber: 5
    }, this);
}
_s4(Estate, "JoB1bXrAGrz8DGL+5WRJVp2UqOs=");
_c7 = Estate;
/* ------------------------------------------------------------------ */ /* Sky, environment and light rig                                      */ /* ------------------------------------------------------------------ */ const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const SKY_FRAG = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uGlow;
  uniform float uTime;
  varying vec3 vDir;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * vnoise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, 0.0, 1.0);
    float k = smoothstep(0.0, 0.16, h);
    vec3 col = mix(uHorizon, uTop, k);

    // Drifting cloud field, only above the horizon haze.
    vec2 cuv = vec2(atan(d.z, d.x) * 1.35, d.y * 3.4);
    float cl = fbm(cuv * 1.7 + vec2(uTime * 0.004, uTime * 0.0012));
    float cmask = smoothstep(0.10, 0.5, d.y) * smoothstep(0.44, 0.78, cl);
    vec3 cloudCol = mix(uHorizon, vec3(1.0), 0.72);
    col = mix(col, cloudCol, cmask * 0.72);

    float s = max(dot(d, uSunDir), 0.0);
    col += uSunColor * (pow(s, 5.0) * 0.26 + pow(s, 60.0) * 0.5 + pow(s, 1200.0) * 2.2) * uGlow;
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;
function Rig({ anim, mats }) {
    _s5();
    const { camera, scene, size, gl } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    const hemi = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const sun = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fill = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const amb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const poolL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lowerL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const upperL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const gateL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const skyGroup = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const starsMat = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const groundMat = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mountedAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const lastEnvTod = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(-1);
    const rig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Rig.useMemo[rig]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildCameraRig"])()
    }["Rig.useMemo[rig]"], []);
    const S = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Rig.useMemo[S]": ()=>({
                sky: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSkyState"])(),
                pos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                tgt: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                fwd: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                right: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                camUp: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                up: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 1, 0),
                sunDir: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                px: 0,
                py: 0
            })
    }["Rig.useMemo[S]"], []);
    const uniforms = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Rig.useMemo[uniforms]": ()=>({
                uTop: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]()
                },
                uHorizon: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]()
                },
                uSunDir: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 1, 0)
                },
                uSunColor: {
                    value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]()
                },
                uGlow: {
                    value: 1
                },
                uTime: {
                    value: 0
                }
            })
    }["Rig.useMemo[uniforms]"], []);
    const env = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Rig.useMemo[env]": ()=>{
            const canvas = document.createElement("canvas");
            canvas.width = 512;
            canvas.height = 256;
            const tex = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](canvas);
            tex.mapping = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EquirectangularReflectionMapping"];
            tex.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
            return {
                canvas,
                tex,
                target: null,
                pmrem: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PMREMGenerator"](gl)
            };
        }
    }["Rig.useMemo[env]"], [
        gl
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Rig.useLayoutEffect": ()=>({
                "Rig.useLayoutEffect": ()=>{
                    env.target?.dispose();
                    env.tex.dispose();
                    env.pmrem.dispose();
                }
            })["Rig.useLayoutEffect"]
    }["Rig.useLayoutEffect"], [
        env
    ]);
    const stars = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Rig.useMemo[stars]": ()=>{
            const rnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mulberry32"])(5);
            const arr = new Float32Array(900 * 3);
            for(let i = 0; i < 900; i++){
                const th = rnd() * Math.PI * 2;
                const y = 0.06 + rnd() * 0.94;
                const r = Math.sqrt(1 - y * y);
                arr[i * 3] = Math.cos(th) * r * 450;
                arr[i * 3 + 1] = y * 450;
                arr[i * 3 + 2] = Math.sin(th) * r * 450;
            }
            return arr;
        }
    }["Rig.useMemo[stars]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Rig.useLayoutEffect": ()=>{
            mountedAt.current = performance.now();
        }
    }["Rig.useLayoutEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Rig.useLayoutEffect": ()=>{
            const onMove = {
                "Rig.useLayoutEffect.onMove": (e)=>{
                    S.px = e.clientX / window.innerWidth * 2 - 1;
                    S.py = -(e.clientY / window.innerHeight * 2 - 1);
                }
            }["Rig.useLayoutEffect.onMove"];
            window.addEventListener("pointermove", onMove, {
                passive: true
            });
            return ({
                "Rig.useLayoutEffect": ()=>window.removeEventListener("pointermove", onMove)
            })["Rig.useLayoutEffect"];
        }
    }["Rig.useLayoutEffect"], [
        S
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "Rig.useFrame": (st, dtRaw)=>{
            const dt = Math.min(dtRaw, 0.05);
            const a = anim.current;
            a.p = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scene$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneStore"].progress;
            a.sp = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(a.sp, a.p, 4.5, dt);
            const p = a.sp;
            const tod = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pw"])(p, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TOD_KEYS"]);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sampleSky"])(tod, S.sky);
            const n = S.sky.night;
            a.night = n;
            a.explode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smooth"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp01"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pw"])(p, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EXPLODE_KEYS"])));
            const introStart = Math.max(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scene$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneStore"].readyAt, mountedAt.current);
            a.intro = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$scene$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sceneStore"].ready ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp01"])((performance.now() - introStart) / 3600) : 0;
            const aspect = size.width / size.height;
            const distScale = (aspect < 1.3 ? 1 + (1.3 - aspect) * 1.3 : 1) * (1 + (1 - (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["easeOutCubic"])(a.intro)) * 0.3);
            const wide = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp01"])((aspect - 0.9) / 0.7);
            const u = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keyU"])(p);
            rig.pos.getPoint(u, S.pos);
            rig.tgt.getPoint(u, S.tgt);
            S.pos.sub(S.tgt).multiplyScalar(distScale).add(S.tgt);
            S.fwd.copy(S.tgt).sub(S.pos);
            const dist = S.fwd.length();
            S.fwd.normalize();
            S.right.crossVectors(S.fwd, S.up).normalize();
            S.camUp.crossVectors(S.right, S.fwd).normalize();
            const shiftW = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shiftAt"])(p) * dist * 0.2 * wide;
            const liftW = (1 - wide) * dist * 0.13 * (1 - (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp01"])((p - 0.78) / 0.12));
            const par = dist * 0.018;
            const t = st.clock.elapsedTime;
            S.pos.addScaledVector(S.right, -shiftW + S.px * par + Math.sin(t * 0.2) * 0.25);
            S.tgt.addScaledVector(S.right, -shiftW);
            S.tgt.addScaledVector(S.camUp, -liftW);
            S.pos.y += S.py * par * 0.6 + Math.sin(t * 0.27) * 0.12;
            S.pos.y = Math.max(S.pos.y, 1.15);
            camera.position.copy(S.pos);
            camera.lookAt(S.tgt);
            const aSun = Math.PI * (0.06 + 0.88 * (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp01"])(tod / 0.7));
            S.sunDir.set(Math.cos(aSun) * 0.9, Math.sin(aSun) + 0.05, 0.4).normalize();
            if (sun.current) {
                sun.current.position.copy(S.sunDir).multiplyScalar(70);
                sun.current.color.copy(S.sky.sun);
                sun.current.intensity = S.sky.sunI;
            }
            if (fill.current) {
                fill.current.position.set(-S.sunDir.x * 60, 28, -S.sunDir.z * 40 - 30);
                fill.current.color.copy(S.sky.ambient);
                fill.current.intensity = S.sky.ambI * 0.85;
            }
            if (rim.current) {
                rim.current.position.set(-26, 18, -34);
                rim.current.intensity = S.sky.ambI * 0.5;
                rim.current.color.copy(S.sky.ambient);
            }
            if (amb.current) amb.current.intensity = 0.1 + n * 0.35;
            if (hemi.current) {
                hemi.current.color.copy(S.sky.ambient);
                hemi.current.groundColor.copy(S.sky.ground);
                hemi.current.intensity = S.sky.ambI * 0.68;
            }
            if (skyGroup.current) skyGroup.current.position.copy(camera.position);
            uniforms.uTop.value.copy(S.sky.top);
            uniforms.uHorizon.value.copy(S.sky.horizon);
            uniforms.uSunDir.value.copy(S.sunDir);
            uniforms.uSunColor.value.copy(S.sky.sun);
            uniforms.uGlow.value = 1 - n * 0.9;
            uniforms.uTime.value = t;
            if (starsMat.current) starsMat.current.opacity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clamp01"])((n - 0.55) * 2.2);
            if (Math.abs(tod - lastEnvTod.current) > 0.035 || !env.target) {
                lastEnvTod.current = tod;
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$textures$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["drawSkyEquirect"])(env.canvas, S.sky, S.sunDir, 1 - n * 0.85);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$pbr$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["drawClouds"])(env.canvas, 12, 0.5, 1);
                env.tex.needsUpdate = true;
                env.target?.dispose();
                env.target = env.pmrem.fromEquirectangular(env.tex);
                scene.environment = env.target.texture;
            }
            const fog = scene.fog;
            if (fog) {
                fog.color.copy(S.sky.horizon).lerp(S.sky.top, 0.55);
                fog.near = 45 * distScale;
                fog.far = 230 * distScale;
            }
            if (groundMat.current) {
                groundMat.current.color.copy(S.sky.ground).lerp(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#7d8a72"), 0.45);
            }
            mats.glass.emissiveIntensity = 0.35 + n * 2.4;
            mats.water.emissiveIntensity = 0.14 + n * 2.4;
            mats.lamp.emissiveIntensity = 0.5 + n * 5.4;
            mats.win.emissiveIntensity = 0.06 + n * 2.2;
            mats.innerWall.emissiveIntensity = 0.16 + n * 0.6;
            if (poolL.current) poolL.current.intensity = n * 70;
            if (lowerL.current) lowerL.current.intensity = 14 + n * 70;
            if (upperL.current) upperL.current.intensity = 14 + n * 70;
            if (gateL.current) gateL.current.intensity = 5 + n * 45;
            const wm = mats.water;
            if (wm.normalMap) {
                wm.normalMap.offset.x = t * 0.014;
                wm.normalMap.offset.y = t * 0.009;
            }
        }
    }["Rig.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fog", {
                attach: "fog",
                args: [
                    "#e8e6e2",
                    45,
                    230
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1042,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hemisphereLight", {
                ref: hemi
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1043,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                ref: sun,
                castShadow: true,
                "shadow-mapSize": [
                    2048,
                    2048
                ],
                "shadow-radius": 6,
                "shadow-camera-left": -30,
                "shadow-camera-right": 30,
                "shadow-camera-top": 30,
                "shadow-camera-bottom": -30,
                "shadow-camera-near": 1,
                "shadow-camera-far": 160,
                "shadow-bias": -0.0004,
                "shadow-normalBias": 0.045
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1044,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                ref: fill
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1058,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
                ref: rim
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1059,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                ref: amb,
                intensity: 0.12
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1060,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                ref: poolL,
                position: [
                    -3,
                    1.3,
                    7.4
                ],
                color: "#dfeef2",
                distance: 16,
                decay: 2
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1061,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                ref: lowerL,
                position: [
                    -1,
                    2.4,
                    1
                ],
                color: "#ffd2a1",
                distance: 14,
                decay: 2
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1062,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                ref: upperL,
                position: [
                    1.3,
                    5.3,
                    0.8
                ],
                color: "#ffd2a1",
                distance: 14,
                decay: 2
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1063,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointLight", {
                ref: gateL,
                position: [
                    6.5,
                    2.6,
                    18.4
                ],
                color: "#ffe0b8",
                distance: 12,
                decay: 2
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1064,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ref: skyGroup,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        renderOrder: -2,
                        frustumCulled: false,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sphereGeometry", {
                                args: [
                                    500,
                                    48,
                                    24
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/components/scene/VillaScene.tsx",
                                lineNumber: 1068,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("shaderMaterial", {
                                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BackSide"],
                                depthWrite: false,
                                uniforms: uniforms,
                                vertexShader: SKY_VERT,
                                fragmentShader: SKY_FRAG
                            }, void 0, false, {
                                fileName: "[project]/src/components/scene/VillaScene.tsx",
                                lineNumber: 1069,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 1067,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("points", {
                        frustumCulled: false,
                        renderOrder: -1,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bufferGeometry", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bufferAttribute", {
                                    attach: "attributes-position",
                                    args: [
                                        stars,
                                        3
                                    ]
                                }, void 0, false, {
                                    fileName: "[project]/src/components/scene/VillaScene.tsx",
                                    lineNumber: 1079,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/scene/VillaScene.tsx",
                                lineNumber: 1078,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pointsMaterial", {
                                ref: starsMat,
                                color: "#ffffff",
                                size: 1.7,
                                sizeAttenuation: false,
                                transparent: true,
                                opacity: 0,
                                depthWrite: false,
                                fog: false
                            }, void 0, false, {
                                fileName: "[project]/src/components/scene/VillaScene.tsx",
                                lineNumber: 1081,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 1077,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1066,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                "rotation-x": -Math.PI / 2,
                "position-y": -0.01,
                receiveShadow: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circleGeometry", {
                        args: [
                            700,
                            48
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 1095,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                        ref: groundMat,
                        color: "#7d8a72",
                        roughness: 1
                    }, void 0, false, {
                        fileName: "[project]/src/components/scene/VillaScene.tsx",
                        lineNumber: 1096,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1094,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 1041,
        columnNumber: 5
    }, this);
}
_s5(Rig, "gfjPTd7OQXhp+jGLWF5dcZF9d4A=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c8 = Rig;
/* ------------------------------------------------------------------ */ /* Cinematic grade                                                     */ /* ------------------------------------------------------------------ */ const CA_OFFSET = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](0.0008, 0.0005);
/**
 * Grade quality tier. N8AO + DoF are the expensive passes; on a device that
 * can't hold a reasonable frame rate we drop them and keep the colour science,
 * which still looks substantially better than no post-processing at all.
 */ function useQualityTier() {
    _s6();
    const [tier, setTier] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useQualityTier.useEffect": ()=>{
            // Cheap a-priori signal: many cores + hardware concurrency suggests a
            // capable machine. We still verify with real frame timing below.
            const cores = navigator.hardwareConcurrency ?? 4;
            let frames = 0;
            let raf = 0;
            const t0 = performance.now();
            const tick = {
                "useQualityTier.useEffect.tick": ()=>{
                    frames++;
                    if (performance.now() - t0 < 700) raf = requestAnimationFrame(tick);
                    else {
                        const fps = frames / (performance.now() - t0) * 1000;
                        setTier(cores >= 6 && fps > 24 ? "high" : "low");
                    }
                }
            }["useQualityTier.useEffect.tick"];
            raf = requestAnimationFrame(tick);
            return ({
                "useQualityTier.useEffect": ()=>cancelAnimationFrame(raf)
            })["useQualityTier.useEffect"];
        }
    }["useQualityTier.useEffect"], []);
    return tier;
}
_s6(useQualityTier, "Cl8enTpkGX9EgEkj6j9q73G+Vz8=");
function Grade({ tier }) {
    const heavy = tier === "high";
    return(/**
     * Cinematic grade. N8AO adds the contact darkening that makes geometry
     * read as physically present rather than floating; DoF gives a
     * photographic focal plane; the rest is colour science.
     */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EffectComposer"], {
        multisampling: heavy ? 4 : 0,
        enableNormalPass: heavy,
        children: [
            heavy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["N8AO"], {
                aoRadius: 1.8,
                intensity: 1.5,
                distanceFalloff: 1.2,
                halfRes: true
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1145,
                columnNumber: 17
            }, this),
            heavy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DepthOfField"], {
                focusDistance: 0.02,
                focalLength: 0.028,
                bokehScale: 1.1
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1148,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bloom"], {
                intensity: 0.5,
                luminanceThreshold: 0.8,
                luminanceSmoothing: 0.3,
                mipmapBlur: true
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HueSaturation"], {
                hue: 0,
                saturation: -0.42
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1155,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ChromaticAberration"], {
                offset: CA_OFFSET,
                radialModulation: false,
                modulationOffset: 0
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1156,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vignette"], {
                offset: 0.32,
                darkness: 0.5
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1157,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sharpness"], {}, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1159,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Noise"], {
                premultiply: true,
                blendFunction: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BlendFunction"].OVERLAY,
                opacity: 0.04
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SMAA"], {}, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1161,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 1144,
        columnNumber: 5
    }, this));
}
_c9 = Grade;
function VillaScene({ active }) {
    _s7();
    const tier = useQualityTier();
    const anim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        p: 0,
        sp: 0,
        explode: 0,
        intro: 0,
        night: 0
    });
    const mats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "VillaScene.useMemo[mats]": ()=>createMaterials()
    }["VillaScene.useMemo[mats]"], []);
    const [pbr, setPbr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "VillaScene.useEffect": ()=>{
            let alive = true;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$pbr$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadPBR"])().then({
                "VillaScene.useEffect": (r)=>{
                    if (alive) setPbr(r);
                }
            }["VillaScene.useEffect"]);
            return ({
                "VillaScene.useEffect": ()=>{
                    alive = false;
                }
            })["VillaScene.useEffect"];
        }
    }["VillaScene.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "VillaScene.useEffect": ()=>{
            if (pbr) attachPBR(mats, pbr);
        }
    }["VillaScene.useEffect"], [
        pbr,
        mats
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
        shadows: "soft",
        dpr: [
            1,
            2
        ],
        frameloop: active ? "always" : "never",
        gl: {
            antialias: false,
            powerPreference: "high-performance",
            toneMapping: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACESFilmicToneMapping"],
            toneMappingExposure: 1.62
        },
        camera: {
            fov: 38,
            near: 0.5,
            far: 1200,
            position: [
                16,
                3.4,
                20
            ]
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rig, {
                anim: anim,
                mats: mats
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1203,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Villa, {
                anim: anim,
                mats: mats
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1204,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Trees, {
                anim: anim,
                mats: mats
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1205,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Estate, {
                anim: anim,
                mats: mats
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1206,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Grade, {
                tier: tier
            }, void 0, false, {
                fileName: "[project]/src/components/scene/VillaScene.tsx",
                lineNumber: 1207,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/scene/VillaScene.tsx",
        lineNumber: 1191,
        columnNumber: 5
    }, this);
}
_s7(VillaScene, "CXjFcY/pHJX0ubAiIyR1kCw4KuI=", false, function() {
    return [
        useQualityTier
    ];
});
_c10 = VillaScene;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10;
__turbopack_context__.k.register(_c, "Box");
__turbopack_context__.k.register(_c1, "Rise");
__turbopack_context__.k.register(_c2, "Explode");
__turbopack_context__.k.register(_c3, "Mullions");
__turbopack_context__.k.register(_c4, "Bollard");
__turbopack_context__.k.register(_c5, "Villa");
__turbopack_context__.k.register(_c6, "Trees");
__turbopack_context__.k.register(_c7, "Estate");
__turbopack_context__.k.register(_c8, "Rig");
__turbopack_context__.k.register(_c9, "Grade");
__turbopack_context__.k.register(_c10, "VillaScene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/scene/VillaScene.tsx [app-client] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/scene/VillaScene.tsx [app-client] (ecmascript)"));
}),
"[project]/src/components/scene/helpers.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BLOCKS",
    ()=>BLOCKS,
    "CAM_KEYS",
    ()=>CAM_KEYS,
    "EXPLODE_KEYS",
    ()=>EXPLODE_KEYS,
    "TOD_KEYS",
    ()=>TOD_KEYS,
    "blockGeometry",
    ()=>blockGeometry,
    "buildCameraRig",
    ()=>buildCameraRig,
    "clamp01",
    ()=>clamp01,
    "createSkyState",
    ()=>createSkyState,
    "easeOutCubic",
    ()=>easeOutCubic,
    "keyU",
    ()=>keyU,
    "makeCourtTexture",
    ()=>makeCourtTexture,
    "makeWindowTextures",
    ()=>makeWindowTextures,
    "mulberry32",
    ()=>mulberry32,
    "pw",
    ()=>pw,
    "sampleSky",
    ()=>sampleSky,
    "shiftAt",
    ()=>shiftAt,
    "smooth",
    ()=>smooth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
const clamp01 = (v)=>Math.min(1, Math.max(0, v));
const smooth = (t)=>t * t * (3 - 2 * t);
const easeOutCubic = (t)=>1 - Math.pow(1 - t, 3);
function pw(x, pts) {
    if (x <= pts[0][0]) return pts[0][1];
    for(let i = 0; i < pts.length - 1; i++){
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[i + 1];
        if (x <= x1) return y0 + (x - x0) / (x1 - x0) * (y1 - y0);
    }
    return pts[pts.length - 1][1];
}
function mulberry32(seed) {
    let a = seed;
    return ()=>{
        a |= 0;
        a = a + 0x6d2b79f5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
function createSkyState() {
    return {
        top: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](),
        horizon: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](),
        sun: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](),
        ambient: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](),
        ground: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](),
        sunI: 0,
        ambI: 0,
        night: 0
    };
}
const RAW_STOPS = [
    // dawn — brand navy-teal zenith, gold light on the horizon
    {
        t: 0.0,
        top: "#0b2b45",
        horizon: "#f2ddc6",
        sun: "#fff0dc",
        ambient: "#9fbcd4",
        ground: "#3a4a4e",
        sunI: 4.8,
        ambI: 1.3,
        night: 0.38
    },
    // bright day
    {
        t: 0.33,
        top: "#3d8fbf",
        horizon: "#e8f1f4",
        sun: "#fff4de",
        ambient: "#c6dcec",
        ground: "#3f6449",
        sunI: 4.3,
        ambI: 1.35,
        night: 0
    },
    // sunset
    {
        t: 0.66,
        top: "#123a55",
        horizon: "#f6c98d",
        sun: "#ffe6bd",
        ambient: "#b0aec2",
        ground: "#3d4b4e",
        sunI: 4.0,
        ambI: 1.0,
        night: 0.55
    },
    // night
    {
        t: 1.0,
        top: "#02121c",
        horizon: "#0a2634",
        sun: "#8fb4e8",
        ambient: "#4a76a6",
        ground: "#16303a",
        sunI: 1.1,
        ambI: 1.2,
        night: 1
    }
];
const STOPS = RAW_STOPS.map(_c = (s)=>({
        t: s.t,
        top: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](s.top),
        horizon: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](s.horizon),
        sun: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](s.sun),
        ambient: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](s.ambient),
        ground: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](s.ground),
        sunI: s.sunI,
        ambI: s.ambI,
        night: s.night
    }));
_c1 = STOPS;
function sampleSky(tod, out) {
    let i = 0;
    while(i < STOPS.length - 2 && tod > STOPS[i + 1].t)i++;
    const a = STOPS[i];
    const b = STOPS[i + 1];
    const u = smooth(clamp01((tod - a.t) / (b.t - a.t)));
    out.top.copy(a.top).lerp(b.top, u);
    out.horizon.copy(a.horizon).lerp(b.horizon, u);
    out.sun.copy(a.sun).lerp(b.sun, u);
    out.ambient.copy(a.ambient).lerp(b.ambient, u);
    out.ground.copy(a.ground).lerp(b.ground, u);
    out.sunI = a.sunI + (b.sunI - a.sunI) * u;
    out.ambI = a.ambI + (b.ambI - a.ambI) * u;
    out.night = a.night + (b.night - a.night) * u;
}
const TOD_KEYS = [
    [
        0,
        0
    ],
    [
        0.15,
        0.1
    ],
    [
        0.3,
        0.33
    ],
    [
        0.46,
        0.36
    ],
    [
        0.62,
        0.66
    ],
    [
        0.78,
        0.86
    ],
    [
        1,
        1
    ]
];
const EXPLODE_KEYS = [
    [
        0,
        0
    ],
    [
        0.17,
        0
    ],
    [
        0.28,
        1
    ],
    [
        0.4,
        1
    ],
    [
        0.5,
        0
    ],
    [
        1,
        0
    ]
];
const CAM_KEYS = [
    {
        p: 0.0,
        pos: [
            19.5,
            6.2,
            25
        ],
        tgt: [
            0.5,
            5.1,
            0
        ],
        shift: 1
    },
    {
        p: 0.17,
        pos: [
            11,
            6.4,
            20.5
        ],
        tgt: [
            0,
            5.4,
            0
        ],
        shift: 0.9
    },
    {
        p: 0.3,
        pos: [
            -17,
            9.5,
            17
        ],
        tgt: [
            0,
            7.6,
            0
        ],
        shift: -0.85
    },
    {
        p: 0.45,
        pos: [
            -16.5,
            9,
            18
        ],
        tgt: [
            0,
            7.2,
            0
        ],
        shift: -0.85
    },
    {
        p: 0.56,
        pos: [
            -27,
            9.5,
            22
        ],
        tgt: [
            -9,
            3.4,
            5
        ],
        shift: 1.1
    },
    {
        p: 0.68,
        pos: [
            7.5,
            2.9,
            17
        ],
        tgt: [
            -2.5,
            1.7,
            7
        ],
        shift: 1.35
    },
    {
        p: 0.82,
        pos: [
            28,
            28,
            42
        ],
        tgt: [
            0,
            2,
            -2
        ],
        shift: 0
    },
    {
        p: 1.0,
        pos: [
            6,
            92,
            26
        ],
        tgt: [
            0,
            0,
            0
        ],
        shift: 0
    }
];
function buildCameraRig() {
    return {
        pos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](CAM_KEYS.map((k)=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](...k.pos)), false, "centripetal"),
        tgt: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](CAM_KEYS.map((k)=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](...k.tgt)), false, "centripetal")
    };
}
function keyU(p) {
    const n = CAM_KEYS.length;
    if (p <= CAM_KEYS[0].p) return 0;
    for(let i = 0; i < n - 1; i++){
        const a = CAM_KEYS[i].p;
        const b = CAM_KEYS[i + 1].p;
        if (p <= b) {
            // Linear within a segment keeps the camera gliding through each key
            // (the Catmull-Rom curve already provides C1 continuity).
            const f = clamp01((p - a) / (b - a));
            return (i + f) / (n - 1);
        }
    }
    return 1;
}
function shiftAt(p) {
    return pw(p, CAM_KEYS.map((k)=>[
            k.p,
            k.shift
        ]));
}
function makeWindowTextures() {
    const size = 512;
    const cells = 8;
    const cs = size / cells;
    const wall = document.createElement("canvas");
    const emi = document.createElement("canvas");
    wall.width = wall.height = emi.width = emi.height = size;
    const w = wall.getContext("2d");
    const e = emi.getContext("2d");
    w.fillStyle = "#d9d2c3";
    w.fillRect(0, 0, size, size);
    e.fillStyle = "#000";
    e.fillRect(0, 0, size, size);
    const rnd = mulberry32(11);
    for(let cy = 0; cy < cells; cy++){
        for(let cx = 0; cx < cells; cx++){
            const x = cx * cs + cs * 0.18;
            const y = cy * cs + cs * 0.2;
            const ww = cs * 0.64;
            const hh = cs * 0.5;
            w.fillStyle = "#1b252a";
            w.fillRect(x, y, ww, hh);
            w.fillStyle = "#b9b1a0";
            w.fillRect(cx * cs, cy * cs + cs * 0.9, cs, cs * 0.1);
            if (rnd() > 0.42) {
                e.fillStyle = rnd() > 0.25 ? "#ffd49a" : "#c4e6ff";
                e.fillRect(x, y, ww, hh);
            }
        }
    }
    const map = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](wall);
    const emissiveMap = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](emi);
    for (const t of [
        map,
        emissiveMap
    ]){
        t.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
        t.wrapS = t.wrapT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
        t.anisotropy = 4;
    }
    return {
        map,
        emissiveMap
    };
}
function makeCourtTexture() {
    const c = document.createElement("canvas");
    c.width = 280;
    c.height = 520;
    const g = c.getContext("2d");
    g.fillStyle = "#a8452f";
    g.fillRect(0, 0, 280, 520);
    g.fillStyle = "#7c3a2a";
    g.fillRect(80, 14, 120, 150);
    g.fillRect(80, 356, 120, 150);
    g.strokeStyle = "#f2ece0";
    g.lineWidth = 5;
    g.strokeRect(14, 14, 252, 492);
    g.beginPath();
    g.moveTo(14, 260);
    g.lineTo(266, 260);
    g.stroke();
    g.beginPath();
    g.arc(140, 260, 48, 0, Math.PI * 2);
    g.stroke();
    g.strokeRect(80, 14, 120, 150);
    g.strokeRect(80, 356, 120, 150);
    g.beginPath();
    g.arc(140, 164, 48, 0, Math.PI);
    g.stroke();
    g.beginPath();
    g.arc(140, 356, 48, Math.PI, Math.PI * 2);
    g.stroke();
    const t = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](c);
    t.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
    t.anisotropy = 4;
    return t;
}
function blockGeometry(w, h, d, seed) {
    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](w, h, d);
    const uv = g.attributes.uv;
    const faceW = [
        d,
        d,
        w,
        w,
        w,
        w
    ];
    const rnd = mulberry32(seed);
    const ox = rnd();
    const oy = rnd();
    for(let f = 0; f < 6; f++){
        for(let v = 0; v < 4; v++){
            const i = f * 4 + v;
            if (f === 2 || f === 3) {
                uv.setXY(i, 0.5, 0.5);
            } else {
                uv.setXY(i, uv.getX(i) * (faceW[f] / 24) + ox, uv.getY(i) * (h / 25.6) + oy);
            }
        }
    }
    uv.needsUpdate = true;
    return g;
}
const BLOCKS = [
    [
        -46,
        -34,
        9,
        22,
        9
    ],
    [
        -28,
        -48,
        11,
        32,
        10
    ],
    [
        -8,
        -54,
        10,
        18,
        10
    ],
    [
        14,
        -50,
        12,
        27,
        11
    ],
    [
        36,
        -42,
        9,
        21,
        9
    ],
    [
        54,
        -26,
        10,
        15,
        10
    ],
    [
        -56,
        -12,
        8,
        17,
        8
    ],
    [
        -62,
        16,
        9,
        25,
        9
    ],
    [
        52,
        6,
        9,
        19,
        9
    ],
    [
        60,
        34,
        10,
        27,
        10
    ],
    [
        -74,
        40,
        9,
        21,
        9
    ],
    [
        -24,
        70,
        9,
        14,
        9
    ],
    [
        -2,
        58,
        10,
        19,
        10
    ],
    [
        -34,
        -22,
        8,
        12,
        8
    ],
    [
        34,
        -22,
        8,
        10,
        8
    ]
];
var _c, _c1;
__turbopack_context__.k.register(_c, "STOPS$RAW_STOPS.map");
__turbopack_context__.k.register(_c1, "STOPS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/scene/pbr.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "drawClouds",
    ()=>drawClouds,
    "loadPBR",
    ()=>loadPBR
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/scene/helpers.ts [app-client] (ecmascript)");
;
;
const SOURCES = {
    stucco: "/tex/stucco.jpg",
    wood: "/tex/wood.jpg",
    grass: "/tex/grass.jpg",
    concrete: "/tex/concrete.jpg",
    stone: "/tex/stone.jpg"
};
const SIZE = 512;
function makeCanvas(size = SIZE) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    return c;
}
function toTexture(canvas, srgb, repeat) {
    const t = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](canvas);
    if (srgb) t.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
    t.wrapS = t.wrapT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
    t.repeat.set(repeat, repeat);
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
}
/** Sobel the luminance field into a tangent-space normal map. */ function normalFrom(src, strength) {
    const size = src.width;
    const ctx = src.getContext("2d");
    const data = ctx.getImageData(0, 0, size, size).data;
    const out = makeCanvas(size);
    const octx = out.getContext("2d");
    const img = octx.createImageData(size, size);
    const lum = (x, y)=>{
        const px = (y + size) % size * size + (x + size) % size;
        const i = px * 4;
        return (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
    };
    for(let y = 0; y < size; y++){
        for(let x = 0; x < size; x++){
            const dx = (lum(x + 1, y) - lum(x - 1, y)) * strength;
            const dy = (lum(x, y + 1) - lum(x, y - 1)) * strength;
            let nx = -dx;
            let ny = -dy;
            const nz = 1;
            const len = Math.hypot(nx, ny, nz);
            nx /= len;
            ny /= len;
            const i = (y * size + x) * 4;
            img.data[i] = Math.round((nx * 0.5 + 0.5) * 255);
            img.data[i + 1] = Math.round((ny * 0.5 + 0.5) * 255);
            img.data[i + 2] = Math.round(nz / len * 0.5 * 255 + 127.5);
            img.data[i + 3] = 255;
        }
    }
    octx.putImageData(img, 0, 0);
    return out;
}
/** Darker albedo tends to read as rougher; compress the range for sanity. */ function roughnessFrom(src, base, spread) {
    const size = src.width;
    const data = src.getContext("2d").getImageData(0, 0, size, size).data;
    const out = makeCanvas(size);
    const octx = out.getContext("2d");
    const img = octx.createImageData(size, size);
    for(let i = 0; i < data.length; i += 4){
        const l = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        const r = Math.max(0, Math.min(1, base + (0.5 - l) * spread));
        const v = Math.round(r * 255);
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
    }
    octx.putImageData(img, 0, 0);
    return out;
}
function drawCover(img, size) {
    const c = makeCanvas(size);
    const ctx = c.getContext("2d");
    const scale = Math.max(size / img.width, size / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
    return c;
}
function loadImage(src) {
    return new Promise((resolve)=>{
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = ()=>resolve(img);
        img.onerror = ()=>resolve(null);
        img.src = src;
    });
}
async function loadPBR() {
    const keys = Object.keys(SOURCES);
    const images = await Promise.all(keys.map((k)=>loadImage(SOURCES[k])));
    const out = {};
    keys.forEach((key, i)=>{
        const img = images[i];
        if (!img) return;
        try {
            const base = drawCover(img, SIZE);
            const albedo = makeCanvas(SIZE);
            albedo.getContext("2d").drawImage(base, 0, 0);
            const strength = key === "stucco" ? 1.6 : key === "wood" ? 2.2 : key === "grass" ? 2.6 : 1.9;
            const roughBase = key === "stone" ? 0.62 : key === "wood" ? 0.55 : 0.8;
            const roughSpread = key === "stone" ? 0.4 : 0.34;
            out[key] = {
                map: toTexture(albedo, true, 1),
                normalMap: toTexture(normalFrom(base, strength), false, 1),
                roughnessMap: toTexture(roughnessFrom(base, roughBase, roughSpread), false, 1)
            };
        } catch  {
        /* fall back to the material's own colour */ }
    });
    return out;
}
function drawClouds(canvas, seed = 12, coverage = 0.55, softness = 1) {
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext("2d");
    const rnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mulberry32"])(seed);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for(let i = 0; i < 26; i++){
        const cx = rnd() * w;
        const cy = h * (0.08 + rnd() * 0.42);
        const r = (h * 0.06 + rnd() * h * 0.16) * softness;
        const alpha = coverage * (0.05 + rnd() * 0.12);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, `rgba(255,255,255,${alpha})`);
        g.addColorStop(0.5, `rgba(255,255,255,${alpha * 0.45})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 1.6, r * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/scene/textures.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "drawSkyEquirect",
    ()=>drawSkyEquirect,
    "makeContactShadow",
    ()=>makeContactShadow,
    "makeNoiseMap",
    ()=>makeNoiseMap,
    "makePaverMap",
    ()=>makePaverMap,
    "makeSpeckleMap",
    ()=>makeSpeckleMap,
    "makeWaterNormal",
    ()=>makeWaterNormal,
    "makeWoodMap",
    ()=>makeWoodMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/scene/helpers.ts [app-client] (ecmascript)");
;
;
/* ------------------------------------------------------------------ */ /* Small canvas helpers                                                */ /* ------------------------------------------------------------------ */ function canvas(size) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    return c;
}
function texture(c, srgb = false) {
    const t = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](c);
    if (srgb) t.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
    t.wrapS = t.wrapT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RepeatWrapping"];
    t.anisotropy = 4;
    return t;
}
function makeNoiseMap(size = 256, scale = 6, seed = 7) {
    const c = canvas(size);
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(size, size);
    const rnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mulberry32"])(seed);
    const grid = [];
    const n = scale + 1;
    for(let i = 0; i < n * n; i++)grid.push(rnd());
    const sample = (x, y)=>{
        const gx = x * scale;
        const gy = y * scale;
        const x0 = Math.floor(gx) % scale;
        const y0 = Math.floor(gy) % scale;
        const fx = gx - Math.floor(gx);
        const fy = gy - Math.floor(gy);
        const sx = fx * fx * (3 - 2 * fx);
        const sy = fy * fy * (3 - 2 * fy);
        const at = (i, j)=>grid[j % scale * n + i % scale];
        const a = at(x0, y0) * (1 - sx) + at(x0 + 1, y0) * sx;
        const b = at(x0, y0 + 1) * (1 - sx) + at(x0 + 1, y0 + 1) * sx;
        return a * (1 - sy) + b * sy;
    };
    for(let y = 0; y < size; y++){
        for(let x = 0; x < size; x++){
            const i = (y * size + x) * 4;
            let v = 0;
            let amp = 0.6;
            let freq = 1;
            for(let o = 0; o < 4; o++){
                v += sample(x / size * freq % 1, y / size * freq % 1) * amp;
                amp *= 0.5;
                freq *= 2;
            }
            const px = Math.max(0, Math.min(255, Math.round(v * 255)));
            img.data[i] = img.data[i + 1] = img.data[i + 2] = px;
            img.data[i + 3] = 255;
        }
    }
    ctx.putImageData(img, 0, 0);
    return texture(c);
}
function makeSpeckleMap(size = 256, seed = 3) {
    const c = canvas(size);
    const ctx = c.getContext("2d");
    const rnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mulberry32"])(seed);
    ctx.fillStyle = "#8a8a8a";
    ctx.fillRect(0, 0, size, size);
    const img = ctx.getImageData(0, 0, size, size);
    for(let i = 0; i < img.data.length; i += 4){
        const v = (rnd() - 0.5) * 46;
        img.data[i] = Math.max(0, Math.min(255, img.data[i] + v));
        img.data[i + 1] = img.data[i];
        img.data[i + 2] = img.data[i];
    }
    ctx.putImageData(img, 0, 0);
    // a few soft patches so it does not read as pure static
    for(let i = 0; i < 40; i++){
        ctx.beginPath();
        ctx.fillStyle = `rgba(${rnd() > 0.5 ? 255 : 0},${rnd() > 0.5 ? 255 : 0},${rnd() > 0.5 ? 255 : 0},0.05)`;
        ctx.arc(rnd() * size, rnd() * size, 4 + rnd() * 18, 0, Math.PI * 2);
        ctx.fill();
    }
    return texture(c);
}
function makeWoodMap(size = 512) {
    const c = canvas(size);
    const ctx = c.getContext("2d");
    const rnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mulberry32"])(21);
    ctx.fillStyle = "#9a6740";
    ctx.fillRect(0, 0, size, size);
    for(let i = 0; i < 190; i++){
        const y = rnd() * size;
        const dark = rnd() > 0.5;
        ctx.strokeStyle = dark ? `rgba(70,40,20,${0.1 + rnd() * 0.25})` : `rgba(226,190,150,${0.06 + rnd() * 0.16})`;
        ctx.lineWidth = 0.5 + rnd() * 2.4;
        ctx.beginPath();
        ctx.moveTo(0, y);
        for(let x = 0; x <= size; x += 32){
            ctx.lineTo(x, y + Math.sin(x / size * Math.PI * 2 + i) * (2 + rnd() * 5));
        }
        ctx.stroke();
    }
    for(let i = 0; i < 5; i++){
        const x = rnd() * size;
        const y = rnd() * size;
        for(let r = 1; r < 9; r++){
            ctx.strokeStyle = `rgba(60,34,16,${0.22 - r * 0.02})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.ellipse(x, y, r * 2.6, r * 1.5, rnd(), 0, Math.PI * 2);
            ctx.stroke();
        }
    }
    return texture(c, true);
}
function makeWaterNormal(size = 256) {
    const c = canvas(size);
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(size, size);
    const wave = (x, y)=>Math.sin(x * 0.14) * 0.5 + Math.sin(y * 0.11 + 1.7) * 0.4 + Math.sin((x + y) * 0.07 + 0.6) * 0.35 + Math.sin((x - y) * 0.19 + 2.4) * 0.18;
    for(let y = 0; y < size; y++){
        for(let x = 0; x < size; x++){
            const dzdx = (wave(x + 1, y) - wave(x - 1, y)) * 0.5;
            const dzdy = (wave(x, y + 1) - wave(x, y - 1)) * 0.5;
            const nx = -dzdx;
            const ny = -dzdy;
            const nz = 1;
            const len = Math.hypot(nx, ny, nz);
            const i = (y * size + x) * 4;
            img.data[i] = Math.round(nx / len * 0.5 * 255 + 127.5);
            img.data[i + 1] = Math.round(ny / len * 0.5 * 255 + 127.5);
            img.data[i + 2] = Math.round(nz / len * 0.5 * 255 + 127.5);
            img.data[i + 3] = 255;
        }
    }
    ctx.putImageData(img, 0, 0);
    return texture(c);
}
function makeContactShadow(size = 256) {
    const c = canvas(size);
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(0,0,0,0.55)");
    g.addColorStop(0.45, "rgba(0,0,0,0.28)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return texture(c);
}
function makePaverMap(size = 256) {
    const c = canvas(size);
    const ctx = c.getContext("2d");
    const rnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$scene$2f$helpers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mulberry32"])(9);
    ctx.fillStyle = "#8e887c";
    ctx.fillRect(0, 0, size, size);
    const cell = size / 4;
    for(let y = 0; y < 4; y++){
        for(let x = 0; x < 4; x++){
            const off = y % 2 ? cell / 2 : 0;
            const px = x * cell - off;
            const v = 130 + rnd() * 40;
            ctx.fillStyle = `rgb(${v},${v - 4},${v - 12})`;
            ctx.fillRect(px + 2, y * cell + 2, cell - 4, cell - 4);
        }
    }
    ctx.strokeStyle = "rgba(30,30,30,0.5)";
    ctx.lineWidth = 3;
    for(let i = 0; i <= 4; i++){
        ctx.beginPath();
        ctx.moveTo(0, i * cell);
        ctx.lineTo(size, i * cell);
        ctx.stroke();
    }
    return texture(c, true);
}
function drawSkyEquirect(c, sky, sunDir, glow) {
    const w = 512;
    const h = 256;
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    const hex = (col)=>`#${col.getHexString()}`;
    grad.addColorStop(0, hex(sky.top));
    grad.addColorStop(0.46, hex(sky.horizon));
    grad.addColorStop(0.52, hex(sky.ground));
    grad.addColorStop(1, hex(sky.ground));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    // sun disc, placed by longitude/latitude so the reflection follows it
    const lon = (Math.atan2(sunDir.z, sunDir.x) / (Math.PI * 2) + 0.5) * w;
    const lat = (0.5 - Math.asin(Math.max(-1, Math.min(1, sunDir.y))) / Math.PI) * h;
    const r = 26 + 40 * glow;
    const sg = ctx.createRadialGradient(lon, lat, 0, lon, lat, r);
    const sc = sky.sun;
    sg.addColorStop(0, `rgba(${Math.round(sc.r * 255)},${Math.round(sc.g * 255)},${Math.round(sc.b * 255)},${0.95 * glow})`);
    sg.addColorStop(0.25, `rgba(${Math.round(sc.r * 255)},${Math.round(sc.g * 255)},${Math.round(sc.b * 255)},${0.45 * glow})`);
    sg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sg;
    ctx.fillRect(lon - r, lat - r, r * 2, r * 2);
    // a faint horizon band keeps reflections from looking banded
    const band = ctx.createLinearGradient(0, h * 0.4, 0, h * 0.6);
    band.addColorStop(0, "rgba(255,255,255,0)");
    band.addColorStop(0.5, `rgba(255,255,255,${0.1 * glow})`);
    band.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = band;
    ctx.fillRect(0, h * 0.4, w, h * 0.2);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_scene_0zwe304lnrk-w._.js.map