import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X as w,Y as T,Z as E,_ as D,a as O,b as k,c as ee,d as A,et as j,f as te,g as ne,h as re,i as M,j as N,k as ie,l as P,m as F,n as ae,nt as oe,o as I,p as se,q as ce,r as le,rt as ue,s as de,t as fe,tt as L,u as pe,v as me,w as R,x as he,y as ge,z as _e}from"./three-ChXaYPYP.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var ve=Math.PI*2,ye=Math.PI/180;function be(e=0,t=0,n=0){return{x:e,y:t,z:n}}function xe(e,t){return e.x=t.x,e.y=t.y,e.z=t.z,e}function Se(e,t){let n=e.x-t.x,r=e.y-t.y,i=e.z-t.z;return n*n+r*r+i*i}function z(e,t,n){return e<t?t:e>n?n:e}function Ce(e,t,n){return e+(t-e)*n}function we(e,t,n){let r=z((n-e)/(t-e),0,1);return r*r*(3-2*r)}function Te(e){let t=(e+Math.PI)%ve;return t<0&&(t+=ve),t-Math.PI}function Ee(e,t,n){return e+Te(t-e)*n}function De(e,t){return 1-Math.exp(-e*t)}function Oe(e,t,n){return e<t?Math.min(e+n,t):Math.max(e-n,t)}function ke(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ae(e,t,n,r){return Math.atan2(n-e,r-t)}var je={sunvale:{id:`sunvale`,halfSize:3200,waterLevel:0,warnRadius:1950,boundaryRadius:2250,ceiling:900},fjordglass:{id:`fjordglass`,halfSize:3600,waterLevel:280,warnRadius:2300,boundaryRadius:2600,ceiling:1400},coral:{id:`coral`,halfSize:3600,waterLevel:0,warnRadius:2300,boundaryRadius:2600,ceiling:1e3}};function Me(e,t,n){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x85ebca77);return r=Math.imul(r^r>>>13,0x4bf19f61),r^=r>>>16,(r>>>0)/4294967296}function Ne(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=Me(r,i,n),u=Me(r+1,i,n),d=Me(r,i+1,n),f=Me(r+1,i+1,n);return(l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c)*2-1}function Pe(e,t,n,r=0){let i=0,a=.5,o=0,s=e,c=t;for(let e=0;e<n;e++){i+=Ne(s,c,r+e*17)*a,o+=a,a*=.5;let t=s*1.6-c*1.2;c=s*1.2+c*1.6,s=t+11.3}return i/o}function Fe(e,t,n,r=0){let i=0,a=.5,o=0,s=e,c=t,l=1;for(let e=0;e<n;e++){let t=1-Math.abs(Ne(s,c,r+e*31));t*=t*l,l=z(t*1.6,0,1),i+=t*a,o+=a,a*=.5;let n=s*1.7-c*1.1;c=s*1.1+c*1.7,s=n+7.7}return i/o}function B(e){return 210*Math.sin(e*.00105+.4)+85*Math.sin(e*.0029+1.7)}function Ie(e){return 640+.16*e+40*Math.sin(e*.002)}function Le(e,t){let n=(e-Ie(t))/260;return Math.exp(-n*n)}function Re(e,t){let n=Math.abs(e-B(t)),r=34+46*Pe(e*.0011+3.1,t*.0011-1.7,4,7);r+=10*Ne(e*.004,t*.004,3);let i=we(28,420,n),a=1-we(0,70,n),o=i*r+(1-i)*4-a*10,s=Le(e,t)*135*(.8+.2*Ne(t*.003,5.5,11));return o+=s*we(60,300,n),o+=we(2300,3200,Math.max(Math.abs(e),Math.abs(t)))*320*(.7+.3*Pe(e*.002,t*.002,3,21)),o}function ze(e){return 240*Math.sin(e*85e-5+.6)+80*Math.sin(e*.0023+2.1)}function Be(e){return 170+420*we(700,1700,e)}function Ve(e,t){let n=Math.abs(e-ze(t)),r=Be(t),i=Fe(e*.00105+1.3,t*.00105-.7,5,41),a=.55+.45*Pe(e*45e-5,t*45e-5,3,43),o=380+i*980*a+40*Ne(e*.006,t*.006,47),s=we(r,r+360,n),c=140+Math.max(0,Ne(e*.004+9,t*.004-4,53)-.55)*520*(1-s)+(o-140)*s;return c+=we(2500,3400,Math.max(Math.abs(e),Math.abs(t)))*420,c}var He={x:340,z:-1100,halfWidth:46,height:92},Ue={x:-320,z:-1880,deckY:11,length:120,beam:26},We=[[-980,-620,300,170],[1180,320,250,150],[-760,1240,270,160],[860,-1520,150,120],[-1400,380,180,130]];function Ge(e,t,n){return Math.exp(-(e*e+t*t)/(2*n*n))}function Ke(e,t){let n=Math.hypot(e,t),r=-7+3*Pe(e*.002,t*.002,3,67),i=5*Math.exp(-((n-1750)*(n-1750))/7200),a=-70*we(1850,2400,n),o=r+i+a;if(n<1850){let r=270*Math.exp(-((n-360)*(n-360))/45e3)-150*Ge(e,t,200),i=Math.min(1,Math.max(0,r)/60),a=r+(i>0?30*Pe(e*.006,t*.006,3,61)*i:0)-8-8*(1-i);o=Math.max(o,o+(a-o)*(1-we(1600,1850,n)))}for(let[n,r,i,a]of We){let s=e-n,c=t-r;if(s*s+c*c>17.6*a*a)continue;let l=Ge(s,c,a),u=i*l**.8+18*l*Ne(e*.02,t*.02,71)-9;u>o&&(o+=(u-o)*we(15e-5,.008,l))}let s=Pe(e*.0016+4.2,t*.0016-2.6,3,73);n<1650&&(o=Math.max(o,(s-.48)*30-1.5));let c=He;for(let n of[-1,1]){let r=e-(c.x+n*(c.halfWidth+16)),i=t-c.z;if(r*r+i*i>2600)continue;let a=Ge(r,i,13),s=(c.height+22)*a-12;s>o&&(o+=(s-o)*we(5e-4,.02,a))}return Math.max(o,-80)}function V(e,t,n){switch(e){case`sunvale`:return Re(t,n);case`fjordglass`:return Ve(t,n);case`coral`:return Ke(t,n)}}function qe(e,t,n){let r=V(e,t,n),i=je[e].waterLevel;return r>i?r:i}function Je(e,t,n,r,i=2){let a=V(e,t-i,n),o=V(e,t+i,n),s=V(e,t,n-i),c=V(e,t,n+i),l=a-o,u=2*i,d=s-c,f=1/Math.sqrt(l*l+u*u+d*d);return r.x=l*f,r.y=u*f,r.z=d*f,r}function Ye(e,t,n){let r={x:0,y:1,z:0};return Je(e,t,n,r),1-r.y}function Xe(e,t,n){return e===`sunvale`?Math.abs(t-B(n)):e===`fjordglass`?Math.abs(t-ze(n)):Math.hypot(t,n)}function Ze(e,t,n){return e===`sunvale`?Le(t,n):0}var H={cruiseSpeed:58,minSpeed:36,boostSpeed:96,maxSpeed:104,accel:18,decel:26,maxBank:62*ye,maxPitch:55*ye,rollRate:2.5,levelRate:1.8,pitchRate:1.05,pitchReturn:.55,turnRate:.92,brakeTurnBoost:1.35,boostBurnSeconds:4.5,boostRecharge:.28,boostRelock:.18,gravityFactor:3.6,barrelRollDuration:.65,dodgeWindow:.75,barrelRollCooldown:3,sidestepSpeed:16,clearance:3.2,impactDamage:28,boundaryDamage:10,graceTime:1,lowAltitudeWarn:24};function Qe(){return{pitch:0,roll:0,boost:!1,brake:!1,barrelRoll:!1}}function $e(e){let t={pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},prevPos:{x:0,y:0,z:0},yaw:0,pitch:0,bank:0,rollAngle:0,prevYaw:0,prevPitch:0,prevBank:0,prevRollAngle:0,speed:H.cruiseSpeed,boostEnergy:1,boosting:!1,boostLocked:!1,braking:!1,rollTimer:0,rollCooldown:0,rollDir:1,dodgeTimer:0,hull:100,grace:0,groundY:0,agl:100,warnLowAltitude:!1,warnBoundary:!1,warnCeiling:!1,impactThisStep:!1,boundaryThisStep:!1,barrelRollStarted:!1,aileron:0,elevator:0,rudder:0,throttle:.6,yawRate:0,invulnerable:!1};return et(t,e),t}function et(e,t){e.pos.x=t.x,e.pos.y=t.y,e.pos.z=t.z,xe(e.prevPos,e.pos),e.yaw=t.yaw,e.pitch=0,e.bank=0,e.rollAngle=0,e.prevYaw=e.yaw,e.prevPitch=0,e.prevBank=0,e.prevRollAngle=0,e.speed=H.cruiseSpeed,e.vel.x=Math.sin(t.yaw)*e.speed,e.vel.y=0,e.vel.z=Math.cos(t.yaw)*e.speed,e.boostEnergy=1,e.boosting=!1,e.boostLocked=!1,e.braking=!1,e.rollTimer=0,e.rollCooldown=0,e.dodgeTimer=0,e.hull=100,e.grace=0,e.warnLowAltitude=!1,e.warnBoundary=!1,e.warnCeiling=!1,e.impactThisStep=!1,e.boundaryThisStep=!1,e.barrelRollStarted=!1,e.aileron=0,e.elevator=0,e.rudder=0,e.throttle=.6,e.yawRate=0}function tt(e){return e<.5?4*e*e*e:1-(-2*e+2)**3/2}function nt(e,t){if(e.invulnerable||e.grace>0||e.hull<=0)return 0;let n=Math.min(t,e.hull);return e.hull-=n,e.grace=H.graceTime,n}function rt(e,t,n,r){xe(e.prevPos,e.pos),e.prevYaw=e.yaw,e.prevPitch=e.pitch,e.prevBank=e.bank,e.prevRollAngle=e.rollAngle,e.impactThisStep=!1,e.boundaryThisStep=!1,e.barrelRollStarted=!1;let i=z(t.roll,-1,1),a=z(t.pitch,-1,1);if(Math.abs(i)>.02?e.bank=Oe(e.bank,i*H.maxBank,H.rollRate*n):e.bank-=e.bank*De(H.levelRate,n),Math.abs(a)>.02){let t=a*e.pitch>0?1-(Math.abs(e.pitch)/H.maxPitch)**3:1;e.pitch+=a*H.pitchRate*Math.max(t,0)*n}else e.pitch-=e.pitch*De(H.pitchReturn,n);e.pitch=z(e.pitch,-H.maxPitch,H.maxPitch);let o=t.boost&&!t.brake;e.boostLocked&&e.boostEnergy>=H.boostRelock&&(e.boostLocked=!1),e.boosting=o&&!e.boostLocked&&e.boostEnergy>0,e.boosting?(e.boostEnergy-=n/H.boostBurnSeconds,e.boostEnergy<=0&&(e.boostEnergy=0,e.boostLocked=!0,e.boosting=!1)):e.boostEnergy=Math.min(1,e.boostEnergy+H.boostRecharge*n),e.braking=t.brake;let s=e.boosting?H.boostSpeed:e.braking?H.minSpeed:H.cruiseSpeed,c=s>e.speed?H.accel*(e.boosting?1.6:1):H.decel;e.speed=Oe(e.speed,s,c*n),e.speed-=Math.sin(e.pitch)*H.gravityFactor*n,e.speed=z(e.speed,H.minSpeed,H.maxSpeed);let l=z(H.cruiseSpeed/e.speed,.75,1.25),u=e.braking?H.brakeTurnBoost:1;e.yawRate=-H.turnRate*Math.sin(e.bank)*l*u/Math.sin(H.maxBank),e.yaw=Te(e.yaw+e.yawRate*n),e.rollCooldown=Math.max(0,e.rollCooldown-n),e.dodgeTimer=Math.max(0,e.dodgeTimer-n),t.barrelRoll&&(t.barrelRoll=!1,e.rollCooldown<=0&&e.rollTimer<=0&&(e.rollTimer=H.barrelRollDuration,e.rollCooldown=H.barrelRollCooldown,e.dodgeTimer=H.dodgeWindow,e.rollDir=i<-.1?-1:1,e.barrelRollStarted=!0));let d=0;if(e.rollTimer>0){e.rollTimer=Math.max(0,e.rollTimer-n);let t=1-e.rollTimer/H.barrelRollDuration;e.rollAngle=e.rollDir*ve*tt(t),d=e.rollDir*H.sidestepSpeed*Math.sin(Math.PI*t),e.rollTimer===0&&(e.rollAngle=0)}else e.rollAngle=0;let f=Math.cos(e.pitch),p=Math.sin(e.yaw)*f,m=Math.sin(e.pitch),h=Math.cos(e.yaw)*f,g=-Math.cos(e.yaw),_=Math.sin(e.yaw);e.vel.x=p*e.speed+g*d,e.vel.y=m*e.speed,e.vel.z=h*e.speed+_*d,e.pos.x+=e.vel.x*n,e.pos.y+=e.vel.y*n,e.pos.z+=e.vel.z*n,e.grace=Math.max(0,e.grace-n);let v=je[r],y=Math.hypot(e.pos.x,e.pos.z);if(e.warnBoundary=y>v.warnRadius,e.warnBoundary){let t=Ae(e.pos.x,e.pos.z,0,0),r=z((y-v.warnRadius)/(v.boundaryRadius-v.warnRadius),0,1);if(e.yaw=Te(e.yaw+Te(t-e.yaw)*De(.35+2.2*r,n)),y>v.boundaryRadius){let n=v.boundaryRadius/y;e.pos.x*=n,e.pos.z*=n,e.yaw=t,e.boundaryThisStep=!0,nt(e,H.boundaryDamage)}}if(e.warnCeiling=e.pos.y>v.ceiling-40,e.pos.y>v.ceiling&&(e.pos.y=v.ceiling,e.pitch>0&&(e.pitch*=.5)),e.warnCeiling&&e.pitch>0&&(e.pitch-=e.pitch*De(1.5,n)),e.groundY=qe(r,e.pos.x,e.pos.z),e.agl=e.pos.y-e.groundY,e.agl<H.clearance){let t=e.pitch<-.55;e.pos.y=e.groundY+H.clearance,e.agl=H.clearance,e.pitch=Math.max(e.pitch,.32),e.speed=Math.max(H.minSpeed,e.speed*.9),e.impactThisStep=!0,!e.invulnerable&&e.grace<=0&&(t&&e.hull<=H.impactDamage?e.hull=0:nt(e,H.impactDamage))}e.warnLowAltitude=e.agl<H.lowAltitudeWarn&&e.vel.y<-2;let b=De(10,n);e.aileron+=(i-e.aileron)*b,e.elevator+=(a-e.elevator)*b,e.rudder+=(z(-e.yawRate*1.4,-1,1)-e.rudder)*b;let x=e.boosting?1:e.braking?.3:.62;e.throttle+=(x-e.throttle)*De(4,n)}function it(e,t,n,r){let i=.06,a=Math.abs(e)<i?0:(e-Math.sign(e)*i)/.94,o=Math.abs(t)<i?0:(t-Math.sign(t)*i)/.94;r.roll=z(a*1.8,-1,1);let s=z(-o*1.6,-1,1);return r.pitch=n?-s:s,r}function at(e,t,n,r,i){i.roll=z(-Te(Ae(e.pos.x,e.pos.z,t,r)-e.yaw)*2.4,-1,1);let a=Math.hypot(t-e.pos.x,r-e.pos.z);return i.pitch=z((z(Math.atan2(n-e.pos.y,Math.max(a,1)),-H.maxPitch*.8,H.maxPitch*.8)-e.pitch)*3.2,-1,1),i}var ot={golden:.55,alpineClear:.7,snowSquall:1.25,tropicalSun:.6,rainGale:1.35,stormEye:.85},st={golden:0,alpineClear:0,snowSquall:.35,tropicalSun:0,rainGale:.8,stormEye:.15},ct={fire:.05,rivalFire:.12,targetHit:.04,playerHit:.08,impact:.25,dodged:.3},lt=[`pointerdown`,`keydown`,`touchstart`];function ut(){if(typeof window>`u`)return null;let e=window;return e.AudioContext??e.webkitAudioContext??null}var dt=class{ctx=null;master=null;sfx=null;noise=null;engineGain=null;engineOsc=null;engineSub=null;engineFilter=null;windGain=null;windFilter=null;precipGain=null;muted=!1;paused=!1;hidden=!1;failed=!1;lastCue=new Map;cuesPlayed=0;constructor(e){if(this.muted=e,!ut())this.failed=!0;else{for(let e of lt)window.addEventListener(e,this.unlock,{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,this.onVisibility)}}dispose(){for(let e of lt)window.removeEventListener(e,this.unlock,{capture:!0});document.removeEventListener(`visibilitychange`,this.onVisibility);let e=this.ctx;this.ctx=null,this.failed=!0,e&&e.close().catch(()=>void 0)}get status(){return this.failed?`unavailable`:this.ctx?this.ctx.state===`running`?`running`:`suspended`:`locked`}get isMuted(){return this.muted}unlock=()=>{if(!this.failed){if(!this.ctx)try{this.build()}catch{this.failed=!0,this.ctx=null;return}finally{for(let e of lt)window.removeEventListener(e,this.unlock,{capture:!0})}this.syncSuspend()}};build(){let e=ut();if(!e)throw Error(`no Web Audio`);let t=new e;this.ctx=t;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=12,n.ratio.value=5,n.attack.value=.004,n.release.value=.2,n.connect(t.destination);let r=t.createGain();r.gain.value=this.muted?0:.8,r.connect(n),this.master=r;let i=t.createGain();i.gain.value=.9,i.connect(r),this.sfx=i;let a=Math.floor(t.sampleRate*2),o=t.createBuffer(1,a,t.sampleRate),s=o.getChannelData(0),c=12139;for(let e=0;e<a;e++)c=c*0x41c64e6d+12345&0x7fffffff,s[e]=(c/0x3fffffff-1)*.9;this.noise=o;let l=t.createGain();l.gain.value=0;let u=t.createBiquadFilter();u.type=`lowpass`,u.frequency.value=420,u.Q.value=2.2;let d=t.createOscillator();d.type=`sawtooth`,d.frequency.value=70;let f=t.createOscillator();f.type=`square`,f.frequency.value=35;let p=t.createGain();p.gain.value=.45;let m=t.createOscillator();m.frequency.value=18;let h=t.createGain();h.gain.value=.25;let g=t.createGain();g.gain.value=.75,m.connect(h).connect(g.gain),d.connect(u),f.connect(p).connect(u),u.connect(g).connect(l).connect(r),d.start(),f.start(),m.start(),this.engineGain=l,this.engineOsc=d,this.engineSub=f,this.engineFilter=u;let _=t.createBufferSource();_.buffer=o,_.loop=!0;let v=t.createBiquadFilter();v.type=`bandpass`,v.frequency.value=600,v.Q.value=.8;let y=t.createGain();y.gain.value=0,_.connect(v).connect(y).connect(r),_.start(),this.windGain=y,this.windFilter=v;let b=t.createBufferSource();b.buffer=o,b.loop=!0,b.playbackRate.value=.83;let x=t.createBiquadFilter();x.type=`highpass`,x.frequency.value=3200;let S=t.createGain();S.gain.value=0,b.connect(x).connect(S).connect(r),b.start(0,.7),this.precipGain=S}onVisibility=()=>{this.hidden=document.hidden,this.syncSuspend()};syncSuspend(){let e=this.ctx;if(!e)return;let t=this.paused||this.hidden?`suspended`:`running`;t===`running`&&e.state!==`running`?e.resume().catch(()=>void 0):t===`suspended`&&e.state===`running`&&e.suspend().catch(()=>void 0)}setMuted(e){this.muted=e;let t=this.ctx;t&&this.master&&this.master.gain.setTargetAtTime(e?0:.8,t.currentTime,.04)}setPaused(e){e!==this.paused&&(this.paused=e,this.syncSuspend())}consume(e,t){this.setPaused(e.phase===`paused`);let n=this.ctx;if(n?.state!==`running`)return;let r=n.currentTime,i=e.phase===`playing`||e.phase===`failed`,a=e.player,o=Math.min(1.2,Math.max(0,(a.speed-H.minSpeed)/(H.boostSpeed-H.minSpeed))),s=i&&a.hull>0,c=Math.min(.25,.05+t);if(this.engineOsc&&this.engineSub&&this.engineFilter&&this.engineGain){let t=62+46*o+(a.boosting?14:0)+a.throttle*10;this.engineOsc.frequency.setTargetAtTime(t,r,c),this.engineSub.frequency.setTargetAtTime(t*.5,r,c),this.engineFilter.frequency.setTargetAtTime(320+520*o+(a.boosting?380:0),r,c);let n=e.phase===`hangar`||e.phase===`briefing`;this.engineGain.gain.setTargetAtTime(s?.075+.04*o:n?.02:0,r,.12)}let l=e.weather,u=l.intensity,d=ot[l.prevKind]*(1-u)+ot[l.kind]*u,f=st[l.prevKind]*(1-u)+st[l.kind]*u;if(this.windGain&&this.windFilter&&this.precipGain){let t=1+l.gust*.6*Math.sin(e.elapsed*1.9),n=i?(.03+.11*o)*d*t:.012*d;this.windGain.gain.setTargetAtTime(n,r,.2),this.windFilter.frequency.setTargetAtTime(380+900*o+500*l.gust,r,.2),this.precipGain.gain.setTargetAtTime((i?.05:.015)*f,r,.4)}let p=e.events;for(let e=0;e<p.count;e++){let t=p.items[e];t&&this.cue(t.type,r)}}gate(e,t){let n=ct[e];return n===void 0?!0:t-(this.lastCue.get(e)??-1)<n?!1:(this.lastCue.set(e,t),!0)}cue(e,t){if(!this.gate(e,t))return;let n=!0;switch(e){case`gatePassed`:this.tone(`sine`,1046.5,t,.5,.16),this.tone(`sine`,1568,t+.07,.6,.12),this.tone(`triangle`,2093,t+.14,.5,.05);break;case`fire`:this.sweep(`square`,1500,420,t,.07,.05),this.noiseBurst(t,.04,4200,`highpass`,.04);break;case`rivalFire`:this.sweep(`triangle`,700,260,t,.12,.035);break;case`targetHit`:this.tone(`triangle`,2637,t,.09,.07),this.tone(`triangle`,3520,t+.035,.08,.05);break;case`targetPopped`:case`kiteTagged`:this.noiseBurst(t,.18,1400,`bandpass`,.22),this.sweep(`sine`,520,120,t,.16,.18),this.tone(`triangle`,1760,t+.06,.25,.06),this.tone(`triangle`,2349,t+.12,.25,.05);break;case`playerHit`:this.sweep(`sine`,160,50,t,.22,.26),this.noiseBurst(t,.16,2600,`bandpass`,.16);break;case`dodged`:this.whoosh(t,.35,.09);break;case`barrelRoll`:this.whoosh(t,.6,.14);break;case`impact`:this.sweep(`sine`,95,38,t,.35,.34),this.noiseBurst(t,.3,420,`lowpass`,.3);break;case`checkpoint`:case`stageStart`:this.chord([523.25,659.25,783.99],t,e===`checkpoint`?.9:.6,e===`checkpoint`?.07:.045,`triangle`);break;case`downed`:this.sweep(`sine`,120,30,t,.8,.32),this.noiseBurst(t,.7,700,`lowpass`,.3);break;case`failed`:this.brass([311.13,293.66,233.08],t,.42,.075);break;case`victory`:this.brass([392,523.25,659.25,783.99],t,.16,.07),this.chord([523.25,659.25,783.99,1046.5],t+.66,1.4,.05,`sawtooth`,1800);break;case`carrierDown`:this.noiseBurst(t,1.6,900,`bandpass`,.18),this.sweep(`sine`,140,40,t,1.2,.2),this.chord([392,493.88,587.33],t+.4,1.4,.045,`triangle`);break;case`weather`:this.noiseBurst(t,1.8,180,`lowpass`,.25);break;case`overheat`:this.noiseBurst(t,.5,5200,`highpass`,.06);break;case`boundary`:n=!1}n&&this.cuesPlayed++}env(e,t,n,r=.005){let i=this.ctx;if(!i||!this.sfx)return null;let a=i.createGain();return a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(n,e+r),a.gain.exponentialRampToValueAtTime(1e-4,e+t),a.connect(this.sfx),a}tone(e,t,n,r,i){let a=this.ctx,o=this.env(n,r,i);if(!a||!o)return;let s=a.createOscillator();s.type=e,s.frequency.value=t,s.connect(o),s.start(n),s.stop(n+r+.02)}sweep(e,t,n,r,i,a){let o=this.ctx,s=this.env(r,i,a,.003);if(!o||!s)return;let c=o.createOscillator();c.type=e,c.frequency.setValueAtTime(t,r),c.frequency.exponentialRampToValueAtTime(n,r+i),c.connect(s),c.start(r),c.stop(r+i+.02)}noiseBurst(e,t,n,r,i){let a=this.ctx,o=this.env(e,t,i,.004);if(!a||!o||!this.noise)return;let s=a.createBufferSource();s.buffer=this.noise;let c=a.createBiquadFilter();c.type=r,c.frequency.value=n,s.connect(c).connect(o),s.start(e,e*7.31%1.5),s.stop(e+t+.02)}whoosh(e,t,n){let r=this.ctx,i=this.env(e,t,n,t*.35);if(!r||!i||!this.noise)return;let a=r.createBufferSource();a.buffer=this.noise;let o=r.createBiquadFilter();o.type=`bandpass`,o.Q.value=1.6,o.frequency.setValueAtTime(380,e),o.frequency.exponentialRampToValueAtTime(2400,e+t*.5),o.frequency.exponentialRampToValueAtTime(600,e+t),a.connect(o).connect(i),a.start(e,e*3.17%1.2),a.stop(e+t+.02)}chord(e,t,n,r,i,a=0){let o=this.ctx,s=this.env(t,n,r,.02);if(!o||!s)return;let c=s;if(a>0){let e=o.createBiquadFilter();e.type=`lowpass`,e.frequency.value=a,e.connect(s),c=e}for(let r of e){let e=o.createOscillator();e.type=i,e.frequency.value=r,e.detune.value=r%7-3,e.connect(c),e.start(t),e.stop(t+n+.05)}}brass(e,t,n,r){let i=this.ctx;i&&this.sfx&&e.forEach((a,o)=>{let s=t+o*n,c=o===e.length-1?n*3.2:n*1.1,l=this.env(s,c,r,.03);if(!l)return;let u=i.createBiquadFilter();u.type=`lowpass`,u.frequency.setValueAtTime(500,s),u.frequency.linearRampToValueAtTime(2400,s+.06),u.frequency.exponentialRampToValueAtTime(900,s+c),u.connect(l);for(let e of[-7,6]){let t=i.createOscillator();t.type=`sawtooth`,t.frequency.value=a,t.detune.value=e,t.connect(u),t.start(s),t.stop(s+c+.05)}})}};function U(e,t,n,r,i={}){let a={gate:{radius:21,hp:1},balloon:{radius:9,hp:2},kite:{radius:7,hp:4},buoy:{radius:8,hp:2},float:{radius:7,hp:2},beacon:{radius:8,hp:3}};return{kind:e,x:t,y:n,z:r,yaw:i.yaw??0,radius:i.radius??a[e].radius,hp:i.hp??a[e].hp,orbitRadius:i.orbitRadius??0,orbitRate:i.orbitRate??0,phase:i.phase??0}}function ft(e,t,n,r){return{x:e,y:t,z:n,yaw:r}}function pt(e,t,n){return{x:e,y:qe(`sunvale`,e,t)+n,z:t}}function mt(e,t,n){let r=-1/0;for(let i=0;i<16;i++)for(let a=0;a<=n;a+=n/4){let n=qe(`sunvale`,e+Math.sin(i*.3927)*a,t+Math.cos(i*.3927)*a);n>r&&(r=n)}return r}function W(e,t,n={}){return{t:e,x:t.x,y:t.y,z:t.z,boost:n.boost??!1,brake:n.brake??!1,fire:n.fire??!1,barrelRoll:n.barrelRoll??!1}}var ht=-1750,gt=pt(B(ht),ht,110),_t=[pt(B(-1350),-1350,45),pt(B(-1e3),-1e3,26),pt(B(-620),-620,88),pt(B(-250)+.35*(Ie(-250)-B(-250)),-250,72),{x:Ie(150),y:V(`sunvale`,Ie(150),150)+42,z:150}];function vt(e){let t=e===0?gt:_t[e-1],n=_t[e];return!t||!n?0:Ae(t.x,t.z,n.x,n.z)}var yt=_t.map((e,t)=>U(`gate`,e.x,e.y,e.z,{yaw:vt(t)})),bt=_t[4]??gt,xt=ft(bt.x-10,bt.y+5,bt.z+40,vt(4)),St=[pt(820,560,62),pt(520,880,78),pt(170,1040,58),pt(-120,760,70)].map(e=>U(`balloon`,e.x,e.y,e.z)),Ct={x:-430,z:1180},wt={x:160,z:1380},Tt=[U(`kite`,Ct.x,mt(Ct.x,Ct.z,220)+95,Ct.z,{orbitRadius:190,orbitRate:.21,phase:0}),U(`kite`,wt.x,mt(wt.x,wt.z,240)+120,wt.z,{orbitRadius:220,orbitRate:-.18,phase:2.1})],Et=ft(-60,qe(`sunvale`,-60,640)+150,640,Ae(-60,640,-150,1250)),Dt=[{id:`sv-gates`,title:`First-Flight Onboarding`,objective:`Fly through the brass sky-gate rings`,kind:`gates`,targets:yt,start:ft(gt.x,gt.y,gt.z,0),checkpointOnComplete:!0,onboarding:[{id:`bank`,text:`Bank & turn — A / D or ← / →`,afterGate:0},{id:`pitch`,text:`Climb & dive — W / S or ↑ / ↓`,afterGate:1},{id:`boostBrake`,text:`Boost — Shift / E   ·   Airbrake — Q / X`,afterGate:2},{id:`roll`,text:`Barrel roll — R  (brief dodge window)`,afterGate:3}],timeLimit:0,weather:`golden`},{id:`sv-balloons`,title:`Balloon Sweep`,objective:`Pop the crimson signal tether-balloons`,kind:`pop`,targets:St,start:xt,checkpointOnComplete:!0,onboarding:[{id:`fire`,text:`Pulse burst — Space / Click  ·  the brass diamond marks your lock`,afterGate:0}],timeLimit:0,weather:`golden`},{id:`sv-kites`,title:`Valley Intercept`,objective:`Tag the crimson kite interceptors`,kind:`intercept`,targets:Tt,start:Et,checkpointOnComplete:!1,onboarding:[{id:`dodge`,text:`Kites loose slow crimson pulses — barrel roll (R) to slip them`,afterGate:0}],timeLimit:0,weather:`golden`}],Ot=[{x:B(-1150)+10,y:165,z:-1150,scale:1.15},{x:380,y:300,z:-300,scale:1.4},{x:-300,y:260,z:900,scale:1.2}],kt=[W(2.4,{x:-114,y:140,z:746}),W(4.4,{x:-217,y:165,z:891},{boost:!0}),W(6.4,{x:-274,y:231,z:988},{fire:!0,barrelRoll:!0}),W(8.4,{x:-331,y:217,z:1077},{fire:!0}),W(10,{x:-376,y:187,z:1152},{fire:!0})],At={id:1,key:`sunvale`,front:`sunvale`,frontName:`Front I — Sunvale Fields`,title:`Sunvale Fields`,codename:`First Wings`,available:!0,briefing:[`Golden morning over the Sunvale valley. Your first patrol in the W-44 Kestrel.`,`Thread the brass sky-gate rings along the river and over Windmill Ridge to get a feel for the stick.`,`Then sweep the crimson signal balloons and chase off two nimble kite interceptors. Pulses are harmless light — tagged targets just pop or smoke out.`],parTimeSec:170,stages:Dt,hangarOrbit:{x:-40,y:mt(-40,-500,420)+120,z:-500,radius:360},cloudAnchors:Ot,benchmarkRoutes:[{name:`Sunvale valley intercept`,stage:2,start:ft(-60,qe(`sunvale`,-60,640)+120,640,Ae(-60,640,-120,760)),waypoints:kt,duration:10}],popLabel:`Balloons popped`,interceptLabel:`Rival kites tagged`};function jt(e,t,n=0){return{x:ze(e)+n,y:t,z:e}}var Mt=jt(-1900,470),Nt=[jt(-1450,365),jt(-1050,330),jt(-650,420),jt(-250,372)],Pt=Nt.map((e,t)=>{let n=t===0?Mt:Nt[t-1];return U(`gate`,e.x,e.y,e.z,{yaw:n?Ae(n.x,n.z,e.x,e.z):0})}),Ft=Nt[3]??Mt,It=[jt(150,420,70),jt(450,385,-80),jt(760,455,60),jt(1060,405,-90)].map(e=>U(`buoy`,e.x,e.y,e.z)),Lt=ft(Ft.x,Ft.y+10,Ft.z+60,Ae(Ft.x,Ft.z,ze(150)+70,150)),Rt=ft(ze(1150),560,1150,0),zt=[U(`kite`,120,700,1520,{orbitRadius:210,orbitRate:.2,phase:.4}),U(`kite`,-260,770,1720,{orbitRadius:180,orbitRate:-.22,phase:1.9}),U(`kite`,440,740,1760,{orbitRadius:200,orbitRate:.19,phase:3.2})],Bt={id:2,key:`fjordglass`,front:`fjordglass`,frontName:`Front II — Fjordglass Peaks`,title:`Fjordglass Peaks`,codename:`Above the Squall`,available:!0,briefing:[`Glaring rim-light over the Fjordglass massif. Below you, a rolling alpine cloud sea fills every valley — skim it and it bucks you like surf.`,`Run the four canyon sky-gates along the pass. A heavy snow squall is building: once it hits, clear the four amber relay buoys before the 110-second squall window closes.`,`When the squall parts, climb into the sun above the cloud basin and tag three storm-wing interceptors.`],parTimeSec:230,stages:[{id:`fj-gates`,title:`Glacier Ridge Run`,objective:`Thread the alpine canyon sky-gates`,kind:`gates`,targets:Pt,start:ft(Mt.x,Mt.y,Mt.z,0),checkpointOnComplete:!0,onboarding:[],timeLimit:0,weather:`alpineClear`},{id:`fj-buoys`,title:`Squall Relay Clearance`,objective:`Clear the amber relay buoys before the squall window closes`,kind:`pop`,targets:It,start:Lt,checkpointOnComplete:!0,onboarding:[],timeLimit:110,weather:`snowSquall`},{id:`fj-storm-wings`,title:`Cloud-Break Showdown`,objective:`Tag the storm-wing interceptors above the cloud basin`,kind:`intercept`,targets:zt,start:Rt,checkpointOnComplete:!1,onboarding:[],timeLimit:0,weather:`alpineClear`,targetsFire:!0}],hangarOrbit:{x:ze(-1100),y:560,z:-1100,radius:300},cloudAnchors:[{x:ze(-1250)+120,y:340,z:-1250,scale:1.1},{x:ze(300)-150,y:360,z:300,scale:1.3},{x:300,y:380,z:1300,scale:1.4}],benchmarkRoutes:[{name:`Fjordglass snow squall relay run`,stage:1,start:Lt,waypoints:[W(2.6,{x:210,y:392,z:-68}),W(4.6,{x:243,y:405,z:41},{fire:!0}),W(6.6,{x:227,y:404,z:186},{boost:!0,barrelRoll:!0}),W(8.6,{x:179,y:396,z:330},{fire:!0}),W(10,{x:166,y:399,z:409},{fire:!0})],duration:10}],popLabel:`Relay buoys cleared`,interceptLabel:`Storm-wings tagged`},Vt={x:Ue.x,y:46,z:Ue.z+70},Ht=[{x:180,y:50,z:-1500},{x:He.x,y:42,z:He.z},{x:600,y:56,z:-720}],Ut=[Ae(Vt.x,Vt.z,180,-1500),0,Ae(He.x,He.z,600,-720)],Wt=Ht.map((e,t)=>U(`gate`,e.x,e.y,e.z,{yaw:Ut[t]??0})),Gt=[{x:840,z:-520},{x:1080,z:-250},{x:1240,z:-760},{x:980,z:-1040}].map(e=>U(`float`,e.x,22,e.z)),Kt=[U(`kite`,1020,240,760,{orbitRadius:200,orbitRate:.21,phase:.6}),U(`kite`,320,260,1150,{orbitRadius:210,orbitRate:-.2,phase:2.2}),U(`kite`,-380,250,880,{orbitRadius:190,orbitRate:.23,phase:4.1})],qt={x:0,y:470,z:0,radius:300,rate:.06,phase:Math.PI},Jt=[U(`beacon`,-17,-3,26,{hp:3}),U(`beacon`,17,-3,26,{hp:3}),U(`beacon`,-17,-3,-22,{hp:3}),U(`beacon`,17,-3,-22,{hp:3})],Yt=[At,Bt,{id:3,key:`coral`,front:`coral`,frontName:`Front III — Coral Squall`,title:`Coral Squall`,codename:`Eye of the Gale`,available:!0,briefing:[`Turquoise lagoons, emerald volcanic spires and a tropical gale towering on the horizon. You launch past the Windward carrier barge anchored in the bay.`,`Bank through three lagoon sea-gates — one is a giant volcanic stone arch — then pop four sea-skimming signal floats.`,`Ride into the rain gale to tag three gale-wing interceptors, then meet the Clockwork Sky-Zeppelin in the golden eye of the storm: tag its four brass turbine beacons and it will vent steam and settle under silk chutes.`],parTimeSec:290,stages:[{id:`cr-atoll`,title:`Atoll Patrol`,objective:`Bank through the lagoon sea-gates, then pop the signal floats`,kind:`patrol`,targets:[...Wt,...Gt],start:ft(Vt.x,Vt.y,Vt.z,0),checkpointOnComplete:!0,onboarding:[],timeLimit:0,weather:`tropicalSun`},{id:`cr-gale`,title:`Into the Gale`,objective:`Tag the gale-wing interceptors between the storm columns`,kind:`intercept`,targets:Kt,start:ft(980,190,-380,Ae(980,-380,1020,760)),checkpointOnComplete:!0,onboarding:[],timeLimit:0,weather:`rainGale`,targetsFire:!0},{id:`cr-zeppelin`,title:`The Clockwork Sky-Zeppelin`,objective:`Tag the four brass turbine beacons on the sky-zeppelin`,kind:`pop`,targets:Jt,start:ft(0,430,-1050,0),checkpointOnComplete:!1,onboarding:[],timeLimit:0,weather:`stormEye`,carrier:qt,targetsFire:!0}],hangarOrbit:{x:Ue.x+120,y:120,z:Ue.z+260,radius:300},cloudAnchors:[{x:700,y:260,z:-1300,scale:1.1},{x:-500,y:300,z:400,scale:1.3}],benchmarkRoutes:[{name:`Coral rain gale intercept`,stage:1,start:ft(980,200,120,0),waypoints:[W(2.4,{x:990,y:215,z:236}),W(4.4,{x:1004,y:226,z:353},{fire:!0}),W(6.4,{x:998,y:234,z:473},{fire:!0,barrelRoll:!0}),W(8.4,{x:960,y:241,z:625},{fire:!0,boost:!0}),W(10,{x:897,y:246,z:749},{fire:!0})],duration:10},{name:`Coral sky-zeppelin attack run`,stage:2,start:ft(0,460,-880,0),waypoints:[W(2.6,{x:-3,y:467,z:-748}),W(4.6,{x:-1,y:468,z:-631},{fire:!0}),W(6.6,{x:-25,y:468,z:-518},{fire:!0,barrelRoll:!0}),W(8.6,{x:-72,y:472,z:-413},{fire:!0}),W(10,{x:-117,y:477,z:-343},{fire:!0})],duration:10}],popLabel:`Floats & beacons popped`,interceptLabel:`Gale-wings tagged`}];function Xt(e){let t=Yt[e];if(!t)throw Error(`Unknown mission index ${e}`);return t}var Zt={low:{id:`low`,maxDpr:1,aircraftShadow:!1,propDensity:.4,weatherParticles:120,terrainSegments:112,cloudScale:.35,cloudSteps:20,cloudLightSteps:2,cloudFilter:!1,bloomLevels:2,sunShaftSamples:0,contrails:!1,waterDetail:0,terrainDetail:0},medium:{id:`medium`,maxDpr:1.25,aircraftShadow:!0,propDensity:.7,weatherParticles:240,terrainSegments:160,cloudScale:.5,cloudSteps:32,cloudLightSteps:3,cloudFilter:!0,bloomLevels:3,sunShaftSamples:10,contrails:!0,waterDetail:1,terrainDetail:1},high:{id:`high`,maxDpr:1.75,aircraftShadow:!0,propDensity:1,weatherParticles:380,terrainSegments:208,cloudScale:.65,cloudSteps:44,cloudLightSteps:4,cloudFilter:!0,bloomLevels:4,sunShaftSamples:16,contrails:!0,waterDetail:2,terrainDetail:2}};function Qt(e){return e===`low`||e===`medium`||e===`high`||e===`auto`}function $t(e,t){if(e!==`auto`)return e;if(t.coarsePointer||t.smallScreen)return`low`;let n=t.renderer.toLowerCase();return n.includes(`swiftshader`)||n.includes(`llvmpipe`)||n.includes(`software`)?`low`:/(nvidia|geforce|rtx|gtx|radeon rx|radeon pro|arc a|apple m[1-9] (pro|max|ultra))/.test(n)?`high`:`medium`}function en(e){return e===`high`?`medium`:e===`medium`?`low`:null}function tn(e,t){return{quality:$t(e,t),resetAutoWindow:!0}}var nn={settings:`windward-squadron.settings.v1`,progress:`windward-squadron.progress.v1`},rn={settings:`windward-squadron.autotest.settings.v1`,progress:`windward-squadron.autotest.progress.v1`},an={quality:`auto`,invertPitch:!1,muted:!1,unlockAll:!1,touchFlight:!1},on=class{data=new Map;getItem(e){return this.data.get(e)??null}setItem(e,t){this.data.set(e,t)}removeItem(e){this.data.delete(e)}};function sn(){try{let e=globalThis.localStorage;if(e){let t=`__windward_probe__`;return e.setItem(t,`1`),e.removeItem(t),{getItem:t=>{try{return e.getItem(t)}catch{return null}},setItem:(t,n)=>{try{e.setItem(t,n)}catch{}},removeItem:t=>{try{e.removeItem(t)}catch{}}}}}catch{}return new on}function cn(e){if(e===null)return null;try{return JSON.parse(e)}catch{return null}}function ln(e){return typeof e==`object`&&!!e}var un=class{store;keys;constructor(e,t=nn){this.store=e,this.keys=t}loadSettings(){let e=cn(this.store.getItem(this.keys.settings)),t={...an};return ln(e)&&(Qt(e.quality)&&(t.quality=e.quality),typeof e.invertPitch==`boolean`&&(t.invertPitch=e.invertPitch),typeof e.muted==`boolean`&&(t.muted=e.muted),typeof e.unlockAll==`boolean`&&(t.unlockAll=e.unlockAll),typeof e.touchFlight==`boolean`&&(t.touchFlight=e.touchFlight)),t}saveSettings(e){this.store.setItem(this.keys.settings,JSON.stringify(e))}loadProgress(e){let t=cn(this.store.getItem(this.keys.progress)),n={unlocked:1,bestWings:Array(e).fill(0)};if(ln(t)&&(typeof t.unlocked==`number`&&Number.isFinite(t.unlocked)&&(n.unlocked=Math.max(1,Math.min(e,Math.floor(t.unlocked)))),Array.isArray(t.bestWings)))for(let r=0;r<e;r++){let e=t.bestWings[r];typeof e==`number`&&e>=0&&e<=3&&(n.bestWings[r]=Math.floor(e))}return n}saveProgress(e){this.store.setItem(this.keys.progress,JSON.stringify(e))}},dn=1/60,fn=.05,G={fireRate:8,pulseSpeed:320,pulseLife:1,heatPerShot:.05,heatCool:.42,overheatRecover:.35,assistCone:14*ye,assistRange:260,pulseHitPad:2.5,rivalPulseSpeed:110,rivalPulseLife:3.4,rivalFireInterval:2.8,rivalRange:340,rivalDamage:12,playerHitRadius:4.5,popLinger:2,retreatTime:5,victoryOutro:2.5,finaleOutro:4.5,downedTime:1.3,beaconFireInterval:3.6,beaconRange:300},pn={golden:{x:3.2,z:1.4,gust:0},alpineClear:{x:5.5,z:-2,gust:.12},snowSquall:{x:17,z:-6,gust:1},tropicalSun:{x:4.2,z:2.6,gust:.05},rainGale:{x:-13,z:9,gust:.75},stormEye:{x:1.5,z:1,gust:.08}},mn=class{items;count=0;constructor(e){this.items=[];for(let t=0;t<e;t++)this.items.push({type:`fire`,x:0,y:0,z:0,value:0})}push(e,t,n,r,i=0){if(this.count>=this.items.length)return;let a=this.items[this.count++];a&&(a.type=e,a.x=t,a.y=n,a.z=r,a.value=i)}clear(){this.count=0}countOf(e){let t=0;for(let n=0;n<this.count;n++)this.items[n]?.type===e&&t++;return t}};function hn(e){return{index:e,kind:`gate`,status:`inactive`,pos:be(),vel:be(),yaw:0,bank:0,radius:1,hp:0,maxHp:0,timer:0,hitFlash:99,fireTimer:0,orbitPhase:0,spawn:null}}function gn(e){return{active:!1,owner:e,pos:be(),prev:be(),vel:be(),life:0}}function _n(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=t.z-e.z,o=r*r+i*i+a*a,s=o>0?((n.x-e.x)*r+(n.y-e.y)*i+(n.z-e.z)*a)/o:0;s=z(s,0,1);let c=e.x+r*s-n.x,l=e.y+i*s-n.y,u=e.z+a*s-n.z;return c*c+l*l+u*u}var vn=[`bank`,`pitch`,`boostBrake`,`roll`,`fire`,`dodge`],yn=class{storage;settings;progress;phase=`hangar`;missionIndex=0;mission;stageIndex=0;stage;player;controls={pitch:0,roll:0,boost:!1,brake:!1,fire:!1,barrelRoll:!1};flightInput=Qe();targets=[];targetCount=0;pulses=[];rivalPulses=[];nextPulse=0;nextRivalPulse=0;muzzleSide=1;heat=0;overheated=!1;fireCooldown=0;lockIndex=-1;checkpoint={stageIndex:0,savedAtSec:0};weather={kind:`golden`,prevKind:`golden`,intensity:1,windX:3.2,windZ:1.4,gust:0};carrier={active:!1,pos:be(),prevPos:be(),yaw:0,prevYaw:0,downTimer:0,angle:0};time=0;elapsed=0;stageTime=0;failReason=`none`;victoryTimer=0;downedTimer=0;accumulator=0;hangarAngle=0;stats={shots:0,hits:0,gates:0,balloons:0,kites:0,retries:0,damageTaken:0,rivalShots:0};onboardingDone={bank:!1,pitch:!1,boostBrake:!1,roll:!1,fire:!1,dodge:!1};bankHeld=0;pitchHeld=0;boostUsed=0;brakeUsed=0;gatesPassedInStage=0;promptFlashTimer=0;promptFlashText=``;benchmark={active:!1,done:!1,time:0,wpIndex:0,fire:!1,route:0,reached:0};events=new mn(128);hud={phase:`hangar`,missionTitle:``,stageIndex:0,stageCount:0,stageTitle:``,objectiveText:``,objectiveDone:0,objectiveTotal:0,speedKmh:0,altitude:0,agl:0,boost:1,boostLocked:!1,boosting:!1,hull:100,heat:0,overheated:!1,rollReady:1,dodgeActive:!1,promptText:``,promptDone:!1,warning:`none`,hasObjective:!1,objectivePos:be(),lockActive:!1,lockPos:be(),elapsed:0,stageTimeLeft:0,toastText:``,toastTimer:0,timerUrgent:!1};debrief={missionIndex:0,wings:0,timeSec:0,hull:0,shots:0,hits:0,accuracy:0,retries:0,gates:0,balloons:0,kites:0,nextUnlocked:!1,campaignComplete:!1};constructor(e={}){this.storage=e.storage??new un(new on),this.settings=this.storage.loadSettings(),this.progress=this.storage.loadProgress(Yt.length),this.mission=Xt(0);let t=this.mission.stages[0];if(!t)throw Error(`Mission 1 has no stages`);this.stage=t,this.player=$e(t.start);for(let e=0;e<8;e++)this.targets.push(hn(e));for(let e=0;e<64;e++)this.pulses.push(gn(`player`));for(let e=0;e<32;e++)this.rivalPulses.push(gn(`rival`));this.enterHangar(0)}isMissionUnlocked(e){return e>=0&&e<Yt.length&&(this.settings.unlockAll||e<this.progress.unlocked)}isMissionPlayable(e){let t=Yt[e];return t!==void 0&&t.available&&this.isMissionUnlocked(e)}setQuality(e){this.settings.quality=e,this.storage.saveSettings(this.settings)}setInvertPitch(e){this.settings.invertPitch=e,this.storage.saveSettings(this.settings)}setMuted(e){this.settings.muted=e,this.storage.saveSettings(this.settings)}setUnlockAll(e){this.settings.unlockAll=e,this.storage.saveSettings(this.settings)}setTouchFlight(e){this.settings.touchFlight=e,this.storage.saveSettings(this.settings)}nextMissionIndex(){return this.missionIndex+1<Yt.length?this.missionIndex+1:-1}setMission(e){this.missionIndex=e,this.mission=Xt(e),this.hud.missionTitle=this.mission.title,this.hud.stageCount=this.mission.stages.length}enterHangar(e=this.missionIndex){this.setMission(e),this.phase=`hangar`,this.benchmark.active=!1,this.player.invulnerable=!0,this.loadStageTargets(0),this.snapWeather(this.stage.weather),this.clearPulses(),this.placeOnHangarOrbit(),this.updateHud()}openBriefing(e){return this.isMissionPlayable(e)?((e!==this.missionIndex||this.phase===`debrief`)&&(this.setMission(e),this.loadStageTargets(0),this.snapWeather(this.stage.weather),this.placeOnHangarOrbit()),this.phase=`briefing`,this.updateHud(),!0):!1}startMission(e=this.missionIndex){if(!this.isMissionPlayable(e))return!1;this.setMission(e),this.benchmark.active=!1,this.benchmark.done=!1,this.elapsed=0,this.failReason=`none`,this.victoryTimer=0,this.downedTimer=0,this.stats.shots=0,this.stats.hits=0,this.stats.gates=0,this.stats.balloons=0,this.stats.kites=0,this.stats.retries=0,this.stats.damageTaken=0,this.stats.rivalShots=0;for(let e of vn)this.onboardingDone[e]=!1;return this.bankHeld=0,this.pitchHeld=0,this.boostUsed=0,this.brakeUsed=0,this.checkpoint.stageIndex=0,this.checkpoint.savedAtSec=0,this.player.invulnerable=!1,this.beginStage(0,!0),this.snapWeather(this.stage.weather),this.phase=`playing`,this.updateHud(),!0}restartMission(){return this.startMission(this.missionIndex)}retryCheckpoint(){return this.phase!==`failed`&&this.phase!==`paused`&&this.phase!==`playing`?!1:(this.stats.retries++,this.failReason=`none`,this.downedTimer=0,this.victoryTimer=0,this.player.invulnerable=!1,this.beginStage(this.checkpoint.stageIndex,!0),this.snapWeather(this.stage.weather),this.phase=`playing`,this.updateHud(),!0)}pause(){this.phase===`playing`&&(this.phase=`paused`),this.hud.phase=this.phase}resume(){this.phase===`paused`&&(this.phase=`playing`),this.hud.phase=this.phase}togglePause(){this.phase===`playing`?this.pause():this.phase===`paused`&&this.resume()}returnToHangar(){this.enterHangar(this.missionIndex)}startBenchmark(e=0,t=0){let n=Xt(e);this.setMission(e);let r=n.benchmarkRoutes[Math.min(Math.max(t,0),n.benchmarkRoutes.length-1)];if(!r)throw Error(`Mission ${e+1} has no benchmark route`);this.benchmark.route=n.benchmarkRoutes.indexOf(r),this.elapsed=0,this.failReason=`none`,this.victoryTimer=0,this.downedTimer=0,this.stats.shots=0,this.stats.hits=0,this.stats.rivalShots=0,this.checkpoint.stageIndex=r.stage;let i=n.stages[r.stage-1]?.weather??n.stages[r.stage]?.weather??`golden`;this.snapWeather(i),this.beginStage(r.stage,!0),this.phase=`playing`,et(this.player,r.start),this.player.invulnerable=!0,this.benchmark.active=!0,this.benchmark.done=!1,this.benchmark.time=0,this.benchmark.wpIndex=0,this.benchmark.reached=0,this.benchmark.fire=!1,r.waypoints[0]?.barrelRoll&&(this.flightInput.barrelRoll=!0)}get benchmarkRoute(){let e=this.mission.benchmarkRoutes[this.benchmark.route]??this.mission.benchmarkRoutes[0];if(!e)throw Error(`missing benchmark route`);return e}snapWeather(e){let t=this.weather;t.kind=e,t.prevKind=e,t.intensity=1,t.windX=pn[e].x,t.windZ=pn[e].z}stepWeather(e){let t=this.weather;t.intensity<1&&(t.intensity=Math.min(1,t.intensity+e/5));let n=pn[t.prevKind],r=pn[t.kind],i=t.intensity*t.intensity*(3-2*t.intensity);t.windX=n.x+(r.x-n.x)*i,t.windZ=n.z+(r.z-n.z)*i,t.gust=(n.gust+(r.gust-n.gust)*i)*(.5+.5*Math.sin(this.time*.37)*Math.sin(this.time*.11+1.3))}advance(e){let t=z(e,0,fn);this.accumulator+=t;let n=0;for(;this.accumulator>=.016666666666666666&&n<4;)this.step(dn),this.accumulator-=dn,n++;return n===4&&(this.accumulator=Math.min(this.accumulator,dn)),this.accumulator/dn}step(e){switch(this.time+=e,this.hud.toastTimer>0&&(this.hud.toastTimer=Math.max(0,this.hud.toastTimer-e)),this.phase){case`hangar`:case`briefing`:case`debrief`:this.stepWeather(e),this.stepShowcase(e),this.stepCarrier(e),this.stepTargets(e,!1);break;case`playing`:this.stepWeather(e),this.stepPlaying(e)}this.updateHud()}placeOnHangarOrbit(){this.player.speed=H.cruiseSpeed,this.player.hull=100,this.player.boostEnergy=1,this.stepShowcase(0),xe(this.player.prevPos,this.player.pos),this.player.prevYaw=this.player.yaw}stepShowcase(e){let t=this.player,n=this.mission.hangarOrbit;xe(t.prevPos,t.pos),t.prevYaw=t.yaw,t.prevPitch=t.pitch,t.prevBank=t.bank,t.prevRollAngle=0,this.hangarAngle+=t.speed/n.radius*e;let r=this.hangarAngle;t.pos.x=n.x+Math.sin(r)*n.radius,t.pos.z=n.z+Math.cos(r)*n.radius,t.pos.y=n.y+Math.sin(r*2)*14,t.yaw=Math.atan2(Math.cos(r),-Math.sin(r)),t.pitch=Math.atan(28*Math.cos(r*2)/n.radius),t.bank=.42+Math.sin(r*3)*.06,t.rollAngle=0,t.vel.x=Math.cos(r)*t.speed,t.vel.y=0,t.vel.z=-Math.sin(r)*t.speed,t.yawRate=-t.speed/n.radius,t.throttle=.62,t.aileron=.15,t.elevator=.1,t.rudder=.2,t.boosting=!1,t.braking=!1,t.groundY=qe(this.mission.front,t.pos.x,t.pos.z),t.agl=t.pos.y-t.groundY}stepPlaying(e){let t=this.player,n=this.mission.front;if(this.victoryTimer>0||this.downedTimer>0){this.flightInput.pitch=this.victoryTimer>0?.25:-.2,this.flightInput.roll=this.victoryTimer>0?.2:.6,this.flightInput.boost=!1,this.flightInput.brake=!1,this.flightInput.barrelRoll=!1,rt(t,this.flightInput,e,n),this.stepPulses(e,this.victoryTimer>0),this.stepCarrier(e),this.stepTargets(e,!1),this.victoryTimer>0?(this.victoryTimer-=e,this.victoryTimer<=0&&(this.phase=`debrief`)):(this.downedTimer-=e,this.downedTimer<=0&&(this.phase=`failed`,this.events.push(`failed`,t.pos.x,t.pos.y,t.pos.z,+(this.failReason===`timeout`))));return}this.elapsed+=e,this.stageTime+=e;let r;if(this.benchmark.active)r=this.benchmarkInput(e);else{let e=this.controls;this.flightInput.pitch=this.settings.invertPitch?-e.pitch:e.pitch,this.flightInput.roll=e.roll,this.flightInput.boost=e.boost,this.flightInput.brake=e.brake,e.barrelRoll&&=(this.flightInput.barrelRoll=!0,!1),r=e.fire}let i=t.hull;rt(t,this.flightInput,e,n),this.applyGusts(e),t.barrelRollStarted&&this.events.push(`barrelRoll`,t.pos.x,t.pos.y,t.pos.z,t.rollDir),t.impactThisStep&&this.events.push(`impact`,t.pos.x,t.pos.y,t.pos.z,i-t.hull),t.boundaryThisStep&&this.events.push(`boundary`,t.pos.x,t.pos.y,t.pos.z,i-t.hull),this.trackOnboarding(e),this.updateLock(),this.stepFiring(e,r),this.stepPulses(e,!0),this.stepCarrier(e),this.stepTargets(e,!0),this.stats.damageTaken+=Math.max(0,i-t.hull),t.hull<=0&&this.downedTimer<=0&&this.victoryTimer<=0?(this.failReason=`hull`,this.downedTimer=G.downedTime,t.invulnerable=!0,this.events.push(`downed`,t.pos.x,t.pos.y,t.pos.z)):this.isStageComplete()?this.completeStage():this.stage.timeLimit>0&&this.stageTime>=this.stage.timeLimit&&this.victoryTimer<=0&&(this.failReason=`timeout`,this.downedTimer=.01,t.invulnerable=!0),this.benchmark.active&&this.benchmark.time>=this.benchmarkRoute.duration&&(this.benchmark.done=!0)}applyGusts(e){let t=this.weather,n=this.player;if(t.gust>.001){let r=this.time;n.bank+=t.gust*.22*(Math.sin(r*1.9)+.6*Math.sin(r*4.3+.7))*e,n.pitch+=t.gust*.06*Math.sin(r*2.7+1.1)*e}let r=.08+.25*t.gust;n.pos.x+=t.windX*r*e,n.pos.z+=t.windZ*r*e}stepCarrier(e){let t=this.carrier,n=this.stage.carrier;t.active&&n&&(xe(t.prevPos,t.pos),t.prevYaw=t.yaw,t.downTimer>0?(t.downTimer+=e,t.pos.y-=Math.min(6,1.5+t.downTimer*1.2)*e,t.pos.x+=Math.sin(t.yaw)*4*e,t.pos.z+=Math.cos(t.yaw)*4*e):(t.angle+=n.rate*e,this.placeCarrier(n.radius,n.rate),this.placeMountedTargets()))}placeCarrier(e,t){let n=this.carrier,r=this.stage.carrier;r&&(n.pos.x=r.x+Math.sin(n.angle)*e,n.pos.z=r.z+Math.cos(n.angle)*e,n.pos.y=r.y+Math.sin(n.angle*3)*6,n.yaw=Math.atan2(Math.cos(n.angle)*Math.sign(t||1),-Math.sin(n.angle)*Math.sign(t||1)))}placeMountedTargets(){let e=this.carrier,t=Math.cos(e.yaw),n=Math.sin(e.yaw);for(let r=0;r<this.targetCount;r++){let i=this.targets[r],a=i?.spawn;if(!i||!a||i.status!==`alive`)continue;let o=e.pos.x+a.x*t+a.z*n,s=e.pos.z-a.x*n+a.z*t,c=e.pos.y+a.y;i.vel.x=(o-i.pos.x)*60,i.vel.y=(c-i.pos.y)*60,i.vel.z=(s-i.pos.z)*60,i.pos.x=o,i.pos.y=c,i.pos.z=s,i.yaw=e.yaw}}benchmarkInput(e){let t=this.benchmark,n=this.benchmarkRoute.waypoints;t.time+=e;let r=n[t.wpIndex];if(r){let e=r.x-this.player.pos.x,i=r.y-this.player.pos.y,a=r.z-this.player.pos.z,o=e*e+i*i+a*a<2025;(t.time>=r.t||o)&&(o&&t.reached++,t.wpIndex++,n[t.wpIndex]?.barrelRoll&&(this.flightInput.barrelRoll=!0))}let i=n[Math.min(t.wpIndex,n.length-1)];return i?(at(this.player,i.x,i.y,i.z,this.flightInput),this.flightInput.boost=i.boost,this.flightInput.brake=i.brake,t.fire=i.fire,i.fire):!1}loadStageTargets(e){let t=this.mission.stages[e];if(!t)throw Error(`Stage ${e} missing`);this.stage=t,this.stageIndex=e,this.targetCount=Math.min(t.targets.length,8);let n=!0;for(let e=0;e<8;e++){let r=this.targets[e];if(!r)continue;let i=e<this.targetCount?t.targets[e]??null:null;r.spawn=i,i?(r.kind=i.kind,r.pos.x=i.x,r.pos.y=i.y,r.pos.z=i.z,r.vel.x=0,r.vel.y=0,r.vel.z=0,r.yaw=i.yaw,r.bank=0,r.radius=i.radius,r.hp=i.hp,r.maxHp=i.hp,r.timer=0,r.hitFlash=99,r.fireTimer=G.rivalFireInterval+e*.9,r.orbitPhase=i.phase,i.kind===`gate`?(r.status=n?`next`:`pending`,n=!1):r.status=`alive`,i.kind===`kite`&&this.placeKite(r,0)):r.status=`inactive`}let r=this.carrier;r.active=t.carrier!==void 0,r.downTimer=0,t.carrier&&(r.angle=t.carrier.phase,this.placeCarrier(t.carrier.radius,t.carrier.rate),xe(r.prevPos,r.pos),r.prevYaw=r.yaw,this.placeMountedTargets()),this.gatesPassedInStage=0,this.hud.stageIndex=e,this.hud.stageTitle=t.title,this.hud.objectiveText=t.objective}beginStage(e,t){let n=this.weather.kind;if(this.loadStageTargets(e),this.stage.weather!==n){let t=this.weather;t.prevKind=n,t.kind=this.stage.weather,t.intensity=0,this.events.push(`weather`,this.player.pos.x,this.player.pos.y,this.player.pos.z,e)}this.stageTime=0,this.clearPulses(),t&&(et(this.player,this.stage.start),this.heat=0,this.overheated=!1,this.fireCooldown=0),this.promptFlashTimer=0,this.events.push(`stageStart`,this.player.pos.x,this.player.pos.y,this.player.pos.z,e),this.toast(this.stage.title,3)}toast(e,t){this.hud.toastText=e,this.hud.toastTimer=t}clearPulses(){for(let e of this.pulses)e.active=!1;for(let e of this.rivalPulses)e.active=!1}isStageComplete(){if(this.victoryTimer>0||this.targetCount===0)return!1;for(let e=0;e<this.targetCount;e++){let t=this.targets[e];if(t&&(t.status===`next`||t.status===`pending`||t.status===`alive`))return!1}return!0}completeStage(){let e=this.player;if(!(this.stageIndex>=this.mission.stages.length-1)){this.stage.checkpointOnComplete&&(this.checkpoint.stageIndex=this.stageIndex+1,this.checkpoint.savedAtSec=this.elapsed,e.hull=100,this.events.push(`checkpoint`,e.pos.x,e.pos.y,e.pos.z,this.checkpoint.stageIndex)),this.beginStage(this.stageIndex+1,!1),this.stage.kind!==`gates`&&this.toast(`Checkpoint reached — hull restored`,3);return}let t=this.missionIndex===Yt.length-1;this.victoryTimer=t||this.carrier.active?G.finaleOutro:G.victoryOutro,e.invulnerable=!0,this.events.push(`victory`,e.pos.x,e.pos.y,e.pos.z),this.carrier.active&&(this.carrier.downTimer=.001,this.events.push(`carrierDown`,this.carrier.pos.x,this.carrier.pos.y,this.carrier.pos.z)),this.toast(t?`Campaign complete — the gale is broken!`:`Sortie complete — returning to base`,this.victoryTimer),this.computeDebrief()}computeDebrief(){let e=this.debrief,t=this.player;if(e.missionIndex=this.missionIndex,e.timeSec=this.elapsed,e.hull=Math.round(t.hull),e.shots=this.stats.shots,e.hits=this.stats.hits,e.accuracy=this.stats.shots>0?this.stats.hits/this.stats.shots:0,e.retries=this.stats.retries,e.gates=this.stats.gates,e.balloons=this.stats.balloons,e.kites=this.stats.kites,e.wings=1+ +(t.hull>=60)+ +(this.elapsed<=this.mission.parTimeSec),e.nextUnlocked=!1,e.campaignComplete=this.missionIndex===Yt.length-1,this.benchmark.active)return;let n=Math.min(Yt.length,this.missionIndex+2);n>this.progress.unlocked&&(this.progress.unlocked=n,e.nextUnlocked=!0);let r=this.progress.bestWings[this.missionIndex]??0;e.wings>r&&(this.progress.bestWings[this.missionIndex]=e.wings),this.storage.saveProgress(this.progress)}placeKite(e,t){let n=e.spawn;if(!n)return;let r=e.pos.x,i=e.pos.y,a=e.pos.z;e.orbitPhase+=n.orbitRate*t;let o=e.orbitPhase,s=Math.sin(o),c=Math.cos(o),l=1+s*s,u=n.orbitRadius,d=u*c/l,f=u*s*c/l,p=n.phase*.7,m=Math.cos(p),h=Math.sin(p),g=0;this.phase===`playing`&&Se(e.pos,this.player.pos)<22500&&(g=9*Math.sin(this.time*3.1+e.index*1.7)),e.pos.x=n.x+d*m-f*h+g*m,e.pos.z=n.z+d*h+f*m,e.pos.y=n.y+18*Math.sin(o*2)+g*.6;let _=qe(this.mission.front,e.pos.x,e.pos.z)+35;if(e.pos.y<_&&(e.pos.y=_),t>0){e.vel.x=(e.pos.x-r)/t,e.vel.y=(e.pos.y-i)/t,e.vel.z=(e.pos.z-a)/t;let n=Math.atan2(e.vel.x,e.vel.z),o=Te(n-e.yaw)/t;e.yaw=n,e.bank+=(z(-o*1.2,-1.1,1.1)-e.bank)*Math.min(1,t*4)}}stepTargets(e,t){for(let n=0;n<this.targetCount;n++){let r=this.targets[n],i=r?.spawn;if(r&&i)switch(r.timer+=e,r.hitFlash+=e,r.kind){case`gate`:t&&r.status===`next`&&this.checkGatePass(r);break;case`balloon`:case`buoy`:case`float`:case`beacon`:if(r.status===`alive`){if(this.carrier.active)t&&this.stage.targetsFire&&this.rivalFire(r,e,G.beaconFireInterval,G.beaconRange);else{let e=r.kind===`float`?.9:2.5;r.pos.y=i.y+Math.sin(this.time*(r.kind===`float`?1.4:.8)+n*1.3)*e}}else r.status===`popped`&&(this.carrier.active&&(r.pos.y-=2*e),r.timer>G.popLinger&&(r.status=`gone`));break;case`kite`:r.status===`alive`?(this.placeKite(r,e),t&&this.rivalFire(r,e,G.rivalFireInterval,G.rivalRange)):r.status===`retreating`&&(r.pos.x+=r.vel.x*e,r.pos.y+=r.vel.y*e,r.pos.z+=r.vel.z*e,r.bank+=(.9-r.bank)*Math.min(1,e*2),r.timer>G.retreatTime&&(r.status=`gone`))}}}checkGatePass(e){let t=this.player,n=Math.sin(e.yaw),r=Math.cos(e.yaw),i=(t.prevPos.x-e.pos.x)*n+(t.prevPos.z-e.pos.z)*r,a=(t.pos.x-e.pos.x)*n+(t.pos.z-e.pos.z)*r;if(i===a||i*a>0)return;let o=i/(i-a),s=t.prevPos.x+(t.pos.x-t.prevPos.x)*o-e.pos.x,c=t.prevPos.y+(t.pos.y-t.prevPos.y)*o-e.pos.y,l=t.prevPos.z+(t.pos.z-t.prevPos.z)*o-e.pos.z;if(!(s*s+c*c+l*l>e.radius*e.radius)){e.status=`passed`,e.timer=0,this.stats.gates++,this.gatesPassedInStage++,this.events.push(`gatePassed`,e.pos.x,e.pos.y,e.pos.z,e.index);for(let e=0;e<this.targetCount;e++){let t=this.targets[e];if(t?.kind===`gate`&&t.status===`pending`){t.status=`next`,t.timer=0;break}}}}rivalFire(e,t,n,r){let i=this.player;if(e.fireTimer-=t,e.fireTimer>0||(e.fireTimer=n+e.index%3*.4,Se(e.pos,i.pos)>r*r))return;this.stats.rivalShots++;let a=this.rivalPulses[this.nextRivalPulse];if(this.nextRivalPulse=(this.nextRivalPulse+1)%32,!a)return;let o=Math.sqrt(Se(e.pos,i.pos))/G.rivalPulseSpeed,s=5+4*Math.sin(this.time*1.7+e.index),c=i.pos.x+i.vel.x*o*.6+s,l=i.pos.y+i.vel.y*o*.6+Math.cos(this.time*2.3)*3,u=i.pos.z+i.vel.z*o*.6-s*.5,d=c-e.pos.x,f=l-e.pos.y,p=u-e.pos.z,m=1/Math.max(.001,Math.sqrt(d*d+f*f+p*p));d*=m,f*=m,p*=m,a.active=!0,xe(a.pos,e.pos),xe(a.prev,e.pos),a.vel.x=d*G.rivalPulseSpeed,a.vel.y=f*G.rivalPulseSpeed,a.vel.z=p*G.rivalPulseSpeed,a.life=G.rivalPulseLife,this.events.push(`rivalFire`,e.pos.x,e.pos.y,e.pos.z,e.index)}isShootable(e){return e.status===`alive`&&e.kind!==`gate`}updateLock(){let e=this.player,t=Math.cos(e.pitch),n=Math.sin(e.yaw)*t,r=Math.sin(e.pitch),i=Math.cos(e.yaw)*t,a=Math.cos(G.assistCone),o=-1,s=a;for(let t=0;t<this.targetCount;t++){let a=this.targets[t];if(!a||!this.isShootable(a))continue;let c=a.pos.x-e.pos.x,l=a.pos.y-e.pos.y,u=a.pos.z-e.pos.z,d=c*c+l*l+u*u;if(d>G.assistRange*G.assistRange||d<1)continue;let f=(c*n+l*r+u*i)/Math.sqrt(d);f>s&&(s=f,o=t)}this.lockIndex=o}stepFiring(e,t){this.fireCooldown=Math.max(-.016666666666666666,this.fireCooldown-e),this.heat=Math.max(0,this.heat-G.heatCool*e*(t?.3:1)),this.overheated&&this.heat<=G.overheatRecover&&(this.overheated=!1),!t||this.overheated||this.fireCooldown>0||(this.fireCooldown+=1/G.fireRate,this.spawnPlayerPulse(),this.stats.shots++,this.heat+=G.heatPerShot,this.heat>=1&&(this.heat=1,this.overheated=!0,this.events.push(`overheat`,this.player.pos.x,this.player.pos.y,this.player.pos.z)))}spawnPlayerPulse(){let e=this.player,t=this.pulses[this.nextPulse];if(this.nextPulse=(this.nextPulse+1)%64,!t)return;let n=Math.cos(e.pitch),r=Math.sin(e.yaw)*n,i=Math.sin(e.pitch),a=Math.cos(e.yaw)*n,o=-Math.cos(e.yaw),s=Math.sin(e.yaw);this.muzzleSide=-this.muzzleSide;let c=this.muzzleSide*2.3,l=e.pos.x+r*3+o*c,u=e.pos.y+i*3-.2,d=e.pos.z+a*3+s*c,f=r,p=i,m=a,h=G.pulseSpeed+e.speed,g=this.lockIndex>=0?this.targets[this.lockIndex]:void 0;if(g){let e=g.pos.x-l,t=g.pos.y-u,n=g.pos.z-d,r=Math.sqrt(e*e+t*t+n*n)/h;f=e+g.vel.x*r,p=t+g.vel.y*r,m=n+g.vel.z*r;let i=1/Math.max(.001,Math.sqrt(f*f+p*p+m*m));f*=i,p*=i,m*=i}t.active=!0,t.pos.x=l,t.pos.y=u,t.pos.z=d,xe(t.prev,t.pos),t.vel.x=f*h,t.vel.y=p*h,t.vel.z=m*h,t.life=G.pulseLife,this.events.push(`fire`,l,u,d,this.muzzleSide)}stepPulses(e,t){let n=this.mission.front;for(let r of this.pulses)if(r.active){if(xe(r.prev,r.pos),r.pos.x+=r.vel.x*e,r.pos.y+=r.vel.y*e,r.pos.z+=r.vel.z*e,r.life-=e,r.life<=0)r.active=!1;else if(r.pos.y<qe(n,r.pos.x,r.pos.z))r.active=!1;else if(t)for(let e=0;e<this.targetCount;e++){let t=this.targets[e];if(!t||!this.isShootable(t))continue;let n=t.radius+G.pulseHitPad;if(!(_n(r.prev,r.pos,t.pos)>n*n)){r.active=!1,this.hitTarget(t);break}}}let r=this.player;for(let t of this.rivalPulses){if(!t.active)continue;if(xe(t.prev,t.pos),t.pos.x+=t.vel.x*e,t.pos.y+=t.vel.y*e,t.pos.z+=t.vel.z*e,t.life-=e,t.life<=0){t.active=!1;continue}if(this.phase!==`playing`)continue;let n=G.playerHitRadius;if(_n(t.prev,t.pos,r.pos)>n*n)continue;if(t.active=!1,r.dodgeTimer>0){this.events.push(`dodged`,r.pos.x,r.pos.y,r.pos.z),this.onboardingDone.dodge=!0;continue}let i=nt(r,G.rivalDamage);i>0&&this.events.push(`playerHit`,t.pos.x,t.pos.y,t.pos.z,i)}}hitTarget(e){if(--e.hp,e.hitFlash=0,this.stats.hits++,this.onboardingDone.fire=!0,this.events.push(`targetHit`,e.pos.x,e.pos.y,e.pos.z,e.index),!(e.hp>0)){if(e.timer=0,e.kind===`kite`){e.status=`retreating`,this.stats.kites++;let t=this.player,n=e.pos.x-t.pos.x,r=e.pos.z-t.pos.z,i=1/Math.max(.001,Math.hypot(n,r));n*=i,r*=i,e.vel.x=n*34,e.vel.y=16,e.vel.z=r*34,e.yaw=Ae(0,0,n,r),this.events.push(`kiteTagged`,e.pos.x,e.pos.y,e.pos.z,e.index)}else e.status=`popped`,this.stats.balloons++,this.events.push(`targetPopped`,e.pos.x,e.pos.y,e.pos.z,e.index)}}markPrompt(e){if(!this.onboardingDone[e]){this.onboardingDone[e]=!0;for(let t of this.stage.onboarding)t.id===e&&(this.promptFlashText=t.text,this.promptFlashTimer=1.4)}}trackOnboarding(e){let t=this.player;this.promptFlashTimer=Math.max(0,this.promptFlashTimer-e),this.bankHeld=Math.abs(t.bank)>.35?this.bankHeld+e:0,this.pitchHeld=Math.abs(this.flightInput.pitch)>.5?this.pitchHeld+e:0,t.boosting&&(this.boostUsed+=e),t.braking&&(this.brakeUsed+=e),this.bankHeld>.4&&this.markPrompt(`bank`),this.pitchHeld>.35&&this.markPrompt(`pitch`),this.boostUsed>.25&&this.brakeUsed>.25&&this.markPrompt(`boostBrake`),t.barrelRollStarted&&this.markPrompt(`roll`),this.onboardingDone.fire&&this.markPrompt(`fire`),(this.onboardingDone.dodge||this.stage.kind===`intercept`&&this.stageTime>8)&&this.markPrompt(`dodge`)}currentPrompt(){for(let e of this.stage.onboarding)if(!this.onboardingDone[e.id])return e.afterGate>this.gatesPassedInStage?``:e.text;return``}updateHud(){let e=this.hud,t=this.player;e.phase=this.phase,e.speedKmh=t.speed*3.6,e.altitude=t.pos.y,e.agl=t.agl,e.boost=t.boostEnergy,e.boostLocked=t.boostLocked,e.boosting=t.boosting,e.hull=t.hull,e.heat=this.heat,e.overheated=this.overheated,e.rollReady=1-t.rollCooldown/H.barrelRollCooldown,e.dodgeActive=t.dodgeTimer>0,e.elapsed=this.elapsed,e.stageTimeLeft=this.stage.timeLimit>0?Math.max(0,this.stage.timeLimit-this.stageTime):0,e.timerUrgent=this.stage.timeLimit>0&&e.stageTimeLeft<20;let n=0,r=-1,i=1/0;for(let e=0;e<this.targetCount;e++){let a=this.targets[e];if(a){if(a.status===`passed`||a.status===`popped`||a.status===`retreating`||a.status===`gone`)n++;else if(a.status===`next`)r=e,i=-1;else if(a.status===`alive`&&i>=0){let n=Se(a.pos,t.pos);n<i&&(i=n,r=e)}}}e.objectiveDone=n,e.objectiveTotal=this.targetCount;let a=r>=0?this.targets[r]:void 0;e.hasObjective=a!==void 0&&this.phase===`playing`,a&&xe(e.objectivePos,a.pos);let o=this.lockIndex>=0?this.targets[this.lockIndex]:void 0;e.lockActive=o!==void 0&&this.isShootable(o)&&this.phase===`playing`,o&&xe(e.lockPos,o.pos);let s=`none`;this.phase===`playing`&&(t.warnLowAltitude?s=`pullUp`:t.warnBoundary?s=`boundary`:t.warnCeiling?s=`ceiling`:t.hull>0&&t.hull<30&&(s=`hull`)),e.warning=s,this.promptFlashTimer>0?(e.promptText=this.promptFlashText,e.promptDone=!0):(e.promptText=this.phase===`playing`&&!this.benchmark.active?this.currentPrompt():``,e.promptDone=!1)}},bn=Qe(),xn=[0,35,80,140,220,320];function Sn(e){let t=e.controls,n=e.hud,r=e.player;if(t.boost=!1,t.barrelRoll=!1,!n.hasObjective){t.pitch=0,t.roll=0,t.fire=!1,t.brake=!1;return}let i=n.objectivePos,a=e.mission.front,o=Math.sin(r.yaw),s=Math.cos(r.yaw),c=Math.hypot(i.x-r.pos.x,i.z-r.pos.z),l=-1/0;for(let e of xn){if(e>c+60)break;l=Math.max(l,qe(a,r.pos.x+o*e,r.pos.z+s*e)+38)}let u=Math.max(i.y,l);at(r,i.x,u,i.z,bn);let d=r.pos.y<l?Math.max(bn.pitch,.9):bn.pitch;t.pitch=e.settings.invertPitch?-d:d,t.roll=bn.roll,t.fire=e.lockIndex>=0,t.brake=e.stage.kind!==`gates`&&n.lockActive&&c<220}function Cn(e){let t=e.extensions;return t.has(`EXT_color_buffer_float`)||t.has(`EXT_color_buffer_half_float`)}var wn=240,Tn=3e4,En=class{ring=new Float32Array(wn);ringIndex=0;ringCount=0;scratch=new Float32Array(Tn);frameRec=new Float32Array(Tn);cpuRec=new Float32Array(Tn);recCount=0;recording=!1;callsSum=0;callsMax=0;trisSum=0;trisMax=0;startedAt=0;stoppedAt=0;stutterFrames=[];recElapsed=0;push(e,t,n,r){this.ring[this.ringIndex]=e,this.ringIndex=(this.ringIndex+1)%wn,this.ringCount<wn&&this.ringCount++,!this.recording||this.recCount>=Tn||(this.recElapsed+=e,e>33.3&&this.stutterFrames.length<16&&this.stutterFrames.push({frame:this.recCount,ms:Math.round(e*10)/10,atMs:Math.round(this.recElapsed)}),this.frameRec[this.recCount]=e,this.cpuRec[this.recCount]=t,this.recCount++,this.callsSum+=n,this.trisSum+=r,n>this.callsMax&&(this.callsMax=n),r>this.trisMax&&(this.trisMax=r))}startRecording(e){this.recording=!0,this.recCount=0,this.callsSum=0,this.callsMax=0,this.trisSum=0,this.trisMax=0,this.recElapsed=0,this.stutterFrames.length=0,this.startedAt=e}resetRolling(){this.ringIndex=0,this.ringCount=0}stopRecording(e){this.recording=!1,this.stoppedAt=e}percentileOf(e,t,n){if(t===0)return 0;for(let n=0;n<t;n++)this.scratch[n]=e[n]??0;let r=this.scratch.subarray(0,t);return r.sort(),r[Math.min(t-1,Math.max(0,Math.ceil(n/100*t)-1))]??0}rollingPercentile(e){return this.percentileOf(this.ring,this.ringCount,e)}rollingAverage(){let e=0;for(let t=0;t<this.ringCount;t++)e+=this.ring[t]??0;return this.ringCount>0?e/this.ringCount:0}summary(){let e=this.recCount,t=0,n=0,r=0,i=0;for(let a=0;a<e;a++){let e=this.frameRec[a]??0;t+=e,e>n&&(n=e),e>33.3&&r++,e>50&&i++}let a=e>0?t/e:0,o=e=>Math.round(e*100)/100;return{frames:e,avgFrameMs:o(a),p50FrameMs:o(this.percentileOf(this.frameRec,e,50)),p95FrameMs:o(this.percentileOf(this.frameRec,e,95)),p99FrameMs:o(this.percentileOf(this.frameRec,e,99)),maxFrameMs:o(n),avgFps:a>0?o(1e3/a):0,stuttersOver33ms:r,stuttersOver50ms:i,cpuP50Ms:o(this.percentileOf(this.cpuRec,e,50)),cpuP95Ms:o(this.percentileOf(this.cpuRec,e,95)),drawCalls:this.callsMax,drawCallsAvg:e>0?o(this.callsSum/e):0,triangles:this.trisMax,trianglesAvg:e>0?Math.round(this.trisSum/e):0}}},Dn=class{renderer;profiler=new En;webglRenderer;webglVendor;floatTargets;preset;quality;config;qualityStepDowns=0;width=1;height=1;dpr=1;onQualityChange=null;overBudgetSeconds=0;autoTimer=0;hints;constructor(e,t){this.renderer=new le({canvas:e,antialias:!1,depth:!1,powerPreference:`high-performance`,stencil:!1,alpha:!1}),this.renderer.toneMapping=0,this.renderer.outputColorSpace=ie,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.renderer.setClearColor(0x9a8a78,1);let n=this.renderer.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`);if(this.webglRenderer=String(r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)),this.webglVendor=String(r?n.getParameter(r.UNMASKED_VENDOR_WEBGL):n.getParameter(n.VENDOR)),this.floatTargets=Cn(this.renderer),!this.floatTargets){let e=this.renderer.extensions,t=e.get.bind(e);e.get=e=>e===`EXT_color_buffer_float`?null:t(e)}this.preset=t,this.hints={renderer:this.webglRenderer,coarsePointer:window.matchMedia(`(pointer: coarse)`).matches,smallScreen:Math.min(window.innerWidth,window.innerHeight)<=820&&window.innerWidth<=820},this.quality=$t(t,this.hints),this.config=Zt[this.quality],this.resize()}resize(){this.width=Math.max(1,window.innerWidth),this.height=Math.max(1,window.innerHeight),this.dpr=Math.min(window.devicePixelRatio||1,this.config.maxDpr),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.width,this.height,!1)}setPreset(e){this.preset=e;let t=tn(e,this.hints);return t.resetAutoWindow&&(this.profiler.resetRolling(),this.overBudgetSeconds=0,this.autoTimer=0),this.applyQuality(t.quality)}applyQuality(e){return e!==this.quality&&(this.quality=e,this.config=Zt[e],this.overBudgetSeconds=0,this.resize(),this.onQualityChange?.(e),!0)}tickAutoQuality(e){if(this.preset!==`auto`||(this.autoTimer+=e,this.autoTimer<1))return;this.autoTimer=0;let t=this.profiler.rollingPercentile(95);if(this.overBudgetSeconds=t>28?this.overBudgetSeconds+1:0,this.overBudgetSeconds>=3){let e=en(this.quality);e&&(this.qualityStepDowns++,this.applyQuality(e)),this.overBudgetSeconds=0}}publish(e){window.__WINDWARD_PERF__=e}dispose(){this.onQualityChange=null,this.renderer.setAnimationLoop(null),this.renderer.dispose(),this.renderer.forceContextLoss()}};function On(){return{uSunDir:{value:new j(.52,.24,.82).normalize()},uSunColor:{value:new j(2.35,1.62,.98)},uZenithColor:{value:new j(.13,.25,.52)},uHorizonColor:{value:new j(.86,.66,.48)},uHorizonGlow:{value:new j(.95,.52,.22)},uFogColor:{value:new j(.62,.56,.5)},uFogSunColor:{value:new j(1.32,.88,.5)},uFogDensity:{value:58e-5},uFogHeightFalloff:{value:.0021},uSkyAmbient:{value:new j(.36,.43,.58)},uGroundBounce:{value:new j(.3,.24,.14)},uTime:{value:0},uWind:{value:new e(3.2,1.4)},uCloudLit:{value:new j(1.62,1.24,.92)},uCloudShade:{value:new j(.36,.34,.46)},uStorm:{value:0},uCloudNoise:{value:null},uCloudLayer:{value:new L(380,980,.45,1)},uCloudShape:{value:new L(5200,.35,.75,1700)},uCloudDeck:{value:new L(900,1300,0,0)},uCloudRing:{value:new L(3e3,1e3,0,0)},uCloudOffset:{value:new e(0,0)},uCloudAnchors:{value:Array.from({length:4},()=>new L(0,0,0,0))}}}var kn=`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uZenithColor;
uniform vec3 uHorizonColor;
uniform vec3 uHorizonGlow;
uniform vec3 uFogColor;
uniform vec3 uFogSunColor;
uniform float uFogDensity;
uniform float uFogHeightFalloff;
uniform vec3 uSkyAmbient;
uniform vec3 uGroundBounce;
uniform float uTime;
uniform vec2 uWind;
uniform vec3 uCloudLit;
uniform vec3 uCloudShade;
uniform float uStorm;

vec3 fogColorFor(vec3 dir) {
  float s = max(dot(dir, uSunDir), 0.0);
  return mix(uFogColor, uFogSunColor, pow(s, 5.0));
}

// Height-attenuated exponential fog with warm sun-ward in-scattering.
vec3 applyAtmosphere(vec3 col, vec3 worldPos) {
  vec3 d = worldPos - cameraPosition;
  float dist = length(d);
  vec3 v = d / max(dist, 1e-3);
  float meanH = max(0.5 * (cameraPosition.y + worldPos.y), 0.0);
  float hf = 0.3 + 0.7 * exp(-meanH * uFogHeightFalloff);
  float fogAmt = 1.0 - exp(-dist * uFogDensity * hf);
  return mix(col, fogColorFor(v), fogAmt);
}

// Stylised Rayleigh / Mie sky radiance for a view direction (shared by sky dome & water).
vec3 skyRadiance(vec3 dir, bool withSun) {
  float mu = dot(dir, uSunDir);
  float y = dir.y;
  float hy = max(y, 0.0);
  float t = pow(1.0 - hy, 3.2);
  vec3 sky = mix(uZenithColor, uHorizonColor, t);
  // Rayleigh phase brightening around the sun / anti-sun axis
  sky *= 0.86 + 0.2 * (1.0 + mu * mu);
  // Mie forward scattering halo (Henyey-Greenstein, g = 0.78)
  float g = 0.78;
  float mie = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5) * 0.0796;
  sky += uSunColor * mie * 0.085 * (0.35 + 0.65 * t);
  // Warm golden horizon scattering band, strongest toward the sun
  float band = exp(-abs(y - 0.015) * 11.0);
  sky += uHorizonGlow * band * (0.18 + 0.62 * pow(max(mu, 0.0), 2.5));
  if (withSun) {
    float corona = pow(max(mu, 0.0), 260.0) * 1.6 + pow(max(mu, 0.0), 32.0) * 0.22;
    sky += uSunColor * corona;
    float disc = smoothstep(0.99955, 0.99975, mu);
    sky += uSunColor * disc * 14.0 * (1.0 - uStorm);
  }
  // Below the horizon dissolve into the exact fog colour so distant terrain meets the sky
  vec3 fogC = fogColorFor(dir);
  sky = mix(sky, fogC, 1.0 - smoothstep(-0.015, 0.09, y));
  return sky;
}
`,An=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm3(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    s += a * vnoise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3;
    a *= 0.5;
  }
  return s / 0.875;
}
`,jn=`
uniform sampler3D uCloudNoise;
uniform vec4 uCloudLayer;
uniform vec4 uCloudShape;
uniform vec4 uCloudDeck;
uniform vec4 uCloudRing;
uniform vec2 uCloudOffset;
uniform vec4 uCloudAnchors[4];

float cloudRemap(float v, float a, float b, float c, float d) {
  return c + (v - a) / max(b - a, 1e-4) * (d - c);
}

// Local coverage before the noise threshold: layer coverage + authored banks + storm ring,
// carved open by the storm eye.
float cloudCoverValue(vec2 xz, float base) {
  float c = base;
  for (int i = 0; i < 4; i++) {
    vec4 a = uCloudAnchors[i];
    if (a.z > 0.0) c += a.w * (1.0 - smoothstep(a.z * 0.25, a.z, length(xz - a.xy)));
  }
  float r = length(xz);
  c += uCloudRing.z * smoothstep(uCloudRing.x - uCloudRing.y, uCloudRing.x, r);
  if (uCloudRing.w >= 1.0) c *= smoothstep(uCloudRing.w * 0.72, uCloudRing.w, r);
  return clamp(c, 0.0, 1.0);
}

// Cumulus-layer coverage in [0, 1] at a world xz.
float cloudCoverage(vec2 xz) {
  vec2 uv = (xz + uCloudOffset) / uCloudShape.x;
  float a = textureLod(uCloudNoise, vec3(uv, 0.23), 0.0).r;
  float b = textureLod(uCloudNoise, vec3(uv * 0.37 + 0.31, 0.67), 0.0).r;
  float n = a * 0.62 + b * 0.38;
  float c = cloudCoverValue(xz, uCloudLayer.z);
  return clamp(cloudRemap(n, 1.0 - c, 1.0, 0.0, 1.0), 0.0, 1.0) * smoothstep(0.0, 0.08, c);
}

// Overcast deck coverage in [0, 1].
float deckCoverage(vec2 xz) {
  if (uCloudDeck.z <= 0.001) return 0.0;
  vec2 uv = (xz + uCloudOffset * 1.4) / (uCloudShape.x * 0.8);
  float n = textureLod(uCloudNoise, vec3(uv, 0.81), 0.0).r;
  float c = uCloudDeck.z;
  if (uCloudRing.w >= 1.0) c *= smoothstep(uCloudRing.w * 0.7, uCloudRing.w * 1.05, length(xz));
  return clamp(cloudRemap(n, 1.0 - c, 1.0, 0.0, 1.0), 0.0, 1.0);
}

// Fraction of direct sun blocked by clouds above a world point (0 = clear, 1 = full shade).
float cloudShadow(vec3 wp) {
  float sy = max(uSunDir.y, 0.08);
  float mid = mix(uCloudLayer.x, uCloudLayer.y, 0.3);
  float below = 1.0 - smoothstep(uCloudLayer.x, mix(uCloudLayer.x, uCloudLayer.y, 0.6), wp.y);
  vec2 xz = wp.xz + uSunDir.xz * (max(mid - wp.y, 0.0) / sy);
  float sh = smoothstep(0.02, 0.4, cloudCoverage(xz)) * clamp(uCloudLayer.w, 0.0, 1.0) * below;
  if (uCloudDeck.z > 0.001) {
    float dm = mix(uCloudDeck.x, uCloudDeck.y, 0.4);
    vec2 dxz = wp.xz + uSunDir.xz * (max(dm - wp.y, 0.0) / sy);
    float dsh = smoothstep(0.0, 0.5, deckCoverage(dxz)) * clamp(uCloudDeck.w * 1.6, 0.0, 1.0) * step(wp.y, uCloudDeck.x);
    sh = max(sh, dsh);
  }
  return sh;
}
`,Mn=`windward-atmo-v3`;function Nn(e,t){return e.fog=!1,e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAtmoWorld;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
        vec4 atmoWp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          atmoWp = instanceMatrix * atmoWp;
        #endif
        vAtmoWorld = (modelMatrix * atmoWp).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vAtmoWorld;\n${kn}`).replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb = applyAtmosphere(gl_FragColor.rgb, vAtmoWorld);
#include <tonemapping_fragment>`)},e.customProgramCacheKey=()=>Mn,e}var Pn={wing:[.5,5.2,2.35,1.15],wingQz:[.32,-.12],tail:[.2,1.85,1.15,-4.05],fin:[.35,1.55,1.3,-4.1],body:[3.55,2.05,-4.9,.15],fus:[.72,-1.2,.12],marks:[3.95,3.55,-1.4,2.3]},Fn={wing:[.42,4,1.9,.8],wingQz:[.55,-.35],tail:[.15,1.45,.95,-3.35],fin:[.3,1.35,1.15,-3.4],body:[3,1.7,-4.1,-.1],fus:[.6,-1,.1],marks:[3,2.7,-1.3,1.9]};function In(e,t){let[,,n,r]=e.wing;return Math.max((n+(r-n)*t)*Math.sqrt(Math.max(0,1-t**5)),.06)}function Ln(e,t){return e.wingQz[0]+e.wingQz[1]*t}function Rn(e,t){return e.tail[2]*(.26+.74*Math.sqrt(Math.max(0,1-t*t)))}function zn(e,t){return e.fin[2]*(.23+.77*Math.sqrt(Math.max(0,1-t*t)))}function Bn(e,t){return e.fin[3]-.25*t}var Vn=`
uniform vec4 uWing;   // root, span, chordRoot, chordTip
uniform vec2 uWingQ;  // qz0, qz slope
uniform vec4 uTail;   // root, span, chord0, qz
uniform vec4 uFin;    // root, span, chord0, qz0
uniform vec4 uBody;   // noseZ, cowlZ, tailZ, cockpitZ
uniform vec3 uFus;    // maxHalfW, zTaper, tailHalfW
uniform vec4 uMarks;  // roundel |x| top, roundel |x| under, fuselage roundel z, gun |x|
float wingChord(float s) { return max(mix(uWing.z, uWing.w, s) * sqrt(max(0.0, 1.0 - pow(clamp(s, 0.0, 1.0), 5.0))), 0.06); }
float wingQz(float s) { return uWingQ.x + uWingQ.y * s; }
float tailChord(float s) { return uTail.z * (0.26 + 0.74 * sqrt(max(0.0, 1.0 - s * s))); }
float finChord(float s) { return uFin.z * (0.23 + 0.77 * sqrt(max(0.0, 1.0 - s * s))); }
float finQz(float s) { return uFin.w - 0.25 * s; }
float fusHalfW(float z) { return mix(uFus.z, uFus.x, smoothstep(uBody.z, uFus.y, z)); }
`;function Hn(t){return{uWing:{value:new L(...t.wing)},uWingQ:{value:new e(...t.wingQz)},uTail:{value:new L(...t.tail)},uFin:{value:new L(...t.fin)},uBody:{value:new L(...t.body)},uFus:{value:new j(...t.fus)},uMarks:{value:new L(...t.marks)}}}var Un={halfSpan:6,z0:-5.5,zLen:10,y0:-1,yLen:3,size:1024},Wn={flat:0,atlas:1,detail:2,glow:3,strobe:4},Gn=new P(1,1,1),Kn=1.5/Un.size,qn=(e,t)=>Math.min(1-t,Math.max(t,e));function Jn(e,t,n){let r=qn(Math.abs(e.x)/Un.halfSpan,Kn*2)*.5+(t?0:.5),i=.5+qn((e.z-Un.z0)/Un.zLen,Kn*2)*.5;n.push(r,i)}function Yn(e,t){let n=qn((e.z-Un.z0)/Un.zLen,Kn),r=.25+qn((e.y-Un.y0)/Un.yLen,Kn*4)*.25;t.push(n,r)}var Xn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Zn(e){let t=[],n=new j,r=new j,i=new j,a=new j,o=new j,s=new j;for(let c of e){let e=c.geo.index?c.geo.toNonIndexed():c.geo.clone();for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);e.hasAttribute(`normal`)||e.computeVertexNormals();let l=e.getAttribute(`position`),u=e.getAttribute(`normal`),d=l.count,f=new Float32Array(d*3),p=[],m=new Float32Array(d*4),h=c.mode??`atlas`,g=c.map??`blend`,_=c.rough??.6,v=c.metal??0,y=c.color??Gn;for(let e=0;e<d;e+=3){i.fromBufferAttribute(l,e),a.fromBufferAttribute(l,e+1),o.fromBufferAttribute(l,e+2),s.subVectors(a,i).cross(o.sub(i)).normalize();let t=s.y>=0;for(let i=0;i<3;i++){let a=e+i;n.fromBufferAttribute(l,a),r.fromBufferAttribute(u,a);let o=typeof y==`function`?y(n,r):y;f[a*3]=o.r,f[a*3+1]=o.g,f[a*3+2]=o.b;let s=0;if(typeof g==`function`){let[e,t]=g(n,r);p.push(e,qn(t,Kn*4)*.25,e,qn(t,Kn*4)*.25)}else if(Jn(n,t,p),Yn(n,p),g===`plan`)s=1;else if(g===`blend`){let e=Math.abs(r.y);s=Xn(.32,.72,e/(e+Math.abs(r.x)+1e-4))}m[a*4]=h===`strobe`?c.phase??0:_,m[a*4+1]=v,m[a*4+2]=s,m[a*4+3]=Wn[h]}if(typeof g==`function`){let e=p.length-12,t=p[e]??0;for(let n=1;n<3;n++){let r=Math.round(t-(p[e+n*4]??0));p[e+n*4]=(p[e+n*4]??0)+r,p[e+n*4+2]=(p[e+n*4+2]??0)+r}}}e.setAttribute(`color`,new O(f,3)),e.setAttribute(`aUv`,new D(p,4)),e.setAttribute(`aSurf`,new O(m,4)),t.push(e),c.geo.dispose()}let c=fe(t,!1);return t.forEach(e=>{e.dispose()}),c.computeBoundingSphere(),c}var Qn=`
attribute vec4 aUv;
attribute vec4 aSurf;
varying vec4 vAfUv;
varying vec4 vAfSurf;
`,$n=`
uniform sampler2D tAfAlb;
uniform sampler2D tAfNrm;
uniform sampler2D tAfRM;
varying vec4 vAfUv;
varying vec4 vAfSurf;
// Band rows (v < 0.25) tile along u; derivatives come from the unwrapped coordinate so the
// wrap never pops a mip level.
vec4 afTex(sampler2D t, vec2 uv, vec2 dx, vec2 dy) {
  vec2 st = uv.y < 0.25 ? vec2(fract(uv.x), uv.y) : uv;
  return textureGrad(t, st, dx, dy);
}
// Cotangent-frame normal perturbation (no tangents needed; handles the mirrored |x| planform).
vec3 afPerturb(vec3 N, vec3 dp1, vec3 dp2, vec2 duv1, vec2 duv2, vec2 nxy, float strength) {
  vec3 dp2perp = cross(dp2, N);
  vec3 dp1perp = cross(N, dp1);
  vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
  vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;
  float invmax = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20));
  vec2 xy = nxy * strength;
  return normalize(T * invmax * xy.x + B * invmax * xy.y + N * sqrt(max(1.0 - dot(xy, xy), 0.05)));
}
`,er=`
float afMode = floor(vAfSurf.w + 0.5);
float afW = vAfSurf.z;
vec2 afDxA = dFdx(vAfUv.xy);
vec2 afDyA = dFdy(vAfUv.xy);
vec2 afDxB = dFdx(vAfUv.zw);
vec2 afDyB = dFdy(vAfUv.zw);
vec3 afDp1 = dFdx(-vViewPosition);
vec3 afDp2 = dFdy(-vViewPosition);
vec4 afAlb = vec4(1.0);
vec4 afNrm = vec4(0.5, 0.5, 0.0, 0.0);
vec4 afRM = vec4(vAfSurf.x, vAfSurf.y, 0.0, 1.0);
vec4 afNrmB = afNrm;
if (afMode > 0.5 && afMode < 2.5) {
  vec4 albA = afTex(tAfAlb, vAfUv.xy, afDxA, afDyA);
  vec4 nA = afTex(tAfNrm, vAfUv.xy, afDxA, afDyA);
  vec4 rmA = afTex(tAfRM, vAfUv.xy, afDxA, afDyA);
  if (afW < 0.999) {
    vec4 albB = afTex(tAfAlb, vAfUv.zw, afDxB, afDyB);
    vec4 nB = afTex(tAfNrm, vAfUv.zw, afDxB, afDyB);
    vec4 rmB = afTex(tAfRM, vAfUv.zw, afDxB, afDyB);
    albA = mix(albB, albA, afW);
    rmA = mix(rmB, rmA, afW);
    afNrmB = nB;
  }
  afAlb = albA;
  afNrm = nA;
  afRM = rmA;
}
float afWear = afRM.b;
float afAO = afAlb.a;
if (afMode > 0.5 && afMode < 1.5) {
  diffuseColor.rgb = pow(afAlb.rgb, vec3(2.2));
} else if (afMode > 1.5 && afMode < 2.5) {
  // Own colour, atlas relief: seams / grime darken, chips handled after the vertex colour.
  diffuseColor.rgb = vec3(mix(0.74, 1.0, afAO));
}
float afRough = vAfSurf.x;
float afMetal = vAfSurf.y;
if (afMode > 0.5 && afMode < 1.5) {
  afRough = afRM.r;
  afMetal = afRM.g;
} else if (afMode > 1.5 && afMode < 2.5) {
  afRough = clamp(vAfSurf.x + (afRM.r - 0.6) * 0.45 - afWear * 0.25, 0.08, 1.0);
  afMetal = mix(vAfSurf.y, 0.9, afWear);
}
`,tr=`
#include <color_fragment>
if (afMode > 1.5 && afMode < 2.5) {
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.5, 0.52), afWear * 0.75);
} else if (afMode > 2.5) {
  diffuseColor.rgb = vec3(0.025);
}
`,nr=`
if (afMode > 0.5 && afMode < 2.5) {
  vec3 nA = afPerturb(normal, afDp1, afDp2, afDxA, afDyA, afNrm.xy * 2.0 - 1.0, 1.0);
  if (afW < 0.999) {
    vec3 nB = afPerturb(normal, afDp1, afDp2, afDxB, afDyB, afNrmB.xy * 2.0 - 1.0, 1.0);
    normal = normalize(mix(nB, nA, afW));
  } else {
    normal = nA;
  }
}
`,rr=`
if (afMode > 2.5) {
  float afPulse = afMode > 3.5 ? 0.12 + 0.88 * pow(0.5 + 0.5 * sin(uTime * 5.5 + vAfSurf.x), 10.0) : 1.0;
  totalEmissiveRadiance = vColor.rgb * afPulse;
}
`,ir=`
reflectedLight.indirectDiffuse *= afAO;
reflectedLight.indirectSpecular *= mix(1.0, afAO, 0.7);
#include <aomap_fragment>
`;function ar(e,t,n){let r=Nn(new o({vertexColors:!0,roughness:1,metalness:1}),t);r.name=n;let i=r.onBeforeCompile.bind(r);return r.onBeforeCompile=(t,n)=>{i(t,n),t.uniforms.tAfAlb={value:e.albedo},t.uniforms.tAfNrm={value:e.normal},t.uniforms.tAfRM={value:e.rm},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${Qn}`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vAfUv = aUv;
vAfSurf = aSurf;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n${$n}`).replace(`#include <map_fragment>`,er).replace(`#include <color_fragment>`,tr).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = afRough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = afMetal;`).replace(`#include <normal_fragment_maps>`,nr).replace(`#include <emissivemap_fragment>`,rr).replace(`#include <aomap_fragment>`,ir)},r.customProgramCacheKey=()=>`airframe-pbr-v1`,r}var or={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100,blendSrcAlpha:200,blendDstAlpha:201};function K(e){return new P().setHex(e)}function sr(e){let t=[],n=new j,r=new j;for(let i of e){let e=i.geo.index?i.geo.toNonIndexed():i.geo.clone();for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);e.hasAttribute(`normal`)||e.computeVertexNormals();let a=e.getAttribute(`position`),o=e.getAttribute(`normal`),s=new Float32Array(a.count*3);for(let e=0;e<a.count;e++){let t=typeof i.color==`function`?i.color(n.fromBufferAttribute(a,e),r.fromBufferAttribute(o,e)):i.color;s[e*3]=t.r,s[e*3+1]=t.g,s[e*3+2]=t.b}e.setAttribute(`color`,new O(s,3)),t.push(e),i.geo.dispose()}let i=fe(t,!1);return t.forEach(e=>{e.dispose()}),i.computeBoundingSphere(),i}function cr(e){let t=e.index;if(t){for(let e=0;e<t.count;e+=3){let n=t.getX(e+1);t.setX(e+1,t.getX(e+2)),t.setX(e+2,n)}t.needsUpdate=!0}}function lr(e){let t=e.getAttribute(`position`),n=e.index;if(!n)return 1;let r=new j,i=new j,a=new j,o=0;for(let e=0;e<n.count;e+=3)r.fromBufferAttribute(t,n.getX(e)),i.fromBufferAttribute(t,n.getX(e+1)),a.fromBufferAttribute(t,n.getX(e+2)),o+=r.dot(i.clone().cross(a));return o}function ur(e,t=!0){let n=e[0]?.length??0,r=[];for(let t of e)for(let e of t)r.push(e.x,e.y,e.z);let i=[];for(let t=0;t<e.length-1;t++)for(let e=0;e<n;e++){let r=t*n+e,a=t*n+(e+1)%n,o=r+n,s=a+n;i.push(r,a,s,r,s,o)}let a=(t,a)=>{let o=e[t];if(!o)return;let s=new j;for(let e of o)s.add(e);s.divideScalar(o.length);let c=r.length/3;r.push(s.x,s.y,s.z);let l=t*n;for(let e=0;e<n;e++){let t=l+e,r=l+(e+1)%n;a?i.push(r,t,c):i.push(t,r,c)}};a(0,!0),t&&a(e.length-1,!1);let o=new I;return o.setAttribute(`position`,new D(r,3)),o.setIndex(i),lr(o)<0&&cr(o),o.computeVertexNormals(),o}function dr(e){let t=[[0,0],[.06,.55],[.25,1],[.55,.72],[1,.04],[.55,-.32],[.25,-.46],[.06,-.32]],n=[];for(let r=0;r<=e.stations;r++){let i=r/e.stations,a=Math.max(e.chord(i),.04),o=e.quarterZ(i)+.25*a,s=e.thickness*a*.5,c=e.side*(e.rootOffset+i*e.span),l=e.lift(i),u=[];for(let[n,r]of t){let t=o-n*a,i=r*s;u.push(e.axis===`x`?new j(c,l+i,t):new j(l+i,c,t))}n.push(u)}return ur(n,!0)}function fr(e,t){let n=e=>{e instanceof T&&!e.isRenderTargetTexture&&t.add(e)};for(let t of Object.values(e))n(t);if(e instanceof d)for(let t of Object.values(e.uniforms))n(t.value)}function pr(e){let n=new Set,r=new Set;e.traverse(e=>{e instanceof R&&e.dispose();let i=Reflect.get(e,`geometry`);i instanceof I&&n.add(i);let a=Reflect.get(e,`material`);for(let e of Array.isArray(a)?a:[a])e instanceof t&&r.add(e)});let i=new Set;for(let e of r)fr(e,i);for(let e of n)e.dispose();for(let e of r)e.dispose();for(let e of i)e.dispose()}var mr={olive:K(5923380),oliveDark:K(4409895),cream:K(0xe6d9ba),brass:K(0xc79a48),darkMetal:K(2762790),leather:K(3877405),crimson:K(0xa3221a),crimsonDark:K(7148560),wood:K(7031340),rope:K(4865843)},hr=K(2828068),gr=K(5790818),_r=K(0xb08d4a),vr=K(1315860),yr=K(4862498),br=K(1844254),xr=K(4606764),Sr=K(0xd8cba8),Cr=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},wr=e=>new P(e,e,e);function Tr(e,t,n,r=4){let i=new A(n,n,e.distanceTo(t),r,1,!0);i.applyQuaternion(new S().setFromUnitVectors(new j(0,1,0),t.clone().sub(e).normalize()));let a=e.clone().add(t).multiplyScalar(.5);return i.translate(a.x,a.y,a.z),i}var Er=`
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Dr=`
${kn}
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 n = normalize(vN);
  vec3 v = normalize(cameraPosition - vWorld);
  float ndv = max(dot(n, v), 0.0);
  float f = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
  vec3 r = reflect(-v, n);
  vec3 refl = skyRadiance(r, false);
  float sun = pow(max(dot(r, uSunDir), 0.0), 900.0) * 40.0 + pow(max(dot(r, uSunDir), 0.0), 60.0) * 0.6;
  vec3 tint = vec3(0.02, 0.035, 0.04);
  vec3 col = mix(tint, refl, f) + uSunColor * sun;
  float a = 0.16 + 0.8 * f + min(sun, 1.0) * 0.5;
  gl_FragColor = vec4(applyAtmosphere(col, vWorld), clamp(a, 0.0, 0.97));
}
`,Or=`
uniform float uSpin;
uniform float uTime;
varying vec2 vP;
varying float vSpin;
void main() {
  vP = position.xy;
  vec4 p = vec4(position, 1.0);
  vSpin = uSpin;
#ifdef USE_INSTANCING
  p = instanceMatrix * p;
  vSpin = uTime * 37.0 + float(gl_InstanceID) * 1.7;
#endif
  gl_Position = projectionMatrix * modelViewMatrix * p;
}
`,kr=`
uniform float uThrottle;
uniform float uRadius;
uniform vec3 uSunColor;
uniform vec3 uSkyAmbient;
varying vec2 vP;
varying float vSpin;
void main() {
  float r = length(vP) / uRadius;
  if (r > 1.0) discard;
  float a = atan(vP.y, vP.x);
  float period = 6.2831853 / 3.0;
  float ph = fract((a - vSpin + r * 1.1) / period);
  float d = min(ph, 1.0 - ph);
  float w = 0.035 + (0.05 + 0.06 * uThrottle) * r;
  float blade = exp(-(d * d) / (w * w));
  float smear = exp(-ph / (0.18 + 0.2 * uThrottle)) * 0.45;
  float span = smoothstep(0.16, 0.3, r) * (1.0 - smoothstep(0.9, 0.99, r));
  float tip = smoothstep(0.88, 0.93, r) * (1.0 - smoothstep(0.965, 1.0, r));
  float alpha = 0.022 + (blade * 0.2 + smear * 0.07) * span * (1.05 - 0.35 * uThrottle) + tip * (0.006 + 0.05 * blade);
  alpha *= smoothstep(0.12, 0.2, r);
  vec3 light = uSunColor * 0.35 + uSkyAmbient * 0.9;
  vec3 col = mix(vec3(0.03, 0.028, 0.026), vec3(0.62, 0.48, 0.12), tip) * light;
  gl_FragColor = vec4(col, alpha);
}
`,Ar=`
attribute float aT;
varying float vT;
varying vec3 vLocal;
void main() {
  vT = aT;
  vLocal = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,jr=`
varying vec3 vLocal;
void main() {
  vLocal = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Mr=`
uniform float uGlow;
uniform float uTime;
varying float vT;
varying vec3 vLocal;
void main() {
  float t = clamp(vT, 0.0, 1.0);
  float flick = 0.7 + 0.3 * sin(uTime * 53.0 + vLocal.z * 9.0) * sin(uTime * 31.0 + vLocal.x * 7.0);
  vec3 col = mix(vec3(0.5, 0.75, 2.2), vec3(2.4, 1.1, 0.28), smoothstep(0.0, 0.45, t));
  gl_FragColor = vec4(col * uGlow * flick * (1.0 - t) * (1.0 - t), 0.0);
}
`,Nr=`
attribute vec3 aFlash; // local quad coords (u, v), gun side (+1 / -1)
uniform vec2 uFlash;
varying vec2 vQ;
varying float vI;
void main() {
  vQ = aFlash.xy;
  vI = aFlash.z > 0.0 ? uFlash.x : uFlash.y;
  vec3 p = position * (0.6 + 0.4 * vI);
  gl_Position = vI < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,Pr=`
varying vec2 vQ;
varying float vI;
void main() {
  float r = length(vQ);
  float star = exp(-r * r * 5.0) + 0.6 * exp(-abs(vQ.x * vQ.y) * 40.0) * (1.0 - r);
  vec3 col = mix(vec3(2.6, 1.2, 0.3), vec3(4.0, 3.4, 2.4), exp(-r * r * 14.0));
  gl_FragColor = vec4(col * star * vI, 0.0);
}
`,Fr=class{pivot=new l;axis;maxAngle;constructor(e,t,n,r,i){e.translate(-t.x,-t.y,-t.z);let a=new p(e,r);a.name=`control-surface`,this.pivot.position.copy(t),this.pivot.add(a),this.axis=n.clone().sub(t).normalize(),this.maxAngle=i}set(e){this.pivot.quaternion.setFromAxisAngle(this.axis,e*this.maxAngle)}},q=Pn,Ir=e=>-.42+e*.55,Lr=(e,t)=>Ln(e,t)+.25*In(e,t),Rr=(e,t)=>Ln(e,t)-.75*In(e,t),zr=(e,t)=>e.tail[3]-.75*Rn(e,t),Br=(e,t)=>Bn(e,t)-.75*zn(e,t),Vr=(e,t)=>{let n=Math.abs(e.x),r=1;return t.y<-.05&&(r-=.3*(1-Cr(.6,2.6,n))*Cr(.05,.7,-t.y)*Cr(-2.2,-1.2,e.z)*(1-Cr(1,1.8,e.z))),n>.4&&n<1&&e.y>-.55&&e.y<-.05&&e.z>-1.6&&e.z<1&&(r-=.14*(1-Cr(-.3,-.05,e.y))),e.z<-3.6&&n<.6&&e.y>-.1&&e.y<.5&&(r-=.12),wr(Math.max(.55,r))};function Hr(t,n,r,i){let a=[new e(t-n/2,-r/2),new e(t+n/2,-r/2),new e(t+n/2,r/2),new e(t-n/2,r/2),new e(t-n/2,-r/2)],o=new b(a,i);return o.rotateX(Math.PI/2),o}var Ur=class{dispose(){pr(this.root)}root=new ge;wingtipLeft;wingtipRight;ailL;ailR;elevator;rudder;propUniforms;exhaustGlow;flash={value:new e(0,0)};constructor(t,n){let r=n.airframe,i=[],[a,o]=q.wing,[,s]=q.body;this.wingtipLeft=new j(a+o-.05,Ir(1)+.02,Rr(q,1)+.18),this.wingtipRight=this.wingtipLeft.clone().setX(-this.wingtipLeft.x);let c=[[.02,-4.9],[.16,-4.7],[.3,-3.8],[.46,-2.6],[.62,-1.2],[.72,0],[.78,1.2],[.8,2],[.81,2.2],[.8,2.9],[.76,3.3],[.68,3.5],[.61,3.57],[.56,3.52],[.54,3.3]].map(([t,n])=>new e(t,n)),l=new b(c,24);l.rotateX(Math.PI/2),l.scale(.92,1.05,1),i.push({geo:l,map:`blend`,color:Vr});let f=new de(.55,20);f.translate(0,0,3.28),i.push({geo:f,mode:`flat`,color:K(1184016),rough:.7,metal:.4});for(let e=0;e<9;e++){let t=e/9*Math.PI*2,n=new A(.085,.1,.3,7);n.rotateZ(-t),n.translate(Math.sin(t)*.36,Math.cos(t)*.36,3.36),i.push({geo:n,mode:`flat`,color:K(4867907),rough:.5,metal:.75});let r=new M(.15,.08,.16);r.rotateZ(-t),r.translate(Math.sin(t)*.44,Math.cos(t)*.44,3.36),i.push({geo:r,mode:`flat`,color:K(3025704),rough:.45,metal:.8})}let m=new A(.2,.24,.16,12);m.rotateX(Math.PI/2),m.translate(0,0,3.4),i.push({geo:m,mode:`flat`,color:K(3947063),rough:.4,metal:.8});let h=new pe(.3,.78,18);h.rotateX(Math.PI/2),h.translate(0,0,3.98),i.push({geo:h,mode:`flat`,color:Sr,rough:.42,metal:.15});let g=new A(.31,.31,.06,18);g.rotateX(Math.PI/2),g.translate(0,0,3.6),i.push({geo:g,mode:`flat`,color:_r,rough:.3,metal:.9});for(let e=0;e<12;e++){let t=-2.35+e/11*4.7,n=new M(.3,.025,.24);n.rotateX(-.22),n.rotateZ(-t),n.translate(Math.sin(t)*.765,Math.cos(t)*.86,s-.05),i.push({geo:n,map:`blend`,color:wr(.82)})}for(let e of[1,-1]){i.push({geo:dr({axis:`x`,side:e,rootOffset:a,span:o,stations:14,chord:e=>In(q,e),quarterZ:e=>Ln(q,e),lift:Ir,thickness:.15}),map:`plan`,color:Vr});let t=new u(1,16,8);t.scale(.36,.24,1.42),t.translate(e*.6,-.34,Ln(q,0)-.3),i.push({geo:t,map:`blend`,color:Vr}),i.push({geo:dr({axis:`x`,side:e,rootOffset:q.tail[0],span:q.tail[1],stations:6,chord:e=>Rn(q,e),quarterZ:()=>q.tail[3],lift:()=>.1,thickness:.1}),map:`plan`,color:Vr});let n=(q.marks[3]-a)/o,r=Lr(q,n),s=new A(.03,.036,.62,6);s.rotateX(Math.PI/2),s.translate(e*q.marks[3],Ir(n)-.01,r+.18),i.push({geo:s,mode:`flat`,color:hr,rough:.45,metal:.8});for(let t=0;t<3;t++){let n=new A(.055,.075,.22,7);n.rotateZ(e*.25),n.rotateX(Math.PI/2+.35),n.translate(e*.75,.08,2.35+t*.26),i.push({geo:n,mode:`flat`,color:hr,rough:.62,metal:.55})}let c=new u(.055,6,4);c.translate(e*(a+o-.04),Ir(1)+.02,Ln(q,1)),i.push({geo:c,mode:`glow`,color:e>0?new P(1.6,.12,.08):new P(.1,1.5,.35)})}i.push({geo:dr({axis:`y`,side:1,rootOffset:q.fin[0],span:q.fin[1],stations:6,chord:e=>zn(q,e),quarterZ:e=>Bn(q,e),lift:()=>0,thickness:.1}),map:`side`,color:Vr});let _=new A(.33,.27,1.55,14,1,!1);_.rotateX(Math.PI/2),_.scale(1,.55,1),_.translate(0,-.8,-.15),i.push({geo:_,map:`blend`,color:wr(.86)});let v=new de(.29,14);v.scale(1,.5,1),v.translate(0,-.8,.63),i.push({geo:v,mode:`flat`,color:K(855308),rough:.8});let y=new M(.56,.1,.2);y.translate(0,.84,.92),i.push({geo:y,mode:`flat`,color:br,rough:.85});let x=new M(.06,.1,.08);x.translate(0,.94,.92),i.push({geo:x,mode:`flat`,color:hr,rough:.4,metal:.7});let S=new M(.36,.34,.06);S.translate(0,.86,-.62),i.push({geo:S,mode:`flat`,color:K(2763302),rough:.55,metal:.65});let C=new u(1,10,6);C.scale(.26,.13,.16),C.translate(0,.78,-.36),i.push({geo:C,mode:`flat`,color:K(3812384),rough:.85});let T=new u(.15,10,8);T.scale(1,1.08,1.1),T.translate(0,.94,-.32),i.push({geo:T,mode:`flat`,color:yr,rough:.6,metal:.05});for(let e of[1,-1]){let t=new A(.045,.045,.04,8);t.rotateX(Math.PI/2-.5),t.translate(e*.06,1.03,-.2),i.push({geo:t,mode:`flat`,color:_r,rough:.25,metal:.9});let n=new u(.05,6,4);n.translate(e*.145,.92,-.33),i.push({geo:n,mode:`flat`,color:yr,rough:.6})}let E=.15,k=(e,t)=>{let n=1-((e-E)/1.22)**2,r=Math.sqrt(Math.max(n,.12)),a=new w(1,t,4,18,Math.PI);a.scale(.465*r,.625*r,1),a.translate(0,.58,e),i.push({geo:a,mode:`flat`,color:xr,rough:.6,metal:.15})};k(1.02,.03),k(.62,.022),k(.12,.022),k(-.38,.022),k(-.8,.026);for(let e of[1,-1])i.push({geo:Tr(new j(e*.43,.8,-1),new j(e*.43,.8,1.15),.025),mode:`flat`,color:xr,rough:.6});i.push({geo:Tr(new j(0,1,1.02),new j(0,1.14,.62),.02),mode:`flat`,color:xr,rough:.6});let ee=new j(0,1.32,-1.95);i.push({geo:Tr(new j(0,.5,-1.7),ee,.028,5),mode:`flat`,color:hr,rough:.5,metal:.6}),i.push({geo:Tr(ee,new j(0,q.fin[0]+q.fin[1]-.05,Bn(q,.95)),.009,3),mode:`flat`,color:vr,rough:.6}),i.push({geo:Tr(new j(0,-.2,-4.35),new j(0,-.52,-4.55),.035,5),mode:`flat`,color:hr,rough:.5,metal:.6});let te=new A(.12,.12,.07,12);te.rotateZ(Math.PI/2),te.translate(0,-.56,-4.58),i.push({geo:te,mode:`flat`,color:vr,rough:.9});let ne=new p(Zn(i),r);ne.name=`kestrel-body`,this.root.add(ne);let re=new u(1,22,10,0,Math.PI*2,0,Math.PI/2);re.scale(.46,.62,1.22),re.translate(0,.58,E);let N=new d({uniforms:t,vertexShader:Er,fragmentShader:Dr,transparent:!0,depthWrite:!1}),ie=new p(re,N);ie.name=`kestrel-canopy`,ie.renderOrder=2,this.root.add(ie);let F=e=>.24*In(q,e),ae=e=>{let t=.5,n=.92,i=e=>t+e*.42000000000000004,s=dr({axis:`x`,side:e,rootOffset:a+t*o,span:.42000000000000004*o,stations:5,chord:e=>F(i(e)),quarterZ:e=>Rr(q,i(e))+.02-.25*F(i(e))+.24*F(i(e)),lift:e=>Ir(i(e))+.006,thickness:.1}),c=new j(e*(a+t*o),Ir(t),Rr(q,t)+.02+.24*F(t)),l=new j(e*(a+n*o),Ir(n),Rr(q,n)+.02+.24*F(n));return new Fr(Zn([{geo:s,map:`plan`}]),c,l,r,.42)};this.ailL=ae(1),this.ailR=ae(-1);let oe=[];for(let e of[1,-1])oe.push({geo:dr({axis:`x`,side:e,rootOffset:q.tail[0],span:q.tail[1]*.92,stations:4,chord:e=>.3*Rn(q,e),quarterZ:e=>zr(q,e)+.02-.075*Rn(q,e)+.3*Rn(q,e),lift:()=>.106,thickness:.09}),map:`plan`});let se=zr(q,0)+.02+.3*Rn(q,0);this.elevator=new Fr(Zn(oe),new j(-2,.1,se),new j(2,.1,se),r,.4);let ce=dr({axis:`y`,side:1,rootOffset:q.fin[0],span:q.fin[1]*.9,stations:4,chord:e=>.32*zn(q,e),quarterZ:e=>Br(q,e)+.02-.08*zn(q,e)+.32*zn(q,e),lift:()=>.004,thickness:.09});this.rudder=new Fr(Zn([{geo:ce,map:`side`}]),new j(0,q.fin[0],Br(q,0)+.02+.32*zn(q,0)),new j(0,q.fin[0]+q.fin[1],Br(q,1)+.02+.32*zn(q,1)),r,.38);for(let e of[this.ailL,this.ailR,this.elevator,this.rudder])this.root.add(e.pivot);this.propUniforms={uSpin:{value:0},uThrottle:{value:.6}};let le=new d({uniforms:{...this.propUniforms,uRadius:{value:1.55},uTime:t.uTime,uSunColor:t.uSunColor,uSkyAmbient:t.uSkyAmbient},vertexShader:Or,fragmentShader:kr,transparent:!0,depthWrite:!1,side:2}),ue=new p(new de(1.55,48),le);ue.position.z=4.05,ue.renderOrder=3,ue.name=`kestrel-prop`,this.root.add(ue),this.exhaustGlow={value:0};let L=new d({uniforms:{uGlow:this.exhaustGlow,uTime:t.uTime},vertexShader:Ar,fragmentShader:Mr,...or}),me=[];for(let e of[1,-1])for(let t=0;t<3;t++){let n=new pe(.07,.95,6,1,!0),r=n.getAttribute(`position`),i=new Float32Array(r.count);for(let e=0;e<r.count;e++)i[e]=.5+r.getY(e)/.95;n.setAttribute(`aT`,new O(i,1)),n.deleteAttribute(`uv`),n.deleteAttribute(`normal`),n.rotateX(-Math.PI/2),n.translate(e*.84,.06,2.35+t*.26-.475),me.push(n)}let R=new p(fe(me,!1),L);R.renderOrder=4,R.name=`kestrel-exhaust`,this.root.add(R);let he=[],ge=[],_e=new j;for(let e of[1,-1]){this.gunPort(e,_e);let t=(t,n,r,i,a)=>{for(let[o,s]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])he.push(_e.x+t.x*o*r+n.x*s*i,_e.y+t.y*o*r+n.y*s*i,_e.z+a+t.z*o*r+n.z*s*i),ge.push(o,s,e)},n=new j(1,0,0),r=new j(0,1,0),i=new j(0,0,1);t(n,r,.55,.55,.1),t(i,r,.9,.32,.75),t(i,n,.9,.32,.75)}let ve=new I;ve.setAttribute(`position`,new D(he,3)),ve.setAttribute(`aFlash`,new D(ge,3));let ye=new p(ve,new d({uniforms:{uFlash:this.flash},vertexShader:Nr,fragmentShader:Pr,...or,side:2}));ye.frustumCulled=!1,ye.renderOrder=4,ye.name=`kestrel-muzzle`,this.root.add(ye),this.root.name=`w44-kestrel`}muzzleFlash(e){e>0?this.flash.value.x=1:this.flash.value.y=1}gunPort(e,t){let n=(q.marks[3]-q.wing[0])/q.wing[1];return t.set(e*q.marks[3],Ir(n),Lr(q,n)+.5)}animate(e,t,n,r,i,a){this.ailL.set(-t),this.ailR.set(-t),this.elevator.set(n),this.rudder.set(r),this.propUniforms.uSpin.value=(this.propUniforms.uSpin.value+e*(34+i*26))%(Math.PI*2),this.propUniforms.uThrottle.value=i,this.exhaustGlow.value=.12+a*1.5;let o=Math.exp(-e*38);this.flash.value.multiplyScalar(o)}},Wr=`
attribute vec4 aColor;
attribute float aSide;
attribute float aAge;
varying vec4 vColor;
varying float vSide;
varying float vAge;
varying vec3 vWorld;
void main() {
  vColor = aColor;
  vSide = aSide;
  vAge = aAge;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Gr=`
${kn}
varying vec4 vColor;
varying float vSide;
varying float vAge;
varying vec3 vWorld;
void main() {
  // Soft tube cross-section; the tail breaks up into drifting wisps.
  float core = 1.0 - vSide * vSide;
  float wisp = sin(vAge * 53.0 - uTime * 2.1 + vSide * 2.4) * sin(vAge * 21.0 + uTime * 0.9 - vSide * 1.7);
  float a = vColor.a * core * core * mix(1.0, 0.55 + 0.45 * wisp, smoothstep(0.08, 0.5, vAge));
  if (a < 0.003) discard;
  gl_FragColor = vec4(applyAtmosphere(vColor.rgb, vWorld), a);
}
`,Kr=class{dispose(){pr(this.mesh)}mesh;points;segLen;hist;side;heads;counts;style;pos;col;trails;constructor(e,t,n,r){this.trails=t,this.points=n,this.segLen=r,this.hist=new Float32Array(t*n*3),this.side=new Float32Array(t*n*3),this.heads=new Int32Array(t),this.counts=new Int32Array(t),this.style=new Float32Array(t*5);let i=t*n*2;this.pos=new O(new Float32Array(i*3),3),this.pos.setUsage(F),this.col=new O(new Float32Array(i*4),4),this.col.setUsage(F);let a=new Float32Array(i),o=new Float32Array(i);for(let e=0;e<i;e++)a[e]=e%2==0?-1:1,o[e]=Math.floor(e/2)%n/(n-1);let s=[];for(let e=0;e<t;e++)for(let t=0;t<n-1;t++){let r=(e*n+t)*2;s.push(r,r+1,r+2,r+1,r+3,r+2)}let c=new I;c.setAttribute(`position`,this.pos),c.setAttribute(`aColor`,this.col),c.setAttribute(`aSide`,new O(a,1)),c.setAttribute(`aAge`,new O(o,1)),c.setIndex(s);let l=new d({uniforms:e,vertexShader:Wr,fragmentShader:Gr,transparent:!0,depthWrite:!1,side:2});this.mesh=new p(c,l),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.name=`ribbons`}setStyle(e,t,n,r,i,a){let o=e*5;this.style[o]=t,this.style[o+1]=n,this.style[o+2]=r,this.style[o+3]=i,this.style[o+4]=a}reset(e){this.counts[e]=0}push(e,t,n,r,i,a,o){let s=e*this.points,c=this.heads[e]??0,l=this.counts[e]??0;l===0&&(l=2,c=0,this.writePoint(s+0,t,n,r,i,a,o),this.writePoint(s+(this.points-1)%this.points,t,n,r,i,a,o));let u=s+(c-1+this.points)%this.points,d=t-(this.hist[u*3]??0),f=n-(this.hist[u*3+1]??0),p=r-(this.hist[u*3+2]??0);d*d+f*f+p*p>this.segLen*this.segLen*400?l=1:d*d+f*f+p*p>this.segLen*this.segLen&&(c=(c+1)%this.points,l=Math.min(l+1,this.points)),this.writePoint(s+c,t,n,r,i,a,o),this.heads[e]=c,this.counts[e]=l}writePoint(e,t,n,r,i,a,o){this.hist[e*3]=t,this.hist[e*3+1]=n,this.hist[e*3+2]=r,this.side[e*3]=i,this.side[e*3+1]=a,this.side[e*3+2]=o}update(){let e=this.pos.array,t=this.col.array,n=this.points;for(let r=0;r<this.trails;r++){let i=r*n,a=this.heads[r]??0,o=this.counts[r]??0,s=r*5,c=this.style[s]??1,l=this.style[s+1]??1,u=this.style[s+2]??1,d=(this.style[s+3]??1)*.5,f=this.style[s+4]??0;for(let r=0;r<n;r++){let s=i+(a-Math.min(r,Math.max(o-1,0))+n*2)%n,p=this.hist[s*3]??0,m=this.hist[s*3+1]??0,h=this.hist[s*3+2]??0,g=r/(n-1),_=d*(.35+.65*g),v=(this.side[s*3]??0)*_,y=(this.side[s*3+1]??0)*_,b=(this.side[s*3+2]??0)*_,x=(i+r)*2;e[x*3]=p-v,e[x*3+1]=m-y,e[x*3+2]=h-b,e[x*3+3]=p+v,e[x*3+4]=m+y,e[x*3+5]=h+b;let S=f*+(r<o)*(1-g)**1.6*Math.min(1,r*.5);for(let e=0;e<2;e++){let n=(x+e)*4;t[n]=c,t[n+1]=l,t[n+2]=u,t[n+3]=S}}}this.pos.needsUpdate=!0,this.col.needsUpdate=!0}},qr=`
uniform float uTime;
uniform float uStrength;
varying vec3 vLocal;
void main() {
  float r = length(vLocal.xy);
  // x*x, not pow(x, 2.0): GLSL pow() is undefined for negative bases (Sol Review #1).
  float dr = (r - 16.0) / 2.2;
  float di = (r - 11.5) / 0.9;
  float ring = exp(-dr * dr);
  float inner = exp(-di * di) * (0.5 + 0.5 * sin(uTime * 4.0 - r));
  vec3 col = vec3(1.6, 1.1, 0.45) * (ring * 0.9 + inner * 0.5) * uStrength * (0.75 + 0.25 * sin(uTime * 3.0));
  gl_FragColor = vec4(col, 0.0);
}
`,Jr=(e,t=0)=>n=>{let r=n.y-t;return[n.z/(11*e),Math.acos(Math.max(-1,Math.min(1,r/(Math.hypot(n.x,r)+1e-6))))/Math.PI]},Yr=(e,t,n=3)=>r=>[Math.atan2(r.x,r.z)/(Math.PI*2)*n,(e+t-r.y)/t],Xr=e=>[Math.atan2(e.y,e.x)/(Math.PI*2)*13,.5+e.z*.18+(Math.hypot(e.x,e.y)-16.5)*.12];function Zr(t){let n=[],r=[];for(let t=0;t<=14;t++){let n=t/14,i=6.2*Math.sin(Math.PI*n**1.5)**.75*(.62+.38*Math.sqrt(n));r.push(new e(Math.max(i,.05),-9.5+n*19))}let i=new b(r,20);i.rotateX(Math.PI/2),i.translate(0,2,0),n.push({geo:i,map:Jr(1,2),color:wr(1)});for(let e of[0,2.15,-2.15]){let t=new u(1,10,6);t.scale(.8,2.6,3.4),t.translate(0,4.6,-6.2),t.rotateZ(e),t.translate(0,2,0),n.push({geo:t,map:Jr(1,2),color:wr(.92)})}let a=new A(1.3,1,1.4,12);a.translate(0,-13.5,0),n.push({geo:a,mode:`detail`,map:Yr(-14.2,1.4),color:K(4208170),rough:.55,metal:.35});let o=new w(1.32,.12,4,14);o.rotateX(Math.PI/2),o.translate(0,-12.8,0),n.push({geo:o,mode:`detail`,map:Yr(-12.9,.3),color:_r,rough:.3,metal:.9});let s=new u(.3,6,4);s.translate(0,-14.35,0),n.push({geo:s,mode:`strobe`,color:new P(4.2,.5,.25),phase:1.3});for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4,r=new j(Math.cos(t)*3.2,-2.8,Math.sin(t)*4.2),i=new j(Math.cos(t)*1.2,-12.8,Math.sin(t)*1.2);n.push({geo:Tr(r,i,.05,3),mode:`flat`,color:mr.rope,rough:.9})}let c=Zn(n);return c.scale(t,t,t),c.computeBoundingSphere(),c}function Qr(e){let t=[],n=K(4014663),r=new A(4.4,4.4,6,18,1,!0);r.translate(0,0,0),t.push({geo:r,mode:`detail`,map:Yr(-3,6),color:n,rough:.5,metal:.8});let i=new A(4.46,4.46,1.3,18,1,!0);i.translate(0,.2,0),t.push({geo:i,mode:`detail`,map:Yr(-.45,1.3),color:K(2058858),rough:.62,metal:.12});for(let e of[1,-1]){let r=new pe(4.4,3.4,18,1,!0);e<0&&r.rotateX(Math.PI),r.translate(0,e*4.7,0),t.push({geo:r,mode:`detail`,map:Yr(e>0?3:-6.4,3.4),color:n,rough:.55,metal:.75});let i=new w(4.45,.22,4,22);i.rotateX(Math.PI/2),i.translate(0,e*3,0),t.push({geo:i,mode:`detail`,map:Yr(-3,6),color:hr,rough:.45,metal:.85})}for(let e=0;e<4;e++){let n=e/4*Math.PI*2;t.push({geo:Tr(new j(Math.cos(n)*1.1,6.2,Math.sin(n)*1.1),new j(Math.cos(n)*.5,8.6,Math.sin(n)*.5),.09,4),mode:`flat`,color:hr,rough:.45,metal:.8});let r=new u(.38,8,6);r.translate(Math.cos(n+.78)*2.8,3.3,Math.sin(n+.78)*2.8),t.push({geo:r,mode:`strobe`,color:new P(6,2.9,.55),phase:e*1.57})}let a=new u(.75,10,6);a.translate(0,7.6,0),t.push({geo:a,mode:`strobe`,color:new P(7.5,3.6,.7),phase:.4}),t.push({geo:Tr(new j(0,-6.4,0),new j(0,-12.6,0),.28,6),mode:`detail`,map:Yr(-13,6),color:hr,rough:.55,metal:.7});let o=new A(.9,.6,1.4,10);o.translate(0,-12.9,0),t.push({geo:o,mode:`detail`,map:Yr(-13.6,1.4),color:n,rough:.5,metal:.8});let s=Zn(t);return s.scale(e,e,e),s.computeBoundingSphere(),s}function $r(e){let t=[],n=new u(1,20,14),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),i=r.getZ(e);if(n<0){let e=1+n*.45;t*=e,i*=e,n*=1.3}r.setXYZ(e,t*7,n*8.5+2,i*7)}n.computeVertexNormals();let i=K(0xf2b630),a=K(0xd9452f);t.push({geo:n,mode:`detail`,map:Yr(-9,20),rough:.55,metal:0,color:e=>Math.abs(e.y-2)<.6?Sr:Math.floor((Math.atan2(e.z,e.x)+Math.PI)/(Math.PI*2)*10)%2==0?i:a});let o=new A(1.3,1,1.4,10);o.translate(0,-13.5,0),t.push({geo:o,mode:`detail`,map:Yr(-14.2,1.4),color:mr.wood,rough:.8});let s=new w(1.32,.12,4,12);s.rotateX(Math.PI/2),s.translate(0,-12.8,0),t.push({geo:s,mode:`detail`,map:Yr(-12.9,.3),color:_r,rough:.3,metal:.9});for(let e=0;e<4;e++){let n=e/4*Math.PI*2+.4;t.push({geo:Tr(new j(Math.cos(n)*3.2,-6.2,Math.sin(n)*3.2),new j(Math.cos(n)*1.2,-12.8,Math.sin(n)*1.2),.05,3),mode:`flat`,color:mr.rope,rough:.9})}let c=Zn(t);return c.scale(e,e,e),c.computeBoundingSphere(),c}function ei(){let t=Fn,n=[],r=e=>-.3+e*.42,i=[[.02,-4.1],[.13,-3.9],[.26,-3.1],[.4,-2],[.53,-.8],[.6,.3],[.64,1.4],[.65,1.8],[.62,2.5],[.54,2.9],[.46,3]].map(([t,n])=>new e(t,n)),a=new b(i,14);a.rotateX(Math.PI/2),a.scale(.92,1.05,1),n.push({geo:a,map:`blend`});let o=new de(.47,12);o.translate(0,0,2.98),n.push({geo:o,mode:`flat`,color:K(1184016),rough:.7,metal:.4});let s=new pe(.24,.62,10);s.rotateX(Math.PI/2),s.translate(0,0,3.3),n.push({geo:s,mode:`flat`,color:K(1907999),rough:.35,metal:.8});for(let e of[1,-1]){n.push({geo:dr({axis:`x`,side:e,rootOffset:t.wing[0],span:t.wing[1],stations:7,chord:e=>In(t,e),quarterZ:e=>Ln(t,e),lift:r,thickness:.14}),map:`plan`}),n.push({geo:dr({axis:`x`,side:e,rootOffset:t.tail[0],span:t.tail[1],stations:3,chord:e=>Rn(t,e),quarterZ:()=>t.tail[3],lift:()=>.08,thickness:.1}),map:`plan`});let i=new A(.03,.035,.5,5);i.rotateX(Math.PI/2);let a=(t.marks[3]-t.wing[0])/t.wing[1];i.translate(e*t.marks[3],r(a),Lr(t,a)+.15),n.push({geo:i,mode:`flat`,color:hr,rough:.45,metal:.8})}n.push({geo:dr({axis:`y`,side:1,rootOffset:t.fin[0],span:t.fin[1],stations:3,chord:e=>zn(t,e),quarterZ:e=>Bn(t,e),lift:()=>0,thickness:.1}),map:`side`});let c=new u(1,10,6,0,Math.PI*2,0,Math.PI/2);return c.scale(.38,.44,.95),c.translate(0,.48,.05),n.push({geo:c,mode:`flat`,color:K(1054234),rough:.06,metal:.9}),Zn(n)}function ti(){let e=[];e.push({geo:Hr(16,1.4,2,40),mode:`detail`,map:Xr,color:K(0xd6a956),rough:.34,metal:.78}),e.push({geo:Hr(17.6,.55,.9,40),mode:`detail`,map:Xr,color:gr,rough:.42,metal:.85});for(let t=0;t<8;t++){let n=t/8*Math.PI*2+Math.PI/8,r=new M(.5,1.6,1.2);r.translate(0,16.9,0),r.rotateZ(n),e.push({geo:r,mode:`detail`,map:Xr,color:gr,rough:.45,metal:.85});let i=new A(.22,.22,2.3,6);i.rotateX(Math.PI/2),i.translate(0,16,0),i.rotateZ(n),e.push({geo:i,mode:`flat`,color:hr,rough:.4,metal:.85})}return Zn(e)}var ni=new N,ri=new N,ii=new S,ai=new re(0,0,0,`YXZ`),oi=new j,si=new j,ci=new P,li=new j(1e-4,1e-4,1e-4),ui=new N().makeTranslation(0,0,3.4);function di(e,t){t>=e.count&&(e.count=t+1)}var fi=class{dispose(){pr(this.group)}group=new ge;gateRings;gateChevrons;halo;haloStrength;balloons;buoys;floats;beacons;tethers;kites;kiteProps;all;max;kiteTint=new P(1,1,1);constructor(e,t,n){this.max=n;let r=mr;this.gateRings=new R(ti(),t.airframe,n);let i=[];for(let e=0;e<6;e++){let t=new ce;t.moveTo(-1.6,0),t.lineTo(0,1.4),t.lineTo(1.6,0),t.lineTo(1,0),t.lineTo(0,.85),t.lineTo(-1,0),t.closePath();let n=new ne(t,{depth:.35,bevelEnabled:!1});n.translate(0,12.2,-.17),n.rotateZ(e/6*Math.PI*2),i.push({geo:n,mode:`glow`,color:new P(2.2,1.45,.55)})}this.gateChevrons=new R(Zn(i),t.airframe,n),this.haloStrength={value:0},this.halo=new p(new C(9,21,64,1),new d({uniforms:{uTime:e.uTime,uStrength:this.haloStrength},vertexShader:jr,fragmentShader:qr,...or,side:2})),this.halo.renderOrder=6,this.halo.name=`gate-halo`,this.balloons=new R(Zr(1),t.crimson,n),this.buoys=new R(Qr(.85),t.airframe,n),this.floats=new R($r(.75),t.crimson,n);let a=[],o=new A(2.3,1.7,6.5,14);o.rotateX(Math.PI/2),a.push({geo:o,mode:`detail`,map:Jr(.6),color:K(0xb08a46),rough:.32,metal:.9});let s=new w(2.6,.45,6,18);s.translate(0,0,3.2),a.push({geo:s,mode:`detail`,map:Jr(.6),color:gr,rough:.4,metal:.85});let c=new de(2.15,18);c.translate(0,0,3.15),a.push({geo:c,mode:`glow`,color:new P(3.4,1.7,.45)});for(let e=0;e<6;e++){let t=new M(.5,2.3,.18);t.rotateY(.5),t.translate(0,1.25,3.5),t.rotateZ(e/6*Math.PI*2),a.push({geo:t,mode:`detail`,map:Jr(.6),color:_r,rough:.3,metal:.9})}let l=new u(1,10,6);l.translate(0,2.6,-.5),a.push({geo:l,mode:`strobe`,color:new P(6.5,3.2,.7),phase:0});let f=new pe(1.7,2.2,14);f.rotateX(-Math.PI/2),f.translate(0,0,-4.3),a.push({geo:f,mode:`detail`,map:Jr(.6),color:K(0xb08a46),rough:.32,metal:.9}),this.beacons=new R(Zn(a),t.airframe,n);let m=new A(.09,.09,1,4,1,!0);m.translate(0,-.5,0),this.tethers=new R(Zn([{geo:m,mode:`flat`,color:r.rope,rough:.9}]),t.airframe,n),this.kites=new R(ei(),t.crimson,n);let h=new d({uniforms:{uSpin:{value:0},uThrottle:{value:.8},uRadius:{value:1.25},uTime:e.uTime,uSunColor:e.uSunColor,uSkyAmbient:e.uSkyAmbient},vertexShader:Or,fragmentShader:kr,transparent:!0,depthWrite:!1,side:2});this.kiteProps=new R(new de(1.25,32),h,n),this.kiteProps.renderOrder=3,this.all=[this.gateRings,this.gateChevrons,this.balloons,this.buoys,this.floats,this.beacons,this.tethers,this.kites,this.kiteProps];for(let e of this.all){e.frustumCulled=!1;for(let t=0;t<n;t++)e.setMatrixAt(t,ni.compose(oi.set(0,-9999,0),ii.identity(),li)),e!==this.kiteProps&&e.setColorAt(t,ci.setRGB(1,1,1));this.group.add(e)}this.gateRings.name=`gate-rings`,this.gateChevrons.name=`gate-chevrons`,this.balloons.name=`balloons`,this.buoys.name=`relay-buoys`,this.floats.name=`lagoon-floats`,this.beacons.name=`turbine-beacons`,this.tethers.name=`tethers`,this.kites.name=`kites`,this.kiteProps.name=`kite-props`,this.group.add(this.halo)}setKiteTint(e,t,n){this.kiteTint.setRGB(e,t,n)}update(e,t,n,r){let i=!1;for(let e of this.all)e.count=0;for(let a=0;a<this.max;a++){let o=a<t?e[a]:void 0;if(this.hide(a),!o||o.status===`inactive`||o.status===`gone`)continue;let s=o.hitFlash<.12?2.2:1;switch(o.kind){case`gate`:{let e=1;if(o.status===`passed`&&(e=1+o.timer*1.6,o.timer>.35))break;ai.set(0,o.yaw,0),ii.setFromEuler(ai),this.gateRings.setMatrixAt(a,ni.compose(oi.set(o.pos.x,o.pos.y,o.pos.z),ii,si.setScalar(e))),di(this.gateRings,a),di(this.gateChevrons,a);let t=o.status===`next`?1.35:o.status===`passed`?2.2:.55,r=o.status===`passed`?1.6:1;this.gateRings.setColorAt(a,ci.setRGB(r,r,r)),ai.set(0,o.yaw,n*(o.status===`next`?1.4:.3)),ii.setFromEuler(ai),this.gateChevrons.setMatrixAt(a,ni.compose(oi,ii,si)),this.gateChevrons.setColorAt(a,ci.setRGB(t,t*.95,t*.8)),o.status===`next`&&(i=!0,this.halo.position.copy(oi),this.halo.rotation.set(0,o.yaw,0));break}case`beacon`:{let e=1;if(o.status===`popped`&&(e=Math.max(0,1-o.timer*4),e<=.01))break;ai.set(0,o.yaw,n*2.2+a),ii.setFromEuler(ai),this.beacons.setMatrixAt(a,ni.compose(oi.set(o.pos.x,o.pos.y,o.pos.z),ii,si.setScalar(e))),di(this.beacons,a);let t=s*(.9+.25*Math.sin(n*5+a));this.beacons.setColorAt(a,ci.setRGB(t,t,t));break}case`balloon`:case`buoy`:case`float`:{let e=1;if(o.status===`popped`&&(e=Math.max(0,1-o.timer*5),e<=.01))break;let t=o.kind===`balloon`?this.balloons:o.kind===`buoy`?this.buoys:this.floats,i=o.kind===`balloon`?1:o.kind===`buoy`?.85:.75,c=o.kind===`balloon`?.6+Math.sin(n*.05+a)*.5:n*.1+a;ai.set(Math.sin(n*.7+a)*.04,c,Math.cos(n*.6+a)*.04),ii.setFromEuler(ai),t.setMatrixAt(a,ni.compose(oi.set(o.pos.x,o.pos.y,o.pos.z),ii,si.setScalar(e))),di(t,a),di(this.tethers,a),t.setColorAt(a,ci.setRGB(s,s,s));let l=o.pos.y-13.5*i,u=Math.max(1,l-r(o.pos.x,o.pos.z));ii.identity(),this.tethers.setMatrixAt(a,ni.compose(oi.set(o.pos.x,l,o.pos.z),ii,si.set(1,u,1)));break}case`kite`:{ai.set(-Math.atan2(o.vel.y,Math.hypot(o.vel.x,o.vel.z))*.8,o.yaw,o.bank),ii.setFromEuler(ai),ni.compose(oi.set(o.pos.x,o.pos.y,o.pos.z),ii,si.setScalar(1)),this.kites.setMatrixAt(a,ni),this.kiteProps.setMatrixAt(a,ri.multiplyMatrices(ni,ui)),di(this.kites,a),di(this.kiteProps,a);let e=o.status===`retreating`?.55:s;this.kites.setColorAt(a,ci.copy(this.kiteTint).multiplyScalar(e));break}}}this.haloStrength.value=+!!i,this.halo.visible=i;for(let e of this.all)e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}hide(e){ni.compose(oi.set(0,-9999,0),ii.identity(),li);for(let t of this.all)t.setMatrixAt(e,ni)}},pi=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,mi=class{scene=new s;camera=new f(-1,1,1,-1,0,1);mesh;constructor(){let e=new I;e.setAttribute(`position`,new O(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.mesh=new p(e,new m),this.mesh.frustumCulled=!1,this.mesh.name=`post-fullscreen`,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1}render(e,t,n,r=0){this.mesh.material=t,e.setRenderTarget(n,r),e.render(this.scene,this.camera)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function hi(e){return new d({vertexShader:pi,depthTest:!1,depthWrite:!1,...e})}var gi=`
precision highp float;
uniform int uKind;
varying vec2 vUv;
#define RES 512.0

uvec3 pcg3(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
// Periodic hash: cell coordinates wrap at 'period' so every function below tiles over uv ∈ [0,1).
vec3 rnd3(vec2 cell, vec2 period, float seed) {
  vec2 c = mod(cell, period);
  return vec3(pcg3(uvec3(uvec2(c), uint(seed)))) * (1.0 / 4294967295.0);
}
float vnoiseP(vec2 p, vec2 period, float seed) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = rnd3(i, period, seed).x;
  float b = rnd3(i + vec2(1.0, 0.0), period, seed).x;
  float c = rnd3(i + vec2(0.0, 1.0), period, seed).x;
  float d = rnd3(i + vec2(1.0, 1.0), period, seed).x;
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
// fBm over the unit tile: octave k has integer frequency base * 2^k, so it always tiles.
float fbmP(vec2 uv, vec2 base, int oct, float seed) {
  float s = 0.0;
  float a = 0.5;
  float n = 0.0;
  vec2 f = base;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    s += a * vnoiseP(uv * f, f, seed + float(i) * 7.0);
    n += a;
    a *= 0.5;
    f *= 2.0;
  }
  return s / n;
}
// Periodic Voronoi: x = F1, y = F2, z = cell hash, w = cell hash 2; 'toF' = offset to nearest feature.
vec4 voronoiP(vec2 p, vec2 period, float seed, float jitter, out vec2 toF) {
  vec2 i = floor(p);
  vec2 f = p - i;
  float f1 = 9.0;
  float f2 = 9.0;
  vec2 id1 = vec2(0.0);
  toF = vec2(0.0);
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y));
    vec3 r = rnd3(i + o, period, seed);
    vec2 d = o + 0.5 + (r.xy - 0.5) * jitter - f;
    float dd = dot(d, d);
    if (dd < f1) { f2 = f1; f1 = dd; id1 = i + o; toF = d; }
    else if (dd < f2) { f2 = dd; }
  }
  vec3 h = rnd3(id1, period, seed + 3.0);
  return vec4(sqrt(f1), sqrt(f2), h.x, h.y);
}

// ---------------------------------------------------------------- rock
// Angular fractured granite / basalt: two scales of tilted planar facets split by deep fissures,
// stepped strata ledges and fine crystalline grain.
float rockH(vec2 uv, out float cav) {
  vec2 w = uv + 0.035 * vec2(fbmP(uv, vec2(4.0), 3, 1.0), fbmP(uv, vec2(4.0), 3, 2.0)) - 0.0175;
  vec2 toF;
  vec4 v1 = voronoiP(w * 5.0, vec2(5.0), 11.0, 0.9, toF);
  vec2 dir1 = normalize(vec2(v1.z, v1.w) - 0.5 + 1e-3);
  float facet1 = dot(-toF, dir1) * 0.55 + v1.z * 0.35;
  vec2 toF2;
  vec4 v2 = voronoiP(w * 13.0, vec2(13.0), 23.0, 0.95, toF2);
  vec2 dir2 = normalize(vec2(v2.w, v2.z) - 0.5 + 1e-3);
  float facet2 = dot(-toF2, dir2) * 0.4 + v2.z * 0.18;
  // Stepped strata: slow rise, abrupt ledge (sheared by noise).
  float sy = w.y * 9.0 + fbmP(uv, vec2(3.0), 3, 5.0) * 1.6;
  float ledge = smoothstep(0.0, 0.85, fract(sy)) * 0.22;
  float grain = fbmP(uv, vec2(48.0), 3, 9.0);
  float crack1 = 1.0 - smoothstep(0.0, 0.07, v1.y - v1.x);
  float crack2 = 1.0 - smoothstep(0.0, 0.05, v2.y - v2.x);
  float hairline = 1.0 - smoothstep(0.0, 0.04, abs(fbmP(uv, vec2(16.0), 2, 13.0) - 0.5));
  float h = facet1 * 0.6 + facet2 * 0.3 + ledge + grain * 0.12 - crack1 * 0.55 - crack2 * 0.25 - hairline * 0.06;
  cav = clamp(1.0 - crack1 * 0.85 - crack2 * 0.45 - hairline * 0.25, 0.0, 1.0) * (0.78 + 0.22 * v1.w) * (0.88 + 0.24 * grain);
  return h;
}

// ---------------------------------------------------------------- soil
// Plowed furrows along u (32 per tile) wobbling slightly, broken clods and soil grain.
float soilH(vec2 uv, out float alb, out float grass) {
  float wob = (fbmP(uv, vec2(6.0, 2.0), 3, 31.0) - 0.5) * 0.06;
  float fv = (uv.y + wob) * 32.0;
  float ridge = 0.5 + 0.5 * cos(fv * 6.2831853);
  ridge = pow(ridge, 1.6);
  float clods = fbmP(uv, vec2(40.0), 3, 37.0);
  float stones = smoothstep(0.78, 0.9, vnoiseP(uv * 96.0, vec2(96.0), 41.0)) * smoothstep(0.55, 0.7, vnoiseP(uv * 24.0, vec2(24.0), 43.0));
  float h = ridge * 0.55 + clods * 0.35 + stones * 0.2;
  alb = clamp(0.62 + 0.3 * clods + 0.22 * ridge + 0.35 * stones - 0.12 * (1.0 - ridge), 0.0, 1.0);
  grass = fbmP(uv, vec2(8.0), 4, 47.0);
  return h;
}

// ---------------------------------------------------------------- snow
// Wind-carved sastrugi: elongated ridges with a gentle windward rise and a crisp lee drop,
// over soft drift dunes.
float snowH(vec2 uv, out float sparkle) {
  vec2 w = uv + 0.05 * vec2(fbmP(uv, vec2(3.0), 3, 51.0), fbmP(uv, vec2(3.0), 3, 52.0)) - 0.025;
  float amp = 0.45 + 0.55 * fbmP(uv, vec2(4.0, 2.0), 3, 53.0);
  float s1 = fract(w.y * 11.0 + fbmP(uv, vec2(2.0, 6.0), 3, 54.0) * 2.4);
  float prof1 = smoothstep(0.0, 0.82, s1) * (1.0 - smoothstep(0.82, 0.95, s1));
  float s2 = fract(w.y * 27.0 + fbmP(uv, vec2(5.0, 12.0), 2, 55.0) * 3.0);
  float prof2 = smoothstep(0.0, 0.8, s2) * (1.0 - smoothstep(0.8, 0.94, s2));
  float dunes = fbmP(uv, vec2(3.0), 3, 56.0);
  float h = prof1 * amp * 0.5 + prof2 * 0.16 * (1.0 - amp * 0.5) + dunes * 0.45;
  float glint = rnd3(floor(uv * RES), vec2(RES), 57.0).x;
  sparkle = smoothstep(0.988, 0.998, glint) * (0.4 + 0.6 * prof1);
  return h;
}

// ---------------------------------------------------------------- canopy
// Dense broadleaf / jungle crowns: two scales of domed crowns with leafy clump relief.
float canopyH(vec2 uv, out float hue, out float ao) {
  vec2 toF;
  vec4 c1 = voronoiP(uv * 9.0, vec2(9.0), 61.0, 0.85, toF);
  float r1 = 0.55 + 0.25 * c1.z;
  float dome1 = sqrt(max(0.0, 1.0 - (c1.x * c1.x) / (r1 * r1))) * (0.75 + 0.35 * c1.w);
  vec4 c2 = voronoiP(uv * 21.0, vec2(21.0), 67.0, 0.9, toF);
  float r2 = 0.5 + 0.3 * c2.z;
  float dome2 = sqrt(max(0.0, 1.0 - (c2.x * c2.x) / (r2 * r2))) * (0.45 + 0.3 * c2.w);
  float leaves = fbmP(uv, vec2(64.0), 3, 71.0);
  float h = max(dome1, dome2 * 0.85) + leaves * 0.18;
  hue = clamp(mix(c1.z, c2.z, 0.35) * 0.8 + leaves * 0.2, 0.0, 1.0);
  ao = smoothstep(0.02, 0.6, h);
  return h;
}

// ---------------------------------------------------------------- water
// Isotropic wind-ripple relief (crisp capillary cusps over soft swell) and a lacy foam mask
// (Voronoi cell walls) for whitecaps, surf and wakes.
float waterH(vec2 uv, out float foam) {
  float h = 0.0;
  float a = 0.5;
  vec2 f = vec2(4.0);
  for (int i = 0; i < 5; i++) {
    float r = 1.0 - abs(vnoiseP(uv * f, f, 81.0 + float(i)) * 2.0 - 1.0);
    h += a * r * r;
    a *= 0.52;
    f *= 2.0;
  }
  vec2 toF;
  vec4 c = voronoiP(uv * 14.0 + 0.6 * vec2(fbmP(uv, vec2(5.0), 2, 90.0), fbmP(uv, vec2(5.0), 2, 91.0)), vec2(14.0), 93.0, 0.9, toF);
  vec4 c2 = voronoiP(uv * 37.0, vec2(37.0), 95.0, 0.9, toF);
  float lace = (1.0 - smoothstep(0.0, 0.12, c.y - c.x)) * 0.7 + (1.0 - smoothstep(0.0, 0.1, c2.y - c2.x)) * 0.5;
  foam = clamp(lace * (0.6 + 0.6 * fbmP(uv, vec2(8.0), 3, 97.0)), 0.0, 1.0);
  return h;
}

float heightOf(vec2 uv, out vec2 extra) {
  float a = 0.0;
  float b = 0.0;
  float h = 0.0;
  if (uKind == 0) h = rockH(uv, a);
  else if (uKind == 1) h = soilH(uv, a, b);
  else if (uKind == 2) h = snowH(uv, a);
  else if (uKind == 3) h = canopyH(uv, a, b);
  else h = waterH(uv, a);
  extra = vec2(a, b);
  return h;
}

void main() {
  vec2 uv = (floor(gl_FragCoord.xy) + 0.5) / RES;
  float e = 1.0 / RES;
  vec2 ex;
  vec2 tmp;
  float h = heightOf(uv, ex);
  float gx = (heightOf(uv + vec2(e, 0.0), tmp) - heightOf(uv - vec2(e, 0.0), tmp)) * 0.5;
  float gy = (heightOf(uv + vec2(0.0, e), tmp) - heightOf(uv - vec2(0.0, e), tmp)) * 0.5;
  // Relief strength (texels per unit height) per map.
  float k = uKind == 0 ? 95.0 : uKind == 1 ? 70.0 : uKind == 2 ? 85.0 : uKind == 3 ? 75.0 : 60.0;
  vec3 n = normalize(vec3(-gx * k, -gy * k, 1.0));
  float a = uKind == 0 || uKind == 4 ? clamp(h * 0.8 + 0.3, 0.0, 1.0) : uKind == 2 ? clamp(h, 0.0, 1.0) : ex.y;
  gl_FragColor = vec4(n.xy * 0.5 + 0.5, ex.x, a);
}
`,_i=`
vec3 detailNormal(vec4 t, float strength) {
  vec2 xy = (t.rg * 2.0 - 1.0) * strength;
  return vec3(xy, sqrt(max(1.0 - dot(xy, xy), 0.04)));
}
// Perturb world normal 'n' with a tangent-space detail normal laid flat on the ground (xz plane).
vec3 groundDetail(vec3 n, vec3 d) {
  return normalize(vec3(n.x + d.x, n.y * d.z, n.z + d.y));
}
// Triplanar whiteout blend after Ben Golus, "Normal Mapping for a Triplanar Shader"
// (github.com/bgolus/Normal-Mapping-for-a-Triplanar-Shader, The Unlicense / public domain):
// per-plane detail normals swizzled into world space.
vec3 triplanarNormal(sampler2D tex, vec3 p, vec3 n, float scale, float strength, out float cav) {
  vec3 w = pow(abs(n), vec3(4.0));
  w /= (w.x + w.y + w.z);
  vec4 tx = texture(tex, p.zy * scale);
  vec4 ty = texture(tex, p.xz * scale);
  vec4 tz = texture(tex, p.xy * scale);
  cav = tx.b * w.x + ty.b * w.y + tz.b * w.z;
  vec3 nx = detailNormal(tx, strength);
  vec3 ny = detailNormal(ty, strength);
  vec3 nz = detailNormal(tz, strength);
  nx = vec3(nx.xy + n.zy, abs(nx.z) * n.x);
  ny = vec3(ny.xy + n.xz, abs(ny.z) * n.y);
  nz = vec3(nz.xy + n.xy, abs(nz.z) * n.z);
  return normalize(nx.zyx * w.x + ny.xzy * w.y + nz.xyz * w.z);
}
`,vi=[`rock`,`soil`,`snow`,`canopy`,`water`],yi=class{rock;soil;snow;canopy;water;bakeMs=0;mapsBaked=0;targets;constructor(e){let t=Math.min(8,e.capabilities.getMaxAnisotropy());this.targets=vi.map(e=>{let n=new ue(512,512,{depthBuffer:!1,format:c,type:E,generateMipmaps:!0,minFilter:h,magFilter:i,wrapS:x,wrapT:x,anisotropy:t});return n.texture.name=`detail-${e}`,n});let[n,r,a,o,s]=this.targets;this.rock=n.texture,this.soil=r.texture,this.snow=a.texture,this.canopy=o.texture,this.water=s.texture,this.bake(e)}bake(e){let t=performance.now(),n=new mi,r=hi({uniforms:{uKind:{value:0}},fragmentShader:gi}),i=r.uniforms.uKind,a=e.getRenderTarget();this.targets.forEach((t,a)=>{i.value=a,n.render(e,r,t),this.mapsBaked++}),e.setRenderTarget(a),r.dispose(),n.dispose(),this.bakeMs=performance.now()-t}dispose(){for(let e of this.targets)e.dispose()}},bi=`
precision highp float;
uniform int uMap;
uniform int uVariant;
${Vn}
#define RES ${Un.size}.0

vec3 L(vec3 c) { return pow(c, vec3(2.2)); }
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.3);
    a *= 0.5;
  }
  return s / 0.9375;
}
// Periodic in x with integer period 'per' (band rows tile along the hull).
float vnoiseP(vec2 p, float per) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x0 = mod(i.x, per);
  float x1 = mod(i.x + 1.0, per);
  return mix(mix(hash12(vec2(x0, i.y)), hash12(vec2(x1, i.y)), u.x), mix(hash12(vec2(x0, i.y + 1.0)), hash12(vec2(x1, i.y + 1.0)), u.x), u.y);
}
float fbmP(vec2 p, float per) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoiseP(p, per);
    p = vec2(p.x * 2.0, p.y * 2.0 + 13.7);
    per *= 2.0;
    a *= 0.5;
  }
  return s / 0.9375;
}
float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

// Seam accumulator: x = recessed groove, y = rivet heads, z = distance to nearest seam (m).
void seam(inout vec3 acc, float d, float t, float row, float pitch) {
  float ad = abs(d);
  acc.x = max(acc.x, 1.0 - smoothstep(0.005, 0.013, ad));
  acc.z = min(acc.z, ad);
  if (pitch > 0.0) {
    float rd = abs(ad - row);
    float c = (fract(t / pitch) - 0.5) * pitch;
    acc.y = max(acc.y, 1.0 - smoothstep(0.008, 0.016, length(vec2(c, rd))));
  }
}

struct Surf { vec3 alb; float ao; float rough; float metal; float wear; float h; };

// ---------------------------------------------------------------- palettes (linear)
vec3 camoA() { return uVariant == 0 ? L(vec3(0.48, 0.47, 0.27)) : L(vec3(0.58, 0.14, 0.11)); }
vec3 camoB() { return uVariant == 0 ? L(vec3(0.31, 0.35, 0.3)) : L(vec3(0.28, 0.29, 0.31)); }
vec3 underCol() { return uVariant == 0 ? L(vec3(0.68, 0.72, 0.7)) : L(vec3(0.42, 0.44, 0.46)); }
vec3 trimCol() { return uVariant == 0 ? L(vec3(0.84, 0.79, 0.66)) : L(vec3(0.88, 0.86, 0.82)); }
vec3 accentCol() { return uVariant == 0 ? L(vec3(0.69, 0.54, 0.27)) : L(vec3(0.07, 0.07, 0.075)); }
vec3 bareCol() { return L(vec3(0.72, 0.73, 0.75)); }

float camoMask(vec2 q) {
  float n = fbm(q * 0.42 + vec2(3.1, 7.7)) + 0.22 * (fbm(q * 1.7 + 11.0) - 0.5);
  return smoothstep(0.55, 0.575, n);
}

void roundel(inout Surf s, vec2 p, float R) {
  float r = length(p) / R;
  if (r > 1.0) return;
  vec3 c;
  if (uVariant == 0) {
    c = r > 0.86 ? trimCol() : r > 0.62 ? L(vec3(0.17, 0.23, 0.3)) : r > 0.4 ? accentCol() : L(vec3(0.3, 0.33, 0.18));
    // cream chevron in the centre (points forward, +z)
    vec2 q = p / R;
    float chev = min(sdSeg(q, vec2(-0.24, -0.12), vec2(0.0, 0.16)), sdSeg(q, vec2(0.24, -0.12), vec2(0.0, 0.16)));
    if (r < 0.4 && chev < 0.07) c = trimCol();
  } else {
    vec2 q = abs(p / R);
    c = r > 0.84 ? accentCol() : r > 0.5 ? L(vec3(0.62, 0.12, 0.1)) : (q.x + q.y < 0.42 ? trimCol() : accentCol());
  }
  s.alb = c;
  s.rough = 0.58;
}

void soot(inout Surf s, float k) {
  s.alb = mix(s.alb, L(vec3(0.075, 0.068, 0.06)), clamp(k, 0.0, 0.9));
  s.rough = mix(s.rough, 0.88, clamp(k, 0.0, 1.0));
}

void finish(inout Surf s, vec3 acc, float chipZone, vec2 q, float bareRivets) {
  // Wear: chipped paint revealing bare aluminium (leading edges, seams, cowl lip, walkways).
  float n = fbm(q * 7.0 + 5.0) + 0.1 * vnoise(q * 48.0);
  float wear = smoothstep(0.86 - chipZone * 0.52, 0.885 - chipZone * 0.52, n) * step(0.02, chipZone + 0.04);
  wear = max(wear, acc.y * bareRivets * step(0.55, hash12(floor(q * 11.0))));
  s.wear = wear;
  s.alb = mix(s.alb, bareCol(), wear);
  s.rough = mix(s.rough, 0.26 + 0.06 * vnoise(q * 30.0), wear);
  s.metal = mix(s.metal, 0.86, wear);
  // Dirt in the seams + fastener rings, grime darkening.
  s.ao = min(s.ao, 1.0 - acc.x * 0.45 - acc.y * 0.12);
  s.alb *= 1.0 - acc.x * 0.35;
  s.rough = min(1.0, s.rough + acc.x * 0.12);
  s.h += acc.y * 0.75 - acc.x;
}

// ---------------------------------------------------------------- planform (X = |x|, Z = z)
Surf planform(float X, float Z, bool top, bool full) {
  Surf s;
  s.alb = top ? camoA() : underCol();
  s.ao = 1.0;
  s.rough = 0.7;
  s.metal = 0.08;
  s.wear = 0.0;
  s.h = 0.0;
  vec3 acc = vec3(0.0, 0.0, 9.0);
  float chipZone = 0.1;
  float leDist = 9.0;
  float fw = fusHalfW(Z);
  bool onFus = X < fw;
  vec2 q = vec2(X, Z);

  float ws = (X - uWing.x) / uWing.y;
  float wsc = clamp(ws, 0.0, 1.0);
  float wc = wingChord(wsc);
  float le = wingQz(wsc) + 0.25 * wc;
  float frac = (le - Z) / wc;
  bool onWing = !onFus && ws > -0.06 && ws < 1.03 && frac > -0.08 && frac < 1.08;
  float ts = (X - uTail.x) / uTail.y;
  float tsc = clamp(ts, 0.0, 1.0);
  float tc = tailChord(tsc);
  float tle = uTail.w + 0.25 * tc;
  float tfrac = (tle - Z) / tc;
  bool onTail = !onFus && !onWing && ts > -0.06 && ts < 1.03 && tfrac > -0.08 && tfrac < 1.08;

  if (full && top) s.alb = mix(camoA(), camoB(), camoMask(q));

  if (onWing) {
    leDist = le - Z;
    seam(acc, (frac - 0.14) * wc, X, 0.035, 0.085);
    seam(acc, (frac - 0.62) * wc, X, 0.035, 0.085);
    float rx = X - uWing.x;
    if (frac > 0.14 && frac < 0.62 && ws < 0.94) seam(acc, (fract(rx / 0.48 + 0.5) - 0.5) * 0.48, Z, 0.0, 0.08);
    bool ail = ws > 0.5 && ws < 0.92;
    bool flap = ws > 0.03 && ws < 0.47;
    if ((ail || flap) && frac > 0.62) seam(acc, (frac - 0.76) * wc, X, 0.0, 0.06);
    if (frac > 0.76) {
      seam(acc, (ws - 0.5) * uWing.y, Z, 0.0, 0.0);
      seam(acc, (ws - 0.92) * uWing.y, Z, 0.0, 0.0);
      seam(acc, (ws - 0.03) * uWing.y, Z, 0.0, 0.0);
      seam(acc, (ws - 0.47) * uWing.y, Z, 0.0, 0.0);
    }
    // Gun bay + ammunition hatches over the wing gun
    float hb = sdBox(vec2(X - uMarks.w, Z - (le - 0.34 * wc)), vec2(0.3, 0.2), 0.05);
    seam(acc, hb, X + Z, 0.03, 0.07);
    float ab = sdBox(vec2(X - uMarks.w - 0.72, Z - (le - 0.36 * wc)), vec2(0.3, 0.16), 0.04);
    seam(acc, ab, X + Z, 0.03, 0.07);
    if (hb < 0.0 || ab < 0.0) chipZone = 0.3;
    if (!top) {
      // Main gear well door + leg door
      float gw = length(vec2(X - uWing.x - 1.05, Z - (le - 0.38 * wc))) - 0.44;
      seam(acc, gw, atan(Z - le, X - uWing.x - 1.05) * 0.44, 0.03, 0.075);
      float leg = sdBox(vec2(X - uWing.x - 0.55, Z - (le - 0.38 * wc)), vec2(0.42, 0.13), 0.03);
      seam(acc, leg, X, 0.0, 0.0);
      if (gw < 0.0 && full) s.alb *= 0.93;
    }
    if (full) {
      // Wingtip trim + roundels
      if (X > uWing.x + uWing.y - 0.36) s.alb = uVariant == 0 ? trimCol() : accentCol();
      float rs = ((top ? uMarks.x : uMarks.y) - uWing.x) / uWing.y;
      float rc = wingChord(rs);
      vec2 rp = vec2(X - (top ? uMarks.x : uMarks.y), Z - (wingQz(rs) + 0.25 * rc - 0.47 * rc));
      roundel(s, rp, min(0.52, 0.33 * rc));
      // Walkway (top) with scuffed grip
      if (top && X > uWing.x + 0.06 && X < uWing.x + 0.52 && frac > 0.1 && frac < 0.64) {
        float edge = min(min(X - uWing.x - 0.06, uWing.x + 0.52 - X), min((frac - 0.1) * wc, (0.64 - frac) * wc));
        s.alb = edge < 0.022 ? trimCol() * 0.8 : L(vec3(0.12, 0.12, 0.115)) * (0.85 + 0.3 * vnoise(q * 140.0));
        s.rough = 0.92;
        chipZone = 0.32;
      }
      // Wrap the upper camouflage a hand-span around the leading edge
      if (!top && leDist < 0.05) s.alb = mix(camoA(), camoB(), camoMask(q));
    }
    if (top && X > uWing.x + 0.06 && X < uWing.x + 0.52 && frac > 0.1 && frac < 0.64) s.h += (vnoise(q * 160.0) - 0.5) * 0.35;
  } else if (onTail) {
    leDist = tle - Z;
    seam(acc, (tfrac - 0.3) * tc, X, 0.03, 0.08);
    seam(acc, (tfrac - 0.7) * tc, X, 0.0, 0.06);
    if (tfrac < 0.7) seam(acc, (fract((X - uTail.x) / 0.32 + 0.5) - 0.5) * 0.32, Z, 0.0, 0.07);
    if (full && uVariant == 1 && ts > 0.75) s.alb = accentCol();
  } else if (onFus) {
    // Fuselage frames, cowl seams, stringer
    if (Z < uBody.y) seam(acc, (fract((Z - uBody.z) / 0.55) - 0.5) * 0.55, X, 0.0, 0.075);
    seam(acc, Z - uBody.y, X, 0.04, 0.1);
    seam(acc, Z - uBody.y - 0.85, X, 0.04, 0.14);
    seam(acc, X - fw * 0.62, Z, 0.0, 0.08);
    if (Z > uBody.x - 0.36) chipZone = max(chipZone, smoothstep(uBody.x - 0.22, uBody.x - 0.04, Z) * 0.8);
    float cock = length(vec2(X / 0.37, (Z - uBody.w) / 0.98));
    float fuel = length(vec2(X, Z - (uBody.y - 0.35))) - 0.07;
    seam(acc, fuel, Z, 0.0, 0.0);
    if (full) {
      if (Z > uBody.x - 0.36 && Z < uBody.x - 0.14) s.alb = uVariant == 0 ? trimCol() : accentCol();
      if (top) {
        if (X < 0.38 && Z > uBody.w + 0.95 && Z < uBody.y + 0.2) {
          s.alb = L(vec3(0.15, 0.16, 0.12));
          s.rough = 0.86;
        }
        if (Z > uBody.z + 1.85 && Z < uBody.z + 2.28) s.alb = uVariant == 0 ? trimCol() : L(vec3(0.82, 0.8, 0.76));
        if (cock < 1.0) {
          s.alb = L(vec3(0.1, 0.13, 0.11)) * (0.6 + 0.4 * smoothstep(0.4, 1.0, cock));
          s.ao = 0.35 + 0.4 * smoothstep(0.3, 1.0, cock);
          s.rough = 0.8;
        }
        if (fuel < 0.0) {
          s.alb = accentCol();
          s.metal = 0.7;
          s.rough = 0.35;
        }
      } else {
        // Oil streaks blown back along the belly (glossy) + radiator grime
        float t = uBody.y - Z;
        if (t > 0.0) {
          float oil = exp(-t / 3.2) * (1.0 - smoothstep(0.08, 0.45, X)) * (0.4 + 0.6 * smoothstep(0.35, 0.8, vnoise(vec2(X * 26.0, Z * 0.9))));
          s.alb = mix(s.alb, L(vec3(0.16, 0.12, 0.08)), oil * 0.85);
          s.rough = mix(s.rough, 0.28, oil);
        }
        if (Z > -0.9 && Z < 0.9 && X < 0.3) s.alb *= 0.8;
      }
    }
    if (cock < 1.05) seam(acc, (cock - 1.0) * 0.37, Z, 0.0, 0.0);
  }
  if (full) {
    // Exhaust soot over the wing roots / shoulders, trailing aft of the stubs
    float tAft = uBody.y + 0.85 - Z;
    if (tAft > 0.0 && top) {
      float wid = 0.08 + 0.06 * tAft;
      float across = (X - fw - 0.04) / wid;
      float streak = 0.55 + 0.45 * vnoise(vec2(X * 30.0, Z * 1.6));
      soot(s, exp(-across * across) * exp(-tAft / 2.4) * smoothstep(0.0, 0.3, tAft) * streak);
    }
    // Faded, dusty paint
    s.alb *= 0.9 + 0.2 * fbm(q * 0.9 + 21.0);
    s.rough += 0.06 * (fbm(q * 3.0 + 4.0) - 0.5);
  }
  chipZone = max(chipZone, 1.0 - smoothstep(0.012, 0.15, leDist));
  chipZone = max(chipZone, (1.0 - smoothstep(0.0, 0.04, acc.z)) * 0.26);
  finish(s, acc, chipZone, q, 0.5);
  return s;
}

// ---------------------------------------------------------------- side view (Z = z, Y = y)
Surf sideView(float Z, float Y, bool full) {
  Surf s;
  s.ao = 1.0;
  s.rough = 0.7;
  s.metal = 0.08;
  s.wear = 0.0;
  s.h = 0.0;
  vec3 acc = vec3(0.0, 0.0, 9.0);
  float chipZone = 0.1;
  float fw = fusHalfW(Z);
  vec2 q = vec2(Z, Y);
  // Unroll the side onto the planform camouflage so the shoulders stay continuous.
  vec2 cq = vec2(fw + max(0.0, 0.75 - Y), Z);
  float yd = -0.2 + 0.05 * sin(Z * 1.9) + 0.07 * (fbm(vec2(Z * 0.8, 3.0)) - 0.5);
  float under = 1.0 - smoothstep(yd - 0.025, yd + 0.025, Y);
  s.alb = full ? mix(mix(camoA(), camoB(), camoMask(cq)), underCol(), under) : vec3(0.5);

  float fs = (Y - uFin.x) / uFin.y;
  float fc = finChord(clamp(fs, 0.0, 1.0));
  float fle = finQz(clamp(fs, 0.0, 1.0)) + 0.25 * fc;
  float ffrac = (fle - Z) / fc;
  bool onFin = fs > -0.12 && fs < 1.03 && ffrac > -0.08 && ffrac < 1.08 && Z < uBody.z + 1.9;
  float leDist = 9.0;
  if (onFin && fs > 0.0) {
    leDist = fle - Z;
    seam(acc, (ffrac - 0.3) * fc, Y, 0.03, 0.08);
    seam(acc, (ffrac - 0.68) * fc, Y, 0.0, 0.06);
    if (ffrac < 0.68) seam(acc, (fract((Y - uFin.x) / 0.3 + 0.5) - 0.5) * 0.3, Z, 0.0, 0.07);
    if (full) {
      if (uVariant == 0) {
        if (fs > 0.6 && fs < 0.74) s.alb = trimCol();
        else if (fs > 0.74 && fs < 0.81) s.alb = accentCol();
      } else {
        if (fs > 0.75) s.alb = accentCol();
        else if (fs > 0.62 && fs < 0.68) s.alb = trimCol();
      }
    }
  } else {
    if (Z < uBody.y) {
      seam(acc, (fract((Z - uBody.z) / 0.55) - 0.5) * 0.55, Y, 0.0, 0.075);
      seam(acc, Y - 0.42, Z, 0.035, 0.08);
      seam(acc, Y + 0.38, Z, 0.035, 0.08);
    } else {
      seam(acc, Y, Z, 0.0, 0.12);
    }
    seam(acc, Z - uBody.y, Y, 0.04, 0.1);
    seam(acc, Z - uBody.y - 0.85, Y, 0.04, 0.14);
    // Inspection hatches
    float h1 = length(vec2(Z - uBody.y + 1.45, Y + 0.3)) - 0.11;
    seam(acc, h1, atan(Y + 0.3, Z - uBody.y + 1.45) * 0.11, 0.025, 0.05);
    float h2 = sdBox(vec2(Z - uBody.z - 1.1, Y - 0.12), vec2(0.22, 0.14), 0.03);
    seam(acc, h2, Z + Y, 0.025, 0.06);
    if (Z > uBody.x - 0.36) chipZone = max(chipZone, smoothstep(uBody.x - 0.22, uBody.x - 0.04, Z) * 0.8);
    if (Z > uBody.w - 0.6 && Z < uBody.w + 0.45 && Y > 0.45) chipZone = max(chipZone, 0.4);
    if (full) {
      if (Z > uBody.x - 0.36 && Z < uBody.x - 0.14) s.alb = uVariant == 0 ? trimCol() : accentCol();
      if (Z > uBody.z + 1.85 && Z < uBody.z + 2.28 && under < 0.5) s.alb = uVariant == 0 ? trimCol() : L(vec3(0.82, 0.8, 0.76));
      roundel(s, vec2(Z - uMarks.z, Y - 0.12), uVariant == 0 ? 0.36 : 0.3);
      if (uVariant == 0) {
        // Squadron letter "W" (mirror-symmetric, reads on both sides)
        vec2 p = vec2(Z - (uMarks.z - 0.78), Y - 0.12) / 0.24;
        float w = min(min(sdSeg(p, vec2(-1.0, 1.0), vec2(-0.5, -1.0)), sdSeg(p, vec2(-0.5, -1.0), vec2(0.0, 0.35))),
                      min(sdSeg(p, vec2(0.0, 0.35), vec2(0.5, -1.0)), sdSeg(p, vec2(0.5, -1.0), vec2(1.0, 1.0))));
        if (w < 0.16) s.alb = trimCol();
      } else {
        float band = abs((Z - uMarks.z + 0.75) + (Y - 0.1) * 0.6);
        if (band < 0.09 && under < 0.5) s.alb = trimCol();
      }
      // Exhaust soot from the stubs (heavy, streaky, rising slightly as it trails aft)
      float tAft = uBody.y + 0.85 - Z;
      if (tAft > -0.55) {
        float t = max(tAft, 0.0);
        float yc = 0.08 + 0.05 * t;
        float wid = 0.07 + 0.07 * t;
        float across = (Y - yc) / wid;
        float streak = 0.5 + 0.5 * smoothstep(0.3, 0.75, vnoise(vec2(Z * 1.4, Y * 28.0)));
        float k = exp(-across * across) * (tAft > 0.0 ? exp(-t / 2.6) : 1.0) * streak;
        if (tAft < 0.0) k *= smoothstep(-0.55, -0.3, tAft) * 0.8;
        soot(s, k * 1.15);
      }
      // Rain / drip streaks below seams
      s.alb *= 1.0 - 0.1 * smoothstep(0.55, 0.85, fbm(vec2(Z * 7.0, Y * 0.6)));
    }
  }
  if (full) {
    s.alb *= 0.9 + 0.2 * fbm(q * 0.9 + 21.0);
    s.rough += 0.06 * (fbm(q * 3.0 + 4.0) - 0.5);
  }
  chipZone = max(chipZone, 1.0 - smoothstep(0.012, 0.15, leDist));
  chipZone = max(chipZone, (1.0 - smoothstep(0.0, 0.04, acc.z)) * 0.26);
  finish(s, acc, chipZone, q, 0.5);
  return s;
}

// ---------------------------------------------------------------- band (a tiles, b top→bottom)
Surf band(float a, float b, bool full) {
  Surf s;
  s.ao = 1.0;
  s.metal = 0.08;
  s.wear = 0.0;
  s.h = 0.0;
  vec3 acc = vec3(0.0, 0.0, 9.0);
  float chipZone = 0.12;
  if (uVariant == 0) {
    // Riveted steel plating (8 m × 6 m per tile), staggered plates, welded strap.
    vec2 q = vec2(a * 8.0, b * 6.0);
    float row = floor(q.y / 1.5);
    float stagger = mod(row, 2.0) * 1.0;
    seam(acc, (fract((q.x + stagger) / 2.0 + 0.5) - 0.5) * 2.0, q.y, 0.06, 0.12);
    seam(acc, (fract(q.y / 1.5 + 0.5) - 0.5) * 1.5, q.x, 0.06, 0.12);
    s.alb = L(vec3(0.42, 0.43, 0.44));
    s.rough = 0.5;
    s.metal = 0.75;
    if (full) {
      float streak = smoothstep(0.5, 0.85, fbmP(vec2(q.x * 3.0, q.y * 0.25), 24.0));
      s.alb *= 1.0 - 0.3 * streak;
      s.rough += 0.2 * streak + 0.08 * (fbmP(q * 2.0, 16.0) - 0.5);
      s.ao = 1.0 - 0.25 * streak;
    }
    chipZone = max(chipZone, (1.0 - smoothstep(0.0, 0.08, acc.z)) * 0.5);
    float n = fbmP(q * vec2(7.0, 7.0), 56.0);
    s.wear = smoothstep(0.84 - chipZone * 0.4, 0.865 - chipZone * 0.4, n);
    s.rough = mix(s.rough, 0.24, s.wear);
    s.alb = mix(s.alb, bareCol(), s.wear);
    s.ao = min(s.ao, 1.0 - acc.x * 0.5);
    s.alb *= 1.0 - acc.x * 0.4;
    s.h = acc.y * 0.75 - acc.x;
    return s;
  }
  // Crimson: Sky-Zeppelin / tether-balloon doped fabric over riveted girders (11 m × 39 m per tile).
  vec2 q = vec2(a * 11.0, b * 39.0);
  float frame = (fract(q.x / 5.5 + 0.5) - 0.5) * 5.5;
  float lite = (fract(q.x / 2.75) - 0.5) * 2.75;
  float gore = (fract(q.y / 3.25 + 0.5) - 0.5) * 3.25;
  float girder = 1.0 - smoothstep(0.12, 0.2, abs(frame));
  seam(acc, abs(frame) - 0.2, q.y, 0.07, 0.16);
  seam(acc, gore, q.x, 0.0, 0.0);
  seam(acc, lite, q.y, 0.0, 0.0);
  bool silver = b < 0.31;
  s.alb = silver ? L(vec3(0.6, 0.61, 0.6)) : L(vec3(0.5, 0.13, 0.1));
  s.rough = silver ? 0.42 : 0.74;
  s.metal = silver ? 0.55 : 0.04;
  if (b > 0.31 && b < 0.345) {
    s.alb = L(vec3(0.07, 0.07, 0.075));
    s.rough = 0.6;
    s.metal = 0.1;
  }
  if (girder > 0.0) {
    s.alb = mix(s.alb, L(vec3(0.55, 0.56, 0.58)), girder);
    s.metal = mix(s.metal, 0.8, girder);
    s.rough = mix(s.rough, 0.35, girder);
  }
  if (full) {
    // Sun-faded upper fabric, rain streaks below every frame, and stitched repair patches.
    float fade = (1.0 - smoothstep(0.3, 0.7, b)) * 0.25;
    if (!silver) s.alb = mix(s.alb, L(vec3(0.66, 0.36, 0.32)), fade);
    float streak = smoothstep(0.5, 0.85, fbmP(vec2(q.x * 2.2, q.y * 0.12), 24.0));
    s.alb *= 1.0 - 0.28 * streak;
    s.rough += 0.1 * streak;
    vec2 cell = floor(vec2(q.x / 2.75, q.y / 3.25));
    float pr = hash12(mod(cell, vec2(4.0, 64.0)) + 3.7);
    if (pr > 0.86) {
      vec2 c = (vec2(fract(q.x / 2.75), fract(q.y / 3.25)) - 0.5) * vec2(2.75, 3.25);
      float pd = sdBox(c, vec2(0.7, 0.55), 0.05);
      if (pd < 0.0) s.alb *= silver ? 0.86 : 1.18;
      seam(acc, pd, c.x + c.y, 0.0, 0.07);
    }
  }
  // Fabric weave + slight sag between frames
  s.h += (vnoiseP(q * vec2(24.0, 6.0), 264.0) - 0.5) * 0.18 - 0.25 * (1.0 - girder) * smoothstep(0.0, 2.75, abs(frame));
  s.h += girder * 0.6;
  chipZone = max(chipZone, girder * 0.5);
  float n = fbmP(q * 6.0, 66.0);
  float wear = smoothstep(0.86 - chipZone * 0.52, 0.885 - chipZone * 0.52, n) * girder;
  s.wear = wear;
  s.alb = mix(s.alb, bareCol(), wear);
  s.rough = mix(s.rough, 0.26, wear);
  s.metal = mix(s.metal, 0.86, wear);
  s.ao = min(s.ao, 1.0 - acc.x * 0.4);
  s.alb *= 1.0 - acc.x * 0.3;
  s.h += acc.y * 0.75 - acc.x;
  return s;
}

Surf surfAt(vec2 uv, bool full) {
  if (uv.y >= 0.5) {
    bool top = uv.x < 0.5;
    float X = fract(uv.x * 2.0) * 6.0;
    float Z = -5.5 + (uv.y - 0.5) * 2.0 * 10.0;
    return planform(X, Z, top, full);
  }
  if (uv.y >= 0.25) return sideView(-5.5 + uv.x * 10.0, -1.0 + (uv.y - 0.25) * 4.0 * 3.0, full);
  return band(uv.x, uv.y * 4.0, full);
}

void main() {
  vec2 uv = (floor(gl_FragCoord.xy) + 0.5) / RES;
  if (uMap == 1) {
    float e = 1.0 / RES;
    float hc = surfAt(uv, false).h;
    float hx = surfAt(uv + vec2(e, 0.0), false).h - surfAt(uv - vec2(e, 0.0), false).h;
    float hy = surfAt(uv + vec2(0.0, e), false).h - surfAt(uv - vec2(0.0, e), false).h;
    vec3 n = normalize(vec3(-hx * 0.9, -hy * 0.9, 1.0));
    gl_FragColor = vec4(n.xy * 0.5 + 0.5, clamp(hc * 0.5 + 0.5, 0.0, 1.0), 1.0);
    return;
  }
  Surf s = surfAt(uv, true);
  if (uMap == 0) gl_FragColor = vec4(pow(clamp(s.alb, 0.0, 1.0), vec3(1.0 / 2.2)), clamp(s.ao, 0.0, 1.0));
  else gl_FragColor = vec4(clamp(s.rough, 0.04, 1.0), clamp(s.metal, 0.0, 1.0), s.wear, 1.0);
}
`,xi=[`albedo`,`normal`,`rm`],Si=class{windward;crimson;bakeMs=0;mapsBaked=0;constructor(e){let t=Math.min(8,e.capabilities.getMaxAnisotropy()),n=e=>{let n=xi.map(n=>{let r=new ue(Un.size,Un.size,{depthBuffer:!1,format:c,type:E,generateMipmaps:!0,minFilter:h,magFilter:i,wrapS:x,wrapT:ee,anisotropy:t});return r.texture.name=`airframe-${e}-${n}`,r}),[r,a,o]=n;return{albedo:r.texture,normal:a.texture,rm:o.texture,targets:n}};this.windward=n(`windward`),this.crimson=n(`crimson`),this.bake(e)}bake(e){let t=performance.now(),n=new mi,r=Hn(Pn),i=Hn(Fn),a=hi({uniforms:{uMap:{value:0},uVariant:{value:0},...r},fragmentShader:bi}),o=e.getRenderTarget(),s=a.uniforms;[this.windward,this.crimson].forEach((t,o)=>{let c=o===0?r:i;for(let[e,t]of Object.entries(c)){let n=s[e];n&&(n.value=t.value)}s.uVariant.value=o,t.targets.forEach((t,r)=>{s.uMap.value=r,n.render(e,a,t),this.mapsBaked++})}),e.setRenderTarget(o),a.dispose(),n.dispose(),this.bakeMs=performance.now()-t}dispose(){for(let e of[this.windward,this.crimson])for(let t of e.targets)t.dispose()}},Ci={min:-100,range:2500},wi=`
uniform float uHalf;
varying float vY;
void main() {
  vY = position.y;
  gl_Position = vec4(position.x / uHalf, position.z / uHalf, 0.0, 1.0);
}
`,Ti=`
uniform vec2 uHRange;
varying float vY;
void main() {
  gl_FragColor = vec4((vY - uHRange.x) / uHRange.y, 0.0, 0.0, 1.0);
}
`,Ei=`
uniform sampler2D tHeight;
uniform vec2 uHRange;
uniform float uCell;
uniform vec2 uSunXZ;
uniform float uWater;
varying vec2 vUv;
#define RES 512.0

float H(vec2 uv) { return textureLod(tHeight, uv, 0.0).r * uHRange.y + uHRange.x; }

void main() {
  vec2 uv = vUv;
  float h0 = H(uv);
  // R: steepest horizon toward the sun azimuth.
  float hb = h0 + 2.5;
  float best = 0.0;
  float d = 0.6;
  float st = 0.6;
  for (int i = 0; i < 48; i++) {
    vec2 p = uv + uSunXZ * (d / RES);
    if (p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0) break;
    best = max(best, (H(p) - hb) / (d * uCell));
    st *= 1.08;
    d += st;
  }
  // G: multi-radius horizon occlusion (8 directions × 3 radii).
  float occ = 0.0;
  for (int r = 0; r < 3; r++) {
    float rad = r == 0 ? 1.5 : r == 1 ? 4.0 : 10.0;
    for (int k = 0; k < 8; k++) {
      float a = float(k) * 0.7853982 + float(r) * 0.39;
      float dh = H(uv + vec2(cos(a), sin(a)) * rad / RES) - h0;
      float t = max(dh, 0.0) / (rad * uCell);
      occ += t / (1.0 + t);
    }
  }
  float ao = clamp(1.0 - occ / 24.0 * 1.7, 0.0, 1.0);
  // B: curvature (Laplacian at two radii, ~20 m and ~45 m on Fjordglass).
  vec2 e1 = vec2(1.5 / RES, 0.0);
  vec2 e2 = vec2(3.5 / RES, 0.0);
  float lap1 = h0 - 0.25 * (H(uv + e1) + H(uv - e1) + H(uv + e1.yx) + H(uv - e1.yx));
  float lap2 = h0 - 0.25 * (H(uv + e2) + H(uv - e2) + H(uv + e2.yx) + H(uv - e2.yx));
  float curv = clamp(0.5 + (lap1 + 0.5 * lap2) / (uCell * 0.6), 0.0, 1.0);
  // A: soft shore / waterline proximity (disc average of a 7 m wet band).
  float wet = clamp(1.0 - (h0 - uWater) / 7.0, 0.0, 1.0);
  for (int k = 0; k < 8; k++) {
    float a = float(k) * 0.7853982;
    wet += clamp(1.0 - (H(uv + vec2(cos(a), sin(a)) * 3.0 / RES) - uWater) / 7.0, 0.0, 1.0);
  }
  wet /= 9.0;
  gl_FragColor = vec4(best / (1.0 + best), ao, curv, wet);
}
`;function Di(e,t){let n=Cn(e),r={depthBuffer:!1,format:c,generateMipmaps:!1,minFilter:i,magFilter:i,wrapS:ee,wrapT:ee},a=new ue(512,512,{...r,type:n?k:E});a.texture.name=`${t}-height`;let o=new ue(512,512,{...r,type:E});return o.texture.name=`${t}-light`,{height:a,light:o}}function Oi(t,n,r,i,a,o){let c=t.getRenderTarget(),l=new d({uniforms:{uHalf:{value:i},uHRange:{value:new e(Ci.min,Ci.range)}},vertexShader:wi,fragmentShader:Ti,side:2,depthTest:!1,depthWrite:!1}),u=new s,m=new p(r,l);m.frustumCulled=!1,u.add(m);let h=new f(-1,1,1,-1,0,1);t.setRenderTarget(n.height),t.render(u,h),l.dispose();let g=Math.hypot(o[0],o[2])||1,_=new mi,v=hi({uniforms:{tHeight:{value:n.height.texture},uHRange:{value:new e(Ci.min,Ci.range)},uCell:{value:2*i/512},uSunXZ:{value:new e(o[0]/g,o[2]/g)},uWater:{value:a}},fragmentShader:Ei});_.render(t,v,n.light),_.dispose(),t.setRenderTarget(c)}var ki=`
attribute float aDepth;
varying vec3 vWorld;
varying float vDepth;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vDepth = aDepth;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ai=`
${kn}
${An}
${jn}
${_i}
uniform float uDetail;
uniform float uWaterLevel;
uniform sampler2D tHeight;
uniform sampler2D tWater;
uniform vec2 uHRange;
uniform float uHalf;
uniform vec4 uWakes[4];
varying vec3 vWorld;
varying float vDepth;

vec2 waveGrad(vec2 p, vec2 dir, float freq, float speed, float amp) {
  float ph = dot(p, dir) * freq + uTime * speed;
  return dir * cos(ph) * amp * freq;
}
float waveH(vec2 p, vec2 dir, float freq, float speed) {
  return sin(dot(p, dir) * freq + uTime * speed);
}

#ifdef MODE_CLOUDSEA
// Alpine cloud sea: an opaque, slowly churning billow deck lit from above.
float billows(vec2 p) {
  vec2 drift = uWind * uTime * 0.6;
  float b = fbm3(p * 0.0045 + drift * 0.0045);
  b += 0.5 * fbm3(p * 0.013 - drift * 0.009 + 4.0);
  return b / 1.5;
}
void main() {
  vec2 p = vWorld.xz;
  float h = billows(p);
  float e = 6.0;
  float hx = billows(p + vec2(e, 0.0)) - h;
  float hz = billows(p + vec2(0.0, e)) - h;
  vec3 n = normalize(vec3(-hx * 40.0, 1.0, -hz * 40.0));
  vec3 v = normalize(cameraPosition - vWorld);
  float wrapL = clamp(dot(n, uSunDir) * 0.6 + 0.4, 0.0, 1.0);
  // The volumetric layer supplies the sunlit billow crowns; this deck is the shadowed body
  // glimpsed in the valleys between them.
  float lit = smoothstep(0.1, 1.0, wrapL * 0.65 + h * 0.6) * 0.55;
  // Under a squall the overcast already dims the deck: don't stack the volumetric cloud shadow
  // on top (that double darkening read as a black hole in the mid-distance).
  vec3 col = mix(uCloudShade, uCloudLit, lit) * (1.0 - 0.35 * (1.0 - 0.75 * uStorm) * cloudShadow(vWorld));
  float back = pow(max(dot(-v, uSunDir), 0.0), 2.0);
  col += uSunColor * pow(1.0 - max(dot(n, v), 0.0), 3.0) * (0.08 + 0.3 * back);
  // Valleys between billows fall into soft blue shadow
  col *= 0.74 + 0.26 * smoothstep(0.25, 0.65, h);
  // Storm: diffuse overcast light fills the deck, increasingly with distance (aerial perspective).
  float dist = length(cameraPosition - vWorld);
  float lift = uStorm * (0.35 + 0.5 * smoothstep(120.0, 700.0, dist));
  col = mix(col, mix(uCloudShade, uCloudLit, 0.6) * (0.9 + 0.1 * h), lift * 0.7);
  gl_FragColor = vec4(applyAtmosphere(col, vWorld), 1.0);
}
#else

// Per-pixel water depth from the terrain's baked height map (analytic vertex depth outside it).
float waterDepth(vec2 p) {
  vec2 uv = p / (2.0 * uHalf) + 0.5;
  vec2 edge = min(uv, 1.0 - uv);
  float inside = smoothstep(0.0, 0.01, min(edge.x, edge.y));
  float hT = texture(tHeight, clamp(uv, 0.0, 1.0)).r * uHRange.y + uHRange.x;
  return mix(vDepth, uWaterLevel - hT, inside);
}

#ifdef MODE_SEA
// Foaming wake behind each ship: churned centre line + diverging Kelvin arms + bow wave.
float wakeFoam(vec2 p, float lace) {
  float foam = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 w = uWakes[i];
    if (w.w <= 0.0) continue;
    vec2 fwd = vec2(sin(w.z), cos(w.z));
    vec2 rel = p - w.xy;
    float along = dot(rel, fwd);
    float across = dot(rel, vec2(fwd.y, -fwd.x));
    float halfL = w.w * 0.5;
    float beam = w.w * 0.11;
    // Bow wave / hull wash hugging the hull.
    float hull = length(vec2(across / (beam * 1.6), along / (halfL * 1.1)));
    foam += (1.0 - smoothstep(0.85, 1.35, hull)) * smoothstep(0.6, 0.95, hull) * 0.9;
    float t = -(along + halfL * 0.9);
    if (t > 0.0) {
      float fade = exp(-t / (w.w * 3.2));
      float width = beam * 0.9 + t * 0.07;
      float core = exp(-(across * across) / (width * width));
      float armX = abs(across) - (beam * 0.6 + t * 0.34);
      float arms = exp(-(armX * armX) / (4.0 + t * 0.12)) * 0.75;
      foam += (core * (0.55 + 0.45 * lace) + arms * lace) * fade;
    }
  }
  return clamp(foam, 0.0, 1.0);
}
#endif

void main() {
  vec2 p = vWorld.xz;
  float depth = max(waterDepth(p), 0.0);
#ifdef MODE_SEA
  float amp = (1.0 + uStorm * 1.6) * smoothstep(0.0, 6.0, depth + 1.0);
  vec2 g = waveGrad(p, normalize(vec2(0.3, 1.0)), 0.045, 0.9, 0.55 * amp);
  g += waveGrad(p, normalize(vec2(-0.8, 0.6)), 0.09, 1.1, 0.32 * amp);
  g += waveGrad(p, normalize(vec2(0.9, 0.2)), 0.19, 1.6, 0.14 * amp);
  float swell = waveH(p, normalize(vec2(0.3, 1.0)), 0.045, 0.9) * 0.6 + waveH(p, normalize(vec2(-0.8, 0.6)), 0.09, 1.1) * 0.4;
  vec2 flow = uWind * 0.04 + vec2(0.35, 0.25);
  float rs = 1.0 + uStorm * 0.8;
#else
  float amp = 1.0;
  vec2 g = waveGrad(p, normalize(vec2(0.3, 1.0)), 0.21, 1.4, 0.1);
  g += waveGrad(p, normalize(vec2(-0.8, 0.6)), 0.37, 1.9, 0.05);
  float swell = 0.0;
  vec2 flow = vec2(0.0, 0.9);
  float rs = 0.55;
#endif
  // Scrolling ripple octaves (crossing directions keep the pattern from sliding visibly).
  vec4 r1 = texture(tWater, p / 61.0 + flow * uTime * 0.012);
  vec3 rn = detailNormal(r1, 0.55 * rs);
  vec2 rg = rn.xy;
  float lace = r1.b;
  if (uDetail > 0.5) {
    vec4 r2 = texture(tWater, p / 17.0 * mat2(0.8, -0.6, 0.6, 0.8) - flow.yx * uTime * 0.03);
    rg += detailNormal(r2, 0.45 * rs).xy;
    lace = max(lace, r2.b * 0.8);
  }
  if (uDetail > 1.5) {
    vec4 r3 = texture(tWater, p / 4.7 * mat2(0.6, 0.8, -0.8, 0.6) + flow * uTime * 0.07);
    rg += detailNormal(r3, 0.3 * rs).xy;
  }
  g += rg * 0.55;
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 v = normalize(cameraPosition - vWorld);
  float nv = max(dot(n, v), 0.0);
  float fres = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
  vec3 r = reflect(-v, n);
  r.y = abs(r.y);
  vec3 refl = skyRadiance(r, false);
  float sunVis = 1.0 - 0.82 * cloudShadow(vWorld);
  float ndl = max(dot(n, uSunDir), 0.0);
  float nf = vnoise(p * 0.09);

#ifdef MODE_SEA
  // Deep steel-navy ocean → teal mid-water → luminous emerald-turquoise shallows over sand,
  // broken by dark reef shelves.
  float reef = smoothstep(0.5, 0.7, vnoise(p * 0.018) * 0.7 + nf * 0.3);
  vec3 shallow = mix(vec3(0.09, 0.46, 0.38), vec3(0.025, 0.16, 0.14), reef * 0.85);
  vec3 sandy = vec3(0.32, 0.62, 0.5);
  vec3 mid = vec3(0.012, 0.11, 0.15);
  vec3 deep = vec3(0.006, 0.026, 0.06);
  vec3 body = mix(sandy, shallow, smoothstep(0.3, 2.5, depth));
  body = mix(body, mid, smoothstep(3.0, 12.0, depth));
  body = mix(body, deep, smoothstep(14.0, 55.0, depth));
  body = mix(body, body * vec3(0.5, 0.6, 0.66), uStorm);
  // Sunlight transmitted through shallow water lights the sand / reef (translucency).
  float trans = (1.0 - smoothstep(0.0, 9.0, depth)) * (0.35 + 0.65 * ndl);
  vec3 sub = body * (uSunColor * (0.3 + 0.5 * trans) * sunVis + uSkyAmbient * 0.8);
#else
  // River: deep tea-green channel, olive margins over a pebble bed.
  vec3 deepR = vec3(0.01, 0.03, 0.028);
  vec3 shallowR = vec3(0.07, 0.085, 0.05);
  vec3 body = mix(shallowR, deepR, smoothstep(0.3, 5.0, depth));
  vec3 sub = body * (uSunColor * ndl * 0.3 * sunVis + uSkyAmbient * 0.85);
#endif
  vec3 col = mix(sub, refl, fres * 0.92);

  // Sun glitter: a razor HDR core plus a broad sparkling path that feeds the bloom.
  float rdl = max(dot(r, uSunDir), 0.0);
  float calm = 1.0 - uStorm;
  col += uSunColor * pow(rdl, 900.0) * 14.0 * sunVis * calm;
  col += uSunColor * pow(rdl, 140.0) * 1.4 * sunVis * calm;
  if (uDetail > 1.5) {
    float glint = smoothstep(0.86, 1.0, r1.a) * pow(rdl, 24.0);
    col += uSunColor * glint * 3.0 * sunVis * calm;
  }

  // Foam: lapping shoreline surf, reef breaks, whitecap streaks and ship wakes.
  float shoreFoam = (1.0 - smoothstep(0.05, 0.45, depth)) * 0.9;
  float lap = 0.5 + 0.5 * sin(depth * 3.2 - uTime * 1.7 + vnoise(p * 0.04) * 6.0);
  float surf = (1.0 - smoothstep(0.3, 2.4, depth)) * smoothstep(0.45, 0.85, lap) * (0.45 + 0.55 * lace);
  float foam = max(shoreFoam * (0.55 + 0.45 * lace), surf);
#ifdef MODE_SEA
  vec2 wd = length(uWind) > 0.5 ? normalize(uWind) : normalize(vec2(0.6, 0.8));
  vec2 wq = vec2(dot(p, wd), dot(p, vec2(-wd.y, wd.x)));
  float streak = vnoise(vec2(wq.x * 0.006, wq.y * 0.05) - vec2(uTime * 0.05, 0.0));
  streak = streak * 0.65 + vnoise(vec2(wq.x * 0.015, wq.y * 0.11) + 3.0) * 0.35;
  float crest = smoothstep(0.2, 0.9, swell);
  float caps = smoothstep(0.66 - 0.16 * uStorm, 0.86 - 0.12 * uStorm, streak * (0.75 + 0.35 * crest)) * lace;
  caps *= (0.35 + 0.65 * uStorm) * smoothstep(8.0, 25.0, depth);
  foam = max(foam, caps);
  foam = max(foam, wakeFoam(p, lace));
#else
  foam *= 0.6;
#endif
  vec3 foamCol = vec3(0.9, 0.92, 0.92) * (uSunColor * (0.4 * ndl + 0.25) * sunVis + uSkyAmbient * 1.1);
  col = mix(col, foamCol, clamp(foam, 0.0, 1.0) * 0.85);

  gl_FragColor = vec4(applyAtmosphere(col, vWorld), 1.0);
}
#endif
`,ji=class t{mesh;detail;constructor(n,r,i,a,o,s){this.detail={value:i};let c=n===`sunvale`?`MODE_RIVER`:n===`fjordglass`?`MODE_CLOUDSEA`:`MODE_SEA`,l=Array.from({length:4},(e,t)=>s?.[t]??new L(0,0,0,0)),u=new d({uniforms:{...r,uDetail:this.detail,uWaterLevel:{value:je[n].waterLevel},tHeight:{value:o},tWater:{value:a.water},uHRange:{value:new e(Ci.min,Ci.range)},uHalf:{value:je[n].halfSize},uWakes:{value:l}},vertexShader:ki,fragmentShader:Ai,defines:{[c]:``}}),f=n===`sunvale`?t.riverRibbon():t.seaPlane(n);this.mesh=new p(f,u),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.name=n===`fjordglass`?`cloud-sea`:`water`}setDetail(e){this.detail.value=e}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}static riverRibbon(){let e=`sunvale`,t=je[e].halfSize,n=je[e].waterLevel,r=4215,i=new Float32Array(r*3),a=new Float32Array(r);for(let r=0;r<=280;r++){let o=-t+r/280*t*2,s=B(o);for(let t=0;t<=14;t++){let c=s+(t/14*2-1)*120,l=r*15+t;i[l*3]=c,i[l*3+1]=n,i[l*3+2]=o,a[l]=n-V(e,c,o)}}let o=[];for(let e=0;e<280;e++)for(let t=0;t<14;t++){let n=e*15+t,r=n+1,i=n+14+1,a=i+1;o.push(n,i,r,r,i,a)}let s=new I;return s.setAttribute(`position`,new O(i,3)),s.setAttribute(`aDepth`,new O(a,1)),s.setIndex(o),s}static seaPlane(e){let t=je[e],n=new _e(t.halfSize*2.4,t.halfSize*2.4,96,96);n.rotateX(-Math.PI/2),n.translate(0,t.waterLevel,0);let r=n.getAttribute(`position`),i=new Float32Array(r.count);for(let n=0;n<r.count;n++)i[n]=t.waterLevel-V(e,r.getX(n),r.getZ(n));return n.setAttribute(`aDepth`,new O(i,1)),n}},Mi=88,Ni=.0026;function Pi(e,t){return e>0?250+70*Math.sin(t*.0017+.6)+25*Math.sin(t*.0051+2.2):-(330+60*Math.sin(t*.0013+2)+22*Math.sin(t*.0047))}function Fi(e,t){return B(t)+Pi(e,t)}var Ii=`
#define FIELD_CELL ${132 .toFixed(1)}
vec2 fieldHash2(vec2 c) { return vec2(hash12(c), hash12(c + 19.19)); }
vec4 fieldCells(vec2 p) {
  vec2 w = p + ${Mi.toFixed(1)} * vec2(vnoise(p * ${Ni} + 3.1) - 0.5, vnoise(p * ${Ni} - 7.7) - 0.5);
  vec2 q = w / FIELD_CELL;
  vec2 i = floor(q);
  vec2 f = q - i;
  float f1 = 9.0;
  vec2 mg = vec2(0.0);
  vec2 mr = vec2(0.0);
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y));
    vec2 r = o + 0.1 + 0.8 * fieldHash2(i + o) - f;
    float d = dot(r, r);
    if (d < f1) { f1 = d; mr = r; mg = o; }
  }
  float md = 9.0;
  vec2 eg = mg;
  for (int y = -2; y <= 2; y++)
  for (int x = -2; x <= 2; x++) {
    vec2 o = mg + vec2(float(x), float(y));
    vec2 r = o + 0.1 + 0.8 * fieldHash2(i + o) - f;
    vec2 dr = r - mr;
    if (dot(dr, dr) > 1e-5) {
      float d = dot(0.5 * (mr + r), normalize(dr));
      if (d < md) { md = d; eg = o; }
    }
  }
  vec2 a = i + mg;
  vec2 b = i + eg;
  return vec4(md * FIELD_CELL, hash12(a), hash12(a + 17.3), hash12(a + b + 0.37 * abs(a - b)));
}
float laneDist(float riverSigned, float z) {
  float east = 250.0 + 70.0 * sin(z * 0.0017 + 0.6) + 25.0 * sin(z * 0.0051 + 2.2);
  float west = -(330.0 + 60.0 * sin(z * 0.0013 + 2.0) + 22.0 * sin(z * 0.0047));
  return min(abs(riverSigned - east), abs(riverSigned - west));
}
`,Li=e=>e-Math.floor(e);function Ri(e,t){let n=Li(e*.1031),r=Li(t*.1031),i=Li(e*.1031),a=n*(r+33.33)+r*(i+33.33)+i*(n+33.33);return n+=a,r+=a,i+=a,Li((n+r)*i)}function zi(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Ri(n,r),l=Ri(n+1,r),u=Ri(n,r+1),d=Ri(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}var Bi=.16;function Vi(e,t,n){let r=e+Mi*(zi(e*Ni+3.1,t*Ni+3.1)-.5),i=t+Mi*(zi(e*Ni-7.7,t*Ni-7.7)-.5),a=r/132,o=i/132,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=9,f=0,p=0,m=0,h=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=t+.1+.8*Ri(s+t,c+e)-l,r=e+.1+.8*Ri(s+t+19.19,c+e+19.19)-u,i=n*n+r*r;i<d&&(d=i,m=n,h=r,f=t,p=e)}let g=9,_=f,v=p;for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++){let n=f+t,r=p+e,i=n+.1+.8*Ri(s+n,c+r)-l,a=r+.1+.8*Ri(s+n+19.19,c+r+19.19)-u,o=i-m,d=a-h,y=o*o+d*d;if(y>1e-5){let e=Math.sqrt(y),t=(.5*(m+i)*o+.5*(h+a)*d)/e;t<g&&(g=t,_=n,v=r)}}let y=s+f,b=c+p,x=s+_,S=c+v;return n.edge=g*132,n.crop=Ri(y,b),n.edgeHash=Ri(y+x+.37*Math.abs(y-x),b+S+.37*Math.abs(b-S)),n}function Hi(e,t,n){return zi(e*.021+n*40,t*.021+n*40)>.66}var Ui=new j,Wi=new j,Gi=new S,Ki=new re(0,0,0,`YXZ`),qi=new N,Ji=new j,Yi=new P,Xi=class{group=new ge;scalable=[];owned=[];add(e,t,n,r){return e.name=n,e.count=t,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.computeBoundingSphere(),r&&this.scalable.push({mesh:e,total:t}),this.group.add(e),this.owned.push(e.geometry),e}own(e){this.owned.push(e)}setDensity(e){for(let{mesh:t,total:n}of this.scalable)t.count=Math.max(0,Math.round(n*e))}dispose(){for(let e of this.owned)e.dispose();pr(this.group)}};function Zi(e,t,n,r,i,a,o,s=o,c=o){Ki.set(0,a,0),Gi.setFromEuler(Ki),e.setMatrixAt(t,qi.compose(Ui.set(n,r,i),Gi,Ji.set(o,s,c)))}function Qi(e,t,n,r){let i=new ce;i.moveTo(-e/2,0),i.lineTo(e/2,0),i.lineTo(0,n),i.closePath();let a=new ne(i,{depth:t,bevelEnabled:!1});return a.translate(0,0,-t/2),{geo:a,color:r}}function $i(e,t,n=2.4){let r=e.clone().multiplyScalar(.74);return(i,a)=>Math.abs(a.z)>.9?t:Math.floor(i.y*n)%2==0?e:r}function ea(e,t=.9){let n=e.clone().multiplyScalar(.62);return r=>r.y<t?n:e}function J(e,t,n,r,i,a){let o=new M(e,t,n);return o.translate(r,i,a),o}function ta(e,t,n,r,i=.4){let a=new R(sr(t),n,Math.max(1,e.length));return e.forEach((e,t)=>{Zi(a,t,e.x,e.y,e.z,r()*Math.PI*2,e.w,e.w*(.85+r()*.3),e.w);let n=1-i/2+r()*i;a.setColorAt(t,Yi.setRGB(n*(.92+r()*.16),n,n*(.88+r()*.14)))}),a}function na(e,t,n,r,i=1){let a=[],o=new A(.32,.55,4.4*i,4,1,!0);o.translate(0,2.2*i,0),a.push({geo:o,color:K(n)});let s=K(e),c=K(t),l=(e,t,n,r)=>{let o=new y(e,0);o.scale(1.12,.86,1.12),o.translate(t,n*i,r),a.push({geo:o,color:(e,t)=>t.y>.35?s:c})};return l(3.5,0,6.6,0),l(2.7,2.1,5.3,.9),r===3&&l(2.5,-1.7,5.6,-1.4),a}var ra=1.5,ia=14.2,aa=3.5,oa=class{flares=[];batches=new Xi;sails;mills=[];get group(){return this.batches.group}constructor(e){let t=`sunvale`,n=ke(2024),r=mr,i=e.solid,a=K(0xb0a48a),o=K(0xcdbf9f),s=K(3811868),c=K(4211786),l=K(0x9b917c),u=K(9194547),d=K(4864040);for(let e=-1500;e<=1700;e+=250+n()*80){let r=Ie(e)+(n()-.5)*70;this.mills.push({x:r,y:V(t,r,e)-.5,z:e,yaw:-2.2+(n()-.5)*.5,phase:n()*6})}let f=[],p=new A(2.3,3.7,13,8);p.translate(0,6.5,0),f.push({geo:p,color:e=>e.y<1.2?a.clone().multiplyScalar(.6):Math.floor(e.y*1.1)%3==0?a.clone().multiplyScalar(.86):a});let m=new A(2.7,2.6,1.6,8);m.translate(0,13.6,0),f.push({geo:m,color:s});let h=new pe(2.8,3.4,8);h.translate(0,16.1,0),f.push({geo:h,color:(e,t)=>t.y>.5?K(4931640):K(3418399)}),f.push({geo:J(1.4,2.4,.4,0,1.2,3.45),color:s});for(let e of[.8,2.6,4.4]){let t=J(.8,1.1,.2,0,7.5+e,0);t.translate(Math.sin(e)*2.9,0,Math.cos(e)*2.9),f.push({geo:t,color:K(1841688)})}let g=new R(sr(f),i,this.mills.length),_=[],v=K(0xd7cbb0),b=K(5586986);for(let e=0;e<4;e++){let t=e*Math.PI/2,n=(e,n)=>{e.rotateZ(t),_.push({geo:e,color:n})};n(J(.32,12.4,.3,0,6.2,.1),b),n(J(.12,9.8,.12,.45,7.2,.16),b),n(J(.12,9.8,.12,2.5,7.2,.16),b);for(let e=0;e<8;e++)n(J(2.2,.1,.1,1.48,2.6+e*1.3,.16),b);e%2==0&&n(J(1.9,5.2,.04,1.48,9.3,.2),v)}let x=new A(.6,.6,1,8);x.rotateX(Math.PI/2),_.push({geo:x,color:r.darkMetal}),this.sails=new R(sr(_),e.foliage,this.mills.length),this.mills.forEach((e,t)=>{Zi(g,t,e.x,e.y,e.z,e.yaw,ra)}),this.batches.add(g,this.mills.length,`windmill-towers`,!1),this.batches.add(this.sails,this.mills.length,`windmill-sails`,!1);let S=[{geo:J(8,4.4,6,0,2.2,0),color:ea(a)},{geo:J(.9,2.8,.9,2.7,7.3,.9),color:a},{geo:J(1.2,2.1,.15,-1.6,1.05,3.02),color:s},{geo:J(1,1,.12,1.6,2.6,3.02),color:K(1907481)}],C=Qi(7.2,9,3.3,$i(c,l,2.6));C.geo.rotateY(Math.PI/2),C.geo.translate(0,4.4,0),S.push(C);let w=[{geo:J(9,5.4,6.4,0,2.7,0),color:ea(o,1)}];for(let e of[3.22,-3.22]){for(let t of[-4.3,-1.5,1.5,4.3])w.push({geo:J(.32,5.2,.1,t,2.7,e),color:s});w.push({geo:J(9,.3,.1,0,2.9,e),color:s}),w.push({geo:J(9,.3,.1,0,5.25,e),color:s})}w.push({geo:J(1,1.1,.12,-2.9,4,3.28),color:K(1907481)}),w.push({geo:J(1,1.1,.12,2.9,4,3.28),color:K(1907481)}),w.push({geo:J(.9,3,.9,-3,8.8,-1),color:K(9071186)});let T=Qi(7.8,10,3.9,$i(u,o,2.2));T.geo.rotateY(Math.PI/2),T.geo.translate(0,5.4,0),w.push(T);let E=[{geo:J(16,6.2,9,0,3.1,0),color:e=>e.y<.8?a.clone().multiplyScalar(.55):Math.floor(e.x*1.6)%2==0?d:d.clone().multiplyScalar(.82)},{geo:J(4.2,4.6,.2,0,2.3,4.55),color:K(2760728)}],D=Qi(10.2,17,5,$i(K(5065028),K(3943970),1.8));D.geo.rotateY(Math.PI/2),D.geo.translate(0,6.2,0),E.push(D);let O=[{geo:J(10,8.5,22,0,4.25,2),color:ea(a,1.4)},{geo:J(6.6,19,6.6,0,9.5,-12.2),color:ea(a,1.4)},{geo:J(2.2,2.2,.2,0,15.5,-15.6),color:K(0xe2d8c0)},{geo:J(1.6,3.6,.2,0,1.8,-15.6),color:s}];for(let e=0;e<4;e++)O.push({geo:J(.9,3,.15,5.05,4.5,-4+e*5),color:K(1907481)});let k=Qi(11.6,23,6,$i(c,a,2));k.geo.translate(0,8.5,2),O.push(k);let ee=new pe(4.6,19,8);ee.rotateY(Math.PI/8),ee.translate(0,28.5,-12.2),O.push({geo:ee,color:(e,t)=>t.y>.25?K(3817028):K(2895925)});let j=new A(4.6,4.6,7,10,1,!1,Math.PI/2,Math.PI);j.translate(0,3.5,13),O.push({geo:j,color:ea(a,1.4)});let te=[[],[],[]],ne=[],re=[],M=(e,t,n)=>re.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+n),N=[];for(let e=0;e<9;e++)N.push({side:e%2==0?1:-1,z:-2e3+e*480+(n()-.5)*160,n:9+Math.floor(n()*8)});N.forEach((e,r)=>{let i=Fi(e.side,e.z),a=Fi(e.side,e.z+8)-i,o=Math.atan2(a,8);if(r%3==1&&Ye(t,i+26,e.z)<.1){let t=i+Math.cos(o)*26,n=e.z-Math.sin(o)*26;ne.push({x:t,z:n,yaw:o+Math.PI/2,sx:1.15,sz:1.15}),re.push({x:t,z:n,r:22})}for(let r=0,i=0;r<e.n&&i<80;i++){let i=(n()-.5)*170,a=(n()<.5?-1:1)*(11+n()*34),o=e.z+i,s=Fi(e.side,o),c=s+a;if(Math.abs(c-B(o))<70||Ye(t,c,o)>.11||V(t,c,o)<2)continue;let l=n()<.18?2:n()<.5?0:1,u=l===2?11:7;if(!M(c,o,u))continue;re.push({x:c,z:o,r:u});let d=Fi(e.side,o+8)-s,f=Math.atan2(d,8)+(a>0?-Math.PI/2:Math.PI/2)+(n()-.5)*.25;te[l].push({x:c,z:o,yaw:f,sx:.85+n()*.35,sz:.85+n()*.4}),r++}});for(let e=0,r=0;e<26&&r<600;r++){let r=(n()*2-1)*2300,i=B(r)+(n()<.5?-1:1)*(140+n()*900);if(Ye(t,i,r)>.09||V(t,i,r)>140||!M(i,r,26))continue;let a=n()*Math.PI;re.push({x:i,z:r,r:26}),te[2].push({x:i,z:r,yaw:a,sx:.9+n()*.3,sz:.9+n()*.3}),te[n()<.5?0:1].push({x:i+Math.cos(a)*15,z:r-Math.sin(a)*15,yaw:a+Math.PI/2,sx:1,sz:1}),e++}let ie=[S,w,E],P=[`cottages`,`townhouses`,`barns`];ie.forEach((e,r)=>{let a=te[r],o=new R(sr(e),i,Math.max(1,a.length));a.forEach((e,r)=>{Zi(o,r,e.x,V(t,e.x,e.z)-.4,e.z,e.yaw,e.sx,.9+n()*.2,e.sz);let i=.86+n()*.24;o.setColorAt(r,Yi.setRGB(i,i*(.96+n()*.06),i*(.92+n()*.08)))}),this.batches.add(o,a.length,P[r]??`houses`,r!==2)});let F=new R(sr(O),i,Math.max(1,ne.length));ne.forEach((e,n)=>{Zi(F,n,e.x,V(t,e.x,e.z)-.6,e.z,e.yaw,e.sx)}),this.batches.add(F,ne.length,`churches`,!1);let ae=[],oe=[],I={edge:0,crop:0,edgeHash:0},se=(e,t)=>!M(e,t,3),ce=je[t].halfSize*.8;for(let e=0;e<9e4&&ae.length<1500;e++){let e=(n()*2-1)*ce,r=(n()*2-1)*ce;if(Math.abs(e-B(r))<100||(Vi(e,r,I),I.edge>2.8||I.edgeHash<.16||Hi(e,r,I.edgeHash)))continue;let i=V(t,e,r);i>145||i<2.5||Ye(t,e,r)>.06||se(e,r)||ae.push(new L(e,i-.4,r,.8+n()*.5))}for(let e of[1,-1])for(let r=-2600;r<2600;r+=16+n()*22){if(n()<.3)continue;let i=(n()<.5?-1:1)*(6+n()*1.5),a=Fi(e,r)+i,o=V(t,a,r);o<2.5||o>170||Ye(t,a,r)>.14||se(a,r)||Math.abs(a-B(r))<80||ae.push(new L(a,o-.4,r,.85+n()*.45))}for(let e=-2800;e<2800;e+=14+n()*18){let r=n()<.5?-1:1,i=B(e)+r*(66+n()*22),a=V(t,i,e);a<2.2||Ye(t,i,e)>.2||n()<.25||ae.push(new L(i,a-.4,e,.75+n()*.5))}for(let e=0;e<12e3&&oe.length<520;e++){let e=(n()*2-1)*ce,r=(n()*2-1)*ce,i=V(t,e,r);i<120||Ye(t,e,r)>.3||Pe(e*.004+9.1,r*.004-3.3,3,5)<.05||oe.push(new L(e,i-.4,r,.8+n()*.6))}this.batches.add(ta(ae,na(3822112,2044438,3878434,2),i,n),ae.length,`oaks`,!0);let le=ke(4049),ue=[];for(let e=0;e<6e4&&ue.length<440;e++){let e=(le()*2-1)*ce,n=(le()*2-1)*ce;if(Math.abs(e-B(n))<100||(Vi(e,n,I),I.edge>2.2||I.edgeHash<.16||Hi(e,n,I.edgeHash)))continue;let r=V(t,e,n);r>145||r<2.5||Ye(t,e,n)>.06||se(e,n)||ue.push(new L(e,r-.3,n,.55+le()*.35))}let de=[],fe=new A(.28,.45,3.2,4,1,!0);fe.translate(0,1.6,0),de.push({geo:fe,color:K(3878434)});let me=new y(3.1,0);me.scale(1.15,.9,1.15),me.translate(0,5,0),de.push({geo:me,color:(e,t)=>t.y>.35?K(4019746):K(2110487)}),this.batches.add(ta(ue,de,i,le),ue.length,`hedge-trees`,!0);let he=[],ge=new pe(2.6,9,6);ge.translate(0,6.5,0),he.push({geo:ge,color:(e,t)=>t.y>.2?K(3032608):K(1780756)});let _e=new pe(3.3,6,6);_e.translate(0,3.6,0),he.push({geo:_e,color:K(2242583)}),this.batches.add(ta(oe,he,i,n),oe.length,`woodland`,!0)}setDensity(e){this.batches.setDensity(e)}update(e){for(let t=0;t<this.mills.length;t++){let n=this.mills[t];n&&(Ki.set(0,n.yaw,0),Gi.setFromEuler(Ki),Ui.set(0,ia*ra,aa*ra).applyQuaternion(Gi).add(Wi.set(n.x,n.y,n.z)),Ki.set(0,n.yaw,e*.9+n.phase),Gi.setFromEuler(Ki),this.sails.setMatrixAt(t,qi.compose(Ui,Gi,Ji.setScalar(ra))))}this.sails.instanceMatrix.needsUpdate=!0}dispose(){this.batches.dispose(),pr(this.group)}},sa=36,ca=class{flares=[];batches=new Xi;get group(){return this.batches.group}constructor(e){let t=`fjordglass`,n=ke(3301),r=e.solid,i=K(6120299),a=K(4014665),o=K(3811870),s=K(0xeef3f8),c=new P(2.4,1.25,.32),l=[],d=sa;for(let[e,t]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let n=new M(.45,d,.45);n.translate(0,d/2,0);let r=.075;n.rotateZ(-e*r),n.rotateX(t*r),n.translate(e*3,0,t*3),l.push({geo:n,color:i})}for(let e=1;e<=7;e++){let t=e/8*d,n=6-t/d*5.2;for(let e of[0,Math.PI/2])for(let r of[1,-1]){let i=new M(n,.22,.22);i.translate(0,t,r*n/2),i.rotateY(e),l.push({geo:i,color:a});let o=new M(Math.hypot(n,d/8),.16,.16);o.rotateZ(Math.atan2(d/8,n)*r),o.translate(0,t-d/16,r*n/2),o.rotateY(e),l.push({geo:o,color:a})}}l.push({geo:J(2.6,.4,2.6,0,d,0),color:a});let f=new A(.14,.24,10,6);f.translate(0,41,0),l.push({geo:f,color:i});for(let[e,t]of[[39,3.4],[42.5,2.4]])l.push({geo:J(t,.12,.12,0,e,0),color:a});let p=new u(.6,10,6);p.translate(0,46.4,0),l.push({geo:p,color:c});let m=new A(5.2,6.4,3,8);m.translate(0,-1.2,0),l.push({geo:m,color:(e,t)=>t.y>.5?s:K(3422012)});let h=[];for(let e=-1850;e<=1700&&h.length<18;e+=150+n()*90)for(let r=0;r<10;r++){let r=n()<.5?-1:1,i=ze(e)+r*(Be(e)*(.2+n()*1.4)+n()*160),a=V(t,i,e);if(!(a<300||a>820||Ye(t,i,e)>.55)&&!h.some(t=>Math.hypot(t.x-i,t.z-e)<260)){h.push({x:i,y:a-.5,z:e,yaw:n()*Math.PI});break}}let g=new R(sr(l),r,Math.max(1,h.length));h.forEach((e,t)=>{Zi(g,t,e.x,e.y,e.z,e.yaw,1),this.flares.push({x:e.x,y:e.y+d+10.4,z:e.z})}),this.batches.add(g,h.length,`radio-towers`,!1);let _=[{geo:J(7,3.4,5.4,0,1.7,0),color:e=>Math.floor(e.y*2.6)%2==0?o:o.clone().multiplyScalar(.78)},{geo:J(1.1,1,.12,-1.8,1.9,2.72),color:c},{geo:J(1.1,1,.12,1.8,1.9,2.72),color:c},{geo:J(1,2,.12,0,1,-2.72),color:K(2365970)},{geo:J(.9,2.6,.9,2.2,5,-.8),color:K(4868686)}],v=Qi(8.6,8.4,2.6,o.clone().multiplyScalar(.7));v.geo.rotateY(Math.PI/2),v.geo.translate(0,3.4,0),_.push(v);let y=Qi(8.9,8.7,2.7,(e,t)=>t.y>.1?s:K(0xc9d3de));y.geo.rotateY(Math.PI/2),y.geo.translate(0,3.75,0),_.push(y);let b=[{geo:J(1.4,1.2,1.4,0,.6,0),color:(e,t)=>t.y>.5?s:K(5914920)}],x=[],S=[];for(let e of h){let r=1+Math.floor(n()*2);for(let i=0;i<r;i++){let r=n()*Math.PI*2,i=e.x+Math.cos(r)*(13+n()*6),a=e.z+Math.sin(r)*(13+n()*6);if(!(Ye(t,i,a)>.45)){x.push(new L(i,V(t,i,a)-.6,a,.95+n()*.2));for(let e=0;e<3;e++){let e=i+(n()-.5)*12,r=a+(n()-.5)*12;S.push(new L(e,V(t,e,r)-.3,r,.8+n()*.5))}}}}this.batches.add(ta(x,_,r,n,.15),x.length,`outpost-cabins`,!1),this.batches.add(ta(S,b,r,n,.25),S.length,`supply-crates`,!0);let C=[],w=new A(.35,.5,3,4,1,!0);w.translate(0,1.5,0),C.push({geo:w,color:K(2760471)});for(let e=0;e<4;e++){let t=new pe(3.3-e*.7,4.6-e*.5,7);t.translate(0,4.2+e*2.6,0),C.push({geo:t,color:(e,t)=>t.y>.62?K(0xdfe7ee):K(1386011)})}let T=[],E=je[t].halfSize*.75;for(let e=0;e<24e3&&T.length<760;e++){let e=(n()*2-1)*E,r=(n()*2-1)*E,i=V(t,e,r);if(!(i<300||i>600||Ye(t,e,r)>.38)&&!(Pe(e*.003,r*.003,2,9)<.02)){T.push(new L(e,i-.6,r,.85+n()*.8));for(let i=0;i<2&&T.length<760;i++){let i=e+(n()-.5)*16,a=r+(n()-.5)*16,o=V(t,i,a);o>300&&Ye(t,i,a)<.4&&T.push(new L(i,o-.6,a,.7+n()*.7))}}}this.batches.add(ta(T,C,r,n,.3),T.length,`snow-pines`,!0)}setDensity(e){this.batches.setDensity(e)}update(){}dispose(){this.batches.dispose(),pr(this.group)}},la=`
${kn}
varying vec3 vWorld;
varying float vU;
void main() {
  vec3 p = position;
  float u = clamp(p.x / 9.0, 0.0, 1.0);
  vU = u;
  float wave = sin(uTime * 7.0 - p.x * 0.9) * (0.25 + 1.1 * u) + sin(uTime * 11.0 - p.x * 1.7) * 0.25 * u;
  p.z += wave;
  p.y += sin(uTime * 5.0 - p.x * 0.6) * 0.25 * u;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ua=`
${kn}
varying vec3 vWorld;
varying float vU;
void main() {
  vec3 crimson = vec3(0.62, 0.05, 0.04);
  vec3 cream = vec3(0.86, 0.78, 0.6);
  vec3 col = fract(vU * 3.0) < 0.5 ? crimson : cream;
  col *= uSunColor * 0.45 + uSkyAmbient * 0.9;
  gl_FragColor = vec4(applyAtmosphere(col, vWorld), 1.0);
}
`,da=`
varying vec3 vWorld;
varying vec3 vN;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,fa=`
${kn}
${An}
${jn}
${_i}
uniform sampler2D tRock;
uniform sampler2D tCanopy;
varying vec3 vWorld;
varying vec3 vN;
void main() {
  vec3 n = normalize(vN);
  float cav;
  vec3 N = triplanarNormal(tRock, vWorld, n, 1.0 / 17.0, 1.0, cav);
  float cav2;
  N = triplanarNormal(tRock, vWorld, N, 1.0 / 5.0, 0.6, cav2);
  cav *= 0.6 + 0.4 * cav2;
  float nf = vnoise(vWorld.xz * 0.08 + vWorld.y * 0.05);
  vec3 col = mix(vec3(0.014, 0.014, 0.016), vec3(0.08, 0.072, 0.066), cav) * (0.85 + 0.3 * nf);
  // Lush dark-olive moss / jungle crown on sky-facing ledges.
  vec4 jc = texture(tCanopy, vWorld.xz / 9.0);
  float moss = smoothstep(0.5, 0.8, N.y + (nf - 0.5) * 0.3) * smoothstep(14.0, 30.0, vWorld.y);
  vec3 jungle = mix(vec3(0.018, 0.044, 0.013), vec3(0.045, 0.098, 0.021), jc.b) * (0.5 + 0.6 * jc.a);
  col = mix(col, jungle, moss);
  N = normalize(mix(N, n, moss * 0.4));
  // Wet, darker splash zone with a glossy sheen just above the swell.
  float wet = 1.0 - smoothstep(2.0, 9.0, vWorld.y + nf * 3.0);
  col *= 1.0 - 0.5 * wet;
  float ndl = max(dot(N, uSunDir), 0.0) * smoothstep(-0.05, 0.15, dot(n, uSunDir));
  float shadow = 1.0 - 0.75 * cloudShadow(vWorld);
  vec3 ambient = mix(uGroundBounce, uSkyAmbient, N.y * 0.5 + 0.5) * (0.6 + 0.4 * cav);
  vec3 v = normalize(cameraPosition - vWorld);
  vec3 h = normalize(uSunDir + v);
  float spec = pow(max(dot(N, h), 0.0), mix(18.0, 90.0, wet)) * mix(0.05, 0.6, wet);
  vec3 lit = col * (uSunColor * ndl * shadow + ambient) + uSunColor * spec * shadow;
  gl_FragColor = vec4(applyAtmosphere(lit, vWorld), 1.0);
}
`;function pa(e,t,n){let r=[],i=[];for(let r=0;r<=44;r++){let a=r/44*Math.PI,o=e*Math.cos(a),s=-12+(t- -12)*Math.sin(a),c=Math.sin(a),l=Math.cos(a)/e,u=Math.sin(a)/(t- -12),d=Math.hypot(l,u),f=12+9*(1-c)**1.6,p=17+11*(1-c)**1.4,m=[];for(let e=0;e<14;e++){let t=e/14*Math.PI*2,r=Math.cos(t),i=Math.sin(t),a=o+l/d*f*r,c=s+u/d*f*r,h=p*i,g=Ne(a*.09+h*.05,c*.09-h*.04,401)*.6+Ne(a*.23,c*.21+h*.2,403)*.4,_=r<-.3?1.5:4.5,v=(g*.5+.5)*_+(n()-.5)*.6,y=l/d*r,b=u/d*r,x=Math.hypot(y,b,i)||1;m.push(new j(a+y/x*v,c+b/x*v,h+i/x*v))}i.push(m)}for(let e=0;e<44;e++){let t=i[e]??[],n=i[e+1]??[];for(let e=0;e<14;e++){let i=t[e],a=t[(e+1)%14],o=n[e],s=n[(e+1)%14];i&&a&&o&&s&&(r.push(i.x,i.y,i.z,o.x,o.y,o.z,a.x,a.y,a.z),r.push(a.x,a.y,a.z,o.x,o.y,o.z,s.x,s.y,s.z))}}let a=new I;a.setAttribute(`position`,new D(r,3)),a.computeVertexNormals();let o=[a];for(let t of[-1,1])for(let r=0;r<4;r++){let i=new y(1,1),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++){let n=a.getX(e),i=a.getY(e),o=a.getZ(e),s=1+.28*Ne(n*2.3+r*7,i*2.1+o*1.7+t*3,409);a.setXYZ(e,n*s,i*s,o*s)}let s=12+n()*9;i.scale(s*(.9+n()*.4),s*(1.1+n()*.8),s*(.9+n()*.4)),i.rotateY(n()*Math.PI),i.translate(t*(e+14+n()*18),-4+n()*10,(n()-.5)*40),o.push(i.index?i.toNonIndexed():i),i.index&&i.dispose()}let s=new I,c=0;for(let e of o)c+=e.getAttribute(`position`).count;let l=new Float32Array(c*3),u=0;for(let e of o){let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)l[u++]=t.getX(e),l[u++]=t.getY(e),l[u++]=t.getZ(e);e.dispose()}return s.setAttribute(`position`,new O(l,3)),s.computeVertexNormals(),s.computeBoundingSphere(),s}function ma(e,t,n){let r=[],i=(r,i)=>{let a=r*e,o=-n*r*r*e*.35+(i===0?.18*(1-r):0),s=t*Math.sin(Math.PI*Math.min(1,r*1.15+.08))*.5;return[i*s,o-Math.abs(i)*.15*s,a]};for(let e=0;e<4;e++){let t=e/4,n=(e+1)/4;for(let e of[-1,1]){let a=i(t,0),o=i(n,0),s=i(t,e),c=i(n,e);e>0?r.push(...a,...o,...s,...s,...o,...c):r.push(...a,...s,...o,...s,...c,...o)}}let a=new I;return a.setAttribute(`position`,new D(r,3)),a.computeVertexNormals(),a}var ha={cx:-420,cz:-2010,rx:330,rz:200,w:.026},ga=64,_a=class{flares=[];wakes=Array.from({length:4},()=>new L(0,0,0,0));batches=new Xi;escorts;escortPhase=[.4,.4+Math.PI];get group(){return this.batches.group}constructor(e,t,n){let r=`coral`,i=ke(4401),a=mr,o=e.solid,s=[],c=[],l=0,u=0;for(let e=0;e<6;e++){let t=.06+e*.055,n=new A(.34-e*.025,.42-e*.025,2.5,6,1,!0);n.rotateZ(-t),n.translate(l+Math.sin(t)*1.25,u+1.25*Math.cos(t),0),l+=Math.sin(t)*2.5,u+=Math.cos(t)*2.5,s.push({geo:n,color:e%2==0?K(7035461):K(5785914)})}let f=new y(.75,0);f.translate(l,u-.4,0),s.push({geo:f,color:K(4864542)});for(let e=0;e<9;e++){let t=ma(6.4+e%3*.6,1.9,1.2+e%2*.6);t.rotateX(-.35+e%3*.12),t.rotateY(e/9*Math.PI*2+e%2*.2),t.translate(l,u,0),c.push({geo:t,color:(t,n)=>Math.abs(n.y)>.6?K(e%2==0?4086306:3493660):K(2504986)})}let m=[];for(let e=0;e<3e4&&m.length<420;e++){let e=i()*Math.PI*2,t=Math.sqrt(i())*1700,n=Math.cos(e)*t,a=Math.sin(e)*t,o=V(r,n,a);if(!(o<1.2||o>22||Ye(r,n,a)>.28)&&!(Math.abs(n-He.x)<95&&Math.abs(a-He.z)<60)){m.push(new L(n,o-.3,a,.8+i()*.55));for(let e=0;e<3&&m.length<420;e++){let e=n+(i()-.5)*18,t=a+(i()-.5)*18,o=V(r,e,t);o>1.2&&o<24&&m.push(new L(e,o-.3,t,.7+i()*.6))}}}let h=new R(sr(s),o,Math.max(1,m.length)),g=new R(sr(c),e.foliage,Math.max(1,m.length));m.forEach((e,t)=>{let n=i()*Math.PI*2,r=e.w*(.85+i()*.35);Zi(h,t,e.x,e.y,e.z,n,e.w,r,e.w),Zi(g,t,e.x,e.y,e.z,n,e.w,r,e.w);let a=.8+i()*.35;g.setColorAt(t,Yi.setRGB(a*(.9+i()*.15),a,a*.85))}),this.batches.add(h,m.length,`palm-trunks`,!0),this.batches.add(g,m.length,`palm-crowns`,!0);let _=[];for(let e=0;e<3e4&&_.length<560;e++){let e=i()*Math.PI*2,t=Math.sqrt(i())*1650,n=Math.cos(e)*t,a=Math.sin(e)*t,o=V(r,n,a);o<6||o>150||Ye(r,n,a)>.3||Math.abs(n-He.x)<100&&Math.abs(a-He.z)<70||_.push(new L(n,o-.8,a,.9+i()*.7))}this.batches.add(ta(_,na(2901280,1385487,3813412,2,.9),o,i,.35),_.length,`jungle`,!0);let v=He,b=new d({uniforms:{...t,tRock:{value:n.rock},tCanopy:{value:n.canopy}},vertexShader:da,fragmentShader:fa}),x=pa(v.halfWidth+18,v.height+12,i),S=new p(x,b);S.position.set(v.x,0,v.z),S.name=`sea-arch`,this.batches.group.add(S),this.batches.own(x),this.batches.own(b);let C=Ue,w=K(4936282),T=K(3422785),E=K(5908e3),D=[],O=new M(C.beam,11,C.length,2,2,8),k=O.getAttribute(`position`);for(let e=0;e<k.count;e++){let t=k.getZ(e),n=k.getY(e),r=Math.max(0,(t-C.length*.18)/(C.length*.32)),i=1-Math.min(1,r)*(n<0?.92:.62);t<-C.length*.42&&(i*=.86),n<0&&(i*=.8),k.setX(e,k.getX(e)*i),t>C.length*.45&&n>0&&k.setZ(e,t+4)}O.computeVertexNormals(),O.translate(0,C.deckY-5.5,0),D.push({geo:O,color:e=>e.y<.6?E:e.y<1.2?K(1842721):w});let ee=J(C.beam*1.04,.6,C.length*.96,0,C.deckY+.3,-1);D.push({geo:ee,color:e=>Math.abs(e.x)>C.beam*.47?K(0xc9a23a):K(3027252)});for(let e=0;e<9;e++)D.push({geo:J(.7,.05,6,0,C.deckY+.63,44-e*11),color:K(0xe8e4d8)});D.push({geo:J(C.beam*.7,.05,.8,0,C.deckY+.63,-50),color:K(0xe8e4d8)}),D.push({geo:J(8,.05,8,0,C.deckY+.63,30),color:K(0xc9a23a)});let j=C.beam*.4;D.push({geo:J(6,7,20,j,C.deckY+4.1,-14),color:w}),D.push({geo:J(5,4,12,j,C.deckY+9.6,-12),color:T}),D.push({geo:J(5.6,1.2,9,j,C.deckY+12.2,-11),color:K(1776928)});let te=new A(1.8,2.2,6,10);te.translate(j,C.deckY+13.5,-22),D.push({geo:te,color:e=>e.y>C.deckY+15.8?K(1315860):T});let ne=new A(.25,.4,17,6);ne.translate(j,C.deckY+20,-13),D.push({geo:ne,color:a.darkMetal}),D.push({geo:J(7,.25,.25,j,C.deckY+23,-13),color:a.darkMetal}),D.push({geo:J(3.4,1.6,.3,j,C.deckY+25,-13),color:K(6975608)});for(let e=0;e<6;e++){let t=new A(1.4,1.6,1.4,8);t.translate((e%2==0?-1:1)*(C.beam*.5+.6),C.deckY-.2,36-e*14),D.push({geo:t,color:T})}let re=new R(sr(D),o,1);Zi(re,0,C.x,0,C.z,0,1),this.batches.add(re,1,`carrier`,!1),this.wakes[0]?.set(C.x,C.z,0,C.length);let N=ga,ie=[],P=new M(8,6,N,2,2,8),F=P.getAttribute(`position`);for(let e=0;e<F.count;e++){let t=F.getZ(e),n=F.getY(e),r=Math.max(0,(t-N*.1)/(N*.4)),i=1-Math.min(1,r)*.92;t<-25.6&&(i*=.8),n<0&&(i*=.7),F.setX(e,F.getX(e)*i),n>0&&t>N*.3&&F.setY(e,n+(t-N*.3)*.06)}P.computeVertexNormals(),P.translate(0,1.2,0),ie.push({geo:P,color:e=>e.y<-1?E:e.y<-.6?K(1842721):w}),ie.push({geo:J(5.4,3.2,12,0,5.4,2),color:w}),ie.push({geo:J(4.4,2.2,6,0,7.9,4),color:T}),ie.push({geo:J(4.6,.8,3.4,0,9.4,5.6),color:K(1776928)});for(let e of[-4,-10]){let t=new A(1.1,1.3,4.5,8);t.translate(0,7.2,e),ie.push({geo:t,color:e=>e.y>8.9?K(1315860):T})}for(let e of[20,-22]){let t=new A(1.8,2,1.6,8);t.translate(0,4.9,e),ie.push({geo:t,color:T}),ie.push({geo:J(.4,.4,5,0,5.1,e+(e>0?3:-3)),color:a.darkMetal})}let ae=new A(.18,.3,12,6);ae.translate(0,13,.5),ie.push({geo:ae,color:a.darkMetal}),ie.push({geo:J(4.6,.2,.2,0,15,.5),color:a.darkMetal}),this.escorts=new R(sr(ie),o,2),this.batches.add(this.escorts,2,`escorts`,!1),this.update(0);let oe=new _e(9,1.8,18,2);oe.translate(4.5,0,0);let I=new d({uniforms:t,vertexShader:la,fragmentShader:ua,side:2}),se=new p(oe,I);se.position.set(C.x+j,C.deckY+28.4,C.z-13),se.rotation.y=Math.PI/2+.4,se.name=`barge-pennant`,this.batches.group.add(se),this.batches.own(oe),this.batches.own(I),this.flares.push({x:C.x+j,y:C.deckY+29.5,z:C.z-13})}setDensity(e){this.batches.setDensity(e)}update(e){let t=ha;for(let n=0;n<2;n++){let r=(this.escortPhase[n]??0)+e*t.w,i=t.cx+t.rx*Math.cos(r),a=t.cz+t.rz*Math.sin(r),o=Math.atan2(-t.rx*Math.sin(r),t.rz*Math.cos(r));Zi(this.escorts,n,i,0,a,o,1),this.wakes[n+1]?.set(i,a,o,ga)}this.escorts.instanceMatrix.needsUpdate=!0}dispose(){this.batches.dispose(),pr(this.group)}},va=16e3,ya=`
uniform sampler2D tCloudOcc;
uniform vec4 uCloudOccView; // 1 / drawing-buffer width, 1 / height, camera near, camera far
uniform float uCloudOccOn;
float cloudOccDecode(float e) { return exp2(e * log2(${va}.0 + 1.0)) - 1.0; }
float cloudOcclusion() {
  vec4 o = texture(tCloudOcc, gl_FragCoord.xy * uCloudOccView.xy);
  if (o.b < 0.004 || uCloudOccOn < 0.5) return 1.0;
  float n = uCloudOccView.z;
  float f = uCloudOccView.w;
  float z = 2.0 * n * f / ((f + n) - (gl_FragCoord.z * 2.0 - 1.0) * (f - n));
  float front = cloudOccDecode(o.r / o.b);
  float mean = max(cloudOccDecode(o.g / o.b), front);
  float span = max(2.0 * (mean - front), 24.0);
  return 1.0 - o.b * smoothstep(0.0, 1.0, (z - front) / span);
}
`,ba=`
uniform float uLayer;
varying vec2 vUv;

uvec3 pcg3(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec3 rand3(vec3 cell, float period, uint seed) {
  uvec3 c = uvec3(mod(cell, period));
  return vec3(pcg3(c + uvec3(seed * 101u, seed * 37u, seed * 59u))) * (1.0 / 4294967295.0);
}
// Tileable inverted Worley (1 at feature points) with period = freq cells.
float worley(vec3 p, float freq, uint seed) {
  vec3 q = p * freq;
  vec3 id = floor(q);
  vec3 f = q - id;
  float md = 9.0;
  for (int z = -1; z <= 1; z++)
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    vec3 o = vec3(float(x), float(y), float(z));
    vec3 d = o + rand3(id + o, freq, seed) - f;
    md = min(md, dot(d, d));
  }
  return 1.0 - clamp(sqrt(md), 0.0, 1.0);
}
float worleyFbm(vec3 p, float freq, uint seed) {
  return worley(p, freq, seed) * 0.625 + worley(p, freq * 2.0, seed + 1u) * 0.25 + worley(p, freq * 4.0, seed + 2u) * 0.125;
}
vec3 grad3(vec3 cell, float period, uint seed) {
  return normalize(rand3(cell, period, seed) * 2.0 - 1.0 + 1e-4);
}
// Tileable quintic gradient noise in ~[-1, 1].
float gnoise(vec3 p, float freq, uint seed) {
  vec3 q = p * freq;
  vec3 i = floor(q);
  vec3 f = q - i;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n000 = dot(grad3(i, freq, seed), f);
  float n100 = dot(grad3(i + vec3(1, 0, 0), freq, seed), f - vec3(1, 0, 0));
  float n010 = dot(grad3(i + vec3(0, 1, 0), freq, seed), f - vec3(0, 1, 0));
  float n110 = dot(grad3(i + vec3(1, 1, 0), freq, seed), f - vec3(1, 1, 0));
  float n001 = dot(grad3(i + vec3(0, 0, 1), freq, seed), f - vec3(0, 0, 1));
  float n101 = dot(grad3(i + vec3(1, 0, 1), freq, seed), f - vec3(1, 0, 1));
  float n011 = dot(grad3(i + vec3(0, 1, 1), freq, seed), f - vec3(0, 1, 1));
  float n111 = dot(grad3(i + vec3(1, 1, 1), freq, seed), f - vec3(1, 1, 1));
  return mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y), mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z) * 1.6;
}
void main() {
  vec3 p = vec3(gl_FragCoord.xy / 64.0, (uLayer + 0.5) / 64.0);
  float pf = 0.0;
  float amp = 1.0;
  float norm = 0.0;
  float freq = 3.0;
  for (int o = 0; o < 4; o++) {
    pf += gnoise(p, freq, uint(o) + 11u) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.0;
  }
  pf = clamp(pf / norm * 0.5 + 0.5, 0.0, 1.0);
  pf = smoothstep(0.18, 0.86, pf);
  float w = worleyFbm(p, 4.0, 3u);
  // Perlin-Worley: perlin dilated by billowy Worley cells.
  float pw = clamp(w + pf * (1.0 - w) - 0.35, 0.0, 1.0) / 0.65;
  pw = clamp(pw * pf * 1.35 + pf * 0.15, 0.0, 1.0);
  gl_FragColor = vec4(pw, worleyFbm(p, 4.0, 7u), worleyFbm(p, 8.0, 13u), worleyFbm(p, 16.0, 19u));
}
`,xa=`
${kn}
${jn}
uniform sampler2D tDepth;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform float uNear;
uniform float uFar;
uniform float uBright;
varying vec2 vUv;
layout(location = 0) out highp vec4 oCloud;
layout(location = 1) out highp vec4 oOcc;

#define SIGMA 0.03
#define MAX_DIST 16000.0

float hg(float c, float g) {
  float g2 = g * g;
  return (1.0 - g2) / pow(max(1.0 + g2 - 2.0 * g * c, 1e-4), 1.5) * 0.0795775;
}

// Ray / horizontal slab intersection (entry, exit); exit < entry when missed.
vec2 slab(float y0, float dy, float b, float t) {
  if (abs(dy) < 1e-5) return (y0 > b && y0 < t) ? vec2(0.0, MAX_DIST) : vec2(1.0, 0.0);
  float t0 = (b - y0) / dy;
  float t1 = (t - y0) / dy;
  return vec2(max(min(t0, t1), 0.0), max(t0, t1));
}

// Cumulus layer density (0..~density) at p; cheap = skip the erosion octave (light march).
float cumulus(vec3 p, bool detail) {
  float h = (p.y - uCloudLayer.x) / (uCloudLayer.y - uCloudLayer.x);
  if (h <= 0.0 || h >= 1.0) return 0.0;
  float cov = cloudCoverage(p.xz);
  if (cov <= 0.002) return 0.0;
  float tower = uCloudShape.z;
  // Dense, low-tower sheets (the alpine cloud sea) get a rolling top surface: a low-frequency
  // billow field lowers the ceiling in the valleys and lifts it on the crests, so the sea reads
  // as sunlit swells with self-shadowed troughs instead of a flat lid.
  float sea = smoothstep(0.6, 0.9, cov) * (1.0 - smoothstep(0.3, 0.6, tower));
  float hTop = h;
  if (sea > 0.01) {
    vec2 bp = (p.xz + uCloudOffset) / (uCloudShape.w * 2.4);
    float bil = textureLod(uCloudNoise, vec3(bp, 0.31), 0.0).r * 0.62 + textureLod(uCloudNoise, vec3(bp * 2.9, 0.67), 0.0).r * 0.38;
    float ceilH = mix(1.0, clamp(0.3 + 0.95 * bil, 0.34, 1.0), sea);
    hTop = h / ceilH;
    if (hTop >= 1.0) return 0.0;
  }
  // Rounded flat-ish bases, domed (or towering, anvil-topped) crowns.
  float prof = smoothstep(0.0, mix(0.16, 0.06, tower), h) * (1.0 - smoothstep(mix(0.3, 0.72, tower), 1.0, hTop));
  float env = cov * prof;
  if (env <= 0.01) return 0.0;
  vec3 sp = (p + vec3(uCloudOffset.x, -uTime * 0.6, uCloudOffset.y)) / uCloudShape.w;
  vec4 n = textureLod(uCloudNoise, sp, 0.0);
  float wf = n.g * 0.625 + n.b * 0.25 + n.a * 0.125;
  float shape = cloudRemap(n.r, wf - 1.0, 1.0, 0.0, 1.0);
  float d = clamp(cloudRemap(shape * 0.55 + env * 0.6, 1.0 - env * 0.85, 1.0, 0.0, 1.0), 0.0, 1.0);
  if (detail && d > 0.0) {
    vec4 dn = textureLod(uCloudNoise, sp * 4.3 + vec3(0.0, uTime * 0.003, 0.0), 0.0);
    float df = dn.g * 0.625 + dn.b * 0.25 + dn.a * 0.125;
    float m = mix(1.0 - df, df, clamp(h * 2.5, 0.0, 1.0));
    d = clamp(cloudRemap(d, m * uCloudShape.y, 1.0, 0.0, 1.0), 0.0, 1.0);
  }
  return d * uCloudLayer.w;
}

// Overcast storm deck: flat, ragged-based stratocumulus.
float deck(vec3 p, bool detail) {
  float h = (p.y - uCloudDeck.x) / (uCloudDeck.y - uCloudDeck.x);
  if (h <= 0.0 || h >= 1.0) return 0.0;
  float cov = deckCoverage(p.xz);
  if (cov <= 0.002) return 0.0;
  float prof = smoothstep(0.0, 0.25, h) * (1.0 - smoothstep(0.55, 1.0, h));
  vec3 sp = (p + vec3(uCloudOffset.x * 1.4, 0.0, uCloudOffset.y * 1.4)) / (uCloudShape.w * 1.3);
  vec4 n = textureLod(uCloudNoise, sp, 0.0);
  float wf = n.g * 0.625 + n.b * 0.25 + n.a * 0.125;
  float env = cov * prof;
  float d = clamp(cloudRemap(wf * 0.6 + n.r * 0.4, 1.0 - env, 1.0, 0.0, 1.0), 0.0, 1.0);
  if (detail && d > 0.0) {
    float df = textureLod(uCloudNoise, sp * 3.7, 0.0).b;
    d = clamp(cloudRemap(d, (1.0 - df) * 0.35, 1.0, 0.0, 1.0), 0.0, 1.0);
  }
  return d * uCloudDeck.w;
}

float density(vec3 p, int kind, bool detail) {
  return kind == 0 ? cumulus(p, detail) : deck(p, detail);
}

// Optical depth toward the sun (geometric steps: thin crowns lit, deep cores shadowed).
float sunDepth(vec3 p, int kind) {
  float thick = kind == 0 ? uCloudLayer.y - uCloudLayer.x : uCloudDeck.y - uCloudDeck.x;
  float ds = clamp(thick * 0.05, 14.0, 60.0);
  float t = 0.0;
  float od = 0.0;
  for (int i = 0; i < LIGHT_STEPS; i++) {
    t += ds * 0.5;
    od += density(p + uSunDir * t, kind, false) * ds;
    t += ds * 0.5;
    ds *= 2.1;
  }
  return od * SIGMA;
}

void march(int kind, vec3 ro, vec3 rd, vec2 seg, int steps, float jitter, float mu,
           inout vec3 S, inout float T, inout float dAcc, inout float wAcc, inout float front) {
  if (seg.y <= seg.x || T < 0.02) return;
  vec4 layer = kind == 0 ? uCloudLayer : uCloudDeck;
  // Dual-lobe HG: strong forward silver lining + soft back-scatter; isotropic-ish for multi-scatter.
  float phase = mix(hg(mu, 0.72), hg(mu, -0.22), 0.32) * 12.566 + hg(mu, 0.94) * 1.6;
  float phaseMs = mix(hg(mu, 0.35), hg(mu, -0.1), 0.4) * 12.566;
  float storm = clamp(uStorm, 0.0, 1.0);
  // Distance-proportional steps (fine near the camera, coarse at the horizon): the step count
  // covers ~15 km whatever the slab geometry, so grazing views never smear into contour bands.
  float t = seg.x + (STEP_A + STEP_B * seg.x) * jitter;
  for (int i = 0; i < 64; i++) {
    if (i >= steps || t >= seg.y || T < 0.02) break;
    float dt = STEP_A + STEP_B * t;
    vec3 p = ro + rd * t;
    float d = density(p, kind, t < 9000.0);
    if (d > 0.0) {
      d *= smoothstep(6.0, 70.0, t);
      float h = clamp((p.y - layer.x) / (layer.y - layer.x), 0.0, 1.0);
      float od = sunDepth(p, kind);
      float beer = exp(-od);
      float ms = exp(-od * 0.22) * 0.42;
      float powder = 1.0 - exp(-od * 2.2 - 0.12);
      float sunE = (beer * phase + ms * phaseMs) * mix(powder, 1.0, 0.45 + 0.55 * max(mu, 0.0));
      vec3 ambTop = uSkyAmbient * 1.25 + uCloudShade * 0.25;
      vec3 ambBot = mix(uGroundBounce * 0.9 + uCloudShade * 0.35, uCloudShade * 0.7, storm * 0.5);
      vec3 amb = mix(ambBot, ambTop, smoothstep(0.0, 0.9, h)) * (0.55 + 0.45 * h);
      vec3 L = uSunColor * sunE * uBright * (1.0 - 0.35 * storm) + amb;
      float ts = exp(-max(d * SIGMA, 1e-6) * dt);
      float a = T * (1.0 - ts);
      S += L * a;
      dAcc += t * a;
      wAcc += a;
      T *= ts;
      if (front < 0.0 && T < 0.98) front = t;
    }
    t += dt;
  }
}

float encDepth(float z) { return clamp(log2(1.0 + z) / log2(${va}.0 + 1.0), 0.0, 1.0); }

// Ordered (Bayer) start offsets: the denoise pass's matching tent kernel averages the pattern
// away exactly, turning N steps into N × DITHER² stratified samples with no grain and no
// temporal history.
float bayer2(vec2 a) { a = floor(a); return fract(a.x * 0.5 + a.y * a.y * 0.75); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }

void main() {
  float depth = texture(tDepth, vUv).x;
  vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 vd = normalize(vp.xyz / vp.w);
  vec3 rd = normalize(mat3(uCamWorld) * vd);
  float sceneDist = MAX_DIST;
  if (depth < 0.99999) {
    float viewZ = (uNear * uFar) / ((uFar - uNear) * depth - uFar);
    sceneDist = min(viewZ / vd.z, MAX_DIST);
  }
  vec3 ro = uCamPos;
#if DITHER == 4
  float jitter = bayer4(gl_FragCoord.xy) + 0.03125;
#else
  float jitter = bayer2(gl_FragCoord.xy) + 0.125;
#endif
  float mu = dot(rd, uSunDir);
  vec3 S = vec3(0.0);
  float T = 1.0;
  float dAcc = 0.0;
  float wAcc = 0.0;
  float front = -1.0;
  vec2 a = slab(ro.y, rd.y, uCloudLayer.x, uCloudLayer.y);
  a.y = min(a.y, sceneDist);
  vec2 b = vec2(1.0, 0.0);
  if (uCloudDeck.z > 0.001) {
    b = slab(ro.y, rd.y, uCloudDeck.x, uCloudDeck.y);
    b.y = min(b.y, sceneDist);
  }
  // Nearer slab first so early termination skips the hidden one.
  if (b.y > b.x && (a.y <= a.x || b.x < a.x)) {
    march(1, ro, rd, b, DECK_STEPS, jitter, mu, S, T, dAcc, wAcc, front);
    march(0, ro, rd, a, STEPS, jitter, mu, S, T, dAcc, wAcc, front);
  } else {
    march(0, ro, rd, a, STEPS, jitter, mu, S, T, dAcc, wAcc, front);
    march(1, ro, rd, b, DECK_STEPS, jitter, mu, S, T, dAcc, wAcc, front);
  }
  vec4 occ = vec4(0.0);
  if (wAcc > 1e-4) {
    // Aerial perspective toward the same fog the terrain and sky dissolve into.
    float dist = dAcc / wAcc;
    vec3 pc = ro + rd * dist;
    float meanH = max(0.5 * (ro.y + pc.y), 0.0);
    float hf = 0.3 + 0.7 * exp(-meanH * uFogHeightFalloff);
    float fogAmt = 1.0 - exp(-dist * uFogDensity * hf * 0.8);
    S = mix(S, fogColorFor(rd) * (1.0 - T), fogAmt);
    float fade = 1.0 - smoothstep(MAX_DIST * 0.55, MAX_DIST, dist);
    S *= fade;
    T = 1.0 - (1.0 - T) * fade;
    // Occlusion depth: ray distance → view depth (what a late fragment's gl_FragCoord.z gives).
    float toView = max(-vd.z, 1e-3);
    float alpha = 1.0 - T;
    occ = vec4(encDepth((front < 0.0 ? dist : front) * toView), encDepth(dist * toView), 1.0, 1.0) * alpha;
  }
  oCloud = vec4(S, 1.0 - T);
  oOcc = occ;
}
`,Sa=`
uniform sampler2D tSrc;
uniform sampler2D tOcc;
uniform sampler2D tDepth;
layout(location = 0) out highp vec4 oCloud;
layout(location = 1) out highp vec4 oOcc;
uniform vec2 uRes;
uniform float uNear;
uniform float uFar;
varying vec2 vUv;

float linZ(float d) {
  if (d >= 0.99999) return 1e6;
  return -(uNear * uFar) / ((uFar - uNear) * d - uFar);
}

// Separable tent [1 2 2 2 1] (or [1 2 1]) sums every Bayer phase equally, so the ordered jitter
// cancels exactly in flat regions; depth similarity keeps peaks and the aircraft crisp.
void main() {
  vec2 c = floor(vUv * uRes);
  float zc = linZ(textureLod(tDepth, (c + 0.5) / uRes, 0.0).x);
  vec4 acc = vec4(0.0);
  vec4 accOcc = vec4(0.0);
  float wsum = 0.0;
  for (int j = -DENOISE_R; j <= DENOISE_R; j++) {
    for (int i = -DENOISE_R; i <= DENOISE_R; i++) {
      vec2 uv = (c + vec2(float(i), float(j)) + 0.5) / uRes;
      float zi = linZ(textureLod(tDepth, uv, 0.0).x);
      float rel = abs(zi - zc) / (0.04 * min(zi, zc) + 1.5);
      float w = (abs(i) == DENOISE_R ? 1.0 : 2.0) * (abs(j) == DENOISE_R ? 1.0 : 2.0) * exp(-rel * rel);
      acc += textureLod(tSrc, uv, 0.0) * w;
      accOcc += textureLod(tOcc, uv, 0.0) * w;
      wsum += w;
    }
  }
  oCloud = acc / max(wsum, 1e-4);
  oOcc = accOcc / max(wsum, 1e-4);
}
`;function Ca(e,t,n){let r=1e-4,i=2;for(let a=0;a<48;a++){let a=.5*(r+i);e/a*Math.expm1(a*t)>n?i=a:r=a}return .5*(r+i)}var wa=22,Ta=15e3,Ea=class{noise;target;occlusion;raw;material;denoise;atmo;uniforms;scale=.5;bakeMs=0;slicesBaked=0;constructor(t,n,r,a){this.atmo=n,this.noise=new oe(64,64,64,{depthBuffer:!1,format:c,type:E,generateMipmaps:!1,minFilter:i,magFilter:i,wrapS:x,wrapT:x}),this.noise.texture.wrapR=x,this.noise.texture.name=`cloud-noise-3d`,this.bake(t,r);let o=e=>{let t=new ue(1,1,{depthBuffer:!1,type:a,format:c,minFilter:i,magFilter:i,generateMipmaps:!1,count:2}),[n,r]=t.textures;return n&&(n.name=e),r&&(r.name=`${e}-occlusion`),t};this.raw=o(`cloud-march`),this.target=o(`cloud-volume`),this.occlusion={tCloudOcc:{value:this.target.textures[1]??null},uCloudOccView:{value:new L(1,1,.8,9e3)},uCloudOccOn:{value:1}},this.uniforms={tDepth:{value:null},uInvProj:{value:new N},uCamWorld:{value:new N},uCamPos:{value:new j},uNear:{value:.8},uFar:{value:9e3},uBright:{value:1}},this.material=hi({uniforms:{...n,...this.uniforms},fragmentShader:xa,glslVersion:me,defines:{STEPS:22,DECK_STEPS:12,LIGHT_STEPS:3,DITHER:4,STEP_A:wa.toFixed(1),STEP_B:`0.1`}}),this.denoise=hi({uniforms:{tSrc:{value:this.raw.textures[0]??null},tOcc:{value:this.raw.textures[1]??null},tDepth:this.uniforms.tDepth,uRes:{value:new e(1,1)},uNear:this.uniforms.uNear,uFar:this.uniforms.uFar},fragmentShader:Sa,glslVersion:me,defines:{DENOISE_R:2}})}bake(e,t){let n=performance.now(),r=e.getRenderTarget(),i=hi({uniforms:{uLayer:{value:0}},fragmentShader:ba}),a=i.uniforms.uLayer;for(let n=0;n<64;n++)a.value=n,t.render(e,i,this.noise,n),this.slicesBaked++;e.setRenderTarget(r),i.dispose(),this.atmo.uCloudNoise.value=this.noise.texture,this.bakeMs=performance.now()-n}setQuality(e){this.scale=e.cloudScale;let t=this.material.defines,n=Math.max(8,Math.round(e.cloudSteps*.6)),r=e.cloudFilter?4:2,i=Ca(wa,e.cloudSteps,Ta).toFixed(5);(t.STEPS!==e.cloudSteps||t.LIGHT_STEPS!==e.cloudLightSteps||t.DECK_STEPS!==n||t.DITHER!==r||t.STEP_B!==i)&&(t.STEPS=e.cloudSteps,t.DECK_STEPS=n,t.LIGHT_STEPS=e.cloudLightSteps,t.DITHER=r,t.STEP_B=i,this.material.needsUpdate=!0);let a=this.denoise.defines,o=r===4?2:1;a.DENOISE_R!==o&&(a.DENOISE_R=o,this.denoise.needsUpdate=!0)}setSize(e,t){let n=Math.max(16,Math.round(e*this.scale)),r=Math.max(16,Math.round(t*this.scale));(this.target.width!==n||this.target.height!==r)&&(this.target.setSize(n,r),this.raw.setSize(n,r)),this.denoise.uniforms.uRes.value.set(n,r)}setViewport(e,t){this.occlusion.uCloudOccView.value.setX(1/Math.max(1,e)).setY(1/Math.max(1,t))}render(e,t,n,r){let i=this.uniforms;i.tDepth.value=r,i.uInvProj.value.copy(n.projectionMatrixInverse),i.uCamWorld.value.copy(n.matrixWorld),i.uCamPos.value.setFromMatrixPosition(n.matrixWorld),i.uNear.value=n.near,i.uFar.value=n.far,this.occlusion.uCloudOccView.value.setZ(n.near).setW(n.far),t.render(e,this.material,this.raw),t.render(e,this.denoise,this.target)}dispose(){this.noise.dispose(),this.raw.dispose(),this.target.dispose(),this.material.dispose(),this.denoise.dispose()}};function Da(e,t){let n=e.userData;if(n.cloudOcc)return;n.cloudOcc=!0;let r=e.blending===5?e.blendSrc===201:e.premultipliedAlpha,i=r?`gl_FragColor *= cloudOccT;`:`gl_FragColor.a *= cloudOccT;`,a=e.onBeforeCompile.bind(e),o=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(e,n)=>{a(e,n),Object.assign(e.uniforms,t),e.fragmentShader=ya+e.fragmentShader.replace(/void\s+main\s*\(\s*(void)?\s*\)/,`void cloudOccMain()`)+`\nvoid main() {\n  cloudOccMain();\n  float cloudOccT = cloudOcclusion();\n  ${i}\n}\n`},e.customProgramCacheKey=()=>`${o()}|cloud-occ-${r?`rgba`:`a`}`,e.needsUpdate=!0}var Oa=`
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float lumaOf(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ka=`
${Oa}
uniform sampler2D tScene;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
uniform float uWhite;
varying vec2 vUv;
vec3 tap(vec2 uv) {
  return texture(tScene, uv).rgb;
}
void main() {
  // 4 bilinear taps (16 texels) with Karis weighting: no fireflies from single hot pixels.
  vec3 a = tap(vUv + uTexel * vec2(-1.0, -1.0));
  vec3 b = tap(vUv + uTexel * vec2(1.0, -1.0));
  vec3 c = tap(vUv + uTexel * vec2(-1.0, 1.0));
  vec3 d = tap(vUv + uTexel * vec2(1.0, 1.0));
  float wa = 1.0 / (1.0 + lumaOf(a) / uWhite);
  float wb = 1.0 / (1.0 + lumaOf(b) / uWhite);
  float wc = 1.0 / (1.0 + lumaOf(c) / uWhite);
  float wd = 1.0 / (1.0 + lumaOf(d) / uWhite);
  vec3 col = (a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd);
  // Soft-knee threshold relative to lit diffuse white: only emissives, glints, the sun and
  // silver linings bloom; sunlit snow, fields and cloud tops stay crisp.
  float br = max(col.r, max(col.g, col.b)) / uWhite;
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
  gl_FragColor = vec4(min(col * contrib, vec3(uWhite * 24.0)), 1.0);
}
`,Aa=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 s = texture(tSrc, vUv).rgb * 4.0;
  s += texture(tSrc, vUv - uTexel).rgb;
  s += texture(tSrc, vUv + uTexel).rgb;
  s += texture(tSrc, vUv + vec2(uTexel.x, -uTexel.y)).rgb;
  s += texture(tSrc, vUv - vec2(uTexel.x, -uTexel.y)).rgb;
  gl_FragColor = vec4(s * 0.125, 1.0);
}
`,ja=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uWeight;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 s = texture(tSrc, vUv + vec2(-2.0 * t.x, 0.0)).rgb;
  s += texture(tSrc, vUv + vec2(-t.x, t.y)).rgb * 2.0;
  s += texture(tSrc, vUv + vec2(0.0, 2.0 * t.y)).rgb;
  s += texture(tSrc, vUv + vec2(t.x, t.y)).rgb * 2.0;
  s += texture(tSrc, vUv + vec2(2.0 * t.x, 0.0)).rgb;
  s += texture(tSrc, vUv + vec2(t.x, -t.y)).rgb * 2.0;
  s += texture(tSrc, vUv + vec2(0.0, -2.0 * t.y)).rgb;
  s += texture(tSrc, vUv + vec2(-t.x, -t.y)).rgb * 2.0;
  gl_FragColor = vec4(s / 12.0 * uWeight, 1.0);
}
`,Ma=`
uniform sampler2D tDepth;
uniform sampler2D tClouds;
uniform vec2 uCloudRes;
uniform float uNear;
uniform float uFar;
varying vec2 vUv;

float linZ(float d) {
  if (d >= 0.99999) return 1e6;
  return -(uNear * uFar) / ((uFar - uNear) * d - uFar);
}

// Depth-aware upsample of the (already denoised) low-res cloud buffer: gaussian over the 3×3
// low-res neighbourhood × depth similarity (no halos around peaks or
// the aircraft). Falls back to the closest-depth texel when nothing matches.
vec4 resolveClouds(vec2 uv, float z) {
  vec2 lc = uv * uCloudRes;
  vec2 c = floor(lc);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  vec4 best = vec4(0.0);
  float bestDz = 1e9;
  for (int j = -CLOUD_RADIUS; j <= CLOUD_RADIUS; j++) {
    for (int i = -CLOUD_RADIUS; i <= CLOUD_RADIUS; i++) {
      vec2 tc = (c + vec2(float(i), float(j)) + 0.5) / uCloudRes;
      vec4 s = textureLod(tClouds, tc, 0.0);
      float zi = linZ(textureLod(tDepth, tc, 0.0).x);
      vec2 dv = (c + vec2(float(i), float(j)) + 0.5) - lc;
      float wg = exp(-dot(dv, dv) * GAUSS_K);
      float dz = abs(zi - z);
      float rel = dz / (0.04 * min(zi, z) + 1.5);
      float w = wg * exp(-rel * rel);
      acc += s * w;
      wsum += w;
      if (dz < bestDz) { bestDz = dz; best = s; }
    }
  }
  return wsum > 1e-3 ? acc / wsum : best;
}

void main() {
  gl_FragColor = resolveClouds(vUv, linZ(texture(tDepth, vUv).x));
}
`,Na=`
uniform sampler2D tSrc;
varying vec2 vUv;
void main() {
  gl_FragColor = texture(tSrc, vUv);
}
`,Pa=`
${Oa}
uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform sampler2D tClouds;
uniform sampler2D tBloom;
uniform float uAspect;
uniform float uExposure;
uniform float uContrast;
uniform float uSaturation;
uniform vec3 uShadowTint;
uniform vec3 uHighlightTint;
uniform float uBloom;
uniform float uVignette;
uniform float uEnergy;
uniform vec3 uSunColor;
uniform vec2 uSunUv;
uniform float uSunVis;
uniform float uShaftVis;
uniform float uShafts;
uniform vec3 uShaftTint;
uniform float uFlare;
varying vec2 vUv;

// ACES RRT + ODT fit by Stephen Hill (@self_shadow), as published in MJP's BakingLab
// (BakingLab/ACES.hlsl, MIT License, Copyright (c) 2016 MJP) — ported to GLSL. Notice reproduced
// in THIRD-PARTY-LICENSES.md.
vec3 aces(vec3 color) {
  const mat3 inM = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
  const mat3 outM = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
  color = inM * color;
  vec3 a = color * (color + 0.0245786) - 0.000090537;
  vec3 b = color * (0.983729 * color + 0.4329510) + 0.238081;
  return clamp(outM * (a / b), 0.0, 1.0);
}

vec3 toSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec3 hdr = texture(tScene, vUv).rgb;

  // Boost / high-G peripheral energy: a short radial zoom smear confined to the outer frame
  // (restrained in Pass 2 so canyon walls and rock faces beside the aircraft stay crisp).
  vec2 fromC = vUv - 0.5;
  float edge = smoothstep(0.3, 0.78, length(fromC * vec2(uAspect, 1.0)) / max(uAspect, 1.0) * 1.4);
  if (uEnergy > 0.01) {
    vec3 acc = vec3(0.0);
    for (int i = 1; i <= 4; i++) acc += texture(tScene, vUv - fromC * float(i) * 0.0045 * uEnergy).rgb;
    hdr = mix(hdr, acc * 0.25, edge * clamp(uEnergy, 0.0, 1.0) * 0.42);
  }

  hdr += texture(tBloom, vUv).rgb * uBloom;

  // Sun visibility (sky depth × cloud transmittance at a few points of the disc).
  if (uSunVis > 0.001) {
    vec2 toSun = (uSunUv - vUv) * vec2(uAspect, 1.0);
    float r = length(toSun);
    float vis = 0.0;
    for (int k = 0; k < 5; k++) {
      vec2 o = k == 0 ? vec2(0.0) : vec2(k == 1 ? 0.006 : (k == 2 ? -0.006 : 0.0), k == 3 ? 0.006 : (k == 4 ? -0.006 : 0.0));
      vec2 suv = clamp(uSunUv + o, 0.0, 1.0);
      vis += step(0.99999, textureLod(tDepth, suv, 0.0).x) * (1.0 - textureLod(tClouds, suv, 0.0).a);
    }
    vis *= 0.2 * uSunVis;
#if SHAFT_SAMPLES > 0
    // Screen-space crepuscular rays: march toward the sun through sky / cloud transmittance.
    vec2 toS = uSunUv - vUv;
    vec2 stepv = toS / max(length(toS * vec2(uAspect, 1.0)), 1e-3) * min(r, 0.45) / float(SHAFT_SAMPLES);
    vec2 suv = vUv + stepv * ign(gl_FragCoord.xy);
    float lit = 0.0;
    for (int i = 0; i < SHAFT_SAMPLES; i++) {
      suv += stepv;
      vec2 cuv = clamp(suv, 0.0, 1.0);
      lit += step(0.99999, textureLod(tDepth, cuv, 0.0).x) * (1.0 - textureLod(tClouds, cuv, 0.0).a);
    }
    lit /= float(SHAFT_SAMPLES);
    hdr += uSunColor * uShaftTint * lit * exp(-r * 3.4) * uShafts * uShaftVis;
#endif
    // Atmospheric glare + two faint lens ghosts along the sun axis.
    vec3 glare = uSunColor * (exp(-r * 11.0) * 0.12 + exp(-r * 3.2) * 0.035);
    vec2 axis = vec2(0.5) - uSunUv;
    float g1 = length((vUv - (uSunUv + axis * 1.35)) * vec2(uAspect, 1.0));
    float g2 = length((vUv - (uSunUv + axis * 1.8)) * vec2(uAspect, 1.0));
    glare += uSunColor * vec3(0.9, 0.7, 0.45) * (1.0 - smoothstep(0.0, 0.07, g1)) * 0.012;
    glare += uSunColor * vec3(0.45, 0.65, 0.9) * (1.0 - smoothstep(0.06, 0.16, g2)) * smoothstep(0.0, 0.08, g2) * 0.008;
    hdr += glare * vis * uFlare;
  }

  vec3 c = aces(hdr * uExposure);
  float l = lumaOf(c);
  c = max(mix(vec3(l), c, uSaturation), 0.0);
  // Split tone: cool slate shadows, warm sunlit highlights.
  c *= mix(vec3(1.0), uShadowTint, 1.0 - smoothstep(0.0, 0.42, l));
  c *= mix(vec3(1.0), uHighlightTint, smoothstep(0.3, 1.0, l));
  vec3 s = toSrgb(clamp(c, 0.0, 1.0));
  // Display-space S-curve for rich, deep shadows without crushing the sky.
  s = mix(s, s * s * (3.0 - 2.0 * s), uContrast);
  float v = length(fromC * vec2(uAspect / max(uAspect, 1.0), 1.0)) * 1.25;
  s *= 1.0 - (uVignette + uEnergy * 0.12) * smoothstep(0.35, 1.05, v);
  // Triangular-PDF dither: kills 8-bit banding in sky gradients.
  s += (ign(gl_FragCoord.xy) + ign(gl_FragCoord.xy + vec2(47.0, 23.0)) - 1.0) / 255.0;
  gl_FragColor = vec4(s, dot(s, vec3(0.299, 0.587, 0.114)));
}
`,Fa=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
// Luma-directed edge smoothing (FXAA-style console variant) on the graded sRGB image.
void main() {
  vec4 m = texture(tSrc, vUv);
  float lM = m.a;
  float lNW = texture(tSrc, vUv + vec2(-1.0, -1.0) * uTexel).a;
  float lNE = texture(tSrc, vUv + vec2(1.0, -1.0) * uTexel).a;
  float lSW = texture(tSrc, vUv + vec2(-1.0, 1.0) * uTexel).a;
  float lSE = texture(tSrc, vUv + vec2(1.0, 1.0) * uTexel).a;
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) {
    gl_FragColor = vec4(m.rgb, 1.0);
    return;
  }
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
  float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
  float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
  dir = clamp(dir * rcp, -8.0, 8.0) * uTexel;
  vec3 a = 0.5 * (texture(tSrc, vUv + dir * (1.0 / 3.0 - 0.5)).rgb + texture(tSrc, vUv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture(tSrc, vUv - dir * 0.5).rgb + texture(tSrc, vUv + dir * 0.5).rgb);
  float lB = dot(b, vec3(0.299, 0.587, 0.114));
  gl_FragColor = vec4((lB < lMin || lB > lMax) ? a : b, 1.0);
}
`,Ia=new j,La=new j,Ra=class{sceneTarget;clouds;hdr;renderer;atmo;look;pass=new mi;cloudTarget;ldrTarget;bloomMips=[];bloomLevels=0;hdrType;resolve;composite;prefilter;down;up;grade;fxaa;width=1;height=1;cssWidth=1;cssHeight=1;constructor(t,n,r,a){this.renderer=t,this.atmo=n,this.look=r,this.hdr=Cn(t),this.hdrType=this.hdr?k:E;let o=new te(1,1,_);o.name=`scene-depth`,this.sceneTarget=new ue(1,1,{type:this.hdrType,format:c,minFilter:i,magFilter:i,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,depthTexture:o,samples:0}),this.sceneTarget.texture.name=`scene-hdr`,this.cloudTarget=this.colorTarget(this.hdrType,`cloud-resolved`),this.ldrTarget=this.colorTarget(E,`graded-ldr`),this.clouds=new Ea(t,n,this.pass,this.hdrType),this.resolve=hi({uniforms:{tDepth:{value:o},tClouds:{value:this.clouds.target.texture},uCloudRes:{value:new e(1,1)},uNear:{value:.8},uFar:{value:9e3}},fragmentShader:Ma,defines:{CLOUD_RADIUS:1,GAUSS_K:`0.75`}}),this.composite=hi({uniforms:{tSrc:{value:this.cloudTarget.texture}},fragmentShader:Na,transparent:!0,blending:5,blendSrc:201,blendDst:205,blendEquation:100,blendSrcAlpha:200,blendDstAlpha:201}),this.prefilter=hi({uniforms:{tScene:{value:this.sceneTarget.texture},uTexel:{value:new e},uThreshold:{value:1.1},uKnee:{value:.25},uWhite:{value:2.5}},fragmentShader:ka}),this.down=hi({uniforms:{tSrc:{value:null},uTexel:{value:new e}},fragmentShader:Aa}),this.up=hi({uniforms:{tSrc:{value:null},uTexel:{value:new e},uWeight:{value:1}},fragmentShader:ja,transparent:!0,blending:5,blendSrc:201,blendDst:201,blendEquation:100}),this.grade=hi({uniforms:{tScene:{value:this.sceneTarget.texture},tDepth:{value:o},tClouds:{value:this.clouds.target.texture},tBloom:{value:null},uAspect:{value:1},uExposure:{value:1},uContrast:{value:.2},uSaturation:{value:1},uShadowTint:{value:new j(1,1,1)},uHighlightTint:{value:new j(1,1,1)},uBloom:{value:.6},uVignette:{value:.2},uEnergy:{value:0},uSunColor:n.uSunColor,uSunUv:{value:new e(.5,.5)},uSunVis:{value:0},uShaftVis:{value:0},uShafts:{value:.3},uShaftTint:{value:new j(1,.9,.75)},uFlare:{value:1}},fragmentShader:Pa,defines:{SHAFT_SAMPLES:12}}),this.fxaa=hi({uniforms:{tSrc:{value:this.ldrTarget.texture},uTexel:{value:new e}},fragmentShader:Fa}),this.setQuality(a)}colorTarget(e,t){let n=new ue(1,1,{type:e,format:c,minFilter:i,magFilter:i,generateMipmaps:!1,depthBuffer:!1});return n.texture.name=t,n}u(e,t){return e.uniforms[t]}setQuality(e){this.clouds.setQuality(e);let t=this.grade.defines;t.SHAFT_SAMPLES!==e.sunShaftSamples&&(t.SHAFT_SAMPLES=e.sunShaftSamples,this.grade.needsUpdate=!0);let n=Math.max(1,e.bloomLevels);if(n!==this.bloomLevels){for(let e of this.bloomMips)e.dispose();this.bloomMips=[],this.bloomLevels=n;for(let e=0;e<n;e++)this.bloomMips.push(this.colorTarget(this.hdrType,`bloom-mip-${e}`));this.u(this.grade,`tBloom`).value=this.bloomMips[0]?.texture??null}this.setSize(this.width,this.height,this.cssWidth,this.cssHeight)}setSize(e,t,n,r){this.width=Math.max(1,Math.floor(e)),this.height=Math.max(1,Math.floor(t)),this.cssWidth=n,this.cssHeight=r;let i=this.width,a=this.height;for(let e of[this.sceneTarget,this.cloudTarget,this.ldrTarget])(e.width!==i||e.height!==a)&&e.setSize(i,a);this.clouds.setSize(n,r);let o=i,s=a;for(let e of this.bloomMips)o=Math.max(1,Math.floor(o/2)),s=Math.max(1,Math.floor(s/2)),(e.width!==o||e.height!==s)&&e.setSize(o,s);this.clouds.setViewport(i,a),this.u(this.resolve,`uCloudRes`).value.set(this.clouds.target.width,this.clouds.target.height),this.u(this.grade,`uAspect`).value=i/a,this.u(this.fxaa,`uTexel`).value.set(1/i,1/a),this.u(this.prefilter,`uTexel`).value.set(1/i,1/a)}occludeLate(e){Da(e,this.clouds.occlusion)}restoreContext(){this.clouds.bake(this.renderer,this.pass)}renderScene(e,t,n,r){let i=this.renderer;i.setRenderTarget(this.sceneTarget),r&&i.clear(!0,!0,!1);let a=t.layers.mask;t.layers.set(n),i.render(e,t),t.layers.mask=a}render(e,t,n){let r=this.renderer,i=this.look;this.renderScene(e,t,0,!0);let a=this.sceneTarget.depthTexture;a&&(this.clouds.render(r,this.pass,t,a),this.u(this.resolve,`uNear`).value=t.near,this.u(this.resolve,`uFar`).value=t.far,this.pass.render(r,this.resolve,this.cloudTarget),this.pass.render(r,this.composite,this.sceneTarget)),this.renderScene(e,t,1,!1);let o=this.atmo.uSunColor.value,s=this.atmo.uSkyAmbient.value,c=Math.max(.35,Math.max(o.x,o.y,o.z)+Math.max(s.x,s.y,s.z)*.8);this.u(this.prefilter,`uWhite`).value=c;let l=this.bloomMips[0];l&&this.pass.render(r,this.prefilter,l);for(let e=1;e<this.bloomMips.length;e++){let t=this.bloomMips[e-1],n=this.bloomMips[e];t&&n&&(this.u(this.down,`tSrc`).value=t.texture,this.u(this.down,`uTexel`).value.set(1/t.width,1/t.height),this.pass.render(r,this.down,n))}for(let e=this.bloomMips.length-1;e>0;e--){let t=this.bloomMips[e],n=this.bloomMips[e-1];t&&n&&(this.u(this.up,`tSrc`).value=t.texture,this.u(this.up,`uTexel`).value.set(.75/t.width,.75/t.height),this.u(this.up,`uWeight`).value=.9,this.pass.render(r,this.up,n))}Ia.copy(this.atmo.uSunDir.value).multiplyScalar(5e3).add(t.position),La.copy(Ia).applyMatrix4(t.matrixWorldInverse),Ia.project(t);let u=+(La.z<0),d=Math.max(Math.abs(Ia.x),Math.abs(Ia.y)),f=u*(1-za(1,1.6,d));this.u(this.grade,`uSunUv`).value.set(Ia.x*.5+.5,Ia.y*.5+.5),this.u(this.grade,`uSunVis`).value=f,this.u(this.grade,`uShaftVis`).value=u*(1-za(.75,1.1,d));let p=this.grade.uniforms;p.uExposure.value=i.exposure,p.uContrast.value=i.contrast,p.uSaturation.value=i.saturation,p.uShadowTint.value.copy(i.shadowTint),p.uHighlightTint.value.copy(i.highlightTint),p.uBloom.value=i.bloom,p.uVignette.value=i.vignette,p.uEnergy.value=Math.min(1,Math.max(0,n)),p.uShafts.value=i.shafts,p.uShaftTint.value.copy(i.shaftTint),p.uFlare.value=i.flare,this.pass.render(r,this.grade,this.ldrTarget),this.pass.render(r,this.fxaa,null)}dispose(){this.sceneTarget.depthTexture?.dispose(),this.sceneTarget.dispose(),this.cloudTarget.dispose(),this.ldrTarget.dispose();for(let e of this.bloomMips)e.dispose();this.clouds.dispose();for(let e of[this.resolve,this.composite,this.prefilter,this.down,this.up,this.grade,this.fxaa])e.dispose();this.pass.dispose()}};function za(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var Ba=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  gl_Position.z = gl_Position.w; // pin to far plane
}
`,Va=e=>`
${kn}
${An}
varying vec3 vDir;
void main() {
  vec3 dir = normalize(vDir);
  vec3 col = skyRadiance(dir, ${e?`true`:`false`});
  // Thin, high cirrus brush strokes lit warm from the low sun
  if (dir.y > 0.02) {
    vec2 uv = dir.xz / (dir.y + 0.12) * 1.6 + uWind * uTime * 0.0004;
    float c = fbm3(uv * vec2(0.9, 3.2));
    c = smoothstep(0.55, 0.82, c) * smoothstep(0.02, 0.22, dir.y) * 0.35;
    float lit = 0.6 + 0.4 * pow(max(dot(dir, uSunDir), 0.0), 3.0);
    col = mix(col, uSunColor * 0.42 * lit + uHorizonColor * 0.3, c);
  }
  gl_FragColor = vec4(col, 1.0);
}
`,Ha=class{mesh;constructor(e,t=7e3,n=!0){let r=new u(t,40,20),i=new d({uniforms:e,vertexShader:Ba,fragmentShader:Va(n),side:1,depthWrite:!1});this.mesh=new p(r,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1e3,this.mesh.name=`sky-dome`}update(e){this.mesh.position.copy(e.position)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Ua=`
attribute float aWater;
attribute float aRidge;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vWater;
varying float vRidge;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = normal;
  vWater = aWater;
  vRidge = aRidge;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Wa=`
${kn}
${An}
${jn}
${_i}
uniform vec3 uPlanePos;
uniform float uWaterLevel;
uniform sampler2D tLight;
uniform float uHalf;
uniform vec2 uBakeSun;
uniform float uDetail;
uniform sampler2D tRock;
uniform sampler2D tSoil;
uniform sampler2D tSnow;
uniform sampler2D tCanopy;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vWater;
varying float vRidge;

#ifdef FRONT_SUNVALE
${Ii}
// Grounded natural crop palette (linear): canola, wheat straw, olive pasture, umber tillage, hay.
vec3 cropColor(float h, float n, out float kind) {
  if (h < 0.14) { kind = 1.0; return vec3(0.50, 0.35, 0.045) * (0.9 + 0.2 * n); }
  if (h < 0.36) { kind = 1.0; return vec3(0.46, 0.33, 0.14) * (0.9 + 0.18 * n); }
  if (h < 0.54) { kind = 1.0; return vec3(0.095, 0.058, 0.03) * (0.85 + 0.3 * n); }
  if (h < 0.64) { kind = 0.5; return vec3(0.21, 0.19, 0.075) * (0.88 + 0.24 * n); }
  kind = 0.0;
  return mix(vec3(0.07, 0.115, 0.026), vec3(0.12, 0.16, 0.042), n);
}
#endif

mat2 rot2(float a) { float c = cos(a); float s = sin(a); return mat2(c, -s, s, c); }

void main() {
  vec3 n = normalize(vNormal);
  float slope = 1.0 - n.y;
  vec2 p = vWorld.xz;
  float nLarge = vnoise(p * 0.0022);
  float nMid = vnoise(p * 0.011);
  float nFine = vnoise(p * 0.09);
  vec4 bk = texture(tLight, p / (2.0 * uHalf) + 0.5);
  float curv = bk.b - 0.5;
  float ao = bk.g;
  bool hiDetail = uDetail > 0.5;
  vec3 col;
  vec3 N = n;
  float cloudShadowAmt = 0.78;
  float specAmt = 0.0;
  float specPow = 24.0;
  float sparkle = 0.0;
  vec3 ambTint = vec3(1.0);

#ifdef FRONT_SUNVALE
  float riverD = abs(vWater);
  float riverEdge = riverD + (nMid - 0.5) * 34.0;
  float flatG = 1.0 - smoothstep(0.06, 0.16, slope);
  float fieldMask = flatG
                  * (1.0 - smoothstep(150.0, 230.0, vWorld.y))
                  * smoothstep(74.0, 77.0, riverEdge)
                  * smoothstep(0.22, 0.42, nLarge + 0.3);
  // --- Organic parcels
  vec4 fc = fieldCells(p);
  float kind;
  vec3 fieldCol = cropColor(fc.y, nMid, kind);
  // Per-field furrow direction; tractor lines read through the soil micro-normal (2 m pitch).
  vec2 fuv = rot2(fc.z * 3.14159) * p;
  vec4 soil = texture(tSoil, fuv / 64.0);
  vec4 soilFine = hiDetail ? texture(tSoil, fuv / 9.0) : vec4(0.5, 0.5, 0.6, 0.5);
  float furrowK = kind * (0.75 + 0.25 * nMid);
  fieldCol *= mix(1.0, 0.72 + 0.5 * soil.b, kind * 0.8);
  // Pasture / hay: tussock mottling instead of furrows.
  float tuft = texture(tSoil, p / 37.0).a;
  fieldCol *= mix(1.0, 0.75 + 0.5 * tuft, (1.0 - kind) * 0.9);
  fieldCol *= 0.88 + 0.24 * nLarge;
  vec3 fieldN = groundDetail(n, detailNormal(soil, furrowK * 0.85));
  if (hiDetail) fieldN = groundDetail(fieldN, detailNormal(soilFine, 0.35 + 0.2 * (1.0 - kind)));

  // Hedgerows on parcel edges (with gaps), farm tracks on a few edges, lanes between villages.
  float lane = 1.0 - smoothstep(LANE_EDGE - 0.01, LANE_EDGE + 0.01, fc.w);
  float edgeD = fc.x + (nFine - 0.5) * 2.2;
  float gap = smoothstep(0.62, 0.7, vnoise(p * 0.021 + fc.w * 40.0));
  float hedge = (1.0 - smoothstep(2.2, 4.2, edgeD)) * (1.0 - gap) * (1.0 - lane);
  float track = (1.0 - smoothstep(1.0, 2.0, edgeD)) * lane;
  float roadD = laneDist(vWater, vWorld.z) + (nFine - 0.5) * 1.5;
  float road = 1.0 - smoothstep(2.6, 3.8, roadD);
  float roadHedge = (1.0 - smoothstep(5.5, 7.5, roadD)) * smoothstep(3.8, 5.2, roadD) * (1.0 - gap * 0.6);
  hedge = max(hedge, roadHedge) * fieldMask;

  vec3 grass = mix(vec3(0.075, 0.12, 0.03), vec3(0.15, 0.18, 0.055), nMid) * (0.8 + 0.4 * nFine);
  col = mix(grass, fieldCol, fieldMask);
  N = normalize(mix(groundDetail(n, detailNormal(texture(tSoil, p / 23.0), 0.3)), fieldN, fieldMask));

  // Dark leafy hedgerow crowns (bumpy canopy relief).
  vec4 hc = texture(tCanopy, p / 11.0);
  vec3 hedgeCol = mix(vec3(0.022, 0.042, 0.014), vec3(0.05, 0.075, 0.022), hc.b) * (0.55 + 0.45 * hc.a);
  col = mix(col, hedgeCol, hedge);
  N = normalize(mix(N, groundDetail(n, detailNormal(hc, 0.9)), hedge));
  // Gravel / mud tracks and lanes with wheel ruts.
  vec3 gravel = mix(vec3(0.2, 0.17, 0.12), vec3(0.32, 0.28, 0.21), soilFine.b) * (0.85 + 0.3 * nFine);
  float paved = max(track * fieldMask, road * (1.0 - smoothstep(0.12, 0.2, slope)) * step(6.0, riverD));
  col = mix(col, gravel, paved);
  N = normalize(mix(N, n, paved * 0.8));

  // --- Riverbank: deep riparian meadow with dark willow scrub, pebble shingle at the waterline.
  vec4 wc = texture(tCanopy, p / 15.0);
  float scrub = smoothstep(0.42, 0.78, vnoise(p * 0.043) * 0.62 + nFine * 0.38);
  vec3 meadow = mix(vec3(0.07, 0.13, 0.035), vec3(0.13, 0.18, 0.05), nMid);
  vec3 bankCol = mix(meadow, vec3(0.03, 0.06, 0.02) * (0.6 + 0.6 * wc.a), scrub * 0.85);
  float bankGrass = 1.0 - smoothstep(30.0, 76.0, riverEdge + (nFine - 0.5) * 16.0);
  col = mix(col, bankCol, bankGrass * 0.9);
  N = normalize(mix(N, groundDetail(n, detailNormal(wc, 0.7)), bankGrass * scrub * 0.8));
  float hedgeRow = (1.0 - smoothstep(1.2, 3.6, abs(riverEdge - 75.5) + (nFine - 0.5) * 2.0)) * flatG;
  col = mix(col, vec3(0.03, 0.06, 0.02) * (0.6 + 0.6 * hc.a), hedgeRow * 0.9);
  vec4 peb = texture(tSoil, p / 5.0);
  float shingle = 1.0 - smoothstep(uWaterLevel + 0.4, uWaterLevel + 3.4, vWorld.y + nFine * 1.5);
  vec3 pebbles = mix(vec3(0.17, 0.15, 0.12), vec3(0.4, 0.36, 0.3), peb.b);
  col = mix(col, pebbles, shingle * 0.85);
  N = normalize(mix(N, groundDetail(n, detailNormal(peb, 0.6)), shingle));
  float wet = 1.0 - smoothstep(uWaterLevel, uWaterLevel + 1.4, vWorld.y);
  col *= 1.0 - wet * 0.45;
  specAmt = wet * 0.6;
  specPow = 60.0;

  // --- Windmill Ridge sun-dried grass, limestone outcrops, framing woodland.
  col = mix(col, vec3(0.34, 0.27, 0.12) * (0.8 + 0.4 * tuft), vRidge * 0.45 * (1.0 - fieldMask));
  float rock = smoothstep(0.22, 0.34, slope + (nMid - 0.5) * 0.12 + curv * 0.4);
  if (rock > 0.01) {
    float cav;
    vec3 rn = triplanarNormal(tRock, vWorld, n, 1.0 / 30.0, 0.85, cav);
    col = mix(col, mix(vec3(0.16, 0.14, 0.11), vec3(0.34, 0.31, 0.25), cav), rock);
    N = normalize(mix(N, rn, rock));
  }
  float forest = smoothstep(190.0, 300.0, vWorld.y + nMid * 50.0) * (1.0 - rock);
  vec4 fcan = texture(tCanopy, p / 19.0);
  col = mix(col, mix(vec3(0.024, 0.045, 0.016), vec3(0.06, 0.085, 0.026), fcan.b) * (0.5 + 0.6 * fcan.a), forest);
  N = normalize(mix(N, groundDetail(n, detailNormal(fcan, 0.95)), forest));
  ambTint = vec3(0.95, 1.0, 1.04);
#endif

#ifdef FRONT_FJORD
  // --- Snowfields, jet-dark granite crags and cold sapphire shadows (no contour stripes).
  float snowAlt = smoothstep(300.0, 400.0, vWorld.y + nMid * 60.0);
  vec4 rockMacro = texture(tRock, p / 52.0);
  // Crags break through on steep faces and exposed convex crests; snow clings in hollows.
  float rockT = 0.3 + 0.1 * (nMid - 0.5) - curv * 0.55;
  float rock = smoothstep(rockT - 0.025, rockT + 0.025, slope + (0.5 - rockMacro.a) * 0.16);
  rock = max(rock, 1.0 - snowAlt);
  vec2 suv = rot2(0.65) * p;
  vec4 sn = texture(tSnow, suv / 24.0);
  vec3 snowN = groundDetail(n, detailNormal(sn, 0.55));
  if (hiDetail) snowN = groundDetail(snowN, detailNormal(texture(tSnow, suv / 6.5), 0.35));
  // Wind-scoured crests brighter, sheltered hollows faintly blue.
  vec3 snowCol = mix(vec3(0.72, 0.8, 0.92), vec3(0.93, 0.95, 0.98), smoothstep(-0.12, 0.12, curv) * 0.7 + sn.a * 0.3);
  float cav = 1.0;
  vec3 rockN = n;
  if (rock > 0.01) {
    rockN = triplanarNormal(tRock, vWorld, n, 1.0 / 34.0, 0.95, cav);
    if (hiDetail) {
      float cav2;
      rockN = triplanarNormal(tRock, vWorld, rockN, 1.0 / 9.0, 0.6, cav2);
      cav *= 0.6 + 0.4 * cav2;
    }
  }
  vec3 granite = mix(vec3(0.028, 0.03, 0.036), vec3(0.11, 0.112, 0.125), cav * (0.7 + 0.3 * nFine));
  // Snow dusting on upward-facing rock ledges (crisp, gives crags their snow-streaked read).
  float ledge = smoothstep(0.62, 0.8, rockN.y + (rockMacro.a - 0.5) * 0.3) * snowAlt;
  col = mix(snowCol, granite, rock);
  col = mix(col, snowCol * 0.92, rock * ledge * 0.85);
  N = normalize(mix(snowN, rockN, rock * (1.0 - ledge * 0.6)));
  sparkle = sn.b * (1.0 - rock) * smoothstep(0.0, 0.2, n.y);
  specAmt = (1.0 - rock) * 0.22;
  specPow = 18.0;
  // Dark snow-dusted spruce on gentler low shoulders.
  float pine = (1.0 - smoothstep(0.25, 0.45, slope)) * (1.0 - smoothstep(380.0, 520.0, vWorld.y + nMid * 80.0)) * smoothstep(0.35, 0.6, nMid + nFine * 0.3);
  vec4 pc = texture(tCanopy, p / 13.0);
  vec3 spruce = mix(vec3(0.015, 0.03, 0.025), vec3(0.04, 0.06, 0.045), pc.b) * (0.5 + 0.6 * pc.a);
  spruce = mix(spruce, snowCol * 0.7, smoothstep(0.55, 0.9, pc.a) * 0.45);
  col = mix(col, spruce, pine * 0.9);
  N = normalize(mix(N, groundDetail(n, detailNormal(pc, 0.9)), pine * 0.9));
  // Skylight in shadow reads as deep cold sapphire on snow.
  ambTint = mix(vec3(0.9, 1.0, 1.28), vec3(1.0), rock);
  cloudShadowAmt = 0.7;
#endif

#ifdef FRONT_CORAL
  // --- Volcanic islands: pale coral-sand coves, dark-olive jungle canopy, black basalt cliffs.
  float hgt = vWorld.y;
  vec4 sd = texture(tSoil, p / 13.0);
  vec3 sand = mix(vec3(0.5, 0.42, 0.29), vec3(0.66, 0.58, 0.42), sd.b) * (0.92 + 0.12 * nFine);
  vec3 wetSand = vec3(0.17, 0.14, 0.1);
  vec4 jc = texture(tCanopy, p / 17.0);
  vec4 jc2 = hiDetail ? texture(tCanopy, p / 5.5) : vec4(0.5, 0.5, 0.5, 0.7);
  // Deep rainforest canopy: grades to ≈ #1f3518 → #344f22 on screen, rare lighter palm crowns.
  vec3 jungle = mix(vec3(0.0105, 0.025, 0.0075), vec3(0.026, 0.055, 0.013), jc.b * 0.7 + nMid * 0.3);
  jungle = mix(jungle, vec3(0.046, 0.08, 0.02), smoothstep(0.82, 0.95, jc.b) * 0.5);
  jungle *= (0.45 + 0.65 * jc.a) * (0.85 + 0.3 * jc2.a);
  vec3 jungleN = groundDetail(n, detailNormal(jc, 1.0));
  if (hiDetail) jungleN = groundDetail(jungleN, detailNormal(jc2, 0.45));
  float beach = 1.0 - smoothstep(3.0, 7.5, hgt + nMid * 4.0 + (sd.a - 0.5) * 2.0);
  col = mix(jungle, sand, beach);
  N = normalize(mix(jungleN, groundDetail(n, detailNormal(sd, 0.3)), beach));
  float tide = 1.0 - smoothstep(-0.4, 1.3, hgt + (nFine - 0.5) * 0.6);
  col = mix(col, wetSand, tide);
  specAmt = tide * 0.9;
  specPow = 80.0;
  float cliffT = 0.3 + (nMid - 0.5) * 0.12 - curv * 0.4;
  float cliff = smoothstep(cliffT - 0.03, cliffT + 0.03, slope);
  if (cliff > 0.01) {
    float cav;
    vec3 bn = triplanarNormal(tRock, vWorld, n, 1.0 / 26.0, 1.0, cav);
    if (hiDetail) {
      float cav2;
      bn = triplanarNormal(tRock, vWorld, bn, 1.0 / 7.5, 0.55, cav2);
      cav *= 0.65 + 0.35 * cav2;
    }
    vec3 basalt = mix(vec3(0.016, 0.016, 0.018), vec3(0.075, 0.068, 0.062), cav);
    // Moss and ferns cling to ledges facing the sky.
    basalt = mix(basalt, jungle * 0.9, smoothstep(0.55, 0.85, bn.y) * 0.75);
    col = mix(col, basalt, cliff);
    N = normalize(mix(N, bn, cliff));
  }
  // Crater scorch / ash high on the caldera rim.
  col = mix(col, vec3(0.09, 0.075, 0.065) * (0.8 + 0.4 * nFine), smoothstep(170.0, 240.0, hgt + nMid * 30.0) * 0.6);
  // Submerged sand and dark coral reef shelves (seen through the water body tint).
  float reef = smoothstep(0.5, 0.7, vnoise(p * 0.018) * 0.7 + nFine * 0.3);
  col = mix(col, mix(vec3(0.5, 0.45, 0.33), vec3(0.05, 0.065, 0.05), reef), 1.0 - smoothstep(-3.0, 0.0, hgt));
  cloudShadowAmt = 0.75;
  ambTint = vec3(0.95, 1.0, 1.06);
#endif

  // --- Lighting: sun × baked cast shadow × volumetric-cloud shadow × aircraft shadow,
  // AO-weighted sky ambient, rim and wet / snow specular.
  float hTan = bk.r / max(1.0 - bk.r, 0.004);
  float sunLen = length(uSunDir.xz);
  float sunTan = uSunDir.y / max(sunLen, 1e-3);
  float az = dot(uSunDir.xz / max(sunLen, 1e-3), uBakeSun);
  float castS = smoothstep(-0.03, 0.03, sunTan - hTan);
  castS = mix(1.0, castS, smoothstep(0.86, 0.97, az));
  float ndl = max(dot(N, uSunDir), 0.0);
  // Keep the geometric terminator: detail normals never light a face turned from the sun.
  ndl *= smoothstep(-0.05, 0.12, dot(n, uSunDir));
  float cloud = cloudShadow(vWorld);
  float shadow = (1.0 - cloudShadowAmt * cloud) * castS;
  float s = (uPlanePos.y - vWorld.y) / max(uSunDir.y, 0.05);
  vec2 proj = vWorld.xz + uSunDir.xz * s;
  float blob = (1.0 - smoothstep(3.0, 9.0, length(proj - uPlanePos.xz))) * step(0.0, s) * (1.0 - smoothstep(60.0, 260.0, s));
  shadow *= 1.0 - 0.55 * blob;
  float aoT = 0.35 + 0.65 * ao;
  vec3 ambient = mix(uGroundBounce, uSkyAmbient * ambTint, N.y * 0.5 + 0.5) * (0.75 + 0.25 * (1.0 - cloud)) * aoT;
  vec3 v = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - max(dot(N, v), 0.0), 3.0) * pow(max(dot(-v, uSunDir), 0.0), 2.0);
  // Direct light also loses a little in tight crevices (bounce-starved), not on open ground.
  vec3 lit = col * (uSunColor * ndl * shadow * (0.7 + 0.3 * ao) + ambient) + col * uSunColor * rim * 0.35 * shadow;
  vec3 hv = normalize(uSunDir + v);
  float nh = max(dot(N, hv), 0.0);
  float fres = 0.04 + 0.96 * pow(1.0 - max(dot(N, v), 0.0), 5.0);
  lit += uSunColor * shadow * (specAmt * pow(nh, specPow) * fres * (specPow + 8.0) * 0.04);
  lit += uSunColor * shadow * sparkle * pow(nh, 90.0) * 6.0 * (1.0 - uStorm);

  gl_FragColor = vec4(applyAtmosphere(lit, vWorld), 1.0);
}
`,Ga={sunvale:`FRONT_SUNVALE`,fjordglass:`FRONT_FJORD`,coral:`FRONT_CORAL`};function Ka(e){return .55*e+.45*e*e*e}var qa=class{mesh;planePos;bake;front;renderer;bakeSun;detail;constructor(t,n,r,i,a,o,s){this.front=t,this.renderer=i,this.bakeSun=o,this.planePos=new j(0,-9999,0),this.bake=Di(i,`terrain-${t}`),this.detail={value:s};let c=Math.hypot(o[0],o[2])||1,l=new d({uniforms:{...n,uPlanePos:{value:this.planePos},uWaterLevel:{value:je[t].waterLevel},tLight:{value:this.bake.light.texture},uHalf:{value:je[t].halfSize},uBakeSun:{value:new e(o[0]/c,o[2]/c)},uDetail:this.detail,tRock:{value:a.rock},tSoil:{value:a.soil},tSnow:{value:a.snow},tCanopy:{value:a.canopy}},vertexShader:Ua,fragmentShader:Wa,defines:{[Ga[t]]:``,LANE_EDGE:Bi.toFixed(3)}});this.mesh=new p(this.buildGeometry(r),l),this.mesh.frustumCulled=!1,this.mesh.name=`terrain-${t}`,this.rebake()}setDetail(e){this.detail.value=e}setSegments(e){let t=this.mesh.geometry;this.mesh.geometry=this.buildGeometry(e),t.dispose(),this.rebake()}rebake(){let e=je[this.front];Oi(this.renderer,this.bake,this.mesh.geometry,e.halfSize,e.waterLevel,this.bakeSun)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.bake.height.dispose(),this.bake.light.dispose()}buildGeometry(e){let t=this.front,n=je[t].halfSize,r=e+1,i=new Float32Array(r*r*3),a=new Float32Array(r*r*3),o=new Float32Array(r*r),s=new Float32Array(r*r),c=new Float32Array(r*r),l=new Float32Array(r);for(let t=0;t<r;t++)l[t]=Ka(t/e*2-1)*n;for(let e=0;e<r;e++){let n=l[e]??0;for(let a=0;a<r;a++){let u=l[a]??0,d=e*r+a,f=V(t,u,n);c[d]=f,i[d*3]=u,i[d*3+1]=f,i[d*3+2]=n,o[d]=t===`sunvale`?u-B(n):Xe(t,u,n),s[d]=Ze(t,u,n)}}for(let e=0;e<r;e++)for(let n=0;n<r;n++){let o=e*r+n,s=i[o*3]??0,c=i[o*3+2]??0,l=V(t,s-3,c)-V(t,s+3,c),u=V(t,s,c-3)-V(t,s,c+3),d=1/Math.hypot(l,6,u);a[o*3]=l*d,a[o*3+1]=6*d,a[o*3+2]=u*d}let u=new Uint32Array(e*e*6),d=0;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let e=t*r+n,i=e+1,a=e+r,o=a+1,s=c[e]??0,l=c[i]??0,f=c[a]??0,p=c[o]??0;Math.abs(s-p)<Math.abs(l-f)?(u[d++]=e,u[d++]=a,u[d++]=o,u[d++]=e,u[d++]=o,u[d++]=i):(u[d++]=e,u[d++]=a,u[d++]=i,u[d++]=i,u[d++]=a,u[d++]=o)}let f=new I;return f.setAttribute(`position`,new O(i,3)),f.setAttribute(`normal`,new O(a,3)),f.setAttribute(`aWater`,new O(o,1)),f.setAttribute(`aRidge`,new O(s,1)),f.setIndex(new O(u,1)),f.computeBoundingSphere(),f}},Ja={golden:{sunDir:[.5,.42,.76],sunColor:[2.75,2.28,1.72],zenith:[.028,.1,.38],horizon:[.42,.55,.72],glow:[.62,.46,.26],fog:[.4,.5,.63],fogSun:[1.05,.86,.62],fogDensity:34e-5,fogFalloff:.0024,skyAmbient:[.24,.33,.52],groundBounce:[.17,.14,.08],cloudLit:[1.7,1.55,1.36],cloudShade:[.26,.31,.42],storm:0,precip:0,precipKind:0,motes:.7,moteColor:[1,.88,.6],flares:0,clouds:{layer:[390,1050,.5,1],shape:[5600,.38,.8,1500],deck:[1400,1700,0,0],ring:[3200,1200,.12,0],bright:1},grade:{exposure:.92,contrast:.28,saturation:1.12,shadowTint:[.86,.94,1.12],highlightTint:[1.05,1,.92],bloom:.55,vignette:.24,shafts:.12,shaftTint:[1,.86,.66],flare:1}},alpineClear:{sunDir:[-.42,.3,.62],sunColor:[2.95,2.72,2.32],zenith:[.012,.062,.3],horizon:[.34,.47,.68],glow:[.55,.52,.5],fog:[.36,.47,.64],fogSun:[1,.94,.84],fogDensity:22e-5,fogFalloff:.0013,skyAmbient:[.2,.3,.55],groundBounce:[.3,.34,.42],cloudLit:[1.9,1.86,1.8],cloudShade:[.3,.38,.56],storm:0,precip:0,precipKind:0,motes:.45,moteColor:[.85,.95,1.1],flares:.25,clouds:{layer:[236,350,.8,1.7],shape:[3400,.5,.38,560],deck:[1600,1900,0,0],ring:[3400,1200,0,0],bright:1},grade:{exposure:.84,contrast:.3,saturation:1.08,shadowTint:[.82,.92,1.16],highlightTint:[1.04,1.01,.95],bloom:.55,vignette:.24,shafts:.1,shaftTint:[1,.95,.85],flare:1}},snowSquall:{sunDir:[-.3,.55,.55],sunColor:[.95,1,1.1],zenith:[.07,.085,.11],horizon:[.22,.26,.31],glow:[.14,.16,.2],fog:[.24,.28,.34],fogSun:[.34,.37,.43],fogDensity:.0019,fogFalloff:.0012,skyAmbient:[.36,.41,.5],groundBounce:[.26,.28,.33],cloudLit:[.82,.86,.94],cloudShade:[.22,.26,.33],storm:.85,precip:1,precipKind:0,motes:0,moteColor:[1,1,1],flares:1,clouds:{layer:[240,390,.92,1.4],shape:[3800,.5,.15,1e3],deck:[640,1250,.88,.7],ring:[3400,1200,0,0],bright:1},grade:{exposure:1.18,contrast:.26,saturation:.9,shadowTint:[.86,.95,1.14],highlightTint:[.98,1,1.04],bloom:.6,vignette:.3,shafts:0,shaftTint:[.9,.95,1],flare:.3}},tropicalSun:{sunDir:[.36,.5,.56],sunColor:[3,2.62,2.08],zenith:[.01,.075,.38],horizon:[.34,.52,.72],glow:[.5,.55,.55],fog:[.34,.49,.66],fogSun:[1.05,.98,.84],fogDensity:28e-5,fogFalloff:.0026,skyAmbient:[.2,.32,.56],groundBounce:[.18,.24,.2],cloudLit:[1.92,1.88,1.78],cloudShade:[.28,.36,.52],storm:0,precip:0,precipKind:1,motes:.3,moteColor:[1,.95,.8],flares:0,clouds:{layer:[430,1650,.4,1],shape:[6e3,.35,1,1700],deck:[1800,2100,0,0],ring:[3300,1500,.4,0],bright:1},grade:{exposure:.86,contrast:.28,saturation:1.14,shadowTint:[.84,.95,1.12],highlightTint:[1.05,1,.93],bloom:.55,vignette:.24,shafts:.1,shaftTint:[1,.92,.78],flare:1}},rainGale:{sunDir:[.2,.5,.6],sunColor:[.7,.8,.84],zenith:[.035,.06,.07],horizon:[.12,.17,.18],glow:[.09,.12,.13],fog:[.12,.17,.18],fogSun:[.2,.25,.26],fogDensity:.0014,fogFalloff:.0024,skyAmbient:[.3,.38,.42],groundBounce:[.13,.17,.17],cloudLit:[.55,.6,.66],cloudShade:[.12,.15,.18],storm:1,precip:1,precipKind:1,motes:0,moteColor:[1,1,1],flares:.6,clouds:{layer:[380,1900,.66,1.25],shape:[5e3,.42,1,1600],deck:[720,1300,.78,.55],ring:[2700,1300,.6,0],bright:1},grade:{exposure:1.3,contrast:.3,saturation:.88,shadowTint:[.84,1,1.06],highlightTint:[.98,1,1],bloom:.65,vignette:.32,shafts:0,shaftTint:[.8,.9,.95],flare:.2}},stormEye:{sunDir:[.3,.34,.6],sunColor:[3.1,2.3,1.38],zenith:[.016,.07,.28],horizon:[.26,.37,.52],glow:[.85,.55,.26],fog:[.2,.29,.41],fogSun:[1.12,.8,.46],fogDensity:42e-5,fogFalloff:.002,skyAmbient:[.22,.28,.42],groundBounce:[.18,.18,.14],cloudLit:[1.6,1.4,1.1],cloudShade:[.16,.18,.25],storm:.35,precip:0,precipKind:1,motes:.15,moteColor:[1,.9,.7],flares:1,clouds:{layer:[420,2e3,.5,1.3],shape:[5e3,.4,1,1600],deck:[1500,1900,.55,.45],ring:[2300,1e3,.75,1500],bright:1},grade:{exposure:.92,contrast:.3,saturation:1.1,shadowTint:[.84,.92,1.14],highlightTint:[1.08,.99,.86],bloom:.7,vignette:.28,shafts:.55,shaftTint:[1,.78,.48],flare:1.1}}},Ya=new j;function Xa(){return{storm:0,precip:0,precipKind:0,motes:1,moteColor:new j(1,.82,.48),flares:0,cloudBright:1,exposure:1,contrast:.25,saturation:1,shadowTint:new j(1,1,1),highlightTint:new j(1,1,1),bloom:.5,vignette:.2,shafts:0,shaftTint:new j(1,1,1),flare:1}}function Za(e,t,n,r){return e.set(t[0]+(n[0]-t[0])*r,t[1]+(n[1]-t[1])*r,t[2]+(n[2]-t[2])*r,t[3]+(n[3]-t[3])*r)}var Qa=(e,t,n)=>e+(t-e)*n;function $a(e,t,n,r){return e.set(t[0]+(n[0]-t[0])*r,t[1]+(n[1]-t[1])*r,t[2]+(n[2]-t[2])*r)}function eo(e,t,n){let r=Ja[t.prevKind],i=Ja[t.kind],a=Math.min(1,Math.max(0,t.intensity)),o=a*a*(3-2*a);$a(Ya,r.sunDir,i.sunDir,o),e.uSunDir.value.copy(Ya.normalize()),$a(e.uSunColor.value,r.sunColor,i.sunColor,o),$a(e.uZenithColor.value,r.zenith,i.zenith,o),$a(e.uHorizonColor.value,r.horizon,i.horizon,o),$a(e.uHorizonGlow.value,r.glow,i.glow,o),$a(e.uFogColor.value,r.fog,i.fog,o),$a(e.uFogSunColor.value,r.fogSun,i.fogSun,o),e.uFogDensity.value=r.fogDensity*(i.fogDensity/r.fogDensity)**+o,e.uFogHeightFalloff.value=r.fogFalloff+(i.fogFalloff-r.fogFalloff)*o,$a(e.uSkyAmbient.value,r.skyAmbient,i.skyAmbient,o),$a(e.uGroundBounce.value,r.groundBounce,i.groundBounce,o),$a(e.uCloudLit.value,r.cloudLit,i.cloudLit,o),$a(e.uCloudShade.value,r.cloudShade,i.cloudShade,o),e.uStorm.value=r.storm+(i.storm-r.storm)*o,e.uWind.value.set(t.windX,t.windZ),n.storm=e.uStorm.value,n.precip=r.precip+(i.precip-r.precip)*o,n.precipKind=r.precipKind+(i.precipKind-r.precipKind)*o,n.motes=r.motes+(i.motes-r.motes)*o,$a(n.moteColor,r.moteColor,i.moteColor,o),n.flares=r.flares+(i.flares-r.flares)*o,Za(e.uCloudLayer.value,r.clouds.layer,i.clouds.layer,o),Za(e.uCloudShape.value,r.clouds.shape,i.clouds.shape,o);let s=r.clouds.deck,c=i.clouds.deck,l=s[2]>0?s:c,u=c[2]>0?c:s;e.uCloudDeck.value.set(Qa(l[0],u[0],o),Qa(l[1],u[1],o),Qa(s[2],c[2],o),Qa(l[3],u[3],o)),Za(e.uCloudRing.value,r.clouds.ring,i.clouds.ring,o),n.cloudBright=Qa(r.clouds.bright,i.clouds.bright,o);let d=r.grade,f=i.grade;n.exposure=Qa(d.exposure,f.exposure,o),n.contrast=Qa(d.contrast,f.contrast,o),n.saturation=Qa(d.saturation,f.saturation,o),$a(n.shadowTint,d.shadowTint,f.shadowTint,o),$a(n.highlightTint,d.highlightTint,f.highlightTint,o),n.bloom=Qa(d.bloom,f.bloom,o),n.vignette=Qa(d.vignette,f.vignette,o),n.shafts=Qa(d.shafts,f.shafts,o),$a(n.shaftTint,d.shaftTint,f.shaftTint,o),n.flare=Qa(d.flare,f.flare,o)}var Y={Spark:0,Smoke:1,Gold:2,Crimson:3,DarkSmoke:4},to=`
attribute vec3 aVel;
attribute vec4 aMeta; // birth, life, size, kind
uniform float uTime;
uniform float uPixelScale;
varying float vKind;
varying float vAge;
void main() {
  float t = uTime - aMeta.x;
  float age = t / aMeta.y;
  vKind = aMeta.w;
  vAge = age;
  if (age < 0.0 || age > 1.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 p = position;
  bool dark = aMeta.w > 3.5;
  bool smoke = (aMeta.w > 0.5 && aMeta.w < 1.5) || dark;
  if (smoke) {
    p += aVel * (1.0 - exp(-t * 1.6)) / 1.6 + vec3(0.0, dark ? 1.2 : 2.2, 0.0) * t;
    // Oily smoke curls as it spreads.
    if (dark) p += vec3(sin(t * 2.6 + aMeta.x * 13.0), 0.0, cos(t * 2.6 + aMeta.x * 13.0)) * t * 1.8;
  } else {
    p += aVel * t + vec3(0.0, -7.0, 0.0) * t * t;
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float size = aMeta.z * (smoke ? (0.5 + age * (dark ? 2.4 : 1.9)) : (1.0 - age * 0.8));
  gl_PointSize = clamp(size * uPixelScale / max(-mv.z, 0.5), 0.0, 256.0);
  gl_Position = projectionMatrix * mv;
}
`,no=`
uniform vec3 uSmokeLit;
uniform vec3 uSmokeShade;
uniform vec3 uSunView;
varying float vKind;
varying float vAge;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  if (d > 1.0) discard;
  bool dark = vKind > 3.5;
  if ((vKind > 0.5 && vKind < 1.5) || dark) {
    // Puff shaded as a soft sphere: sunlit crown, cool shadowed underside, lumpy edge.
    vec3 n = vec3(c.x * 2.0, -c.y * 2.0, sqrt(max(1.0 - d * d, 0.0)));
    float lit = clamp(dot(n, uSunView) * 0.6 + 0.45, 0.0, 1.0);
    float lump = 0.82 + 0.18 * sin(c.x * 17.0 + vAge * 5.0) * sin(c.y * 15.0 - vAge * 3.0);
    float fade = (1.0 - vAge) * (1.0 - vAge);
    vec3 col = mix(uSmokeShade, uSmokeLit, lit);
    float a;
    if (dark) {
      col *= mix(0.16, 0.42, vAge);
      a = (1.0 - d * d) * lump * (1.0 - vAge) * 0.85;
    } else {
      a = (1.0 - d * d) * lump * fade * 0.6;
    }
    gl_FragColor = vec4(col * a, a);
  } else {
    // Sparks: tight HDR cores with a short soft fringe.
    float a = (pow(1.0 - d, 4.0) * 1.6 + pow(1.0 - d, 1.5) * 0.25) * (1.0 - vAge);
    vec3 col = vKind > 2.5 ? vec3(1.0, 0.25, 0.2) : (vKind > 1.5 ? vec3(1.0, 0.82, 0.45) : vec3(1.0, 0.62, 0.2));
    gl_FragColor = vec4(col * a * 4.2, 0.0);
  }
}
`,ro=`
attribute vec3 aTint;
varying vec3 vTint;
varying vec2 vRib;
void main() {
  vTint = aTint;
  vec3 centre = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 axis = mat3(modelMatrix) * (mat3(instanceMatrix) * vec3(0.0, 0.0, 1.0));
  float width = length(mat3(instanceMatrix) * vec3(1.0, 0.0, 0.0));
  vec3 along = centre + axis * position.z;
  vec3 toCam = cameraPosition - along;
  vec3 side = cross(axis, toCam);
  float sl = length(side);
  side = sl > 1e-4 ? side / sl : normalize(cross(axis, vec3(0.0, 1.0, 0.0)) + vec3(1e-3));
  // Keep needles at least ~1.4 px wide at range so they never shimmer out.
  float dist = length(toCam);
  float w = max(width, dist * 0.0021);
  vRib = vec2(position.x, position.z + 0.5);
  gl_Position = projectionMatrix * viewMatrix * vec4(along + side * position.x * w, 1.0);
}
`,io=`
varying vec3 vTint;
varying vec2 vRib;
void main() {
  float s = vRib.x;
  float t = vRib.y;
  float core = exp(-s * s * 18.0);
  float sheath = exp(-s * s * 3.2);
  float head = smoothstep(0.0, 0.85, t) * (1.0 - smoothstep(0.94, 1.0, t));
  float body = head * (0.35 + 0.65 * t * t);
  vec3 col = vTint * sheath * 1.6 + vec3(1.0, 0.96, 0.86) * core * 3.4;
  gl_FragColor = vec4(col * body, 0.0);
}
`,ao=`
attribute vec4 aGlow; // rgb tint, w = size (m)
uniform float uPixelScale;
uniform float uTime;
varying vec3 vCol;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vCol = aGlow.rgb;
  float flicker = aGlow.w < 0.0 ? 0.75 + 0.25 * sin(uTime * 5.0 + position.x * 0.37 + position.z * 0.11) : 1.0;
  vCol *= flicker;
  float dist = max(-mv.z, 0.5);
  // Soften sprites that pass right by the lens instead of blooming across the screen.
  vCol *= smoothstep(4.0, 30.0, dist);
  gl_PointSize = clamp(abs(aGlow.w) * uPixelScale / dist, 0.0, 96.0);
  gl_Position = projectionMatrix * mv;
}
`,oo=`
varying vec3 vCol;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float a = exp(-d * d * 4.0) + 0.35 * exp(-d * d * 18.0);
  gl_FragColor = vec4(vCol * a * 2.2, 1.0);
}
`,so=`
uniform float uTime;
uniform float uBox;
uniform float uPixelScale;
uniform vec3 uDrift;
varying float vTw;
void main() {
  vec3 seed = position;
  vec3 p = cameraPosition + (fract(seed + uDrift * uTime / uBox - cameraPosition / uBox) - 0.5) * uBox;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vTw = 0.5 + 0.5 * sin(uTime * (1.5 + seed.x * 3.0) + seed.y * 40.0);
  float fade = 1.0 - smoothstep(uBox * 0.3, uBox * 0.5, length(p - cameraPosition));
  gl_PointSize = clamp(0.45 * uPixelScale / max(-mv.z, 0.5), 0.0, 10.0) * fade;
  gl_Position = projectionMatrix * mv;
}
`,co=`
uniform float uStrength;
uniform vec3 uColor;
varying float vTw;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float a = (1.0 - d) * (1.0 - d) * (0.35 + 0.65 * vTw) * uStrength;
  gl_FragColor = vec4(uColor * a, 1.0);
}
`,lo=`
attribute float aEnd;
uniform float uTime;
uniform float uBox;
uniform vec3 uFall;
uniform vec3 uRel;
uniform float uLen;
varying float vEnd;
varying float vFade;
void main() {
  vec3 seed = position;
  vec3 p = cameraPosition + (fract(seed + uFall * uTime / uBox - cameraPosition / uBox) - 0.5) * uBox;
  float speed = length(uRel);
  vec3 dir = speed > 0.01 ? uRel / speed : vec3(0.0, -1.0, 0.0);
  p -= dir * aEnd * uLen * (0.6 + seed.x * 0.8);
  vEnd = aEnd;
  float d = length(p - cameraPosition);
  // Fade out far streaks and the ones that would sweep across the lens right next to the camera.
  vFade = (1.0 - smoothstep(uBox * 0.25, uBox * 0.5, d)) * smoothstep(6.0, 18.0, d);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,uo=`
uniform float uStrength;
uniform vec3 uColor;
varying float vEnd;
varying float vFade;
void main() {
  float a = (1.0 - vEnd * 0.85) * uStrength * vFade;
  gl_FragColor = vec4(uColor * a, 1.0);
}
`,fo=`
attribute float aEnd;
uniform float uTime;
uniform float uBox;
uniform vec3 uFlow;
varying float vEnd;
void main() {
  vec3 seed = position;
  vec3 p = cameraPosition + (fract(seed + uFlow * uTime / uBox - cameraPosition / uBox) - 0.5) * uBox;
  p += normalize(uFlow) * aEnd * 9.0;
  vEnd = aEnd;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,po=`
uniform float uStrength;
varying float vEnd;
void main() {
  float a = (1.0 - vEnd) * uStrength * 0.45;
  gl_FragColor = vec4(vec3(1.0, 0.95, 0.85) * a, 1.0);
}
`,mo=256,ho=420,go=140,_o=1400,vo=new N,yo=new S,bo=new j,xo=new j,So=new j,Co=new j(0,0,1),wo=new N().makeScale(0,0,0),To={blending:5,blendSrc:201,blendDst:205,blendEquation:100},Eo=class{dispose(){pr(this.group)}group=new ge;get pulseMesh(){return this.pulses}get particleMesh(){return this.particles}particles;pStart;pVel;pMeta;nextParticle=0;pulses;motes;streaks;time;pixelScale={value:600};smokeLit={value:new j(1,.94,.84)};smokeShade={value:new j(.42,.46,.55)};sunView={value:new j(0,1,0)};streakStrength={value:0};streakFlow={value:new j(0,0,-60)};moteStrength={value:1};rand=ke(77);pulseCapacity;moteColor={value:new j(1,.82,.48)};precip;precipStrength={value:0};precipColor={value:new j(1,1,1)};precipFall={value:new j(0,-8,0)};precipRel={value:new j(0,-8,0)};precipLen={value:3};precipBudget=_o;glows;glowPos;glowCol;flares=new Float32Array(72);flareCount=0;flareStrength=0;constructor(e,t){this.time=e,this.pulseCapacity=t,this.pStart=new O(new Float32Array(mo*3),3),this.pVel=new O(new Float32Array(mo*3),3);let i=new Float32Array(mo*4);for(let e=0;e<mo;e++)i[e*4+1]=1;for(let e=0;e<mo;e++)i[e*4]=-10;this.pMeta=new O(i,4);for(let e of[this.pStart,this.pVel,this.pMeta])e.setUsage(F);let o=new I;o.setAttribute(`position`,this.pStart),o.setAttribute(`aVel`,this.pVel),o.setAttribute(`aMeta`,this.pMeta),this.particles=new n(o,new d({uniforms:{uTime:this.time,uPixelScale:this.pixelScale,uSmokeLit:this.smokeLit,uSmokeShade:this.smokeShade,uSunView:this.sunView},vertexShader:to,fragmentShader:no,transparent:!0,depthWrite:!1,...To})),this.particles.frustumCulled=!1,this.particles.renderOrder=8,this.particles.name=`fx-particles`;let s=new _e(2,1,1,4);s.rotateX(-Math.PI/2),s.deleteAttribute(`uv`),s.deleteAttribute(`normal`);let c=new Float32Array(t*3);s.setAttribute(`aTint`,new r(c,3)),this.pulses=new R(s,new d({vertexShader:ro,fragmentShader:io,...or,side:2}),t);for(let e=0;e<t;e++)this.pulses.setMatrixAt(e,wo);this.pulses.frustumCulled=!1,this.pulses.renderOrder=7,this.pulses.name=`fx-pulses`;let l=new I,u=new Float32Array(ho*3);for(let e=0;e<u.length;e++)u[e]=this.rand();l.setAttribute(`position`,new O(u,3)),this.motes=new n(l,new d({uniforms:{uTime:this.time,uBox:{value:150},uPixelScale:this.pixelScale,uDrift:{value:new j(1.6,.25,.7)},uStrength:this.moteStrength,uColor:this.moteColor},vertexShader:so,fragmentShader:co,...or})),this.motes.frustumCulled=!1,this.motes.renderOrder=9,this.motes.name=`fx-motes`;let f=new I,p=new Float32Array(840),m=new Float32Array(280);for(let e=0;e<go;e++){let t=this.rand(),n=this.rand(),r=this.rand();for(let i=0;i<2;i++){let a=e*2+i;p[a*3]=t,p[a*3+1]=n,p[a*3+2]=r,m[a]=i}}f.setAttribute(`position`,new O(p,3)),f.setAttribute(`aEnd`,new O(m,1)),this.streaks=new a(f,new d({uniforms:{uTime:this.time,uBox:{value:90},uFlow:this.streakFlow,uStrength:this.streakStrength},vertexShader:fo,fragmentShader:po,...or})),this.streaks.frustumCulled=!1,this.streaks.renderOrder=9,this.streaks.name=`fx-streaks`;let h=new I,g=new Float32Array(_o*2*3),_=new Float32Array(_o*2);for(let e=0;e<_o;e++){let t=this.rand(),n=this.rand(),r=this.rand();for(let i=0;i<2;i++){let a=e*2+i;g[a*3]=t,g[a*3+1]=n,g[a*3+2]=r,_[a]=i}}h.setAttribute(`position`,new O(g,3)),h.setAttribute(`aEnd`,new O(_,1)),this.precip=new a(h,new d({uniforms:{uTime:this.time,uBox:{value:110},uFall:this.precipFall,uRel:this.precipRel,uLen:this.precipLen,uStrength:this.precipStrength,uColor:this.precipColor},vertexShader:lo,fragmentShader:uo,...or})),this.precip.frustumCulled=!1,this.precip.renderOrder=9,this.precip.visible=!1,this.precip.name=`fx-precip`;let v=t+24;this.glowPos=new O(new Float32Array(v*3),3),this.glowCol=new O(new Float32Array(v*4),4),this.glowPos.setUsage(F),this.glowCol.setUsage(F);let y=new I;y.setAttribute(`position`,this.glowPos),y.setAttribute(`aGlow`,this.glowCol),y.setDrawRange(0,0),this.glows=new n(y,new d({uniforms:{uPixelScale:this.pixelScale,uTime:this.time},vertexShader:ao,fragmentShader:oo,...or})),this.glows.frustumCulled=!1,this.glows.renderOrder=8,this.glows.name=`fx-glows`,this.group.add(this.particles,this.pulses,this.glows,this.motes,this.streaks,this.precip)}setQuality(e){this.motes.geometry.setDrawRange(0,Math.min(ho,e)),this.precipBudget=Math.min(_o,Math.round(e*2.6)),this.precip.geometry.setDrawRange(0,this.precipBudget*2)}setFlares(e){this.flareCount=Math.min(24,e.length);for(let t=0;t<this.flareCount;t++){let n=e[t];n&&(this.flares[t*3]=n.x,this.flares[t*3+1]=n.y,this.flares[t*3+2]=n.z)}}moveFlare(e,t,n,r){e>=this.flareCount||(this.flares[e*3]=t,this.flares[e*3+1]=n,this.flares[e*3+2]=r)}updateWeather(e,t,n,r,i,a,o,s){let c=t<.5?-3.5:-26;this.precipFall.value.set(n,c,r),this.precipRel.value.set(n-i.x,c-i.y,r-i.z);let l=this.precipRel.value.length();this.precipLen.value=Math.min(t<.5?2.4:5,.4+l*(t<.5?.02:.03)),this.precipStrength.value=e*(t<.5?.42:.34),t<.5?this.precipColor.value.set(1,1,1.05):this.precipColor.value.set(.62,.7,.82),this.precip.visible=e>.02&&this.precipBudget>0,this.moteStrength.value=a,this.moteColor.value.copy(o),this.motes.visible=a>.01,this.flareStrength=s}setSmokeLighting(e,t,n){this.sunView.value.copy(e),this.smokeLit.value.set(t.r,t.g,t.b),this.smokeShade.value.set(n.r,n.g,n.b)}setPixelScale(e,t){this.pixelScale.value=e/(2*Math.tan(t*Math.PI/360))}emit(e,t,n,r,i,a,o,s,c){let l=this.nextParticle;this.nextParticle=(l+1)%mo;let u=this.pStart.array,d=this.pVel.array,f=this.pMeta.array;u[l*3]=t,u[l*3+1]=n,u[l*3+2]=r,d[l*3]=i,d[l*3+1]=a,d[l*3+2]=o,f[l*4]=this.time.value,f[l*4+1]=c,f[l*4+2]=s,f[l*4+3]=e,this.pStart.needsUpdate=!0,this.pVel.needsUpdate=!0,this.pMeta.needsUpdate=!0}clearParticles(){let e=this.pMeta.array;for(let t=0;t<mo;t++)e[t*4]=-10,e[t*4+1]=1;this.pMeta.needsUpdate=!0}burst(e,t,n,r,i,a,o,s){for(let c=0;c<i;c++){let i=this.rand()*2-1,c=this.rand()*Math.PI*2,l=Math.sqrt(1-i*i),u=a*(.4+this.rand()*.6);this.emit(e,t,n,r,Math.cos(c)*l*u,i*u+a*.15,Math.sin(c)*l*u,o*(.7+this.rand()*.6),s*(.7+this.rand()*.5))}}pulseCount=0;writePulse(e,t,n,r,i,a,o){let s=this.pulseCount;s>=this.pulseCapacity||!e.active||(So.set(e.vel.x,e.vel.y,e.vel.z).normalize(),yo.setFromUnitVectors(Co,So),bo.set(e.pos.x-So.x*i*.5,e.pos.y-So.y*i*.5,e.pos.z-So.z*i*.5),this.pulses.setMatrixAt(s,vo.compose(bo,yo,xo.set(a,a,i))),o[s*3]=t,o[s*3+1]=n,o[s*3+2]=r,this.pulseCount=s+1)}updatePulses(e,t){let n=this.pulses.geometry.getAttribute(`aTint`),r=n.array,i=this.glowPos.array,a=this.glowCol.array;this.pulseCount=0;let o=0;for(let t of e)t.active&&(this.writePulse(t,1,.55,.12,22,.22,r),o=this.writeGlow(i,a,o,t.pos.x,t.pos.y,t.pos.z,.9,.48,.14,2.6));for(let e of t)e.active&&(this.writePulse(e,1,.26,.08,16,.3,r),o=this.writeGlow(i,a,o,e.pos.x,e.pos.y,e.pos.z,.95,.22,.08,3.6));let s=this.flareStrength;if(s>.01)for(let e=0;e<this.flareCount;e++)o=this.writeGlow(i,a,o,this.flares[e*3]??0,this.flares[e*3+1]??0,this.flares[e*3+2]??0,1.6*s,.85*s,.3*s,-14);let c=this.pulseCount;this.pulses.count=Math.max(c,1),this.pulses.visible=c>0,this.pulses.instanceMatrix.needsUpdate=!0,n.needsUpdate=!0,this.glows.geometry.setDrawRange(0,o),this.glows.visible=o>0,this.glowPos.needsUpdate=!0,this.glowCol.needsUpdate=!0}writeGlow(e,t,n,r,i,a,o,s,c,l){return n>=this.pulseCapacity+24?n:(e[n*3]=r,e[n*3+1]=i,e[n*3+2]=a,t[n*4]=o,t[n*4+1]=s,t[n*4+2]=c,t[n*4+3]=l,n+1)}updateAmbient(e,t,n){this.streakStrength.value=n,this.streaks.visible=n>.02,this.streakFlow.value.copy(e).multiplyScalar(-Math.max(t,1)*1.2)}showAllForCompile(){this.pulses.visible=!0,this.streaks.visible=!0,this.motes.visible=!0,this.precip.visible=!0,this.glows.visible=!0}},Do=[[-17,-3,26],[17,-3,26],[-17,-3,-22],[17,-3,-22]],Oo=44,ko=e=>{let t=e/Oo,n=t>0?Math.max(0,1-t**2.4)**.5:Math.max(0,1-(-t)**1.8)**.62;return Math.max(n,.015)},Ao=e=>[e.z/11,Math.acos(Math.max(-1,Math.min(1,e.y/(Math.hypot(e.x,e.y)+1e-6))))/Math.PI];function jo(){let e=[],t=[];for(let t=0;t<=40;t++){let n=t/40,r=-44+88*(.5-.5*Math.cos(Math.PI*n)),i=ko(r),a=Math.abs((r+200)%5.5/5.5-.5)*2;for(let t=0;t<=32;t++){let n=t/32*Math.PI*2,o=t%2==1?.986-.008*a:1;e.push(Math.sin(n)*12.5*i*o,Math.cos(n)*12*i*o,r)}}for(let e=0;e<40;e++)for(let n=0;n<32;n++){let r=e*33+n,i=r+32+1;t.push(r,r+1,i,r+1,i+1,i)}let n=new I;return n.setAttribute(`position`,new D(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function Mo(){let e=[];for(let t=0;t<4;t++){let n=new M(.9,5.2,.16);n.rotateY(.35),n.translate(0,2.9,0),n.rotateZ(t/4*Math.PI*2),e.push({geo:n,mode:`flat`,color:K(0xb8904a),rough:.28,metal:.92})}let t=new pe(.75,1.6,10);return t.rotateX(-Math.PI/2),t.translate(0,0,-.6),e.push({geo:t,mode:`flat`,color:K(3816770),rough:.4,metal:.85}),Zn(e)}var No=class{dispose(){pr(this.root)}root=new ge;chutes;props=[];constructor(e,t){let n=mr,r=K(3816770),i=[{geo:jo(),map:Ao}],a=e=>[e.z/11,(-11.4-e.y)/4.2],o=new M(5,3.6,18);o.translate(0,-13.4,2),i.push({geo:o,mode:`detail`,map:a,color:K(3878693),rough:.6,metal:.25});let s=new A(2.6,2.6,18,10,1,!1,-Math.PI/2,Math.PI);s.rotateX(Math.PI/2),s.scale(1,.45,1),s.translate(0,-11.6,2),i.push({geo:s,mode:`detail`,map:a,color:K(0xa8a69e),rough:.45,metal:.6});for(let e of[1,-1])for(let t=0;t<7;t++){let n=new M(.12,1,1.5);n.translate(e*2.52,-12.9,-5.2+t*2.15),i.push({geo:n,mode:`glow`,color:new P(2.6,1.45,.48)})}let c=new M(1.2,1.2,50);c.translate(0,-11.6,0),i.push({geo:c,mode:`detail`,map:a,color:r,rough:.45,metal:.85});for(let e=0;e<4;e++){let t=dr({axis:`y`,side:1,rootOffset:5,span:10,stations:3,chord:e=>15-6*e,quarterZ:e=>-33.5-1.5*e,lift:()=>0,thickness:.07});t.rotateZ(e/4*Math.PI*2+Math.PI/4),i.push({geo:t,mode:`detail`,map:Ao,rough:.55,metal:.2,color:e=>e.z<-40.2?K(0xb7b6ae):n.crimson})}for(let[e,t,n]of Do){let a=Math.abs(e)-9,o=new M(a,.9,2.4);o.translate(Math.sign(e)*(9+a/2),t,n),i.push({geo:o,mode:`detail`,map:Ao,color:r,rough:.45,metal:.85});let s=new M(.5,7,.5);s.rotateZ(Math.sign(e)*.7),s.translate(Math.sign(e)*13.5,t-3,n),i.push({geo:s,mode:`detail`,map:Ao,color:r,rough:.45,metal:.85})}let l=new p(Zn(i),e.crimson);l.name=`zeppelin-hull`,this.root.add(l);let d=Mo();for(let t of[1,-1]){let n=new p(d,e.crimson);n.position.set(t*6,-6,-42),n.name=`zeppelin-rotor`,this.props.push(n),this.root.add(n)}this.chutes=new ge;for(let e=0;e<3;e++){let r=[{geo:new u(16,20,8,0,Math.PI*2,0,Math.PI/2.2),color:e=>Math.floor((Math.atan2(e.z,e.x)+Math.PI)/(Math.PI*2)*12)%2==0?n.cream:n.crimson}];for(let t=0;t<6;t++){let i=t/6*Math.PI*2,a=new j(Math.cos(i)*13,4,Math.sin(i)*13),o=new j(0,-40,(1-e)*-16),s=a.clone().add(o).multiplyScalar(.5),c=new A(.08,.08,a.distanceTo(o),3);c.applyQuaternion(new S().setFromUnitVectors(new j(0,1,0),a.clone().sub(o).normalize())),c.translate(s.x,s.y,s.z),r.push({geo:c,color:n.rope})}let i=new p(sr(r),t);i.position.set((e-1)*26,52,(1-e)*16),this.chutes.add(i)}this.chutes.visible=!1,this.root.add(this.chutes),this.root.name=`sky-zeppelin`,this.root.visible=!1}update(e,t,n){if(this.root.visible=e.active,!e.active)return;this.root.position.set(Ce(e.prevPos.x,e.pos.x,t),Ce(e.prevPos.y,e.pos.y,t),Ce(e.prevPos.z,e.pos.z,t));let r=Ee(e.prevYaw,e.yaw,t),i=e.downTimer>0,a=i?Math.min(.12,e.downTimer*.05):0;this.root.rotation.set(a,r,Math.sin(n*.4)*.02+(i?Math.sin(n*1.3)*.04:0),`YXZ`);for(let e of this.props)e.rotation.z=n*(i?1.5:9);if(this.chutes.visible=i,i){let t=Math.min(1,e.downTimer/1.6),r=.2+.8*t*(2-t);this.chutes.scale.setScalar(r),this.chutes.rotation.y=Math.sin(n*.5)*.08}}turbineWorld(e,t){let n=Do[e]??[0,0,0];return this.root.updateMatrixWorld(),t.set(n[0],n[1],n[2]).applyMatrix4(this.root.matrixWorld)}},Po=1.6,Fo=1.1,Io=.24,Lo=new j(0,1,0),Ro={sunvale:[1,1,1],fjordglass:[.55,.78,1.25],coral:[1.05,.62,1.25]};function zo(e){return Xt(e===`sunvale`?0:e===`fjordglass`?1:2)}var Bo=17,Vo=6.8,Ho=30,Uo=3.6,X=new j,Z=new j,Wo=new j,Go=new j,Ko=new j,qo=new S,Jo=new re(0,0,0,`YXZ`),Yo=new e,Xo=class{scene=new s;camera;atmo;projection={objVisible:!1,objOnScreen:!1,objX:0,objY:0,objAngle:0,objDist:0,lockVisible:!1,lockX:0,lockY:0,bracketCount:0,brackets:[0,1,2,3].map(()=>({x:0,y:0}))};cameraMode=`chase`;front;gr;sky;kestrel;ribbons;targets;fx;zeppelin;sun;hemi;propMats;liveries;airframeMats;maps;worlds=new Map;world;look=Xa();envFallback;envBakes=0;contextRestores=0;disposed=!1;post;steamTimer=0;energy=0;aircraftShadow=!0;clock=0;camPos=new j;camVel=new j;lookPos=new j;camRoll=0;camRollVel=0;fireBuzz=0;speedVis=0;vortexG=0;smokeLit=new P;smokeShade=new P;fov=62;boostVis=0;shake=0;smokeTimer=0;lastPhase=``;planePos=new j;groundAt;constructor(e,t){this.gr=e,this.front=t.front,this.groundAt=(e,n)=>qe(t.front,e,n),this.atmo=On(),this.post=new Ra(e.renderer,this.atmo,this.look,e.config),this.envFallback=!e.floatTargets,this.camera=new v(62,e.width/e.height,.8,9e3),this.sun=new se(new P(1,.74,.48),2.6),this.hemi=new he(new P(.5,.58,.74),new P(.4,.32,.2),.55),this.sun.layers.enableAll(),this.hemi.layers.enableAll(),this.scene.add(this.sun,this.sun.target,this.hemi),this.liveries=new Si(e.renderer);let n={airframe:ar(this.liveries.windward,this.atmo,`airframe-windward`),crimson:ar(this.liveries.crimson,this.atmo,`airframe-crimson`)};this.airframeMats=n;let r=Nn(new g({vertexColors:!0,side:2}),this.atmo);this.propMats={solid:Nn(new g({vertexColors:!0}),this.atmo),foliage:r},this.maps=new yi(e.renderer),this.sky=new Ha(this.atmo),this.kestrel=new Ur(this.atmo,n),this.ribbons=new Kr(this.atmo,10,44,2.2),this.targets=new fi(this.atmo,n,8),this.fx=new Eo(this.atmo.uTime,96),this.zeppelin=new No(n,r),this.scene.add(this.sky.mesh,this.kestrel.root,this.ribbons.mesh,this.targets.group,this.fx.group,this.zeppelin.root),this.assignLateLayer(this.scene),this.world=this.buildFront(t.front),this.activateFront(t.front),this.applyQuality(e.config)}buildFront(e){let t=this.worlds.get(e);if(t)return t;let n=this.gr.config,r=new ge;r.name=`front-${e}`;let i=Ja[zo(e).stages[0]?.weather??`golden`].sunDir,a=this.gr.renderer,o=new qa(e,this.atmo,n.terrainSegments,a,this.maps,i,n.terrainDetail),s=this.propMats,c=e===`sunvale`?new oa(s):e===`fjordglass`?new ca(s):new _a(s,this.atmo,this.maps),l=new ji(e,this.atmo,n.waterDetail,this.maps,o.bake.height.texture,c.wakes);r.add(o.mesh,l.mesh,c.group),r.visible=!1,this.assignLateLayer(r),this.scene.add(r);let u={front:e,group:r,terrain:o,ocean:l,props:c,envTarget:null,env:null};return this.worlds.set(e,u),u.props.setDensity(n.propDensity),u.ocean.setDetail(n.waterDetail),u}activateFront(e,t){let n=this.buildFront(e);for(let e of this.worlds.values())e.group.visible=e===n;this.world=n,this.front=e,this.groundAt=(t,n)=>qe(e,t,n);let r=zo(e),i=this.atmo.uCloudAnchors.value;for(let e=0;e<4;e++){let t=r.cloudAnchors[e];i[e]?.set(t?.x??0,t?.z??0,t?650*t.scale:0,.22)}let a=t?.kind??r.stages[0]?.weather??`golden`;eo(this.atmo,t??{kind:a,prevKind:a,intensity:1,windX:0,windZ:0,gust:0},this.look),n.env||this.bakeEnv(n),this.scene.environment=n.env,this.fx.setFlares(e===`coral`?[...Do.map(()=>({x:0,y:-9999,z:0})),...n.props.flares]:n.props.flares);let o=Ro[e];this.targets.setKiteTint(o[0],o[1],o[2])}bakeEnv(e){if(e.envTarget?.dispose(),e.envTarget=null,e.env=null,this.envFallback)return;let t=new s,n=new Ha(this.atmo,50,!1);t.add(n.mesh);let r=new ae(this.gr.renderer);e.envTarget=r.fromScene(t,.04,.1,100),e.envTarget.texture.name=`env-${e.front}`,e.env=e.envTarget.texture,r.dispose(),n.dispose(),this.envBakes++}applyQuality(e){for(let t of this.worlds.values())t.terrain.mesh.geometry.getAttribute(`position`).count!==(e.terrainSegments+1)**2&&t.terrain.setSegments(e.terrainSegments),t.terrain.setDetail(e.terrainDetail),t.ocean.setDetail(e.waterDetail),t.props.setDensity(e.propDensity);this.fx.setQuality(e.weatherParticles),this.aircraftShadow=e.aircraftShadow,this.post.setQuality(e),this.resize()}dispose(){if(!this.disposed){this.releaseGpu(),this.disposed=!0;for(let e of this.worlds.values())this.scene.remove(e.group);this.worlds.clear(),this.scene.clear()}}releaseGpu(){if(!this.disposed){this.scene.environment=null;for(let e of this.worlds.values())e.terrain.dispose(),e.ocean.dispose(),e.props.dispose(),e.envTarget?.dispose(),e.envTarget=null,e.env=null;this.sky.dispose(),this.kestrel.dispose(),this.ribbons.dispose(),this.targets.dispose(),this.fx.dispose(),this.zeppelin.dispose(),pr(this.scene),this.maps.dispose(),this.liveries.dispose(),this.airframeMats.airframe.dispose(),this.airframeMats.crimson.dispose(),this.propMats.solid.dispose(),this.propMats.foliage.dispose(),this.post.dispose()}}restoreContext(){if(this.disposed)return;let e=this.gr.renderer;this.post.restoreContext(),this.maps.bake(e),this.liveries.bake(e);for(let e of this.worlds.values())e.terrain.rebake();this.bakeEnv(this.world),this.scene.environment=this.world.env,this.compile(),this.contextRestores++}bakeStats(){return{cloudSlices:this.post.clouds.slicesBaked,detailMaps:this.maps.mapsBaked,liveryMaps:this.liveries.mapsBaked,envMaps:this.envBakes,restores:this.contextRestores}}resize(){this.camera.aspect=this.gr.width/this.gr.height,this.camera.updateProjectionMatrix(),this.fx.setPixelScale(this.gr.height*this.gr.dpr,this.camera.fov),this.gr.renderer.getDrawingBufferSize(Yo),this.post.setSize(Yo.x,Yo.y,this.gr.width,this.gr.height)}assignLateLayer(e){e.traverse(e=>{let n=Reflect.get(e,`material`);if(!(n instanceof t)&&!Array.isArray(n))return;let r=[];for(let e of Array.isArray(n)?n:[n])e instanceof t&&r.push(e);if(r.some(e=>e.transparent)){e.layers.set(1);for(let e of r)this.post.occludeLate(e)}})}compile(){this.fx.showAllForCompile();let e=this.zeppelin.root.visible;this.zeppelin.root.visible=!0,this.gr.renderer.compile(this.scene,this.camera);let t=[];this.scene.traverse(e=>{let r=e.frustumCulled,i=e.visible;if(e.frustumCulled=!1,e.visible=!0,t.push(()=>{e.frustumCulled=r,e.visible=i}),e instanceof R&&e.count===0&&(e.count=1,t.push(()=>{e.count=0})),e instanceof p||e instanceof n||e instanceof a){let n=e.geometry,r=n.drawRange;if(r.count===0){let e=r.start;n.setDrawRange(0,3),t.push(()=>{n.setDrawRange(e,0)})}}}),this.post.render(this.scene,this.camera,0);for(let e=t.length-1;e>=0;e--)t[e]?.();this.zeppelin.root.visible=e}get detailBakeMs(){return this.maps.bakeMs}get frontName(){return this.world.front}readCanvas(){let e=this.gr.renderer.getContext(),t=new Uint8Array(e.drawingBufferWidth*e.drawingBufferHeight*4);return e.readPixels(0,0,e.drawingBufferWidth,e.drawingBufferHeight,e.RGBA,e.UNSIGNED_BYTE,t),t}probeFx(){let e=this.gr.renderer.getContext(),t=this.fx.pulseMesh,n=t.visible;t.visible=!1,this.post.render(this.scene,this.camera,this.energy);let r=this.readCanvas();t.visible=n,this.post.render(this.scene,this.camera,this.energy);let i=this.readCanvas(),a=0,o=0;for(let e=0;e<i.length;e+=4){let t=(i[e]??0)+(i[e+1]??0)+(i[e+2]??0)-(r[e]??0)-(r[e+1]??0)-(r[e+2]??0);t>36&&a++,t>o&&(o=t)}return{changed:a,maxDelta:o,width:e.drawingBufferWidth,height:e.drawingBufferHeight,pulsesVisible:n}}probeCloudOcclusion(){let e=this.atmo,t=this.camera,n={pos:t.position.clone(),quat:t.quaternion.clone(),fov:t.fov,layer:e.uCloudLayer.value.clone(),deck:e.uCloudDeck.value.clone(),ring:e.uCloudRing.value.clone(),rootPos:this.kestrel.root.position.clone(),rootQuat:this.kestrel.root.quaternion.clone(),rootScale:this.kestrel.root.scale.clone(),rootVisible:this.kestrel.root.visible,pulses:this.fx.pulseMesh.visible,particles:this.fx.particleMesh.visible},r=this.post.clouds.occlusion.uCloudOccOn,i=this.kestrel.root.getObjectByName(`kestrel-prop`),a=Math.max(this.groundAt(this.planePos.x,this.planePos.z)+250,700);e.uCloudLayer.value.w=0,e.uCloudDeck.value.set(a+300,a+1100,10,8),e.uCloudRing.value.w=0,t.position.set(this.planePos.x,a,this.planePos.z),t.up.set(0,1,0),t.lookAt(t.position.x,a+1e3,t.position.z+420),t.fov=40,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.sky.update(t);let o=new j(0,0,-1).applyQuaternion(t.quaternion),s=new j(1,0,0).applyQuaternion(t.quaternion),c=300/Math.max(o.y,.1),l=c*.4,u=c+380,d=new j,f=e=>{e(!1),this.post.render(this.scene,t,0);let n=this.readCanvas();e(!0),this.post.render(this.scene,t,0);let r=this.readCanvas();e(!1);let i=0;for(let e=0;e<r.length;e+=4)i+=Math.abs((r[e]??0)-(n[e]??0))+Math.abs((r[e+1]??0)-(n[e+1]??0))+Math.abs((r[e+2]??0)-(n[e+2]??0));return i},p=(e,t)=>{let n={near:0,nearNoOcc:0,far:0,farNoOcc:0};for(let[i,a,o]of[[`near`,l,1],[`nearNoOcc`,l,0],[`far`,u,1],[`farNoOcc`,u,0]])r.value=o,e(a),n[i]=f(t);return r.value=1,n};this.kestrel.root.visible=!1,this.fx.particleMesh.visible=!1;let m=p(e=>{d.copy(t.position).addScaledVector(o,e);let n={active:!0,pos:{x:d.x,y:d.y,z:d.z},vel:{x:s.x*400,y:s.y*400,z:s.z*400}};this.fx.updatePulses([n],[]);let r=this.fx.pulseMesh,i=new N,a=new S,c=new j,l=new j;r.getMatrixAt(0,i),i.decompose(c,a,l);let u=e/12;r.setMatrixAt(0,i.compose(d,a,l.multiplyScalar(u))),r.instanceMatrix.needsUpdate=!0},e=>{this.fx.pulseMesh.visible=e});this.fx.pulseMesh.visible=!1;let h=p(e=>{d.copy(t.position).addScaledVector(o,e),this.fx.clearParticles(),this.fx.emit(Y.Smoke,d.x,d.y,d.z,0,0,0,e*.09,10)},e=>{this.fx.particleMesh.visible=e});this.fx.particleMesh.visible=!1,this.fx.clearParticles();let g=this.kestrel.root,_=p(e=>{g.position.copy(t.position).addScaledVector(o,e),g.scale.setScalar(e/25),g.lookAt(t.position),g.updateMatrixWorld(!0),g.visible=!0},e=>{i&&(i.visible=e)});return i&&(i.visible=!0),g.position.copy(n.rootPos),g.quaternion.copy(n.rootQuat),g.scale.copy(n.rootScale),g.visible=n.rootVisible,g.updateMatrixWorld(!0),this.fx.pulseMesh.visible=n.pulses,this.fx.particleMesh.visible=n.particles,e.uCloudLayer.value.copy(n.layer),e.uCloudDeck.value.copy(n.deck),e.uCloudRing.value.copy(n.ring),t.position.copy(n.pos),t.quaternion.copy(n.quat),t.fov=n.fov,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.sky.update(t),{tracer:m,smoke:h,prop:_}}probeLuma(){this.post.render(this.scene,this.camera,this.energy);let e=this.readCanvas(),t=0,n=0;for(let r=0;r<e.length;r+=4){let i=.2126*(e[r]??0)+.7152*(e[r+1]??0)+.0722*(e[r+2]??0);t+=i,i>8&&n++}let r=Math.max(1,e.length/4);return{mean:t/r,lit:n/r}}cameraRollDeg(){let e=new j(1,0,0).applyQuaternion(this.camera.quaternion);return Math.asin(z(e.y,-1,1))*180/Math.PI}sceneStats(){let e=[];return this.scene.traverseVisible(t=>{if(!(t instanceof p))return;let n=t.geometry,r=n.index,i=(r?r.count:n.attributes.position?.count??0)/3,a=n.drawRange.count;Number.isFinite(a)&&(i=Math.min(i,a/3));let o=t instanceof R?t.count:1;e.push({name:t.name||t.type,tris:Math.round(i*o),instances:o})}),e.sort((e,t)=>t.tris-e.tris).slice(0,14)}hideByName(e,t=!0){let n=0;return this.scene.traverse(r=>{e.includes(r.name)&&(r.visible=!t,n++)}),n}toggleCamera(){this.cameraMode=this.cameraMode===`chase`?`close`:`chase`}frame(e,t,n){this.gr.renderer.info.reset(),this.clock+=n,this.atmo.uTime.value=this.clock;let r=e.player,i=e.phase;e.mission.front!==this.front&&(this.activateFront(e.mission.front,e.weather),this.compile()),this.updateWeather(e,n);let a=Ce(r.prevPos.x,r.pos.x,t),o=Ce(r.prevPos.y,r.pos.y,t),s=Ce(r.prevPos.z,r.pos.z,t),c=Ee(r.prevYaw,r.yaw,t),l=Ce(r.prevPitch,r.pitch,t),u=Ce(r.prevBank,r.bank,t)+Ee(r.prevRollAngle,r.rollAngle,t);this.planePos.set(a,o,s),this.speedVis=r.speed;let d=this.kestrel.root;d.position.copy(this.planePos),d.rotation.set(-l,c,u,`YXZ`),d.updateMatrixWorld(),this.boostVis+=(+!!r.boosting-this.boostVis)*De(5,n),this.kestrel.animate(n,r.aileron,r.elevator,r.rudder,r.throttle,this.boostVis),this.aircraftShadow?this.world.terrain.planePos.copy(this.planePos):this.world.terrain.planePos.set(0,-9999,0),Wo.set(0,0,1).applyQuaternion(d.quaternion),Ko.set(0,1,0).applyQuaternion(d.quaternion),Go.set(-1,0,0).applyQuaternion(d.quaternion),this.consumeEvents(e),this.updateTrails(e,n),this.targets.update(e.targets,e.targetCount,this.clock,this.groundAt),this.updateZeppelin(e,t,n),this.fx.updatePulses(e.pulses,e.rivalPulses),this.world.props.update(this.clock),i!==this.lastPhase&&(i===`playing`&&this.lastPhase!==`paused`&&this.snapCamera(c,l),this.lastPhase=i),i===`hangar`||i===`briefing`||i===`debrief`?this.showcaseCamera(n):i!==`paused`&&i!==`failed`&&this.chaseCamera(n,c,l,u),this.sky.update(this.camera),X.set(0,0,-1).applyQuaternion(this.camera.quaternion),this.fx.updateAmbient(X,r.speed,this.boostVis);let f=this.atmo.uSunColor.value,p=this.atmo.uSkyAmbient.value;this.smokeLit.setRGB(f.x*.4+p.x*.9,f.y*.4+p.y*.9,f.z*.4+p.z*.9),this.smokeShade.setRGB(p.x*.85,p.y*.85,p.z*.9),X.copy(this.atmo.uSunDir.value).transformDirection(this.camera.matrixWorldInverse),this.fx.setSmokeLighting(X,this.smokeLit,this.smokeShade),this.project(e);let m=i===`playing`?Math.max(0,Math.abs(r.elevator)*Math.min(1,r.speed/90)-.55)*1.6:0;this.energy+=(Math.min(1,this.boostVis+m)-this.energy)*De(4,n),this.post.render(this.scene,this.camera,this.energy)}updateWeather(e,t){let n=this.look;eo(this.atmo,e.weather,n);let r=this.atmo.uSunColor.value,i=Math.max(r.x,r.y,r.z,.001);this.sun.color.setRGB(r.x/i,r.y/i,r.z/i),this.sun.intensity=i/2.35*2.6,this.sun.position.copy(this.atmo.uSunDir.value).multiplyScalar(1e3);let a=this.atmo.uSkyAmbient.value,o=this.atmo.uGroundBounce.value;this.hemi.color.setRGB(a.x*1.35,a.y*1.35,a.z*1.35),this.hemi.groundColor.setRGB(o.x*1.35,o.y*1.35,o.z*1.35),this.envFallback&&(this.hemi.intensity=.55*Po,this.sun.intensity*=Fo),this.scene.environmentIntensity=.55*(1-.55*n.storm),this.atmo.uCloudOffset.value.x+=(e.weather.windX*1.3+2.2)*t,this.atmo.uCloudOffset.value.y+=(e.weather.windZ*1.3+.9)*t;let s=e.player.vel;this.fx.updateWeather(n.precip,n.precipKind,e.weather.windX,e.weather.windZ,s,n.motes,n.moteColor,n.flares)}updateZeppelin(e,t,n){let r=e.carrier;if(this.zeppelin.update(r,t,this.clock),this.front===`coral`){for(let e=0;e<Do.length;e++)r.active&&r.downTimer<=0?(this.zeppelin.turbineWorld(e,X),this.fx.moveFlare(e,X.x,X.y+2.6,X.z)):this.fx.moveFlare(e,0,-9999,0);if(r.active&&(this.steamTimer-=n,!(this.steamTimer>0))){this.steamTimer=.06;for(let t=0;t<e.targetCount;t++){let n=e.targets[t];if(n?.kind!==`beacon`||n.status===`alive`&&r.downTimer<=0)continue;let i=t%Do.length;this.zeppelin.turbineWorld(i,X),this.fx.emit(Y.Smoke,X.x,X.y+1,X.z,(Math.random()-.5)*4,5+Math.random()*3,(Math.random()-.5)*4,6,2.6)}}}}snapCamera(e,t){X.set(Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)),this.camPos.copy(this.planePos).addScaledVector(X,-17).add(Z.set(0,Vo,0)),this.camVel.set(0,0,0),this.lookPos.copy(this.planePos).addScaledVector(X,Ho),this.lookPos.y+=Uo}chaseCamera(e,t,n,r){let i=this.cameraMode===`close`,a=i?9.5:Bo,o=i?3.4:Vo,s=i?9:6.5,c=Math.cos(n*.6);X.set(Math.sin(t)*c,Math.sin(n*.6),Math.cos(t)*c),Z.copy(this.planePos).addScaledVector(X,-a),Z.y+=o;let l=s*s,u=2*s;this.camVel.x+=((Z.x-this.camPos.x)*l-this.camVel.x*u)*e,this.camVel.y+=((Z.y-this.camPos.y)*l-this.camVel.y*u)*e,this.camVel.z+=((Z.z-this.camPos.z)*l-this.camVel.z*u)*e,this.camPos.addScaledVector(this.camVel,e),this.camPos.distanceToSquared(Z)>6400&&this.camPos.copy(Z);let d=this.groundAt(this.camPos.x,this.camPos.z)+2.5;this.camPos.y<d&&(this.camPos.y=d),X.set(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n)),Z.copy(this.planePos).addScaledVector(X,Ho),Z.y+=i?2.2:Uo,this.lookPos.lerp(Z,De(12,e)),this.shake=Math.max(0,this.shake-e*2.5);let f=this.shake*this.shake*.6;this.camera.position.set(this.camPos.x+Math.sin(this.clock*47)*f,this.camPos.y+Math.sin(this.clock*61+1)*f,this.camPos.z+Math.sin(this.clock*53+2)*f),this.fireBuzz=Math.max(0,this.fireBuzz-e*6);let p=this.boostVis*.028+this.fireBuzz*.045;p>1e-4&&(this.camera.position.x+=(Math.sin(this.clock*83)+Math.sin(this.clock*127+1.3))*p,this.camera.position.y+=(Math.sin(this.clock*97+.7)+Math.sin(this.clock*141+2.1))*p),this.camera.up.set(0,1,0),this.camera.lookAt(this.lookPos);let m=z(Math.atan2(Math.sin(r),Math.cos(r)),-1.25,1.25)*.3;this.camRollVel+=((m-this.camRoll)*26-this.camRollVel*2*Math.sqrt(26)*.9)*e,this.camRoll+=this.camRollVel*e,this.camera.rotateZ(-this.camRoll);let h=z((-n-.12)/.45,0,1)*z((this.speedVis-60)/60,0,1),g=62+7*Math.max(this.boostVis,h);this.updateFov(g,e)}showcaseCamera(e){let t=this.clock*.11+2.2;this.camPos.set(this.planePos.x+Math.sin(t)*21,this.planePos.y+4.5+Math.sin(this.clock*.23)*2.5,this.planePos.z+Math.cos(t)*21),this.camVel.set(0,0,0),this.camera.position.copy(this.camPos),X.copy(this.planePos).sub(this.camPos).applyAxisAngle(Lo,Io).add(this.camPos),this.camera.up.copy(Lo),this.camera.lookAt(X),this.camRoll=0,this.camRollVel=0,this.updateFov(48,e)}updateFov(e,t){this.fov+=(e-this.fov)*De(4,t),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix()),this.camera.updateMatrixWorld()}updateTrails(e,t){let n=e.player,r=this.gr.config.contrails,i=this.kestrel.root,a=Math.abs(Math.atan2(Math.sin(n.bank),Math.cos(n.bank))),o=z((1/Math.cos(Math.min(a,1.25))-1+Math.abs(n.elevator)*z(n.speed/80,0,1.4)*3.2+(n.rollAngle===0?0:1.2))/3,0,1);this.vortexG+=(o-this.vortexG)*De(o>this.vortexG?6:2.5,t);let s=r?z(.05+this.vortexG*.62+this.boostVis*.08,0,.72):0,c=.3+this.vortexG*.55;X.copy(this.kestrel.wingtipLeft).applyMatrix4(i.matrixWorld),this.ribbons.setStyle(0,1,.98,.94,c,s),this.ribbons.push(0,X.x,X.y,X.z,Go.x,Go.y,Go.z),X.copy(this.kestrel.wingtipRight).applyMatrix4(i.matrixWorld),this.ribbons.setStyle(1,1,.98,.94,c,s),this.ribbons.push(1,X.x,X.y,X.z,Go.x,Go.y,Go.z),this.smokeTimer-=t;let l=this.smokeTimer<=0;l&&(this.smokeTimer=.07);for(let t=0;t<8;t++){let n=2+t,r=t<e.targetCount?e.targets[t]:void 0;r?.kind!==`kite`||r.status!==`alive`&&r.status!==`retreating`?(this.ribbons.reset(n),this.ribbons.setStyle(n,0,0,0,0,0)):(Jo.set(0,r.yaw,r.bank),qo.setFromEuler(Jo),X.set(0,.2,-2.4).applyQuaternion(qo).add(Z.set(r.pos.x,r.pos.y,r.pos.z)),Z.set(0,1,0).applyQuaternion(qo),this.ribbons.setStyle(n,.95,.3,.22,.8,r.status===`retreating`?.25:.55),this.ribbons.push(n,X.x,X.y,X.z,Z.x,Z.y,Z.z),r.status===`retreating`&&l&&(X.set(0,.3,2.2).applyQuaternion(qo).add(Z.set(r.pos.x,r.pos.y,r.pos.z)),this.fx.emit(Y.DarkSmoke,X.x,X.y,X.z,r.vel.x*-.08,.6,r.vel.z*-.08,4.2,2.8)))}l&&(n.hull<30||e.failReason===`hull`)&&e.phase===`playing`&&(X.set(0,.3,2.4).applyMatrix4(i.matrixWorld),this.fx.emit(Y.DarkSmoke,X.x,X.y,X.z,0,1,0,3.2,2)),this.ribbons.update()}consumeEvents(e){let t=e.events;for(let e=0;e<t.count;e++){let n=t.items[e];if(n)switch(n.type){case`targetHit`:this.fx.burst(Y.Spark,n.x,n.y,n.z,12,26,1.4,.6);break;case`targetPopped`:this.fx.burst(Y.Gold,n.x,n.y,n.z,34,34,2.2,1.1),this.fx.burst(Y.Smoke,n.x,n.y,n.z,10,7,9,2.6);break;case`kiteTagged`:this.fx.burst(Y.Gold,n.x,n.y,n.z,22,28,1.8,.9),this.fx.burst(Y.Smoke,n.x,n.y,n.z,8,6,7,2.4);break;case`gatePassed`:this.fx.burst(Y.Gold,n.x,n.y,n.z,26,22,1.6,.9);break;case`fire`:this.kestrel.muzzleFlash(-n.value),this.fireBuzz=1,this.fx.emit(Y.Spark,n.x,n.y,n.z,0,0,0,1.6,.06);break;case`playerHit`:this.fx.burst(Y.Crimson,n.x,n.y,n.z,14,18,1.2,.5),this.shake=Math.min(1,this.shake+.6);break;case`dodged`:this.fx.burst(Y.Gold,n.x,n.y,n.z,8,10,.9,.4);break;case`impact`:case`boundary`:this.fx.burst(Y.Smoke,n.x,n.y-1,n.z,10,8,6,1.6),this.shake=Math.min(1,this.shake+.9);break;case`downed`:this.fx.burst(Y.Smoke,n.x,n.y,n.z,18,10,10,3),this.fx.burst(Y.Spark,n.x,n.y,n.z,20,20,1.6,.8),this.shake=1;break;case`victory`:this.fx.burst(Y.Gold,n.x,n.y+4,n.z,40,30,1.8,1.4);break;case`carrierDown`:this.fx.burst(Y.Gold,n.x,n.y,n.z,60,40,3.2,1.6),this.fx.burst(Y.Smoke,n.x,n.y,n.z,24,12,16,3.4)}}t.clear()}project(e){let t=e.hud,n=this.projection,r=this.gr.width,i=this.gr.height;if(n.objVisible=t.hasObjective,t.hasObjective){X.set(t.objectivePos.x,t.objectivePos.y,t.objectivePos.z),n.objDist=X.distanceTo(this.planePos),Z.copy(X).applyMatrix4(this.camera.matrixWorldInverse);let e=Z.z>0;X.project(this.camera);let a=!e&&Math.abs(X.x)<.92&&Math.abs(X.y)<.88;if(n.objOnScreen=a,a)n.objX=(X.x*.5+.5)*r,n.objY=(-X.y*.5+.5)*i;else{let t=Z.x,a=Z.y;e&&Math.abs(t)<.001&&Math.abs(a)<.001&&(a=-1);let o=Math.hypot(t,a)||1;t/=o,a/=o,n.objAngle=Math.atan2(-a,t);let s=r*.5-56,c=i*.5-56,l=Math.min(Math.abs(s/(t||1e-6)),Math.abs(c/(a||1e-6)));n.objX=r*.5+t*l,n.objY=i*.5-a*l}}if(n.bracketCount=0,e.carrier.active&&e.phase===`playing`)for(let t=0;t<e.targetCount&&n.bracketCount<n.brackets.length;t++){let a=e.targets[t];if(a?.kind!==`beacon`||a.status!==`alive`||(X.set(a.pos.x,a.pos.y,a.pos.z),Z.copy(X).applyMatrix4(this.camera.matrixWorldInverse),Z.z>=0)||(X.project(this.camera),Math.abs(X.x)>1||Math.abs(X.y)>1))continue;let o=n.brackets[n.bracketCount];if(!o)break;o.x=(X.x*.5+.5)*r,o.y=(-X.y*.5+.5)*i,n.bracketCount++}n.lockVisible=!1,t.lockActive&&(X.set(t.lockPos.x,t.lockPos.y,t.lockPos.z),Z.copy(X).applyMatrix4(this.camera.matrixWorldInverse),Z.z<0&&(X.project(this.camera),n.lockVisible=!0,n.lockX=(X.x*.5+.5)*r,n.lockY=(-X.y*.5+.5)*i))}},Zo=245,Qo={none:``,pullUp:`PULL UP`,boundary:`TURN BACK`,ceiling:`CEILING`,hull:`HULL CRITICAL`},$o=`<svg class="wing-icon" viewBox="0 0 64 30" aria-hidden="true"><path d="M32 23 C27 13 14 7 2 6 C9 11 15 16 19 23 Z M32 23 C37 13 50 7 62 6 C55 11 49 16 45 23 Z M27 19 h10 v9 h-10 Z"/></svg>`;function Q(e){let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t}function $(e,t){let n=document.getElementById(e);if(!(n instanceof t))throw Error(`Missing #${e}`);return n}var es=class{last=`\0`;node;constructor(e){this.node=e}set(e){e!==this.last&&(this.last=e,this.node.textContent=e)}},ts=class{last=null;node;constructor(e){this.node=e}set(e){e!==this.last&&(this.last=e,this.node.hidden=!e)}};function ns(e){let t=Math.max(0,e),n=Math.floor(t/60),r=Math.floor(t%60);return`${n}:${r<10?`0`:``}${r}`}var rs=class{sim;cb;selected=0;lastPhase=``;lastMissionIndex=-1;screens;missionList=$(`mission-list`,HTMLOListElement);stage=new es(Q(`hud-stage`));objective=new es(Q(`hud-objective`));pips=Q(`hud-pips`);pipKey=``;timer=new es(Q(`hud-timer`));timerVis=new ts(Q(`hud-timer`));prompt=new es(Q(`hud-prompt`));promptVis=new ts(Q(`hud-prompt`));promptDone=null;toast=new es(Q(`hud-toast`));toastVis=new ts(Q(`hud-toast`));warning=new es(Q(`hud-warning`));warningVis=new ts(Q(`hud-warning`));bracket=Q(`hud-bracket`);bracketVis=new ts(this.bracket);dist=new es(Q(`hud-dist`));chevron=Q(`hud-chevron`);chevronVis=new ts(this.chevron);lock=Q(`hud-lock`);lockVis=new ts(this.lock);beacons=[];timerNode=Q(`hud-timer`);timerUrgent=null;touchVis=new ts(Q(`touch-controls`));boostArc=$(`hud-boost-arc`,SVGCircleElement);boostKey=``;speed=new es(Q(`hud-speed`));alt=new es(Q(`hud-alt`));hull=Q(`hud-hull`);hullKey=-1;heat=Q(`hud-heat`);heatKey=-1;roll=new es(Q(`hud-roll`));rollCooling=null;steer=new ts(Q(`hud-steer`));perf=Q(`perf-overlay`);perfVis=new ts(this.perf);perfText=new es(this.perf);perfVisible=!1;constructor(e,t){this.sim=e,this.cb=t,this.screens={hangar:new ts(Q(`screen-hangar`)),briefing:new ts(Q(`screen-briefing`)),hud:new ts(Q(`hud`)),pause:new ts(Q(`screen-pause`)),failed:new ts(Q(`screen-failed`)),debrief:new ts(Q(`screen-debrief`))},this.selected=e.missionIndex,Q(`hud-beacons`).querySelectorAll(`.bracket`).forEach(e=>this.beacons.push({node:e,vis:new ts(e)})),this.bindButtons(),this.syncSettings(),this.renderMissionList()}bindButtons(){let e=this.sim,t=(e,t)=>{Q(e).addEventListener(`click`,()=>{t(),this.syncPhase()})};t(`btn-fly`,()=>{e.openBriefing(this.selected)}),t(`btn-takeoff`,()=>{e.startMission(this.selected)&&this.cb.onFlightStart()}),t(`btn-brief-back`,()=>{e.enterHangar(this.selected)}),t(`btn-resume`,()=>{e.resume()});let n=()=>{e.retryCheckpoint()&&this.cb.onFlightStart()},r=()=>{e.restartMission()&&this.cb.onFlightStart()},i=()=>{e.returnToHangar()};t(`btn-retry`,n),t(`btn-fail-retry`,n),t(`btn-restart`,r),t(`btn-fail-restart`,r),t(`btn-replay`,r),t(`btn-pause-hangar`,i),t(`btn-fail-hangar`,i),t(`btn-debrief-hangar`,i),t(`btn-next`,()=>{let t=e.nextMissionIndex();t>=0&&e.isMissionPlayable(t)?(this.selected=t,e.openBriefing(t)):e.returnToHangar()});let a=$(`set-quality`,HTMLSelectElement);a.addEventListener(`change`,()=>{let t=a.value;Qt(t)&&(e.setQuality(t),this.cb.onQualityPreset(t))});let o=t=>()=>{e.setInvertPitch(t.checked),this.syncSettings()},s=$(`brief-invert`,HTMLInputElement),c=$(`set-invert`,HTMLInputElement);s.addEventListener(`change`,o(s)),c.addEventListener(`change`,o(c));let l=$(`set-steer`,HTMLInputElement);l.addEventListener(`change`,()=>{this.cb.onMouseSteer(l.checked)});let u=$(`set-unlock`,HTMLInputElement);u.addEventListener(`change`,()=>{e.setUnlockAll(u.checked),this.renderMissionList()});let d=t=>()=>{e.setTouchFlight(t.checked),this.syncSettings(),this.cb.onTouchFlight(t.checked),this.syncPhase()},f=$(`hangar-touch`,HTMLInputElement),p=$(`set-touch`,HTMLInputElement);f.addEventListener(`change`,d(f)),p.addEventListener(`change`,d(p));let m=$(`set-mute`,HTMLInputElement);m.addEventListener(`change`,()=>{this.cb.onMute(m.checked)})}syncSettings(e){let t=this.sim.settings;$(`set-quality`,HTMLSelectElement).value=t.quality,$(`brief-invert`,HTMLInputElement).checked=t.invertPitch,$(`set-invert`,HTMLInputElement).checked=t.invertPitch,$(`set-unlock`,HTMLInputElement).checked=t.unlockAll,$(`hangar-touch`,HTMLInputElement).checked=t.touchFlight,$(`set-touch`,HTMLInputElement).checked=t.touchFlight,$(`set-mute`,HTMLInputElement).checked=t.muted,e!==void 0&&($(`set-steer`,HTMLInputElement).checked=e)}renderMissionList(){let e=this.sim;this.missionList.replaceChildren(),Yt.forEach((t,n)=>{let r=e.isMissionPlayable(n),i=e.isMissionUnlocked(n),a=document.createElement(`li`);a.className=`mission`,r||a.classList.add(`locked`),n===this.selected&&a.classList.add(`selected`),a.tabIndex=r?0:-1,a.setAttribute(`role`,`button`),a.setAttribute(`aria-disabled`,String(!r));let o=e.progress.bestWings[n]??0,s;s=t.available?i?o>0?`Best: ${`◆`.repeat(o)}${`◇`.repeat(3-o)}`:`Ready`:`Locked · clear Mission ${n} to unlock`:`Uncharted`;let c=document.createElement(`span`);c.className=`num`,c.textContent=String(n+1);let l=document.createElement(`div`),u=document.createElement(`h3`);u.textContent=t.title;let d=document.createElement(`p`);d.textContent=`${t.frontName.split(` — `)[0]??t.frontName} · “${t.codename}”`;let f=document.createElement(`p`);f.className=`status`,f.textContent=s,l.append(u,d,f),a.append(c,l);let p=()=>{r&&(this.selected=n,e.missionIndex!==n&&e.enterHangar(n),this.renderMissionList())};a.addEventListener(`click`,p),a.addEventListener(`dblclick`,()=>{r&&e.openBriefing(n)}),a.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),p())}),this.missionList.append(a)}),$(`btn-fly`,HTMLButtonElement).disabled=!e.isMissionPlayable(this.selected)}fillBriefing(){let e=this.sim.mission;Q(`brief-front`).textContent=`${e.frontName} · Mission ${e.id}`,Q(`brief-title`).textContent=e.title,Q(`brief-codename`).textContent=`“${e.codename}”`;let t=Q(`brief-text`);t.replaceChildren();for(let n of e.briefing){let e=document.createElement(`p`);e.textContent=n,t.append(e)}let n=Q(`brief-stages`);n.replaceChildren();for(let t of e.stages){let e=document.createElement(`li`);e.textContent=t.title;let r=document.createElement(`span`);r.textContent=t.objective,e.append(r),n.append(e)}this.syncSettings()}fillFailure(){let e=this.sim.failReason;Q(`fail-title`).textContent=e===`timeout`?`Out of time`:`Kestrel grounded`,Q(`fail-text`).textContent=e===`timeout`?`The window closed before the objective was met. Your last checkpoint is waiting.`:`The hull gave out. Shake it off — the ground crew has your last checkpoint fuelled and ready.`}fillDebrief(){let e=this.sim.debrief,t=Yt[e.missionIndex];Q(`debrief-title`).textContent=t?`${t.title} complete`:`Sortie complete`,Q(`debrief-eyebrow`).textContent=e.campaignComplete?`Final Debrief`:`Debrief`,Q(`debrief-campaign`).hidden=!e.campaignComplete,Q(`screen-debrief`).classList.toggle(`campaign-complete`,e.campaignComplete);let n=Q(`debrief-wings`);n.innerHTML=$o.repeat(3),n.setAttribute(`aria-label`,`${e.wings} of 3 wings`),n.querySelectorAll(`.wing-icon`).forEach((t,n)=>{n<e.wings&&t.classList.add(`earned`)});let r=Q(`debrief-stats`);r.replaceChildren();let i=(e,t)=>{let n=document.createElement(`dt`);n.textContent=e;let i=document.createElement(`dd`);i.textContent=t,r.append(n,i)};i(`Time`,`${ns(e.timeSec)}${t?` (par ${ns(t.parTimeSec)})`:``}`),i(`Hull remaining`,`${Math.round(e.hull)}%`),i(`Gates threaded`,String(e.gates)),i(t?.popLabel??`Targets popped`,String(e.balloons)),i(t?.interceptLabel??`Rivals tagged`,String(e.kites)),i(`Accuracy`,`${Math.round(e.accuracy*100)}% (${e.hits}/${e.shots})`),i(`Checkpoint retries`,String(e.retries));let a=Q(`debrief-unlock`),o=this.sim.nextMissionIndex(),s=o>=0?Yt[o]:void 0;e.nextUnlocked&&s?(a.hidden=!1,a.textContent=`${s.frontName} unlocked — ${s.title} awaits.`):a.hidden=!0;let c=$(`btn-next`,HTMLButtonElement),l=s!==void 0&&this.sim.isMissionPlayable(o);c.hidden=!l,l&&(c.textContent=`Next Mission · ${s.title}`),Q(`btn-replay`).classList.toggle(`btn-primary`,!l&&!e.campaignComplete),l&&window.setTimeout(()=>{c.focus({preventScroll:!0})},60)}onPhaseChange(e){let t=this.screens;if(t.hangar.set(e===`hangar`),t.briefing.set(e===`briefing`),t.hud.set(e===`playing`||e===`paused`||e===`failed`),t.pause.set(e===`paused`),t.failed.set(e===`failed`),t.debrief.set(e===`debrief`),e===`hangar`&&(this.selected=this.sim.missionIndex,this.renderMissionList()),e===`briefing`&&this.fillBriefing(),e===`failed`&&this.fillFailure(),e===`debrief`&&this.fillDebrief(),e===`paused`&&this.syncSettings(),e===`playing`){let e=document.activeElement;e instanceof HTMLElement&&e.blur()}}syncPhase(){let e=this.sim;(e.phase!==this.lastPhase||e.missionIndex!==this.lastMissionIndex)&&(this.lastPhase=e.phase,this.lastMissionIndex=e.missionIndex,this.onPhaseChange(e.phase)),this.touchVis.set(e.settings.touchFlight&&e.phase===`playing`)}update(e,t){let n=this.sim;if(this.syncPhase(),this.perfVis.set(this.perfVisible),n.phase!==`playing`&&n.phase!==`paused`&&n.phase!==`failed`)return;let r=n.hud;this.stage.set(`Stage ${r.stageIndex+1}/${r.stageCount} · ${r.stageTitle}`),this.objective.set(r.objectiveText);let i=`${r.objectiveDone}/${r.objectiveTotal}`;if(i!==this.pipKey){this.pipKey=i,this.pips.replaceChildren();for(let e=0;e<r.objectiveTotal;e++){let t=document.createElement(`span`);t.className=e<r.objectiveDone?`pip done`:`pip`,this.pips.append(t)}}this.timerVis.set(r.stageTimeLeft>0),r.stageTimeLeft>0&&this.timer.set(ns(r.stageTimeLeft)),r.timerUrgent!==this.timerUrgent&&(this.timerUrgent=r.timerUrgent,this.timerNode.classList.toggle(`urgent`,r.timerUrgent)),this.promptVis.set(r.promptText!==``),this.prompt.set(r.promptText),r.promptDone!==this.promptDone&&(this.promptDone=r.promptDone,this.prompt.node.classList.toggle(`done`,r.promptDone));let a=r.toastTimer>0&&r.toastText!==``;this.toastVis.set(a),a&&this.toast.set(r.toastText),this.warningVis.set(r.warning!==`none`),this.warning.set(Qo[r.warning]);let o=e.objVisible&&e.objOnScreen,s=e.objVisible&&!e.objOnScreen;this.bracketVis.set(o),this.chevronVis.set(s),o?(this.bracket.style.transform=`translate(${e.objX.toFixed(1)}px, ${e.objY.toFixed(1)}px)`,this.dist.set(`${Math.round(e.objDist)} m`)):s&&(this.chevron.style.transform=`translate(${e.objX.toFixed(1)}px, ${e.objY.toFixed(1)}px) rotate(${e.objAngle.toFixed(3)}rad)`),this.lockVis.set(e.lockVisible),e.lockVisible&&(this.lock.style.transform=`translate(${e.lockX.toFixed(1)}px, ${e.lockY.toFixed(1)}px) rotate(45deg)`);for(let t=0;t<this.beacons.length;t++){let n=this.beacons[t];if(!n)continue;let r=t<e.bracketCount;n.vis.set(r);let i=e.brackets[t];r&&i&&(n.node.style.transform=`translate(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px)`)}let c=Math.round(r.boost*Zo),l=`${c}|${+!!r.boostLocked}|${+!!r.boosting}`;l!==this.boostKey&&(this.boostKey=l,this.boostArc.style.strokeDasharray=`${c} 400`,this.boostArc.classList.toggle(`locked`,r.boostLocked),this.boostArc.classList.toggle(`burning`,r.boosting)),this.speed.set(String(Math.round(r.speedKmh))),this.alt.set(String(Math.round(r.altitude)));let u=Math.round(r.hull);u!==this.hullKey&&(this.hullKey=u,this.hull.style.transform=`scaleX(${(Math.max(0,u)/100).toFixed(2)})`,this.hull.classList.toggle(`low`,u<30));let d=Math.round(r.heat*100);d!==this.heatKey&&(this.heatKey=d,this.heat.style.transform=`scaleX(${(d/100).toFixed(2)})`);let f=r.rollReady<1;f!==this.rollCooling&&(this.rollCooling=f,this.roll.node.classList.toggle(`cooling`,f)),r.dodgeActive?this.roll.set(`Dodging`):r.overheated?this.roll.set(`Guns cooling`):this.roll.set(f?`Roll ${Math.round(r.rollReady*100)}%`:`Roll ready`),this.steer.set(t)}setPerfText(e){this.perfVisible&&this.perfText.set(e)}},is=[`KeyW`,`ArrowUp`],as=[`KeyS`,`ArrowDown`],os=[`KeyA`,`ArrowLeft`],ss=[`KeyD`,`ArrowRight`],cs=[`ShiftLeft`,`ShiftRight`,`KeyE`],ls=[`KeyQ`,`KeyX`],us=[`Space`],ds=new Set([...is,...as,...os,...ss,...cs,...ls,...us,`KeyR`,`KeyC`,`KeyV`,`KeyP`,`KeyM`,`F3`]),fs=5.5,ps=7.5,ms=class{down=new Set;actions=[];pitch=0;roll=0;mouseFire=!1;rollQueued=!1;mouseX=0;mouseY=0;steerScratch=Qe();touchRoot=null;stickEl=null;knobEl=null;stickPointer=-1;stickX=0;stickY=0;touchFire=!1;touchBoost=!1;touchBrake=!1;buttonPointers=new Map;mouseSteer=!1;flying=!1;target;constructor(e){this.target=e,window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.clear),document.addEventListener(`visibilitychange`,this.onVisibility),e.addEventListener(`mousedown`,this.onMouseDown),window.addEventListener(`mouseup`,this.onMouseUp),window.addEventListener(`mousemove`,this.onMouseMove),e.addEventListener(`contextmenu`,this.onTouchMenu)}dispose(){this.setTouch(null),window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keyup`,this.onKeyUp),window.removeEventListener(`blur`,this.clear),document.removeEventListener(`visibilitychange`,this.onVisibility),this.target.removeEventListener(`mousedown`,this.onMouseDown),window.removeEventListener(`mouseup`,this.onMouseUp),window.removeEventListener(`mousemove`,this.onMouseMove),this.target.removeEventListener(`contextmenu`,this.onTouchMenu),this.clear()}onKeyDown=e=>{let t=e.target;if(!(t instanceof HTMLInputElement||t instanceof HTMLSelectElement)&&(this.flying&&ds.has(e.code)&&e.preventDefault(),e.code===`F3`&&e.preventDefault(),!e.repeat))switch(this.down.add(e.code),e.code){case`KeyR`:this.flying&&(this.rollQueued=!0);break;case`Escape`:case`KeyP`:this.actions.push(`pause`);break;case`KeyV`:this.actions.push(`camera`);break;case`KeyM`:this.actions.push(`mute`);break;case`F3`:this.actions.push(`perf`);break;case`KeyC`:this.actions.push(`steer`)}};onKeyUp=e=>{this.down.delete(e.code)};onVisibility=()=>{document.hidden&&this.clear()};onMouseDown=e=>{e.button===0&&(this.mouseFire=!0)};onMouseUp=e=>{e.button===0&&(this.mouseFire=!1)};onMouseMove=e=>{let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight);this.mouseX=z(e.clientX/t*2-1,-1,1),this.mouseY=z((e.clientY/n-.46)*2.2,-1,1)};setTouch(e){e!==this.touchRoot&&(this.touchRoot&&(this.touchRoot.removeEventListener(`pointerdown`,this.onTouchDown),this.touchRoot.removeEventListener(`pointermove`,this.onTouchMove),this.touchRoot.removeEventListener(`pointerup`,this.onTouchUp),this.touchRoot.removeEventListener(`pointercancel`,this.onTouchUp),this.touchRoot.removeEventListener(`contextmenu`,this.onTouchMenu)),this.touchRoot=e,this.releaseTouch(),e?(this.stickEl=e.querySelector(`[data-touch="stick"]`),this.knobEl=e.querySelector(`[data-touch="knob"]`),e.addEventListener(`pointerdown`,this.onTouchDown),e.addEventListener(`pointermove`,this.onTouchMove),e.addEventListener(`pointerup`,this.onTouchUp),e.addEventListener(`pointercancel`,this.onTouchUp),e.addEventListener(`contextmenu`,this.onTouchMenu)):(this.stickEl=null,this.knobEl=null))}onTouchMenu=e=>{e.preventDefault()};onTouchDown=e=>{let t=e.target;if(!(t instanceof Element))return;let n=t.closest(`[data-touch]`);if(!n)return;let r=n.dataset.touch??``;if(e.preventDefault(),r===`stick`||r===`knob`){if(this.stickPointer!==-1)return;this.stickPointer=e.pointerId;try{this.stickEl?.setPointerCapture(e.pointerId)}catch{}this.moveStick(e)}else switch(this.buttonPointers.set(e.pointerId,r),n.classList.add(`pressed`),r){case`fire`:this.touchFire=!0;break;case`boost`:this.touchBoost=!0;break;case`brake`:this.touchBrake=!0;break;case`roll`:this.flying&&(this.rollQueued=!0);break;case`pause`:this.actions.push(`pause`)}};onTouchMove=e=>{e.pointerId===this.stickPointer&&this.moveStick(e)};onTouchUp=e=>{if(e.pointerId===this.stickPointer){this.stickPointer=-1,this.stickX=0,this.stickY=0,this.knobEl&&(this.knobEl.style.transform=``);return}let t=this.buttonPointers.get(e.pointerId);t!==void 0&&(this.buttonPointers.delete(e.pointerId),this.touchRoot?.querySelector(`[data-touch="${t}"]`)?.classList.remove(`pressed`),t===`fire`?this.touchFire=!1:t===`boost`?this.touchBoost=!1:t===`brake`&&(this.touchBrake=!1))};moveStick(e){if(!this.stickEl)return;let t=this.stickEl.getBoundingClientRect(),n=Math.max(1,t.width*.5),r=(e.clientX-(t.left+t.width*.5))/n,i=(e.clientY-(t.top+t.height*.5))/n,a=Math.hypot(r,i);a>1&&(r/=a,i/=a),this.stickX=r,this.stickY=i,this.knobEl&&(this.knobEl.style.transform=`translate(${(r*n*.6).toFixed(1)}px, ${(i*n*.6).toFixed(1)}px)`)}releaseTouch(){this.stickPointer=-1,this.stickX=0,this.stickY=0,this.touchFire=!1,this.touchBoost=!1,this.touchBrake=!1,this.buttonPointers.clear(),this.knobEl&&(this.knobEl.style.transform=``),this.touchRoot?.querySelectorAll(`.pressed`).forEach(e=>{e.classList.remove(`pressed`)})}clear=()=>{this.down.clear(),this.releaseTouch(),this.mouseFire=!1,this.rollQueued=!1,this.pitch=0,this.roll=0};any(e){for(let t of e)if(this.down.has(t))return!0;return!1}drainActions(e){e.length=0;for(let t of this.actions)e.push(t);return this.actions.length=0,e}update(e,t){if(!this.flying){this.pitch=0,this.roll=0,t.pitch=0,t.roll=0,t.boost=!1,t.brake=!1,t.fire=!1,this.rollQueued=!1;return}let n=+!!this.any(is)-!!this.any(as),r=+!!this.any(ss)-!!this.any(os);this.pitch=gs(this.pitch,n,e),this.roll=gs(this.roll,r,e);let i=this.pitch,a=this.roll;this.mouseSteer&&(it(this.mouseX,this.mouseY,!1,this.steerScratch),n===0&&(i=this.steerScratch.pitch),r===0&&(a=this.steerScratch.roll)),this.touchRoot&&this.stickPointer!==-1&&(n===0&&(i=hs(-this.stickY)),r===0&&(a=hs(this.stickX))),t.pitch=z(i,-1,1),t.roll=z(a,-1,1),t.boost=this.any(cs)||this.touchBoost,t.brake=(this.any(ls)||this.touchBrake)&&!t.boost,t.fire=this.any(us)||this.mouseFire||this.touchFire,this.rollQueued&&=(t.barrelRoll=!0,!1)}};function hs(e){let t=Math.abs(e);if(t<.08)return 0;let n=(t-.08)/.92;return Math.sign(e)*n*(.35+.65*n)}function gs(e,t,n){let r=(t===0||Math.sign(t)!==Math.sign(e)?ps:fs)*n;return e<t?Math.min(t,e+r):e>t?Math.max(t,e-r):e}var _s=1,vs=3;function ys(){let e=new URLSearchParams(window.location.search),t=e.get(`benchmark`)===`1`,n=Number.parseInt(e.get(`mission`)??`1`,10),r=Number.isFinite(n)?Math.min(Math.max(n-1,0),Yt.length-1):0,i=e.get(`quality`),a=Number.parseInt(e.get(`route`)??`0`,10),o=Number.isFinite(a)?Math.max(0,a):0,s=e.get(`autotest`)===`1`,c=new yn({storage:new un(sn(),s?rn:nn)}),l=i!==null&&Qt(i)?i:c.settings.quality,u=document.getElementById(`scene`);if(!(u instanceof HTMLCanvasElement))throw Error(`Missing #scene canvas`);let d=new Dn(u,l),f=t||c.isMissionPlayable(r)?r:0,p=new Xo(d,Xt(f));d.onQualityChange=()=>{p.applyQuality(d.config)};let m=new ms(u),h=document.getElementById(`touch-controls`),g=e=>{m.setTouch(e?h:null)};g(c.settings.touchFlight);let _=new dt(c.settings.muted||t),v=e=>{c.setMuted(e),_.setMuted(e),y.syncSettings()},y=new rs(c,{onQualityPreset:e=>{d.setPreset(e)},onMouseSteer:e=>{m.mouseSteer=e},onFlightStart:()=>{m.clear(),_.unlock()},onTouchFlight:e=>{g(e)},onMute:e=>{v(e)}});t?c.startBenchmark(f,o):c.enterHangar(f),p.compile();let b=()=>{d.resize(),p.resize()};window.addEventListener(`resize`,b);let x=d.profiler,S=[],C=0,w=0,T=performance.now(),E=0,D=0,O=!1,k=0,ee=!1,A=!1,j=e=>{let n=d.renderer.info,r=x.recording?performance.now()-x.startedAt:x.stoppedAt-x.startedAt;return{version:_s,done:e,benchmark:t,missionId:c.mission.id,qualityPreset:d.preset,resolvedQuality:d.quality,userAgent:navigator.userAgent,webglRenderer:d.webglRenderer,webglVendor:d.webglVendor,viewport:{width:d.width,height:d.height},dpr:d.dpr,startupMs:Math.round(w),durationMs:Math.round(r),simSeconds:Math.round((t?c.benchmark.time:c.elapsed)*100)/100,...x.summary(),geometries:n.memory.geometries,textures:n.memory.textures,programs:n.programs?.length??0,qualityStepDowns:d.qualityStepDowns,route:c.benchmark.route,routeName:t?c.benchmarkRoute.name:``,waypointsReached:c.benchmark.reached,waypointsTotal:t?c.benchmarkRoute.waypoints.length:0,shots:c.stats.shots,hits:c.stats.hits,rivalShots:c.stats.rivalShots,weather:c.weather.kind,stutterFrames:x.stutterFrames.slice()}},te=e=>{switch(e){case`pause`:c.phase===`playing`||c.phase===`paused`?c.benchmark.active||c.togglePause():c.phase===`briefing`&&c.enterHangar(c.missionIndex);break;case`camera`:p.toggleCamera(),c.toast(p.cameraMode===`chase`?`Chase camera`:`Close camera`,1.4);break;case`mute`:v(!c.settings.muted),c.toast(c.settings.muted?`Sound muted`:_.status===`unavailable`?`Sound unavailable in this browser`:`Sound on`,1.6);break;case`perf`:y.perfVisible=!y.perfVisible,D=1;break;case`steer`:if(c.phase!==`playing`)break;m.mouseSteer=!m.mouseSteer,y.syncSettings(m.mouseSteer),c.toast(m.mouseSteer?`Mouse-steer assist on`:`Mouse-steer assist off`,1.4)}},ne=document.getElementById(`loading`),re=s?N():null,M=0;function N(){let e={autopilot:!1,timeScale:1,state:()=>({phase:c.phase,missionIndex:c.missionIndex,missionId:c.mission.id,stageIndex:c.stageIndex,stageKind:c.stage.kind,stageTime:c.stageTime,timeLeft:c.hud.stageTimeLeft,timerUrgent:c.hud.timerUrgent,hull:c.player.hull,yaw:c.player.yaw,pitch:c.player.pitch,bank:c.player.bank,speed:c.player.speed,braking:c.player.braking,boosting:c.player.boosting,rolling:c.player.rollTimer>0,weather:c.weather.kind,weatherIntensity:c.weather.intensity,gust:c.weather.gust,failReason:c.failReason,carrierActive:c.carrier.active,carrierDown:c.carrier.downTimer>0,debrief:{...c.debrief},nextMission:c.nextMissionIndex(),unlocked:Yt.map((e,t)=>c.isMissionUnlocked(t)),shots:c.stats.shots,hits:c.stats.hits,front:p.frontName,sound:_.status,cues:_.cuesPlayed,muted:c.settings.muted,touchFlight:c.settings.touchFlight,quality:d.quality,drawCalls:d.renderer.info.render.calls,detailBakeMs:Math.round(p.detailBakeMs*10)/10}),kill:()=>{c.player.hull=0},expireTimer:()=>{c.stage.timeLimit>0&&(c.stageTime=Math.max(c.stageTime,c.stage.timeLimit-1))},probeFx:()=>p.probeFx(),probeCloudOcclusion:()=>p.probeCloudOcclusion(),cameraRollDeg:()=>p.cameraRollDeg(),probeLuma:()=>p.probeLuma(),gpu:()=>({floatTargets:d.floatTargets,envFallback:p.envFallback,contextLost:ee,frames:C,bakes:p.bakeStats(),memory:{geometries:d.renderer.info.memory.geometries,textures:d.renderer.info.memory.textures,programs:d.renderer.info.programs?.length??0}}),frames:()=>C,sceneStats:()=>p.sceneStats(),hideByName:(e,t)=>p.hideByName(e,t),qualitySwitch:e=>new Promise(t=>{let n=performance.now();d.setPreset(e),p.compile();let r=performance.now()-n,i=0,a=0,o=performance.now()+1e3,s=()=>{i=Math.max(i,M),a++,performance.now()<o?requestAnimationFrame(s):t({switchMs:r,maxFrameMs:i,frames:a})};requestAnimationFrame(s)})};return window.__WINDWARD_TEST__=e,e}let ie=e=>{if(ee||A)return;k=requestAnimationFrame(ie);let n=Math.min(e-T,1e3);T=e,M=n;let r=n/1e3,i=performance.now();m.drainActions(S);for(let e of S)te(e);m.flying=c.phase===`playing`&&!c.benchmark.active,m.update(r,c.controls);let a;if(re?.autopilot&&c.phase===`playing`){let e=Math.min(8,Math.max(1,Math.round(re.timeScale)));a=0;let t=()=>c.phase===`playing`;for(let n=0;n<e&&t();n++)Sn(c),a=c.advance(r)}else a=c.advance(r);_.consume(c,r),p.frame(c,a,r),y.update(p.projection,m.mouseSteer);let o=performance.now()-i,s=d.renderer.info.render;if(C===0?(w=performance.now(),ne&&(ne.classList.add(`done`),window.setTimeout(()=>{ne.hidden=!0},700)),t||x.startRecording(e)):x.push(n,o,s.calls,s.triangles),C++,t?(window.__WINDWARD_BENCH_TIME__=c.benchmark.time,C===vs&&x.startRecording(e),!O&&c.benchmark.done&&x.recording&&(O=!0,x.stopRecording(e),d.publish(j(!0)))):(d.tickAutoQuality(r),E+=r,E>=1&&(E=0,d.publish(j(!1)))),y.perfVisible&&(D+=r,D>=.25)){D=0;let e=x.rollingPercentile(50),t=x.rollingPercentile(95),n=x.rollingAverage();y.setPerfText(`FPS  ${n>0?(1e3/n).toFixed(0):`–`}  (avg ${n.toFixed(1)} ms)\np50  ${e.toFixed(1)} ms   p95 ${t.toFixed(1)} ms\ncpu  ${o.toFixed(2)} ms\ndraw ${s.calls}   tris ${(s.triangles/1e3).toFixed(1)}k\nqual ${d.preset}→${d.quality}  dpr ${d.dpr.toFixed(2)}\ncam  ${p.cameraMode}\ngpu  ${d.webglRenderer.slice(0,34)}`)}},P=()=>{cancelAnimationFrame(k),k=requestAnimationFrame(e=>{T=e,ie(e)})},F=e=>{e.preventDefault(),ee=!0,cancelAnimationFrame(k),p.releaseGpu()},ae=()=>{A||(p.restoreContext(),ee=!1,P())};u.addEventListener(`webglcontextlost`,F),u.addEventListener(`webglcontextrestored`,ae);let oe=e=>{e.persisted||A||(A=!0,cancelAnimationFrame(k),window.removeEventListener(`pagehide`,oe),window.removeEventListener(`resize`,b),u.removeEventListener(`webglcontextlost`,F),u.removeEventListener(`webglcontextrestored`,ae),m.dispose(),_.dispose(),p.dispose(),d.dispose())};window.addEventListener(`pagehide`,oe),d.publish(j(!1)),P()}try{ys()}catch(e){let t=document.getElementById(`loading`);if(t){let e=t.querySelector(`p`);e&&(e.textContent=`This browser could not start WebGL. Try a recent desktop browser with hardware acceleration enabled.`)}throw e}