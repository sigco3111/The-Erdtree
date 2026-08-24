const BASE = import.meta.env.BASE_URL;

const ASSETS = [
  {
    id: 'environmentMapTexture',
    type: 'cubeMap',
    path: [
      `${BASE}assets/environmentMap/px.png`,
      `${BASE}assets/environmentMap/nx.png`,
      `${BASE}assets/environmentMap/py.png`,
      `${BASE}assets/environmentMap/ny.png`,
      `${BASE}assets/environmentMap/pz.png`,
      `${BASE}assets/environmentMap/nz.png`,
    ],
  },
  {
    id: 'godraysPatternMap',
    type: 'texture',
    path: `${BASE}assets/textures/godrays/godrays_pattern.png`,
  },
  {
    id: 'erdtreeModel',
    type: 'gltfModelCompressed',
    path: `${BASE}assets/models/erdtree.glb`,
  },
  {
    id: 'leafModel',
    type: 'gltfModelCompressed',
    path: `${BASE}assets/models/leaf.glb`,
  },
  {
    id: 'ruinsModel',
    type: 'gltfModelCompressed',
    path: `${BASE}assets/models/ruins.compressed.glb`,
  },
  {
    id: 'smokeTexture',
    type: 'texture',
    path: `${BASE}assets/textures/smoke/smoke.png`,
  },
  {
    id: 'groundDiffuseMap',
    type: 'texture',
    path: `${BASE}assets/textures/ground/brown_mud_leaves_01_diff_1k.jpg`,
  },
  {
    id: 'groundNormalMap',
    type: 'texture',
    path: `${BASE}assets/textures/ground/brown_mud_leaves_01_nor_dx_1k.jpg`,
  },
  {
    id: 'groundAOMap',
    type: 'texture',
    path: `${BASE}assets/textures/ground/brown_mud_leaves_01_ao_1k.jpg`,
  },
  {
    id: 'bgMusic',
    type: 'audio',
    path: `${BASE}assets/music/jungle-forest-wildlife-background-music-326441.mp3`,
  },
  {
    id: 'introNarration',
    type: 'audio',
    path: `${BASE}assets/music/ElevenLabs_2026-01-29T12_08_10_Nigel Graves - Mysterious, Deep Narrator_pvc_sp94_s50_sb75_se0_b_m2.mp3`,
  },
];

export default ASSETS;
