// Orthographic view of a tubular trefoil. Sort mesh faces by depth to hide back edges.
function drawKnot(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const pi=Math.PI, tau=2*pi, sin=Math.sin, cos=Math.cos;
  ctx.scale(3,3);
  const paper='#fbfaf6', blue='#234c92', copper='#c65933';
  function dot(x,y,r,color) {
    ctx.fillStyle=color;
    ctx.beginPath(); ctx.arc(x,y,r,0,tau); ctx.fill();
  }
  function stroke(points,color,width) {
    ctx.beginPath(); points.forEach(([x,y])=>ctx.lineTo(x,y));
    ctx.strokeStyle=color; ctx.lineWidth=width; ctx.stroke();
  }
  for(let x=16;x<548;x+=16) for(let y=12;y<390;y+=16) {
    const d=((x-280)/275)**2+((y-196)/192)**2;
    if(d<1.05) dot(x,y,.83,'rgba(42,72,126,'+Math.min(.26,(1.05-d)*.68)+')');
  }
  ctx.setLineDash([4,5]);
  stroke([[19,277],[535,106]],'#a1acbe',.95);
  stroke([[178,16],[372,377]],'#a1acbe',.95);
  ctx.strokeStyle='#a2aec3'; ctx.lineWidth=.82;
  ctx.beginPath();ctx.ellipse(276,198,253,106,-.34,0,tau);ctx.stroke();
  ctx.setLineDash([]);
  for(const [x,y] of [[71,128],[470,283],[397,52],[133,338]]) {
    stroke([[x-4,y],[x+4,y]],'#7a8ba6',1);stroke([[x,y-4],[x,y+4]],'#7a8ba6',1);
  }
  function center(t){
    let x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-1.15*sin(3*t);
    return [x*cos(.28)+y*sin(.28),y*cos(.28)-x*sin(.28),z];
  }
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  const unit=v=>v.map(x=>x/Math.hypot(...v));
  const faces=[], N=204, M=36;
  function ring(i) {
    const t=tau*i/N, p=center(t), q=center(t-.001);
    const tangent=unit(center(t+.001).map((x,j)=>x-q[j]));
    const n=unit(cross(tangent,[0,0,1])), b=cross(n,tangent);
    return Array.from({length:M},(_,j)=>{
      const a=tau*j/M+t, r=.54+.046*cos(3*t);
      const [x,y,z]=p.map((v,k)=>v+r*(cos(a)*n[k]+sin(a)*b[k]));
      return [277+63*x,198+52*(.98*y+.2*z),.98*z-.2*y];
    });
  }
  const rings=Array.from({length:N+1},(_,i)=>ring(i));
  for (let i=0;i<N;i++) for(let j=0;j<M;j++){
    const k=(j+1)%M, u=rings[i],v=rings[i+1];
    const poly=[u[j],u[k],v[k],v[j]];
    faces.push({poly,z:poly.reduce((s,a)=>s+a[2],0)/4,i,j});
  }
  ctx.lineJoin='round';ctx.lineCap='round';
  for(const {poly,z,i,j} of faces.sort((a,b)=>a.z-b.z)) {
    ctx.beginPath();poly.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();
    ctx.fillStyle=paper;ctx.fill();
    const ink=z<-.75?'#48699f':blue;
    stroke([poly[0],poly[1]],ink,i%4===0?.68:.42);
    stroke([poly[2],poly[3]],ink,(i+1)%4===0?.68:.42);
    stroke([poly[0],poly[3]],ink,j%3===0?.79:.51);
    stroke([poly[1],poly[2]],ink,(j+1)%3===0?.79:.51);
  }
  for(const [x,y] of [[55,265],[502,117],[185,29],[357,349]]) {
    dot(x,y,5.4,paper);dot(x,y,3.55,copper);
  }
}
