// Concentric rings measured in the conveyor roller STL, test part 2.
// Each pair is radius from the axis, distance from the flat face (mm).
const rollerProfile = [[8,0],[25.25,0],[26.25,2.5],[26.25,17],[29.5,17],
  [29.5,22],[12.5,22],[12.5,25],[8,25],[8,0]];

function rollerSurface(gl) {
  const vertices = [];
  for (let i=1;i<rollerProfile.length;i++) {
    const [r0,h0]=rollerProfile[i-1], [r1,h1]=rollerProfile[i];
    const emit=(r,h,phi)=>{
      const x=Math.cos(phi),y=Math.sin(phi);
      vertices.push(r*x,r*y,12.5-h,(h1-h0)*x,(h1-h0)*y,r1-r0,i);
    };
    for(let n=0;n<160;n++){
      const a=n*Math.PI/80, b=(n+1)*Math.PI/80;
      emit(r0,h0,a);emit(r1,h1,a);emit(r1,h1,b);
      emit(r0,h0,a);emit(r1,h1,b);emit(r0,h0,b);
    }
  }
  const program=gl.createProgram();
  function attach(type,source) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER,`#version 300 es
    precision highp float;
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    layout(location=2) in float ring;
    uniform vec2 angle;
    uniform vec2 scale;
    out vec3 local;
    out vec3 facing;
    out float part;
    vec3 rotatePart(vec3 p) {
      vec2 c=cos(angle),s=sin(angle);
      vec3 u=vec3(c.x*p.x+s.x*p.z,p.y,c.x*p.z-s.x*p.x);
      return vec3(u.x,c.y*u.y-s.y*u.z,s.y*u.y+c.y*u.z);
    }
    void main() {
      local=position;
      facing=rotatePart(normalize(normal));
      part=ring;
      vec3 q=rotatePart(position);
      gl_Position=vec4(q.xy*scale,-q.z/50.,1.);
    }`);
  attach(gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;
    in vec3 facing;
    in vec3 local;
    in float part;
    uniform float inspection;
    out vec4 outputColor;
    void main() {
      vec3 n=normalize(facing);
      float r=length(local.xy),y=12.5-local.z;
      float edge=1.-clamp(n.z,0.,1.);
      vec3 light=normalize(vec3(-.6,.82,.44));
      float key=.5+.5*dot(n,light);
      vec3 refl=reflect(vec3(0.,0.,-1.),n);
      float strip=pow(max(0.,dot(refl,normalize(vec3(-.66,.47,.54)))),8.);
      float counter=pow(max(0.,dot(refl,normalize(vec3(.82,.14,-.5)))),10.);
      float shade=.29+.58*key+.1*n.y;
      float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
      float mark=abs(n.z)>.4 ? y*9. : r*7.;
      vec3 base=vec3(.94,.965,.985)*(shade+grain*.029+sin(mark)*.012);
      base+=vec3(.25*strip+.36*counter+.12*edge*edge);
      float ao=1.;
      if(part>8.5) ao=.35+.44*pow(abs(local.z)/12.5,2.);
      if(abs(part-3.)<.1) ao=.9-.28*exp(-abs(17.-y));
      if(abs(part-4.)<.1) ao=.94-.22*exp(-abs(r-26.25));
      if(abs(part-6.)<.1) ao=1.-.26*exp(-abs(r-12.5));
      if(abs(part-7.)<.1) ao=.91-.24*exp(-abs(22.-y));
      float bore=1.-smoothstep(.0,.42,abs(r-8.));
      float lip=1.-smoothstep(.0,.42,abs(r-29.5));
      float accent=inspection*max(bore,lip);
      vec3 orange=vec3(1.,.32,.08)*(.66+.45*key)+.13*strip;
      outputColor=vec4(mix(base*ao,orange,accent),1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
  for (const [loc,count,offset] of [[0,3,0],[1,3,12],[2,1,24]]) {
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc,count,gl.FLOAT,false,28,offset);
  }
  gl.enable(gl.DEPTH_TEST);
  const loc=name=>gl.getUniformLocation(program,name);
  const angle=loc('angle'), scale=loc('scale'), inspection=loc('inspection');
  return {
    draw(yaw,pitch,highlight) {
      const w=gl.drawingBufferWidth, h=gl.drawingBufferHeight;
      gl.viewport(0,0,w,h);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(angle,yaw,pitch);
      gl.uniform2f(scale,Math.min(w,h)/36/w,Math.min(w,h)/36/h);
      gl.uniform1f(inspection,highlight);
      gl.drawArrays(gl.TRIANGLES,0,vertices.length/7);
    },
    destroy(){gl.deleteBuffer(buffer);gl.deleteProgram(program)}
  };
}

class ConveyorPart extends HTMLElement {
  connectedCallback(){
    this.innerHTML=`<div class="roller-window">
        <img src="assets/cases/print-wheel.webp" alt="Исходная модель колеса конвейера">
        <canvas tabindex="0" aria-label="Колесо конвейера. Вращайте перетаскиванием или стрелками. Клавиша Home вернёт исходный вид."></canvas>
      </div>
      <div class="roller-info"><span>Ø 59 мм</span><span>Ширина 25 мм</span><span>Отверстие Ø 16 мм</span></div>
      <div class="roller-tools" role="group" aria-label="Ракурс колеса">
        <button type="button">Объём</button><button type="button">Спереди</button><button type="button">Сбоку</button>
      </div>`;
    const c=this.querySelector('canvas'), tools=this.querySelectorAll('button');
    if(!window.WebGL2RenderingContext) return;
    const gl=c.getContext('webgl2',{alpha:true,antialias:true});
    if(!gl) return;
    let surface;
    try{surface=rollerSurface(gl)} catch(e){return}
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const presets=[[-.68,-.52],[0,0],[-Math.PI/2,0]];
    let yaw=presets[0][0],pitch=presets[0][1],accent=0,frame,drag;
    const draw=()=>surface.draw(yaw,pitch,accent);
    const mark=i=>tools.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    const setView=(i,a=accent)=>{
      cancelAnimationFrame(frame);
      mark(i);
      const [x,y]=presets[i], start=performance.now(), old=[yaw,pitch,accent];
      const delta=Math.atan2(Math.sin(x-yaw),Math.cos(x-yaw));
      const tick=time=>{
        const t=reduced.matches?1:Math.max(0,Math.min(1,(time-start)/580)), f=t*t*(3-2*t);
        yaw=old[0]+delta*f;
        pitch=old[1]+(y-old[1])*f;
        accent=old[2]+(a-old[2])*f;
        draw();
        if(t<1) frame=requestAnimationFrame(tick);
      };
      tick(start);
    };
    this.step=i=>setView([0,2,0,1][i],i===1?1:0);
    const turn=(x,y)=>{
      cancelAnimationFrame(frame);mark(-1);yaw+=x;
      pitch=Math.max(-1.5,Math.min(1.5,pitch+y));draw();
    };
    tools.forEach((b,i)=>b.onclick=()=>setView(i));
    c.onpointerdown=e=>{
      if(!e.isPrimary || e.button!==0)return;
      c.setPointerCapture(e.pointerId);drag=e;
    };
    c.onpointermove=e=>{
      if(!drag||drag.pointerId!==e.pointerId)return;
      turn((e.clientX-drag.clientX)*.013,e.pointerType==='touch'?0:(e.clientY-drag.clientY)*.013);
      drag=e;
    };
    c.onlostpointercapture=()=>{drag=null};
    c.onkeydown=e=>{
      const delta={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key];
      if(!delta && e.key!=='Home')return;
      e.preventDefault();
      if(delta) turn(...delta); else setView(0);
    };
    this.classList.add('rendered');
    const resize=()=>{
      if(!c.clientWidth||!c.clientHeight)return;
      const d=Math.min(devicePixelRatio,2);
      c.width=Math.floor(c.clientWidth*d);c.height=Math.floor(c.clientHeight*d);draw();
    };
    const observer=new ResizeObserver(resize);
    observer.observe(c);
    mark(0);resize();
    this.release=()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      this.classList.remove('rendered');
      surface.destroy();
      this.step=null;
    };
    c.onwebglcontextlost=()=>this.release?.();
  }
  disconnectedCallback(){
    this.release?.();
    this.release=null;
  }
}
customElements.define('conveyor-part',ConveyorPart);
