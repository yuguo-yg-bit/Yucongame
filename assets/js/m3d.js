/* 玉国游戏 · 轻量三维引擎
 * 纯 WebGL 实现：矩阵运算、程序化几何体、带变换栈的渲染器、三维模型库与可走动主角框架。
 * 供 games/ 下的三维小游戏与三维经营游戏共用。 */
(function (global) {
  'use strict';

  /* ==================== 矩阵工具（列主序） ==================== */
  function m4() { return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]); }
  function m4id(o) {
    o[0]=1;o[1]=0;o[2]=0;o[3]=0; o[4]=0;o[5]=1;o[6]=0;o[7]=0;
    o[8]=0;o[9]=0;o[10]=1;o[11]=0; o[12]=0;o[13]=0;o[14]=0;o[15]=1; return o;
  }
  function m4mul(o, a, b) {
    var a00=a[0],a01=a[1],a02=a[2],a03=a[3], a10=a[4],a11=a[5],a12=a[6],a13=a[7],
        a20=a[8],a21=a[9],a22=a[10],a23=a[11], a30=a[12],a31=a[13],a32=a[14],a33=a[15];
    for (var c=0;c<4;c++) {
      var b0=b[c*4],b1=b[c*4+1],b2=b[c*4+2],b3=b[c*4+3];
      o[c*4]   = a00*b0 + a10*b1 + a20*b2 + a30*b3;
      o[c*4+1] = a01*b0 + a11*b1 + a21*b2 + a31*b3;
      o[c*4+2] = a02*b0 + a12*b1 + a22*b2 + a32*b3;
      o[c*4+3] = a03*b0 + a13*b1 + a23*b2 + a33*b3;
    }
    return o;
  }
  function m4translate(o,x,y,z){ m4id(o); o[12]=x;o[13]=y;o[14]=z; return o; }
  function m4scale(o,x,y,z){ m4id(o); o[0]=x;o[5]=y;o[10]=z; return o; }
  function m4rotX(o,a){ m4id(o); var c=Math.cos(a),s=Math.sin(a); o[5]=c;o[6]=s;o[9]=-s;o[10]=c; return o; }
  function m4rotY(o,a){ m4id(o); var c=Math.cos(a),s=Math.sin(a); o[0]=c;o[2]=-s;o[8]=s;o[10]=c; return o; }
  function m4rotZ(o,a){ m4id(o); var c=Math.cos(a),s=Math.sin(a); o[0]=c;o[1]=s;o[4]=-s;o[5]=c; return o; }
  function m4perspective(o, fovy, aspect, near, far) {
    var f = 1/Math.tan(fovy/2), nf = 1/(near-far);
    o[0]=f/aspect;o[1]=0;o[2]=0;o[3]=0;
    o[4]=0;o[5]=f;o[6]=0;o[7]=0;
    o[8]=0;o[9]=0;o[10]=(far+near)*nf;o[11]=-1;
    o[12]=0;o[13]=0;o[14]=2*far*near*nf;o[15]=0; return o;
  }
  function m4lookAt(o, eye, center, up) {
    var zx=eye[0]-center[0], zy=eye[1]-center[1], zz=eye[2]-center[2];
    var l=Math.hypot(zx,zy,zz)||1; zx/=l;zy/=l;zz/=l;
    var xx=up[1]*zz-up[2]*zy, xy=up[2]*zx-up[0]*zz, xz=up[0]*zy-up[1]*zx;
    l=Math.hypot(xx,xy,xz)||1; xx/=l;xy/=l;xz/=l;
    var yx=zy*xz-zz*xy, yy=zz*xx-zx*xz, yz=zx*xy-zy*xx;
    o[0]=xx;o[1]=yx;o[2]=zx;o[3]=0;
    o[4]=xy;o[5]=yy;o[6]=zy;o[7]=0;
    o[8]=xz;o[9]=yz;o[10]=zz;o[11]=0;
    o[12]=-(xx*eye[0]+xy*eye[1]+xz*eye[2]);
    o[13]=-(yx*eye[0]+yy*eye[1]+yz*eye[2]);
    o[14]=-(zx*eye[0]+zy*eye[1]+zz*eye[2]);
    o[15]=1; return o;
  }
  function m4invert(o, a) {
    var a00=a[0],a01=a[1],a02=a[2],a03=a[3], a10=a[4],a11=a[5],a12=a[6],a13=a[7],
        a20=a[8],a21=a[9],a22=a[10],a23=a[11], a30=a[12],a31=a[13],a32=a[14],a33=a[15];
    var b00=a00*a11-a01*a10, b01=a00*a12-a02*a10, b02=a00*a13-a03*a10,
        b03=a01*a12-a02*a11, b04=a01*a13-a03*a11, b05=a02*a13-a03*a12,
        b06=a20*a31-a21*a30, b07=a20*a32-a22*a30, b08=a20*a33-a23*a30,
        b09=a21*a32-a22*a31, b10=a21*a33-a23*a31, b11=a22*a33-a23*a32;
    var det=b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06;
    if (!det) return null; det=1/det;
    o[0]=(a11*b11-a12*b10+a13*b09)*det;  o[1]=(a02*b10-a01*b11-a03*b09)*det;
    o[2]=(a31*b05-a32*b04+a33*b03)*det;  o[3]=(a22*b04-a21*b05-a23*b03)*det;
    o[4]=(a12*b08-a10*b11-a13*b07)*det;  o[5]=(a00*b11-a02*b08+a03*b07)*det;
    o[6]=(a32*b02-a30*b05-a33*b01)*det;  o[7]=(a20*b05-a22*b02+a23*b01)*det;
    o[8]=(a10*b10-a11*b08+a13*b06)*det;  o[9]=(a01*b08-a00*b10-a03*b06)*det;
    o[10]=(a30*b04-a31*b02+a33*b00)*det;o[11]=(a21*b02-a20*b04-a23*b00)*det;
    o[12]=(a11*b07-a10*b09-a12*b06)*det;o[13]=(a00*b09-a01*b07+a02*b06)*det;
    o[14]=(a31*b01-a30*b03-a32*b00)*det;o[15]=(a20*b03-a21*b01+a22*b00)*det;
    return o;
  }

  /* ==================== 程序化几何体 ==================== */
  function makeBox() {
    var f = [
      {n:[0,0,1],  v:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]},
      {n:[0,0,-1], v:[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]},
      {n:[1,0,0],  v:[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]},
      {n:[-1,0,0], v:[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]},
      {n:[0,1,0],  v:[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]},
      {n:[0,-1,0], v:[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]}
    ];
    var v=[], idx=[], fi, j;
    for (fi=0;fi<f.length;fi++) {
      for (j=0;j<4;j++) v.push(f[fi].v[j][0]/2, f[fi].v[j][1]/2, f[fi].v[j][2]/2, f[fi].n[0], f[fi].n[1], f[fi].n[2]);
      var b=fi*4; idx.push(b,b+1,b+2, b,b+2,b+3);
    }
    return {v:new Float32Array(v), i:new Uint16Array(idx)};
  }
  function makeSphere(lat, lon) {
    lat=lat||10; lon=lon||16; var v=[], idx=[], i, j;
    for (i=0;i<=lat;i++) { var ph=i/lat*Math.PI;
      for (j=0;j<=lon;j++) { var th=j/lon*Math.PI*2;
        var nx=Math.sin(ph)*Math.cos(th), ny=Math.cos(ph), nz=Math.sin(ph)*Math.sin(th);
        v.push(nx/2, ny/2, nz/2, nx, ny, nz);
      }
    }
    for (i=0;i<lat;i++) for (j=0;j<lon;j++) { var a=i*(lon+1)+j, b=a+lon+1; idx.push(a,b,a+1, a+1,b,b+1); }
    return {v:new Float32Array(v), i:new Uint16Array(idx)};
  }
  function makeCylinder(seg) {
    seg=seg||14; var v=[], idx=[], j, th;
    for (j=0;j<=seg;j++) { th=j/seg*Math.PI*2;
      v.push(Math.cos(th)/2,-.5,Math.sin(th)/2, Math.cos(th),0,Math.sin(th));
      v.push(Math.cos(th)/2, .5,Math.sin(th)/2, Math.cos(th),0,Math.sin(th));
    }
    for (j=0;j<seg;j++) { var a=j*2; idx.push(a,a+1,a+2, a+1,a+3,a+2); }
    var base=v.length/6; v.push(0,.5,0, 0,1,0);
    for (j=0;j<=seg;j++) { th=j/seg*Math.PI*2; v.push(Math.cos(th)/2,.5,Math.sin(th)/2, 0,1,0); }
    for (j=0;j<seg;j++) idx.push(base, base+1+j, base+2+j);
    var base2=v.length/6; v.push(0,-.5,0, 0,-1,0);
    for (j=0;j<=seg;j++) { th=j/seg*Math.PI*2; v.push(Math.cos(th)/2,-.5,Math.sin(th)/2, 0,-1,0); }
    for (j=0;j<seg;j++) idx.push(base2, base2+2+j, base2+1+j);
    return {v:new Float32Array(v), i:new Uint16Array(idx)};
  }
  function makeCone(seg) {
    seg=seg||14; var v=[], idx=[], j, th;
    for (j=0;j<=seg;j++) { th=j/seg*Math.PI*2;
      var nx=Math.cos(th)*.85, nz=Math.sin(th)*.85, ny=.52;
      v.push(Math.cos(th)/2,-.5,Math.sin(th)/2, nx,ny,nz);
      v.push(0,.5,0, nx,ny,nz);
    }
    for (j=0;j<seg;j++) { var a=j*2; idx.push(a,a+1,a+2); }
    var b=v.length/6; v.push(0,-.5,0, 0,-1,0);
    for (j=0;j<=seg;j++) { th=j/seg*Math.PI*2; v.push(Math.cos(th)/2,-.5,Math.sin(th)/2, 0,-1,0); }
    for (j=0;j<seg;j++) idx.push(b, b+2+j, b+1+j);
    return {v:new Float32Array(v), i:new Uint16Array(idx)};
  }
  function makePlane() {
    var v=[-.5,0,-.5, 0,1,0,  .5,0,-.5, 0,1,0,  .5,0,.5, 0,1,0,  -.5,0,.5, 0,1,0];
    return {v:new Float32Array(v), i:new Uint16Array([0,2,1, 0,3,2])};
  }
  function makeOcta() {
    var p=[[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]], v=[], idx=[];
    p.forEach(function(q){ var l=Math.hypot(q[0],q[1],q[2]); v.push(q[0]/2,q[1]/2,q[2]/2, q[0]/l,q[1]/l,q[2]/l); });
    [[0,1,2],[0,2,3],[0,3,4],[0,4,1],[5,2,1],[5,3,2],[5,4,3],[5,1,4]].forEach(function(t){ idx.push(t[0],t[1],t[2]); });
    return {v:new Float32Array(v), i:new Uint16Array(idx)};
  }
  function makeTorus(R,r,su,sv) {
    su=su||20; sv=sv||8; var v=[], idx=[], i, j;
    for (i=0;i<=su;i++) { var u=i/su*Math.PI*2, cu=Math.cos(u), su2=Math.sin(u);
      for (j=0;j<=sv;j++) { var t=j/sv*Math.PI*2, ct=Math.cos(t), st=Math.sin(t);
        v.push((R+r*ct)*cu, r*st, (R+r*ct)*su2, ct*cu, st, ct*su2);
      }
    }
    for (i=0;i<su;i++) for (j=0;j<sv;j++) { var a=i*(sv+1)+j, b=a+sv+1; idx.push(a,b,a+1, a+1,b,b+1); }
    return {v:new Float32Array(v), i:new Uint16Array(idx)};
  }

  /* ==================== 着色器与渲染器 ==================== */
  var VS = [
    'attribute vec3 aPos;','attribute vec3 aNormal;',
    'uniform mat4 uProj;','uniform mat4 uView;','uniform mat4 uModel;','uniform mat3 uNormalMat;',
    'varying vec3 vN;','varying vec3 vW;',
    'void main(){ vec4 w=uModel*vec4(aPos,1.0); vW=w.xyz; vN=normalize(uNormalMat*aNormal); gl_Position=uProj*uView*w; }'
  ].join('\n');
  var FS = [
    'precision mediump float;',
    'uniform vec3 uColor;','uniform vec3 uEye;','uniform vec2 uFog;','uniform float uEmis;','uniform float uAlpha;',
    'varying vec3 vN;','varying vec3 vW;',
    'void main(){',
    ' vec3 n=normalize(vN);',
    ' vec3 L=normalize(vec3(0.45,0.85,0.30));',
    ' float dif=max(dot(n,L),0.0);',
    ' float amb=0.42+0.10*n.y;',
    ' vec3 V=normalize(uEye-vW);',
    ' float sp=pow(max(dot(reflect(-L,n),V),0.0),18.0);',
    ' vec3 col=uColor*(amb+dif*0.62)+vec3(1.0,0.98,0.88)*sp*0.20;',
    ' col=mix(col,uColor*1.14,uEmis);',
    ' float d=length(uEye-vW);',
    ' float f=clamp((d-uFog.x)/max(1.0,uFog.y-uFog.x),0.0,0.80);',
    ' col=mix(col,vec3(0.025,0.075,0.05),f);',
    ' gl_FragColor=vec4(col,uAlpha);',
    '}'
  ].join('\n');

  var colorCache = {};
  function rgb(hex) {
    if (colorCache[hex]) return colorCache[hex];
    var h = String(hex).replace('#','');
    if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
    var n = parseInt(h, 16);
    if (isNaN(n)) n = 0x88ccaa;
    var a = [((n>>16)&255)/255, ((n>>8)&255)/255, (n&255)/255];
    colorCache[hex] = a; return a;
  }
  function compile(gl, type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || '着色器编译失败');
    return s;
  }
  function link(gl) {
    var p = gl.createProgram();
    gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, VS));
    gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || '着色器链接失败');
    return p;
  }
  function upload(gl, g) {
    var vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, g.v, gl.STATIC_DRAW);
    var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, g.i, gl.STATIC_DRAW);
    return { vb: vb, ib: ib, count: g.i.length };
  }

  function Renderer(canvas) {
    this.canvas = canvas;
    var gl = null;
    try { gl = canvas.getContext('webgl', {antialias:true, alpha:false}) || canvas.getContext('experimental-webgl'); } catch (e) {}
    if (!gl) { this.glError = true; return; }
    this.gl = gl; this.prog = link(gl); gl.useProgram(this.prog);
    this.loc = {
      aPos: gl.getAttribLocation(this.prog, 'aPos'), aNormal: gl.getAttribLocation(this.prog, 'aNormal'),
      uProj: gl.getUniformLocation(this.prog, 'uProj'), uView: gl.getUniformLocation(this.prog, 'uView'),
      uModel: gl.getUniformLocation(this.prog, 'uModel'), uNormalMat: gl.getUniformLocation(this.prog, 'uNormalMat'),
      uColor: gl.getUniformLocation(this.prog, 'uColor'), uEye: gl.getUniformLocation(this.prog, 'uEye'),
      uFog: gl.getUniformLocation(this.prog, 'uFog'), uEmis: gl.getUniformLocation(this.prog, 'uEmis'),
      uAlpha: gl.getUniformLocation(this.prog, 'uAlpha')
    };
    this.meshes = {
      box: upload(gl, makeBox()), sphere: upload(gl, makeSphere()),
      cyl: upload(gl, makeCylinder()), cone: upload(gl, makeCone()),
      plane: upload(gl, makePlane()), octa: upload(gl, makeOcta()), torus: upload(gl, makeTorus())
    };
    this.cur = m4(); this.stack = [];
    this.proj = m4(); this.view = m4();
    this.tA = m4(); this.tB = m4(); this.tC = m4(); this.tD = m4(); this.model = m4(); this.inv = m4();
    this.nm = new Float32Array(9);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.CULL_FACE);
  }
  Renderer.prototype.begin = function (eye, target, fov, fogStart, fogEnd) {
    var gl = this.gl, cv = this.canvas;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0.023, 0.063, 0.045, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    m4perspective(this.proj, (fov||66)*Math.PI/180, cv.width/cv.height, 0.1, 220);
    m4lookAt(this.view, eye, target, [0,1,0]);
    gl.useProgram(this.prog);
    gl.uniformMatrix4fv(this.loc.uProj, false, this.proj);
    gl.uniformMatrix4fv(this.loc.uView, false, this.view);
    gl.uniform3fv(this.loc.uEye, eye);
    gl.uniform2f(this.loc.uFog, fogStart||26, fogEnd||80);
    m4id(this.cur); this.stack.length = 0;
    this.eye = eye;
  };
  Renderer.prototype.draw = function (name, o) {
    var gl = this.gl, mesh = this.meshes[name]; if (!mesh) return;
    o = o || {};
    var pos = o.pos || [0,0,0], scl = o.scl || [1,1,1];
    var t = this.tA, rr = this.tB, s = this.tC, mm = this.model;
    m4translate(t, pos[0], pos[1], pos[2]);
    m4id(rr);
    if (o.ry) m4mul(rr, rr, m4rotY(this.tD, o.ry));
    if (o.rx) m4mul(rr, rr, m4rotX(this.tD, o.rx));
    if (o.rz) m4mul(rr, rr, m4rotZ(this.tD, o.rz));
    m4scale(s, scl[0], scl[1], scl[2]);
    m4mul(mm, this.cur, t); m4mul(mm, mm, rr); m4mul(mm, mm, s);
    var inv = m4invert(this.inv, mm) || this.inv, nm = this.nm;
    nm[0]=inv[0]; nm[1]=inv[4]; nm[2]=inv[8];
    nm[3]=inv[1]; nm[4]=inv[5]; nm[5]=inv[9];
    nm[6]=inv[2]; nm[7]=inv[6]; nm[8]=inv[10];
    gl.uniformMatrix4fv(this.loc.uModel, false, mm);
    gl.uniformMatrix3fv(this.loc.uNormalMat, false, nm);
    gl.uniform3fv(this.loc.uColor, rgb(o.color || '#ffffff'));
    gl.uniform1f(this.loc.uEmis, o.emis || 0);
    var alpha = o.alpha == null ? 1 : o.alpha;
    gl.uniform1f(this.loc.uAlpha, alpha);
    gl.depthMask(alpha >= 1);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.vb);
    gl.enableVertexAttribArray(this.loc.aPos); gl.vertexAttribPointer(this.loc.aPos, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(this.loc.aNormal); gl.vertexAttribPointer(this.loc.aNormal, 3, gl.FLOAT, false, 24, 12);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.ib);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
    gl.depthMask(true);
  };
  Renderer.prototype.push = function () { this.stack.push(this.cur.slice()); };
  Renderer.prototype.pop = function () { if (this.stack.length) this.cur = this.stack.pop(); };
  Renderer.prototype.translate = function (x,y,z) { m4mul(this.cur, this.cur, m4translate(this.tA, x,y,z)); };
  Renderer.prototype.scale = function (x,y,z) { m4mul(this.cur, this.cur, m4scale(this.tA, x,y,z)); };
  Renderer.prototype.rotateY = function (a) { m4mul(this.cur, this.cur, m4rotY(this.tA, a)); };
  Renderer.prototype.rotateX = function (a) { m4mul(this.cur, this.cur, m4rotX(this.tA, a)); };
  Renderer.prototype.rotateZ = function (a) { m4mul(this.cur, this.cur, m4rotZ(this.tA, a)); };

  /* ==================== 三维模型库（全部由基本几何体拼装） ==================== */
  var M = {};
  M.character = function (r, o) {
    var c = o.color || '#a3e635';
    r.draw('cyl', {pos:[0,0.02,0], scl:[0.9,0.02,0.9], color:'#05120c', alpha:.55});
    r.draw('box', {pos:[-0.18,0.34,0], scl:[0.22,0.68,0.24], color:'#173a26'});
    r.draw('box', {pos:[0.18,0.34,0], scl:[0.22,0.68,0.24], color:'#173a26'});
    r.draw('box', {pos:[0,0.98,0], scl:[0.64,0.72,0.44], color:c});
    r.draw('box', {pos:[-0.44,0.97,0], scl:[0.18,0.58,0.20], color:c});
    r.draw('box', {pos:[0.44,0.97,0], scl:[0.18,0.58,0.20], color:c});
    r.draw('sphere', {pos:[0,1.54,0], scl:[0.44,0.46,0.44], color:'#ffd9a8'});
    r.draw('sphere', {pos:[0,1.70,0.03], scl:[0.46,0.26,0.46], color:o.hair||'#2b1b12'});
    r.draw('sphere', {pos:[-0.11,1.54,-0.21], scl:[0.065,0.075,0.05], color:'#12251a'});
    r.draw('sphere', {pos:[0.11,1.54,-0.21], scl:[0.065,0.075,0.05], color:'#12251a'});
  };
  M.tree = function (r, o) {
    r.draw('cyl', {pos:[0,0.65,0], scl:[0.36,1.3,0.36], color:'#6b4a2a'});
    r.draw('cone', {pos:[0,1.55,0], scl:[1.5,1.55,1.5], color:o.color||'#1f7a43'});
    r.draw('cone', {pos:[0,2.25,0], scl:[1.15,1.3,1.15], color:o.color2||'#259254'});
  };
  M.pine = function (r, o) {
    r.draw('cyl', {pos:[0,0.5,0], scl:[0.26,1,0.26], color:'#5c4028'});
    r.draw('cone', {pos:[0,1.4,0], scl:[1.35,1.5,1.35], color:o.color||'#14663a'});
    r.draw('cone', {pos:[0,2.1,0], scl:[1.0,1.3,1.0], color:o.color2||'#1d8450'});
  };
  M.rock = function (r, o) {
    r.draw('octa', {pos:[0,0.4,0], scl:[1,0.8,0.9], color:o.color||'#5f6f66', ry:.4});
    r.draw('octa', {pos:[0.45,0.18,0.2], scl:[0.5,0.36,0.5], color:'#728178', ry:1.1});
  };
  M.crate = function (r, o) {
    r.draw('box', {pos:[0,0.5,0], scl:[1,1,1], color:o.color||'#8a6236'});
    r.draw('box', {pos:[0,0.5,0.51], scl:[0.86,0.12,0.03], color:'#c69a5c'});
    r.draw('box', {pos:[0,0.5,-0.51], scl:[0.86,0.12,0.03], color:'#c69a5c'});
    r.draw('box', {pos:[0.51,0.5,0], scl:[0.03,0.12,0.86], color:'#c69a5c'});
  };
  M.barrel = function (r, o) {
    r.draw('cyl', {pos:[0,0.55,0], scl:[0.9,1.1,0.9], color:o.color||'#3f7f5f'});
    r.draw('cyl', {pos:[0,0.28,0], scl:[0.95,0.08,0.95], color:'#d0d8b0'});
    r.draw('cyl', {pos:[0,0.82,0], scl:[0.95,0.08,0.95], color:'#d0d8b0'});
  };
  M.gem = function (r, o) {
    r.draw('octa', {pos:[0,0.6,0], scl:[0.62,0.9,0.62], color:o.color||'#38bdf8', emis:.38});
    r.draw('octa', {pos:[0,0.6,0], scl:[0.3,0.55,0.3], color:'#e0f7ff', emis:.5});
  };
  M.coin = function (r, o) {
    r.draw('cyl', {pos:[0,0.75,0], scl:[0.58,0.11,0.58], rx:Math.PI/2, color:o.color||'#f4c95d', emis:.25});
    r.draw('cyl', {pos:[0,0.75,0], scl:[0.36,0.13,0.36], rx:Math.PI/2, color:'#ffe9a8', emis:.3});
  };
  M.star = function (r, o) {
    r.draw('octa', {pos:[0,0.8,0], scl:[0.7,0.95,0.7], color:o.color||'#f4c95d', emis:.45});
  };
  M.balloon = function (r, o) {
    r.draw('sphere', {pos:[0,0.95,0], scl:[0.62,0.78,0.62], color:o.color||'#f472b6', emis:.12});
    r.draw('cone', {pos:[0,0.5,0], scl:[0.2,0.2,0.2], color:o.color||'#f472b6', rx:Math.PI});
    r.draw('cyl', {pos:[0,0.2,0], scl:[0.03,0.5,0.03], color:'#d8e8dd'});
  };
  M.chest = function (r, o) {
    r.draw('box', {pos:[0,0.35,0], scl:[1.1,0.7,0.75], color:'#8a5a34'});
    r.draw('box', {pos:[0,0.76,0], scl:[1.14,0.22,0.79], color:'#b98349'});
    r.draw('box', {pos:[0,0.5,0.4], scl:[0.2,0.24,0.06], color:'#f4c95d', emis:.2});
  };
  M.building = function (r, o) {
    var c = o.color || '#2b6b4a', h = o.h || 3.5;
    r.draw('box', {pos:[0,h/2,0], scl:[2.4,h,2.2], color:c});
    r.draw('box', {pos:[0,h+0.12,0], scl:[2.7,0.24,2.5], color:'#1d4a34'});
    r.draw('box', {pos:[0,0.9,-1.12], scl:[0.8,1.8,0.06], color:'#123527'});
    for (var i=-1;i<=1;i++) for (var j=1;j<=Math.floor(h/1.4);j++)
      r.draw('box', {pos:[i*0.75, j*1.3+0.4, -1.12], scl:[0.45,0.55,0.06], color:'#bfe8cf', emis:.12});
  };
  M.lamp = function (r, o) {
    r.draw('cyl', {pos:[0,1.2,0], scl:[0.12,2.4,0.12], color:'#3c5a48'});
    r.draw('sphere', {pos:[0,2.5,0], scl:[0.42,0.44,0.42], color:o.color||'#f4c95d', emis:.6});
  };
  M.sign = function (r, o) {
    r.draw('cyl', {pos:[0,0.9,0], scl:[0.1,1.8,0.1], color:'#557361'});
    r.draw('box', {pos:[0,1.75,0], scl:[1.5,0.7,0.1], color:o.color||'#1f6b45'});
    r.draw('box', {pos:[0,1.75,-0.07], scl:[1.2,0.12,0.03], color:'#d8f5df'});
    r.draw('box', {pos:[0,1.62,-0.07], scl:[0.9,0.1,0.03], color:'#a3e635'});
  };
  M.fence = function (r, o) {
    for (var i=-1;i<=1;i++) r.draw('box', {pos:[i*0.9,0.55,0], scl:[0.12,1.1,0.12], color:'#557361'});
    r.draw('box', {pos:[0,0.8,0], scl:[2.1,0.1,0.1], color:'#6d8a78'});
    r.draw('box', {pos:[0,0.42,0], scl:[2.1,0.1,0.1], color:'#6d8a78'});
  };
  M.table = function (r, o) {
    r.draw('box', {pos:[0,0.85,0], scl:[1.8,0.12,1.1], color:o.color||'#9a6b40'});
    [[-.75,-.42],[.75,-.42],[-.75,.42],[.75,.42]].forEach(function(p){
      r.draw('box',{pos:[p[0],0.42,p[1]],scl:[0.1,0.84,0.1],color:'#6d4a2c'});
    });
  };
  M.chair = function (r, o) {
    r.draw('box', {pos:[0,0.48,0], scl:[0.7,0.1,0.7], color:o.color||'#3f8a5c'});
    r.draw('box', {pos:[0,0.95,0.33], scl:[0.7,0.9,0.1], color:o.color||'#3f8a5c'});
    [[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]].forEach(function(p){
      r.draw('box',{pos:[p[0],0.24,p[1]],scl:[0.08,0.48,0.08],color:'#265239'});
    });
  };
  M.counter = function (r, o) {
    r.draw('box', {pos:[0,0.55,0], scl:[2,1.1,0.9], color:o.color||'#2f6a4a'});
    r.draw('box', {pos:[0,1.13,0], scl:[2.16,0.1,1.05], color:'#a7d8b8'});
    r.draw('box', {pos:[0,0.62,-0.47], scl:[1.7,0.1,0.04], color:'#a3e635'});
  };
  M.shelf = function (r, o) {
    r.draw('box', {pos:[0,1.1,0], scl:[1.8,2.2,0.55], color:o.color||'#7a5a3c'});
    for (var i=0;i<3;i++) {
      r.draw('box', {pos:[0,0.45+i*0.65,-0.3], scl:[1.6,0.07,0.05], color:'#d8b98a'});
      for (var j=-1;j<=1;j++) r.draw('box', {pos:[j*0.5,0.68+i*0.65,-0.32], scl:[0.24,0.4,0.06], color:['#e07a5f','#81b29a','#f2cc8f'][(i+j+3)%3]});
    }
  };
  M.machine = function (r, o) {
    r.draw('box', {pos:[0,1.0,0], scl:[1.3,2,1.0], color:o.color||'#427a5c'});
    r.draw('box', {pos:[0,1.5,-0.52], scl:[0.9,0.55,0.05], color:'#0d2a1c', emis:.2});
    r.draw('box', {pos:[0,0.7,-0.52], scl:[0.8,0.16,0.05], color:'#a3e635', emis:.35});
    r.draw('cyl', {pos:[0.42,1.5,-0.56], scl:[0.12,0.12,0.12], rx:Math.PI/2, color:'#f4c95d', emis:.4});
  };
  M.bed = function (r, o) {
    r.draw('box', {pos:[0,0.35,0], scl:[1.5,0.7,2.3], color:'#4a6b58'});
    r.draw('box', {pos:[0,0.75,0], scl:[1.45,0.18,2.2], color:'#e8f2e8'});
    r.draw('box', {pos:[0,0.95,-0.85], scl:[1.45,0.18,0.5], color:'#d8e8dc'});
    r.draw('box', {pos:[0,0.9,1.2], scl:[1.5,1.0,0.12], color:'#2b4a38'});
  };
  M.oven = function (r, o) {
    r.draw('box', {pos:[0,0.7,0], scl:[1.4,1.4,1.1], color:'#5b6f64'});
    r.draw('box', {pos:[0,0.8,-0.57], scl:[1.05,0.7,0.05], color:'#0c2418', emis:.25});
    r.draw('box', {pos:[0,1.35,-0.57], scl:[0.9,0.12,0.05], color:'#a3e635', emis:.4});
    r.draw('cyl', {pos:[0.5,0.8,-0.62], scl:[0.1,0.1,0.1], rx:Math.PI/2, color:'#f4c95d'});
  };
  M.sink = function (r, o) {
    r.draw('box', {pos:[0,0.5,0], scl:[1.4,1,0.9], color:'#6d8a78'});
    r.draw('box', {pos:[0,1.04,0], scl:[1.5,0.1,1], color:'#b8c9bd'});
    r.draw('box', {pos:[0,1.02,0], scl:[0.9,0.06,0.6], color:'#2a5a70'});
    r.draw('cyl', {pos:[0,1.35,0.35], scl:[0.06,0.55,0.06], color:'#c8d8cc'});
  };
  M.cashier = function (r, o) {
    r.draw('box', {pos:[0,0.55,0], scl:[1.4,1.1,0.8], color:o.color||'#2f6a4a'});
    r.draw('box', {pos:[0,1.15,0], scl:[1.5,0.1,0.9], color:'#b8d8c2'});
    r.draw('box', {pos:[0,1.42,-0.2], scl:[0.6,0.45,0.08], color:'#0d2a1c', emis:.3});
    r.draw('box', {pos:[0,1.28,-0.26], scl:[0.5,0.12,0.04], color:'#a3e635', emis:.4});
  };
  M.bin = function (r, o) {
    r.draw('cyl', {pos:[0,0.5,0], scl:[0.75,1,0.75], color:o.color||'#2c6e4f'});
    r.draw('cyl', {pos:[0,1.02,0], scl:[0.82,0.12,0.82], color:'#a3e635'});
  };
  M.car = function (r, o) {
    var c = o.color || '#e05a5a';
    r.draw('box', {pos:[0,0.55,0], scl:[1.7,0.6,2.9], color:c});
    r.draw('box', {pos:[0,1.05,-0.1], scl:[1.45,0.6,1.5], color:'#bfe8d0', alpha:.85});
    [[-.8,-1],[.8,-1],[-.8,1],[.8,1]].forEach(function(p){
      r.draw('cyl',{pos:[p[0],0.34,p[1]],scl:[0.62,0.24,0.62],rx:Math.PI/2,color:'#1b2b22'});
    });
    r.draw('box', {pos:[-0.55,0.62,-1.47], scl:[0.4,0.18,0.05], color:'#fff3b0', emis:.5});
    r.draw('box', {pos:[0.55,0.62,-1.47], scl:[0.4,0.18,0.05], color:'#fff3b0', emis:.5});
  };
  M.robot = function (r, o) {
    var c = o.color || '#7d8f95';
    r.draw('box', {pos:[0,0.35,0], scl:[0.3,0.7,0.32], color:'#3a4a50'});
    r.draw('box', {pos:[0,0.35,0], scl:[0.7,0.3,0.32], color:'#3a4a50', ry:Math.PI/2});
    r.draw('box', {pos:[0,1.0,0], scl:[0.85,0.8,0.6], color:c});
    r.draw('sphere', {pos:[0,1.55,0], scl:[0.52,0.5,0.5], color:'#b8c8cc'});
    r.draw('box', {pos:[0,1.56,-0.26], scl:[0.42,0.12,0.04], color:'#ff5b5b', emis:.6});
    r.draw('box', {pos:[-0.55,1.0,0], scl:[0.18,0.7,0.2], color:c});
    r.draw('box', {pos:[0.55,1.0,0], scl:[0.18,0.7,0.2], color:c});
    r.draw('cyl', {pos:[0,1.9,0], scl:[0.04,0.3,0.04], color:'#d8e8dd'});
    r.draw('sphere', {pos:[0,2.08,0], scl:[0.14,0.14,0.14], color:'#a3e635', emis:.6});
  };
  M.ufo = function (r, o) {
    r.draw('sphere', {pos:[0,1.2,0], scl:[1.3,0.35,1.3], color:o.color||'#8a9fb0'});
    r.draw('sphere', {pos:[0,1.42,0], scl:[0.7,0.5,0.7], color:'#9fe8c0', alpha:.85, emis:.2});
    for (var i=0;i<6;i++) { var a=i/6*Math.PI*2;
      r.draw('sphere',{pos:[Math.cos(a)*0.55,1.16,Math.sin(a)*0.55],scl:[0.13,0.1,0.13],color:'#f4c95d',emis:.7});
    }
  };
  M.fish = function (r, o) {
    r.draw('sphere', {pos:[0,0.75,0], scl:[0.7,0.45,0.4], color:o.color||'#f4a261'});
    r.draw('cone', {pos:[-0.48,0.75,0], scl:[0.4,0.45,0.4], rz:Math.PI/2, color:o.color||'#f4a261'});
    r.draw('sphere', {pos:[0.24,0.82,-0.18], scl:[0.08,0.08,0.06], color:'#10251a'});
  };
  M.jelly = function (r, o) {
    r.draw('sphere', {pos:[0,1.0,0], scl:[0.7,0.55,0.7], color:o.color||'#c084fc', alpha:.8, emis:.2});
    for (var i=0;i<5;i++) { var a=i/5*Math.PI*2;
      r.draw('cyl',{pos:[Math.cos(a)*0.24,0.55,Math.sin(a)*0.24],scl:[0.07,0.7,0.07],color:'#e0b0ff',alpha:.7});
    }
  };
  M.bat = function (r, o) {
    r.draw('sphere', {pos:[0,0.8,0], scl:[0.35,0.35,0.3], color:'#3b2b45'});
    r.draw('box', {pos:[-0.45,0.85,0], scl:[0.7,0.08,0.35], color:'#5a3f66'});
    r.draw('box', {pos:[0.45,0.85,0], scl:[0.7,0.08,0.35], color:'#5a3f66'});
    r.draw('sphere', {pos:[-0.1,0.85,-0.16], scl:[0.06,0.06,0.04], color:'#ff5b5b', emis:.6});
    r.draw('sphere', {pos:[0.1,0.85,-0.16], scl:[0.06,0.06,0.04], color:'#ff5b5b', emis:.6});
  };
  M.cone = function (r, o) {
    r.draw('box', {pos:[0,0.08,0], scl:[0.8,0.16,0.8], color:'#26382e'});
    r.draw('cone', {pos:[0,0.65,0], scl:[0.6,1.1,0.6], color:o.color||'#ff8c42'});
    r.draw('cyl', {pos:[0,0.62,0], scl:[0.62,0.14,0.62], color:'#f0f4ee'});
  };
  M.crystal = function (r, o) {
    r.draw('octa', {pos:[0,0.75,0], scl:[0.55,1.5,0.55], color:o.color||'#7dd3fc', emis:.35});
    r.draw('octa', {pos:[0.35,0.4,0.1], scl:[0.3,0.8,0.3], color:'#bfeaff', emis:.4});
  };
  M.mushroom = function (r, o) {
    r.draw('cyl', {pos:[0,0.4,0], scl:[0.34,0.8,0.34], color:'#efe3c8'});
    r.draw('sphere', {pos:[0,0.85,0], scl:[0.95,0.55,0.95], color:o.color||'#d94f4f'});
    r.draw('sphere', {pos:[-0.25,1.06,0.15], scl:[0.13,0.06,0.13], color:'#ffe8e8'});
    r.draw('sphere', {pos:[0.3,1.04,-0.1], scl:[0.11,0.06,0.11], color:'#ffe8e8'});
  };
  M.penguin = function (r, o) {
    r.draw('sphere', {pos:[0,0.6,0], scl:[0.7,0.95,0.6], color:'#26333c'});
    r.draw('sphere', {pos:[0,0.5,-0.28], scl:[0.48,0.65,0.16], color:'#f0f5ef'});
    r.draw('sphere', {pos:[0,1.15,0], scl:[0.5,0.48,0.48], color:'#26333c'});
    r.draw('sphere', {pos:[0,1.12,-0.24], scl:[0.34,0.28,0.14], color:'#f0f5ef'});
    r.draw('cone', {pos:[0,1.08,-0.42], scl:[0.18,0.28,0.18], rx:-Math.PI/2, color:'#f4a261'});
  };
  M.flag = function (r, o) {
    r.draw('cyl', {pos:[0,1.2,0], scl:[0.09,2.4,0.09], color:'#c8d8cc'});
    r.draw('box', {pos:[0.45,1.95,0], scl:[0.85,0.55,0.05], color:o.color||'#a3e635', emis:.2});
    r.draw('sphere', {pos:[0,2.45,0], scl:[0.15,0.15,0.15], color:'#f4c95d', emis:.5});
  };
  M.ring = function (r, o) {
    r.draw('torus', {pos:[0,1.4,0], scl:[1.6,1.6,1.6], color:o.color||'#a3e635', emis:.45});
    r.draw('cyl', {pos:[0,0.6,0], scl:[0.1,1.2,0.1], color:'#6d8a78'});
  };
  M.portal = function (r, o) {
    r.draw('torus', {pos:[0,1.6,0], scl:[1.9,1.9,1.9], color:o.color||'#7dd3fc', emis:.6});
    r.draw('sphere', {pos:[0,1.6,0], scl:[1.5,1.5,0.12], color:'#4fd1c5', alpha:.4, emis:.5});
  };
  M.water = function (r, o) {
    r.draw('plane', {pos:[0,0.03,0], scl:[o.w||4,1,o.d||4], color:o.color||'#2b8fb3', alpha:.72, emis:.12});
  };
  M.lava = function (r, o) {
    r.draw('plane', {pos:[0,0.03,0], scl:[o.w||4,1,o.d||4], color:o.color||'#e2552f', emis:.55});
  };
  M.ice = function (r, o) {
    r.draw('plane', {pos:[0,0.03,0], scl:[o.w||4,1,o.d||4], color:o.color||'#a8e0f0', alpha:.85, emis:.1});
  };
  M.cloud = function (r, o) {
    r.draw('sphere', {pos:[0,2,0], scl:[1.5,0.7,1.2], color:'#c8d8d0', alpha:.75});
    r.draw('sphere', {pos:[-0.7,1.9,0], scl:[0.9,0.6,0.9], color:'#dbe8e0', alpha:.75});
    r.draw('sphere', {pos:[0.7,1.9,0], scl:[0.9,0.6,0.9], color:'#dbe8e0', alpha:.75});
  };
  M.rocket = function (r, o) {
    r.draw('cyl', {pos:[0,1.1,0], scl:[0.6,2,0.6], color:o.color||'#e8efe8'});
    r.draw('cone', {pos:[0,2.35,0], scl:[0.6,0.9,0.6], color:'#e05a5a'});
    r.draw('cone', {pos:[0,-0.15,0], scl:[0.5,0.7,0.5], rx:Math.PI, color:'#f4c95d', emis:.5});
    r.draw('box', {pos:[-0.45,0.6,0], scl:[0.35,0.1,0.25], color:'#d8e8dd', rz:.4});
    r.draw('box', {pos:[0.45,0.6,0], scl:[0.35,0.1,0.25], color:'#d8e8dd', rz:-.4});
  };
  M.slide = function (r, o) {
    r.draw('box', {pos:[0,0.6,0], scl:[1.4,1.2,1.2], color:'#e07a5f'});
    r.draw('box', {pos:[0,1.4,0.9], scl:[1.2,0.12,2.4], rz:0.35, color:'#7dd3fc', emis:.15});
    r.draw('cyl', {pos:[-0.7,1.6,0], scl:[0.1,2.5,0.1], color:'#c8d8cc'});
    r.draw('cyl', {pos:[0.7,1.6,0], scl:[0.1,2.5,0.1], color:'#c8d8cc'});
  };
  M.wheel = function (r, o) {
    r.draw('torus', {pos:[0,1.7,0], scl:[2.6,2.6,2.6], color:o.color||'#a3e635', emis:.28});
    r.draw('cyl', {pos:[0,0.9,0], scl:[0.25,1.8,0.25], color:'#557361'});
    for (var i=0;i<8;i++) { var a=i/8*Math.PI*2;
      r.draw('box',{pos:[Math.cos(a)*1.0,1.7,Math.sin(a)*1.0],scl:[0.15,0.1,0.15],color:'#f4c95d',emis:.3});
    }
  };

  /* ==================== 游戏框架 ==================== */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function Runner(C) {
    this.C = C; this.id = C.id;
    this.canvas = document.getElementById(C.canvas || 'cv');
    if (!this.canvas) throw new Error('缺少画布');
    this.glError = false;
    this.$ = function (id) { return document.getElementById(id); };
    try { this.r = new Renderer(this.canvas); }
    catch (e) { this.r = null; }
    if (!this.r || this.r.glError) {
      this.glError = true;
      var hud = this.$('hudline');
      if (hud) hud.textContent = '当前浏览器未能启用三维显示，请开启图形加速后重试';
    }
    this.keys = {}; this.touch = {x:0,z:0};
    this.props = []; this.items = []; this.enemies = []; this.walls = [];
    this.player = {x:0,z:0,y:0,vy:0,yaw:C.startYaw||0,pitch:-0.10};
    this.score = 0; this.best = (window.YG ? YG.best(this.id) : 0) || 0; this.collected = 0;
    this.running = false; this.timeLeft = C.timeLimit || 0; this.day = 1;
    this.dayLeft = C.sim ? C.sim.dayLength : 0; this.cash = C.sim ? C.sim.cash : 0;
    this.rep = C.sim ? (C.sim.rep == null ? 50 : C.sim.rep) : 0;
    this.msg = ''; this.msgT = 0; this.invuln = 0; this.jumpQueued = false;
    this.last = 0; this.raf = 0; this.mode = C.mode || 'third';
    this._tick = this.tick.bind(this);
    this.buildWorld();
    this.bind();
    this.resize();
    this.updateHUD();
    this.drawScene();
  }
  Runner.prototype.resize = function () {
    var cv = this.canvas, dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = cv.clientWidth || Math.min(900, window.innerWidth * .94);
    if (!w) w = 900;
    cv.width = Math.max(320, Math.round(w * dpr));
    cv.height = Math.round(cv.width * 560 / 900);
  };
  Runner.prototype.buildWorld = function () {
    this.props = []; this.items = []; this.enemies = []; this.walls = [];
    if (this.C.build) this.C.build(this);
  };
  Runner.prototype.prop = function (model, x, z, o) {
    o = o || {}; var p = {model:model, x:x, z:z, y:o.y||0, s:o.s||1, ry:o.ry||0, color:o.color, color2:o.color2, h:o.h, w:o.w, d:o.d, solid:!!o.solid, interact:!!o.interact, radius:o.radius||2, name:o.name||'', used:0};
    this.props.push(p); if (p.solid) this.walls.push({x:x,z:z,w:(o.sw||1)*p.s,d:(o.sd||1)*p.s}); return p;
  };
  Runner.prototype.item = function (model, x, z, o) {
    o = o || {}; var it = {model:model, x:x, z:z, y:o.y||0, s:o.s||1, color:o.color, value:o.value==null?10:o.value, taken:false, kind:o.kind||'coin'};
    this.items.push(it); return it;
  };
  Runner.prototype.enemy = function (model, x, z, o) {
    o = o || {}; var e = {model:model, x:x, z:z, s:o.s||1, color:o.color, speed:o.speed||1.6, r:o.r||0.8, kind:o.kind||'chase', ax:x, bx:o.bx==null?x+6:o.bx, az:z, bz:o.bz==null?z:o.bz, dir:1, frozen:false};
    this.enemies.push(e); return e;
  };
  Runner.prototype.start = function () {
    var C = this.C, p = this.player;
    this.running = true; this.score = 0; this.collected = 0;
    this.timeLeft = C.timeLimit || 0; this.day = 1;
    this.dayLeft = C.sim ? C.sim.dayLength : 0; this.cash = C.sim ? C.sim.cash : 0;
    this.rep = C.sim ? (C.sim.rep == null ? 50 : C.sim.rep) : 0;
    this.msg = ''; this.msgT = 0; this.invuln = 0; this.jumpQueued = false;
    for (var kk in this.keys) delete this.keys[kk];
    p.x = C.start ? C.start[0] : 0; p.z = C.start ? C.start[1] : 0;
    p.y = 0; p.vy = 0; p.yaw = C.startYaw || 0; p.pitch = -0.10;
    this.buildWorld();
    if (C.onStart) C.onStart(this);
    var ov = this.$('overlay'); if (ov) ov.classList.add('hidden');
    this.updateHUD(); this.resize(); this.drawScene();
    this.last = performance.now(); cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(this._tick);
  };
  Runner.prototype.end = function (win, text) {
    if (!this.running) return;
    this.running = false; cancelAnimationFrame(this.raf);
    if (window.YG) YG.best(this.id, this.score);
    this.best = window.YG ? (YG.best(this.id) || 0) : Math.max(this.best, this.score);
    this.updateHUD();
    this.showOverlay(win ? '🎉 挑战成功' : '本局结束', text || ('本局得分 ' + this.score + '，最佳 ' + this.best + '。再来一局？'));
  };
  Runner.prototype.showOverlay = function (title, text, btn) {
    var t = this.$('ovTitle'), x = this.$('ovText'), ov = this.$('overlay'), b = this.$('ovAgain');
    if (t) t.textContent = title; if (x) x.textContent = text;
    if (b && btn) b.textContent = btn;
    if (ov) ov.classList.remove('hidden');
  };
  Runner.prototype.showMsg = function (t) { this.msg = t; this.msgT = 2.2; };
  Runner.prototype.addScore = function (n) {
    this.score = Math.max(0, this.score + n);
    if (window.YG) {
      if (n >= 0) YG.click(); else YG.bad();
      YG.best(this.id, this.score);
      this.best = YG.best(this.id) || 0;
    }
  };
  Runner.prototype.updateHUD = function () {
    var C = this.C;
    if (this.$('score')) this.$('score').textContent = this.score;
    if (this.$('best')) this.$('best').textContent = this.best || '--';
    var extra = '';
    if (C.extraText) extra = C.extraText(this);
    else if (C.goal) extra = this.collected + '/' + C.goal;
    else if (C.sim) extra = '第' + this.day + '/' + C.sim.days + '天';
    else if (C.timeLimit) extra = Math.max(0, Math.ceil(this.timeLeft)) + 's';
    if (this.$('extra')) this.$('extra').textContent = extra;
    var line = '';
    if (C.sim) line = '第 ' + this.day + '/' + C.sim.days + ' 天 · 剩余 ' + Math.max(0, Math.ceil(this.dayLeft)) + 's · 现金 ¥' + this.cash + ' · 口碑 ' + this.rep;
    else if (C.goal) line = '已收集 ' + this.collected + '/' + C.goal + (C.timeLimit ? ' · 剩余 ' + Math.max(0, Math.ceil(this.timeLeft)) + 's' : '');
    else if (C.timeLimit) line = '剩余 ' + Math.max(0, Math.ceil(this.timeLeft)) + 's';
    if (this.msgT > 0) line += (line ? '　｜　' : '') + this.msg;
    var n = this.nearestProp();
    if (n && this.running && C.sim) line += '　｜　按 E ' + (n.name || '操作');
    if (this.$('hudline')) this.$('hudline').textContent = this.glError ? '当前环境不支持三维显示，请在支持 WebGL 的浏览器中打开' : (line || '走进场景，用键盘或屏幕按钮控制主角');
  };
  Runner.prototype.blocked = function (x, z) {
    var sz = this.C.size || 22;
    if (x < -sz+0.8 || x > sz-0.8 || z < -sz+0.8 || z > sz-0.8) return true;
    for (var i=0;i<this.walls.length;i++) {
      var w = this.walls[i];
      if (Math.abs(x-w.x) < w.w/2+0.42 && Math.abs(z-w.z) < w.d/2+0.42) return true;
    }
    return false;
  };
  Runner.prototype.nearestProp = function () {
    var p = this.player, best = 99, found = null;
    for (var i=0;i<this.props.length;i++) {
      var o = this.props[i]; if (!o.interact) continue;
      var d = Math.hypot(p.x-o.x, p.z-o.z);
      if (d < o.radius && d < best) { best = d; found = o; }
    }
    return found;
  };
  Runner.prototype.checkWin = function () {
    var C = this.C;
    if (C.goal && this.collected >= C.goal && this.running) this.end(true, '目标达成！收集 ' + this.collected + ' 个，得分 ' + this.score + '，最佳 ' + this.best + '。');
  };
  Runner.prototype.interact = function () {
    if (!this.running) return;
    var n = this.nearestProp();
    if (!n) { this.showMsg('附近没有可操作的设施'); return; }
    n.used++;
    if (this.C.onInteract) this.C.onInteract(this, n);
    else { this.addScore(8); this.showMsg(n.name ? (n.name + ' 完成  +8') : '操作完成  +8'); }
    this.checkWin(); this.updateHUD();
  };
  Runner.prototype.endDay = function () {
    if (!this.running || !this.C.sim) return;
    var C = this.C;
    if (C.onDayEnd) C.onDayEnd(this);
    if (this.day >= C.sim.days) {
      this.score += Math.round(this.cash * .02 + this.rep * 2);
      this.end(true, C.sim.days + ' 天经营结束！最终得分 ' + this.score + '，现金 ¥' + this.cash + '，口碑 ' + this.rep + '。');
      return;
    }
    this.day++;
    this.cash = Math.max(0, this.cash - (C.sim.rent || 0));
    this.dayLeft = C.sim.dayLength;
    if (C.onNewDay) C.onNewDay(this);
    this.showMsg('第 ' + this.day + ' 天：租金 −¥' + (C.sim.rent || 0));
    this.updateHUD();
  };
  Runner.prototype.handleMove = function (dt) {
    var C = this.C, k = this.keys, t = this.touch, p = this.player;
    if (k.q) p.yaw -= dt * 1.9;
    if (k.r) p.yaw += dt * 1.9;
    if (k.i) p.pitch = clamp(p.pitch - dt * 1.3, -.75, .75);
    if (k.kk) p.pitch = clamp(p.pitch + dt * 1.3, -.75, .75);
    var fwd = ((k.w||k.arrowup)?1:0) - ((k.s||k.arrowdown)?1:0) + t.z;
    var str = ((k.d||k.arrowright)?1:0) - ((k.a||k.arrowleft)?1:0) + t.x;
    var mag = Math.hypot(fwd, str); if (mag > 1) { fwd /= mag; str /= mag; }
    var fx = Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = Math.sin(p.yaw);
    var sp = (C.speed || 5.4) * dt;
    var vx = (fx*fwd + rx*str) * sp, vz = (fz*fwd + rz*str) * sp;
    if (C.jump !== false) {
      if (this.jumpQueued && p.y <= .01) { p.vy = 5.4; this.jumpQueued = false; }
      if (p.y > 0 || p.vy > 0) { p.vy -= 15 * dt; p.y += p.vy * dt; if (p.y < 0) { p.y = 0; p.vy = 0; } }
    }
    if (!this.blocked(p.x+vx, p.z)) p.x += vx;
    if (!this.blocked(p.x, p.z+vz)) p.z += vz;
  };
  Runner.prototype.updateEnemies = function (dt) {
    var C = this.C, p = this.player, self = this;
    this.enemies.forEach(function (e) {
      if (e.frozen) return;
      if (e.kind === 'patrol') {
        var dx = e.bx-e.x, dz = e.bz-e.z, d = Math.hypot(dx,dz);
        if (d < .3) { var tx=e.ax;e.ax=e.bx;e.bx=tx; var tz=e.az;e.az=e.bz;e.bz=tz; }
        else { e.x += dx/d*e.speed*dt; e.z += dz/d*e.speed*dt; e.ry = Math.atan2(dx,-dz); }
      } else {
        var ex = p.x-e.x, ez = p.z-e.z, ed = Math.hypot(ex,ez);
        if (ed < (C.enemyRange || 9) && ed > .1) { e.x += ex/ed*e.speed*dt; e.z += ez/ed*e.speed*dt; e.ry = Math.atan2(ex,-ez); }
      }
      var pd = Math.hypot(p.x-e.x, p.z-e.z);
      if (pd < e.r + .5 && p.y < .9 && self.invuln <= 0) {
        self.invuln = 1.3;
        if (C.onHit) C.onHit(self, e);
        else { self.addScore(-6); self.showMsg('碰到障碍物！−6'); }
      }
    });
  };
  Runner.prototype.tick = function (now) {
    if (!this.running) return;
    var dt = Math.min(.05, (now - this.last) / 1000); this.last = now;
    if (this.invuln > 0) this.invuln -= dt;
    if (this.msgT > 0) this.msgT -= dt;
    this.handleMove(dt);
    if (this.C.update) this.C.update(this, dt);
    this.updateEnemies(dt);
    var p = this.player, C = this.C;
    if (C.autoPick !== false) {
      for (var i=0;i<this.items.length;i++) {
        var it = this.items[i];
        if (!it.taken && Math.hypot(p.x-it.x, p.z-it.z) < .95 && p.y < 1.4) {
          it.taken = true; this.collected++;
          if (C.onPickup) C.onPickup(this, it); else this.addScore(it.value);
          this.checkWin(); if (!this.running) return;
        }
      }
    }
    if (C.timeLimit) { this.timeLeft -= dt; if (this.timeLeft <= 0) { this.end(false, '时间到！收集 ' + this.collected + ' 个，得分 ' + this.score + '。'); return; } }
    if (C.sim) { this.dayLeft -= dt; if (this.dayLeft <= 0) this.endDay(); }
    this.drawScene(); this.updateHUD();
    if (this.running) this.raf = requestAnimationFrame(this._tick);
  };
  Runner.prototype.drawModel = function (o, bob, spin) {
    var r = this.r, f = M[o.model || 'crate']; if (!f) return;
    r.push();
    r.translate(o.x, (o.y||0) + (bob||0), o.z);
    r.rotateY((o.ry||0) + (spin||0));
    var s = o.s || 1; r.scale(o.sc || s, o.scY || s, o.scZ || s);
    f(r, o); r.pop();
  };
  Runner.prototype.drawScene = function () {
    if (this.glError) return;
    var r = this.r; if (!r) return;
    var C = this.C, p = this.player, size = C.size || 22;
    var fx = Math.sin(p.yaw)*Math.cos(p.pitch), fy = Math.sin(p.pitch), fz = -Math.cos(p.yaw)*Math.cos(p.pitch);
    var eye, target;
    if (this.mode === 'first') {
      eye = [p.x, p.y+1.62, p.z];
      target = [p.x+fx, p.y+1.62+fy, p.z+fz];
    } else {
      var dist = C.camDist || 5.6, h = C.camHeight || 3.5;
      eye = [p.x-fx*dist, p.y+h-fy*dist*.35, p.z-fz*dist];
      target = [p.x+fx*2.2, p.y+1.15, p.z+fz*2.2];
    }
    r.begin(eye, target, C.fov || 66, C.fogStart || 26, C.fogEnd || 82);
    r.draw('plane', {pos:[0,-.03,0], scl:[size*2.4,1,size*2.4], color:C.ground||'#143a28'});
    if (C.grid !== false) {
      for (var g=-size;g<=size;g+=4) {
        r.draw('box',{pos:[g,0.005,0],scl:[.045,.01,size*2],color:'#3d7c58',alpha:.16,emis:.4});
        r.draw('box',{pos:[0,0.005,g],scl:[size*2,.01,.045],color:'#3d7c58',alpha:.16,emis:.4});
      }
    }
    if (C.fence !== false) {
      var wh = 1.4;
      r.draw('box',{pos:[0,wh/2,-size],scl:[size*2,wh,.3],color:'#26553c'});
      r.draw('box',{pos:[0,wh/2,size],scl:[size*2,wh,.3],color:'#26553c'});
      r.draw('box',{pos:[-size,wh/2,0],scl:[.3,wh,size*2],color:'#26553c'});
      r.draw('box',{pos:[size,wh/2,0],scl:[.3,wh,size*2],color:'#26553c'});
    }
    for (var i=0;i<this.props.length;i++) this.drawModel(this.props[i]);
    var now = performance.now();
    for (var j=0;j<this.items.length;j++) {
      var it = this.items[j]; if (it.taken) continue;
      this.drawModel(it, Math.sin(now/430 + it.x)*.12, now/900);
    }
    for (var k=0;k<this.enemies.length;k++) this.drawModel(this.enemies[k], Math.sin(now/320 + k)*.08);
    if (this.mode !== 'first') this.drawModel({model:C.playerModel||'character', x:p.x, y:p.y, z:p.z, ry:p.yaw, color:C.playerColor||'#a3e635'});
    if (this.msgT > 0 && C.sim === undefined) {
      // 提示文字由 DOM 层显示
    }
  };
  Runner.prototype.bind = function () {
    var self = this, C = this.C, k = this.keys;
    window.addEventListener('keydown', function (e) {
      var key = e.key.toLowerCase();
      if (key === ' ' || key === 'e') { self.interact(); e.preventDefault(); return; }
      if (key === 'j') { self.jumpQueued = true; e.preventDefault(); return; }
      if (key === 'n') { self.endDay(); e.preventDefault(); return; }
      if (key === 'enter') { if (!self.running) self.start(); e.preventDefault(); return; }
      k[key === 'arrowup' ? 'arrowup' : key === 'arrowdown' ? 'arrowdown' : key === 'arrowleft' ? 'arrowleft' : key === 'arrowright' ? 'arrowright' : key] = true;
      if (key === 'k') k.kk = true;
      if (['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','q','r','i'].indexOf(key) >= 0) e.preventDefault();
    });
    window.addEventListener('keyup', function (e) {
      var key = e.key.toLowerCase();
      if (key === 'k') k.kk = false;
      k[key === 'arrowup' ? 'arrowup' : key === 'arrowdown' ? 'arrowdown' : key === 'arrowleft' ? 'arrowleft' : key === 'arrowright' ? 'arrowright' : key] = false;
    });
    function hold(id, dx, dz) {
      var el = self.$(id); if (!el) return;
      el.addEventListener('pointerdown', function (e) { self.touch.x = dx; self.touch.z = dz; e.preventDefault(); });
      ['pointerup','pointercancel','pointerleave'].forEach(function (ev) {
        el.addEventListener(ev, function () { if (self.touch.x===dx && self.touch.z===dz) { self.touch.x=0; self.touch.z=0; } });
      });
    }
    hold('mFwd',0,1); hold('mBack',0,-1); hold('mLeft',-1,0); hold('mRight',1,0);
    var act = this.$('mAct'); if (act) act.addEventListener('click', function () { self.interact(); });
    var jp = this.$('mJump'); if (jp) jp.addEventListener('click', function () { self.jumpQueued = true; });
    var nb = this.$('newBtn'); if (nb) nb.addEventListener('click', function () { self.start(); });
    var ab = this.$('ovAgain'); if (ab) ab.addEventListener('click', function () { self.start(); });
    var cv = this.canvas, dragging = false, lx = 0, ly = 0;
    cv.addEventListener('pointerdown', function (e) {
      dragging = true; lx = e.clientX; ly = e.clientY;
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
      if (C.onShoot && self.running) C.onShoot(self, e);
    });
    cv.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX-lx, dy = e.clientY-ly; lx = e.clientX; ly = e.clientY;
      self.player.yaw -= dx * .007;
      self.player.pitch = clamp(self.player.pitch - dy * .004, -.75, .75);
      if (!self.running) self.drawScene();
    });
    ['pointerup','pointercancel','pointerleave'].forEach(function (ev) { cv.addEventListener(ev, function () { dragging = false; }); });
    window.addEventListener('resize', function () { self.resize(); if (!self.running) self.drawScene(); });
  };

  global.M3D = { Renderer: Renderer, Runner: Runner, models: M, rgb: rgb,
    mat4: { create:m4, identity:m4id, multiply:m4mul, perspective:m4perspective, lookAt:m4lookAt } };
})(window);
