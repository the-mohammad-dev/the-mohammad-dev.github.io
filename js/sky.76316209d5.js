let gl=null,cv=null,size=null,u={},ready=!1;const resize=()=>{cv.width=size.w,cv.height=size.h,gl.viewport(0,0,size.w,size.h)},start=()=>{if(gl=cv.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"low-power"}),!gl)return"no";const t=(r,c)=>{const o=gl.createShader(r);return gl.shaderSource(o,c),gl.compileShader(o),o},e=gl.createProgram();if(gl.attachShader(e,t(gl.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}")),gl.attachShader(e,t(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r;uniform float t,s;uniform vec2 m[8];
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=uv;q.x*=r.x/r.y;float T=t*.045;
vec2 w=vec2(fb(q*1.4+T+s*.15),fb(q*1.4-T+4.));float f=fb(q*1.1+w*1.6+vec2(0.,s*.35));
float tr=0.;for(int i=0;i<8;i++){vec2 d=uv-m[i];d.x*=r.x/r.y;tr+=.014/(dot(d,d)*38.+.03)*(1.-float(i)/9.);}
vec3 bg=vec3(.025,.018,.085);vec3 c1=vec3(.46,.26,1.),c2=vec3(1.,.3,.72),c3=vec3(.2,.85,1.);
float sh=.5+.5*sin(s*.6);
vec3 col=bg;col=mix(col,c1*.5,smoothstep(.42,.95,f)*.85);col=mix(col,mix(c2,c3,sh)*.42,smoothstep(.55,1.,w.x*f*1.55)*.7);
float au=smoothstep(.35,0.,abs(uv.y-.78-.08*sin(uv.x*3.+t*.2)))*.22;col+=mix(c1,c2,uv.x)*au*f;
col+=mix(c1,c2,uv.x)*tr*.5;col*=.72+.28*smoothstep(1.25,.15,length(uv-vec2(.5,.6)));
col+=(h(gl_FragCoord.xy+t)-.5)*.018;gl_FragColor=vec4(col,1.);}`)),gl.linkProgram(e),!gl.getProgramParameter(e,gl.LINK_STATUS))return"no";gl.useProgram(e),gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()),gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(e,"p");return gl.enableVertexAttribArray(a),gl.vertexAttribPointer(a,2,gl.FLOAT,!1,0,0),["r","t","s","m"].forEach(r=>u[r]=gl.getUniformLocation(e,r)),ready=!0,size&&resize(),"ok"};onmessage=t=>{const e=t.data;e.c?(cv=e.c,postMessage(start())):e.w?(size=e,ready&&resize()):ready&&(gl.uniform2f(u.r,cv.width,cv.height),gl.uniform1f(u.t,e[0]),gl.uniform1f(u.s,e[1]),gl.uniform2fv(u.m,e.slice(2)),gl.drawArrays(gl.TRIANGLES,0,3),postMessage("f"))};
