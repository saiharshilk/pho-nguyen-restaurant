import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
const V = T.Vector3,
  P = Math.PI;
export function dish(id: number, ceramic: T.BufferGeometry) {
  let seed = 54;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const root = new T.Group(),
    layers = Array.from({ length: 7 }, () => new T.Group());
  root.add(...layers);
  let g = layers[0];
  const sphere = new T.SphereGeometry(1, 16, 10),
    white = "#fffdf5",
    green = "#438417",
    red = "#e32b0a",
    blue = "#154582",
    ivory = "#ffe9bc";
  const mats = new Map<string, T.MeshStandardMaterial>();
  function put(geo: T.BufferGeometry, c: string, x = 0, y = 0, z = 0) {
    if (!mats.has(c))
      mats.set(
        c,
        new T.MeshStandardMaterial({
          color: c,
          roughness: 0.36,
          side: T.DoubleSide,
        }),
      );
    let m = new T.Mesh(geo, mats.get(c)!);
    g.add(m);
    m.position.set(x, y, z);
    return m;
  }
  function oval(
    c: string,
    x: number,
    y: number,
    z: number,
    a: number,
    b: number,
    d: number,
  ) {
    let m = put(sphere, c, x, y, z);
    m.scale.set(a, b, d);
    return m;
  }
  function ring(
    c: string,
    x: number,
    y: number,
    z: number,
    r: number,
    w: number,
  ) {
    let m = put(new T.TorusGeometry(r, w, 8, r > 1 ? 128 : 20), c, x, y, z);
    m.rotation.x = P / 2;
    return m;
  }
  function line(c: string, points: number[][], w: number) {
    return put(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((v) => new V(...v))),
        points.length * 3,
        w,
        6,
      ),
      c,
    );
  }
  function leaf(x: number, y: number, z: number, a: number, s: number) {
    const geo = new T.PlaneGeometry(1, 1, 10, 16),
      p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let t = p.getY(i) + 0.5,
        u = p.getX(i);
      p.setXYZ(
        i,
        u * 0.66 * Math.sin(P * t) ** 0.7,
        0.14 * Math.sin(P * t) + 0.23 * Math.abs(u) + 0.08 * t,
        t,
      );
    }
    geo.computeVertexNormals();
    let m = put(geo, rand() < 0.5 ? "#39751b" : "#679d24", x, y, z);
    m.rotation.y = a;
    m.scale.setScalar(s);
    let vein = line(
      "#a7bd48",
      [
        [0, 0.01, 0],
        [0, 0.18, 0.4],
        [0, 0.17, 0.72],
        [0, 0.09, 0.98],
      ],
      0.01,
    );
    vein.position.copy(m.position);
    vein.rotation.copy(m.rotation);
    vein.scale.setScalar(s);
  }
  function lime(x: number, y: number, z: number, a: number) {
    let parent = g;
    g = new T.Group();
    parent.add(g);
    g.position.set(x, y, z);
    g.rotation.set(0.48, a, 0.1, "YXZ");
    for (let [r, c] of [
      [0.56, green],
      [0.51, "#eef5b9"],
    ] as const)
      put(
        new T.CylinderGeometry(
          r,
          r,
          r === 0.56 ? 0.27 : 0.29,
          48,
          1,
          false,
          -P / 2,
          P,
        ),
        c,
      );
    for (let i = 0; i < 7; i++)
      put(
        new T.CylinderGeometry(
          0.46,
          0.46,
          0.306,
          10,
          1,
          false,
          -P / 2 + (i * P) / 7 + 0.026,
          0.396,
        ),
        "#bddc48",
        0,
        0.01,
      );
    g = parent;
  }
  function shrimp(x: number, y: number, z: number, a: number) {
    for (let j = 0; j < 9; j++) {
      let t = a + j * 0.51;
      oval(
        j % 2 ? "#ff9766" : "#ffc099",
        x + 0.19 * Math.cos(t),
        y,
        z + 0.19 * Math.sin(t),
        0.13 - j * 0.006,
        0.12 - j * 0.006,
        0.12 - j * 0.006,
      );
    }
  }
  function sauce(x: number, z: number) {
    put(ceramic, white, x, 0, z).scale.setScalar(0.29);
    put(new T.CylinderGeometry(0.53, 0.51, 0.03, 48), "#7b270b", x, 0.36, z);
    for (let i = 0; i < 30; i++)
      oval(
        i % 2 ? red : ivory,
        x + rand() * 0.65 - 0.32,
        0.39,
        z + rand() * 0.65 - 0.32,
        0.04,
        0.02,
        0.032,
      );
  }
  if (id === 1) {
    put(new T.BoxGeometry(3.8, 0.16, 2.9), "#ba7341", 0, 0.15, 0);
    for (let x of [-1.27, -0.4, 0.47]) {
      for (let j = 0; j < 12; j++)
        line(
          ivory,
          Array.from({ length: 9 }, (_, i) => [
            x + rand() * 0.35 - 0.17,
            0.48 + rand() * 0.17,
            i * 0.28 - 1.1,
          ]),
          0.042,
        );
      for (let z of [-0.9, -0.24, 0.47]) {
        leaf(x - 0.15, 0.64, z, 0.15, 0.68);
        shrimp(x, 0.82, z + 0.13, z);
      }
      let wrap = put(
        new T.CylinderGeometry(0.41, 0.41, 2.36, 48),
        "#fffffe",
        x,
        0.65,
        0,
      );
      wrap.rotation.x = P / 2;
      wrap.material.transparent = true;
      wrap.material.opacity = 0.32;
    }
    sauce(1.45, 0.55);
  } else {
    put(ceramic, white);
    for (let [r, y] of [
      [1.973, 1.434],
      [1.984, 1.31],
      [1.971, 1.25],
      [1.886, 1.32],
      [0.956, 0.05],
    ])
      ring(blue, 0, y, 0, r, 0.015);
    for (let i = 0; i < 24; i++) {
      let a = (i * P) / 12;
      for (let j = -2; j <= 2; j++) {
        let b = a + j * 0.031;
        let m = oval(
          blue,
          1.908 * Math.sin(b),
          1.007 - Math.abs(j) * 0.024,
          1.908 * Math.cos(b),
          0.028,
          0.115,
          0.018,
        );
        m.rotation.set(0.3, b, j * 0.5, "YXZ");
      }
    }
    g = layers[1];
    put(
      new T.CylinderGeometry(1.83, 1.71, 0.24, 96),
      id === 2
        ? "#e9ad51"
        : id === 3
          ? ivory
          : id === 4
            ? "#b33005"
            : "#ad5416",
      0,
      1.096,
    );
    let broth = new T.Mesh(
      new T.CircleGeometry(1.86, 96, 0),
      new T.ShaderMaterial({
        transparent: true,
        uniforms: { time: { value: 0 } },
        vertexShader: `varying vec2 v;uniform float time;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(v,.009*sin(time+v.x*13.)*cos(v.y*12.),1.);}`,
        fragmentShader: `varying vec2 v;uniform float time;void main(){float f=pow(max(0.,sin(v.x*29.+sin(v.y*16.+time)+time)*cos(v.y*23.)),12.);gl_FragColor=vec4(1.,.52+f,.06+f,.14+.07*length(v)+f*.45);}`,
      }),
    );
    broth.rotation.x = -P / 2;
    broth.position.y = 1.27;
    if (id !== 3) g.add(broth);
    for (let i = 0; i < 95; i++) {
      let a = i * 4,
        r = rand() * 1.84;
      oval(
        "#ffb43a",
        r * Math.cos(a),
        1.274,
        r * Math.sin(a),
        0.032,
        0.01,
        0.035,
      );
    }
    g = layers[2];
    for (let i = 0; i < 46; i++) {
      let a = i * 2.4,
        r = 0.35 + rand() * 1.21;
      let m = line(
        i % 3 ? ivory : "#f7d592",
        Array.from({ length: 19 }, (_, j) => {
          let t = a + j * 0.31,
            d = r + 0.22 * Math.sin(j * 0.93 + i);
          return [d * Math.sin(t), 1.27 + rand() * 0.092, d * Math.cos(t)];
        }),
        id === 4 ? 0.052 : 0.036,
      );
      if (id !== 4) {
        m.scale.y = 0.58;
        m.position.y = 0.51;
      }
    }
    g = layers[3];
    for (let i = 0; i < 7; i++) {
      let x = i < 4 ? -0.98 + i * 0.28 : 0.45 + (i - 4) * 0.32,
        z = i < 4 ? 0.6 : -0.72;
      if (id === 2) {
        shrimp(x, 1.48, z, i);
        continue;
      }
      let shape = new T.Shape();
      for (let j = 0; j < 24; j++) {
        let t = (j * P) / 12,
          r = 0.87 + rand() * 0.23;
        let u = 0.39 * r * Math.cos(t),
          v = 0.58 * r * Math.sin(t);
        if (!j) shape.moveTo(u, v);
        else shape.lineTo(u, v);
      }
      shape.closePath();
      let m = put(
        new T.ExtrudeGeometry(shape, {
          depth: 0.052,
          bevelThickness: 0.028,
          bevelSize: 0.026,
          bevelSegments: 3,
        }),
        id === 3 ? "#863918" : i % 2 ? "#bd7357" : "#a55742",
        x,
        1.41 + (i % 4) * 0.042,
        z,
      );
      m.rotation.set(-P / 2, 0.36, -0.46 + rand() * 0.32, "YXZ");
      for (let j = 0; j < 4; j++) {
        let l = line(
          id === 3 ? "#421909" : "#edaa83",
          [
            [-0.15, -0.2 + j * 0.13, 0.084],
            [0, -0.14 + j * 0.13, 0.084],
            [0.21, -0.21 + j * 0.13, 0.084],
          ],
          0.009,
        );
        l.applyMatrix4(
          new T.Matrix4().compose(m.position, m.quaternion, m.scale),
        );
      }
    }
    if (id === 3) {
      for (let i = 0; i < 6; i++) {
        oval(green, 0.65 + i * 0.12, 1.39, 0.73, 0.28, 0.062, 0.28);
        oval("#d7ea9a", 0.65 + i * 0.12, 1.405, 0.73, 0.246, 0.06, 0.246);
        line(
          "#ff7817",
          [
            [0.2, 1.56, i * 0.05],
            [0.62, 1.58, 0.16 + i * 0.05],
            [1, 1.57, i * 0.05],
          ],
          0.035,
        );
      }
      sauce(1.98, 1.55);
    }
    if (id !== 0 && id !== 4)
      for (let i = 0; i < 60; i++)
        oval(
          id === 3 ? "#deb068" : "#c98963",
          rand() - 0.2,
          1.49 + rand() * 0.14,
          rand() - 0.5,
          0.063,
          0.065,
          0.058,
        );
    g = layers[4];
    lime(-1.12, 1.52, -0.63, -0.72);
    for (let i = 0; i < 4; i++) {
      let x = 0.2 + i * 0.32,
        z = 1.13 - i * 0.13;
      ring(red, x, 1.429, z, 0.15, 0.047).rotation.x += 0.24;
      for (let j = 0; j < 3; j++)
        oval(
          ivory,
          x + rand() * 0.14 - 0.07,
          1.403,
          z + 0.05,
          0.033,
          0.02,
          0.022,
        );
    }
    g = layers[5];
    for (let i = 0; i < 10; i++)
      leaf(0.05, 1.57, -0.18, i * 0.67, 0.53 + rand() * 0.47);
    const onions = new T.InstancedMesh(
      new T.TorusGeometry(0.055, 0.022, 8, 20),
      new T.MeshStandardMaterial(),
      82,
    );
    const onion = new T.Object3D();
    for (let i = 0; i < 82; i++) {
      const a = i * 2.4,
        r = 0.35 + rand() * 1.32;
      onion.position.set(
        Math.sin(a) * r,
        1.44 + (r < 1 ? 0.225 : 0) + rand() * 0.07,
        Math.cos(a) * r,
      );
      onion.rotation.x = P / 2 + rand();
      onion.updateMatrix();
      onions.setMatrixAt(i, onion.matrix);
      onions.setColorAt(i, new T.Color(i % 3 ? green : "#a7d250"));
    }
    g.add(onions);
    if (id === 0) {
      g = layers[6];
      for (let j of [0, 1]) {
        let start = new V(0.48, 1.65, 0.05 + j * 0.18),
          end = new V(2.37 + j * 0.43, 3.28, -1.25 + j * 0.24);
        let m = put(
          new T.CylinderGeometry(0.063, 0.031, start.distanceTo(end), 20),
          "#743815",
        );
        m.material.onBeforeCompile = (shader) => {
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <color_fragment>",
            "#include <color_fragment>\ndiffuseColor.rgb *= 0.96 + 0.12*sin(145.*vViewPosition.x+sin(23.*vViewPosition.y));",
          );
        };
        m.position.lerpVectors(start, end, 0.5);
        m.quaternion.setFromUnitVectors(
          new V(0, 1, 0),
          end.sub(start).normalize(),
        );
      }
      g = layers[0];
      sauce(-2.02, -1.21);
      lime(-1.7, 0.22, 1.38, 0.6);
      leaf(-1.73, 0.1, 1.28, -1.65, 0.79);
      leaf(-1.73, 0.1, 1.28, -2.43, 0.72);
      line(
        red,
        [
          [1.11, 0.094, 1.98],
          [1.47, 0.116, 1.96],
          [1.82, 0.12, 1.79],
          [1.99, 0.098, 1.62],
        ],
        0.096,
      );
      line(
        green,
        [
          [1.96, 0.1, 1.65],
          [2.09, 0.11, 1.49],
          [2.14, 0.12, 1.46],
        ],
        0.045,
      );
      let spoon = put(
        new T.SphereGeometry(1, 36, 24, 0, 2 * P, P / 2, P / 2),
        white,
        2.42,
        0.27,
        0.47,
      );
      spoon.scale.set(0.37, 0.24, 0.57);
      spoon.rotation.y = -0.31;
      line(
        white,
        [
          [2.55, 0.24, 0.02],
          [2.69, 0.35, -0.5],
          [2.94, 0.51, -1.34],
        ],
        0.112,
      );
    }
  }
  for (let group of layers) {
    for (let mat of mats.values()) {
      let batch = group.children.filter(
        (m): m is T.Mesh => m instanceof T.Mesh && m.material === mat,
      );
      if (batch.length < 2) continue;
      let geos = batch.map((m) => {
        m.updateMatrix();
        let geo = m.geometry.index
          ? m.geometry.toNonIndexed()
          : m.geometry.clone();
        geo.deleteAttribute("uv");
        return geo.applyMatrix4(m.matrix);
      });
      group.remove(...batch);
      group.add(new T.Mesh(mergeGeometries(geos), mat));
    }
  }
  return { root, layers };
}
