import { buildMesh, fitScale, FLOATS_PER_VERTEX, type Layout } from "./layout";
import { fragmentShader, vertexShader } from "./shaders";

export type Frame = {
  time: number;
  float: number;
  pointer: [number, number, number];
  lean: [number, number];
  tilt: [number, number];
  burst: [number, number, number];
  shatter: [number, number, number];
  glint: number;
  brightness: number;
};

/** The page colour behind the glass (#080A0F). */
const BACKGROUND = [8 / 255, 10 / 255, 15 / 255] as const;

const names = [
  "uTime",
  "uFloat",
  "uPointer",
  "uLean",
  "uTilt",
  "uBurst",
  "uShatter",
  "uFocus",
  "uScale",
  "uGlint",
  "uBrightness",
  "uAtlas",
  "uLight",
] as const;

/**
 * Plain WebGL: textured quads need no 3D library. Both themes add the pieces up,
 * so their soft edges join exactly: on the dark stage the sum is light over the
 * page colour; on the light one it is premultiplied crystal over a clear canvas.
 */
export function createRenderer(gl: WebGLRenderingContext, layout: Layout, atlas: TexImageSource, light: boolean) {
  const program = gl.createProgram();
  const shaders = [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ].map(([type, source]) => {
    const shader = gl.createShader(type as number)!;
    gl.shaderSource(shader, source as string);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    return shader;
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const mesh = buildMesh(layout);
  const vertices = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
  const indices = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

  let offset = 0;
  for (const [name, size] of [["aPosition", 2], ["aUv", 2], ["aCenter", 2], ["aData", 4]] as const) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, FLOATS_PER_VERTEX * 4, offset * 4);
    offset += size;
  }

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  const format = light ? gl.RGBA : gl.RGB;
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, light);
  gl.texImage2D(gl.TEXTURE_2D, 0, format, format, gl.UNSIGNED_BYTE, atlas);
  // The atlas sides are powers of two, so it can be mipmapped for small screens.
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const u = Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<
    (typeof names)[number],
    WebGLUniformLocation | null
  >;
  gl.uniform1i(u.uAtlas, 0);
  gl.uniform1f(u.uLight, light ? 1 : 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  if (light) gl.clearColor(0, 0, 0, 0);
  else gl.clearColor(...BACKGROUND, 1);

  const [left, top, width, height] = layout.frame as [number, number, number, number];

  return {
    triangles: mesh.indices.length / 3,
    draw(frame: Frame) {
      const canvas = gl.canvas;
      const scale = fitScale(layout.frame, canvas.width, canvas.height);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u.uFocus, left + width / 2, top + height / 2);
      gl.uniform2f(u.uScale, (2 * scale) / canvas.width, (-2 * scale) / canvas.height);
      gl.uniform1f(u.uTime, frame.time);
      gl.uniform1f(u.uFloat, frame.float);
      gl.uniform3f(u.uPointer, ...frame.pointer);
      gl.uniform2f(u.uLean, ...frame.lean);
      gl.uniform2f(u.uTilt, ...frame.tilt);
      gl.uniform3f(u.uBurst, ...frame.burst);
      gl.uniform3f(u.uShatter, ...frame.shatter);
      gl.uniform1f(u.uGlint, frame.glint);
      gl.uniform1f(u.uBrightness, frame.brightness);
      gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(vertices);
      gl.deleteBuffer(indices);
      for (const shader of shaders) gl.deleteShader(shader);
      gl.deleteProgram(program);
    },
  };
}
