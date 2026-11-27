const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Ui-BFsvAb_6.js","./three-DkkPjexT.js","./AudioEngine-C6a0k_TV.js"])))=>i.map(i=>d[i]);
var Da=Object.defineProperty;var Ba=(r,e,a)=>e in r?Da(r,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):r[e]=a;var Ve=(r,e,a)=>Ba(r,typeof e!="symbol"?e+"":e,a);import{P as le,S as ce,C as N,M as he,I as He,V as va,D as Te,N as je,a as Ue,b as Ge,A as _a,c as ya,O as xa,H as Ia,U as Na,R as Pa,L as Ye,W as fe,d as We,e as ye,f as qa,g as Ha,h as ja}from"./three-DkkPjexT.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&t(i)}).observe(document,{childList:!0,subtree:!0});function a(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function t(o){if(o.ep)return;o.ep=!0;const s=a(o);fetch(o.href,s)}})();const Ua="modulepreload",Ga=function(r,e){return new URL(r,e).href},Xe={},Ce=function(e,a,t){let o=Promise.resolve();if(a&&a.length>0){const i=document.getElementsByTagName("link"),n=document.querySelector("meta[property=csp-nonce]"),l=n?.nonce||n?.getAttribute("nonce");o=Promise.allSettled(a.map(c=>{if(c=Ga(c,t),c in Xe)return;Xe[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!t)for(let f=i.length-1;f>=0;f--){const m=i[f];if(m.href===c&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${h}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":Ua,d||(u.as="script"),u.crossOrigin="",u.href=c,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((f,m)=>{u.addEventListener("load",f),u.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(i){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=i,window.dispatchEvent(n),!n.defaultPrevented)throw i}return o.then(i=>{for(const n of i||[])n.status==="rejected"&&s(n.reason);return e().catch(s)})},_={width:9,height:16,get halfWidth(){return this.width/2},get halfHeight(){return this.height/2},wallInset:.18,drainY:-7.55,spawnY:-8.9,firstSlotY:-6.5,ceilingY:6.55,ballSpawnY:9.2,overflowY:7.4},O={fixedDt:1/120,maxSubSteps:8,gravity:-19.5,restitutionBar:.28,restitutionWall:.42,restitutionBall:.34,friction:.16,sleepSpeed:.16,sleepTime:.45,positionCorrection:.72,penetrationSlop:.004,solverIterations:6,maxSpeed:26,holeAssist:3.4,holeAssistIdle:1.5,holeAssistRange:1.15},P={height:.62,slotPitch:1.24,holeHalfWidthBase:.92,holeHalfWidthMin:.6,cornerRadius:.26,riseSpeed:7,settleTime:.26,holeMaxSpeed:9,topBlockFailsafe:7},C={NINGUNO:0,IMPACTO:1,COLOR:2,ROCE:3,FUSIBLE:4,COMPUERTA:5,MEMBRANA:6,DOBLE:7},Qe=[{id:C.NINGUNO,name:"ninguno",label:"",hits:0,needsImpact:!1,needsColor:!1,graze:!1,minImpulse:0,minNormalY:0,timer:0,regen:0,hitWindow:0,opensOnTop:!1,forceProof:!1},{id:C.IMPACTO,name:"impacto",label:"Blindaje",hits:2,needsImpact:!0,needsColor:!1,graze:!1,minImpulse:2.2,minNormalY:.4,timer:0,regen:0,hitWindow:0,opensOnTop:!1,forceProof:!1},{id:C.COLOR,name:"color",label:"Cerrojo de color",hits:1,needsImpact:!0,needsColor:!0,graze:!1,minImpulse:1.6,minNormalY:.35,timer:0,regen:0,hitWindow:0,opensOnTop:!1,forceProof:!0},{id:C.ROCE,name:"roce",label:"Escarcha",hits:1,needsImpact:!1,needsColor:!0,graze:!0,grazeBand:.34,grazeReach:.55,grazeSpeed:.9,minImpulse:0,minNormalY:0,timer:0,regen:0,hitWindow:0,opensOnTop:!1,forceProof:!1},{id:C.FUSIBLE,name:"fusible",label:"Compuerta con reloj",hits:1,needsImpact:!1,needsColor:!1,graze:!1,minImpulse:0,minNormalY:0,timer:4.5,regen:0,hitWindow:0,opensOnTop:!1,forceProof:!0},{id:C.COMPUERTA,name:"compuerta",label:"Compuerta de cima",hits:1,needsImpact:!1,needsColor:!1,graze:!1,minImpulse:0,minNormalY:0,timer:0,regen:0,hitWindow:0,opensOnTop:!0,forceProof:!0},{id:C.MEMBRANA,name:"membrana",label:"Membrana",hits:1,needsImpact:!0,needsColor:!1,graze:!1,minImpulse:1.8,minNormalY:.35,timer:0,regen:2.2,hitWindow:0,opensOnTop:!1,forceProof:!1},{id:C.DOBLE,name:"doble",label:"Cerrojo doble",hits:2,needsImpact:!0,needsColor:!1,graze:!1,minImpulse:2,minNormalY:.4,timer:0,regen:0,hitWindow:1.1,opensOnTop:!1,forceProof:!0}],Y={radius:.42,spawnSpeed:[1.2,2.6],spawnDrift:[-1.4,1.4],goldenChanceBase:.045,goldenChanceMax:.11,spentLifetime:7,spentFadeTime:1.6},F={barCleared:15,ballDrained:6,goldenMultiplier:3,chainStep:12,chainCap:6,comboWindow:2.1,comboMax:8,levelClearBonus:50,levelClearScaling:30,blockOpened:8,blockOpenedColor:14},j={desde:30,paso(r){return Math.max(0,Math.floor(r/10)-Math.floor(this.desde/10)+1)},barrasPorPaso:3,barrasDeNivel(r){return 4+Math.floor((this.desde-1)*.85)+this.barrasPorPaso*this.paso(r)},bloqueoPorPaso:.035,bloqueoTecho:1,sesgoPorPaso:.018,sesgoSuelo:0,ritmoPorPaso:.968,ritmoSuelo:.6,especialesPorPaso:.014,especialesTecho:.9,bloqueadasSimultaneas(r){return(r<12?2:r<17?3:4)+Math.floor(this.paso(r)/5)}},E={barsPerLevel:r=>r<j.desde?4+Math.floor(r*.85):j.barrasDeNivel(r),barInterval:r=>Math.max(j.ritmoSuelo,M(5.2,2,k(r,22))*Math.pow(j.ritmoPorPaso,j.paso(r))),ballInterval:r=>M(1.1,.72,k(r,24)),colorCount:r=>r<2?2:r<7?3:r<12?4:r<22?5:r<26?6:7,kindChances:r=>({pesada:r<3?0:M(.06,.13,k(r-2,14)),globo:r<6?0:M(.06,.12,k(r-5,14)),llave:r<10?0:M(.05,.1,k(r-9,12)),piedra:r<12?0:M(.05,.12,k(r-11,16)),racimo:r<15?0:M(.04,.09,k(r-14,14)),rodante:r<17?0:M(.05,.1,k(r-16,12)),gemela:r<19?0:M(.04,.08,k(r-18,10)),comodin:M(.05,.09,k(r,12))}),specialCap:r=>Math.min(j.especialesTecho,M(.3,.62,k(r,18))+j.especialesPorPaso*j.paso(r)),matchBias:r=>Math.max(j.sesgoSuelo,M(.58,.34,k(r,16))-j.sesgoPorPaso*j.paso(r)),avoidHoleChance:r=>M(.55,.95,k(r,14)),supplyRatio(r){return this.barInterval(r)/this.ballInterval(r)},minStack:r=>r<8?2:3,maxBalls:()=>36,holeHalfWidth:r=>M(P.holeHalfWidthBase,P.holeHalfWidthMin,k(r,18)),blockedChance:r=>r<5?0:Math.min(j.bloqueoTecho,M(.12,.42,k(r-4,16))+j.bloqueoPorPaso*j.paso(r)),armoredChance:r=>E.blockedChance(r),blockWeights:r=>({impacto:r<5?0:1,color:r<8?0:M(.4,.95,k(r-7,12)),roce:r<11?0:M(.35,.75,k(r-10,10)),fusible:r<13?0:M(.3,.65,k(r-12,10)),compuerta:r<16?0:M(.25,.55,k(r-15,10)),membrana:r<18?0:M(.22,.5,k(r-17,8)),doble:r<20?0:M(.18,.4,k(r-19,8))}),debutBlock:r=>({5:C.IMPACTO,8:C.COLOR,11:C.ROCE,13:C.FUSIBLE,16:C.COMPUERTA,18:C.MEMBRANA,20:C.DOBLE})[r]||0,debutKind:r=>({3:y.PESADA,6:y.GLOBO,10:y.LLAVE,12:y.PIEDRA,15:y.RACIMO,17:y.RODANTE,19:y.GEMELA})[r]??-1,maxBlockedBars:r=>j.bloqueadasSimultaneas(r),maxCompuertas:()=>1,fusibleTime:r=>M(3.2,6,k(r-12,10)),membranaTime:r=>M(2.6,1.4,k(r-17,8)),dobleWindow:r=>M(1.25,.95,k(r-19,8)),blockColorBias:r=>r<8?0:.28,driftChance:r=>r<9?0:M(.06,.28,k(r-8,14)),driftSpeed:r=>M(.5,1.5,k(r-9,14)),goldenChance:r=>M(Y.goldenChanceBase,Y.goldenChanceMax,k(r,15)),burstChance:r=>r<7?0:M(.1,.35,k(r-6,15))};function k(r,e){const a=Math.max(0,(r-1)/e);return 1-Math.pow(1-Math.min(1,a),1.65)}function M(r,e,a){return r+(e-r)*Math.min(1,Math.max(0,a))}const H={match:[{name:"cereza",core:13045559,light:15949433,dark:7474975,glow:15672653},{name:"ambar",core:15888397,light:16300417,dark:9062927,glow:16094535},{name:"lima",core:5956200,light:12776649,dark:2333493,glow:9366425},{name:"aqua",core:1556715,light:8903669,dark:1272456,glow:5230064},{name:"violeta",core:6164709,light:11237878,dark:4198531,glow:8667378},{name:"amarillo",core:15258138,light:16247436,dark:9075724,glow:15786063},{name:"turquesa",core:957306,light:7788993,dark:547399,glow:3194267}],get bars(){return this.match},get balls(){return this.match},stone:{core:9080732,light:12896724,dark:4014668,glow:10133677},key:{core:15265527,light:16777215,dark:7042697,glow:13623551},wild:{core:16763196,light:16773304,dark:11037184,glow:16768378},golden:{glow:16768378},backgrounds:[{top:1774640,mid:2366013,bot:854296,accent:16736162},{top:1055790,mid:1452092,bot:528152,accent:3790591},{top:2364712,mid:3086899,bot:1182229,accent:16747100},{top:991272,mid:1323065,bot:463898,accent:6094792},{top:1905712,mid:2628157,bot:1051162,accent:13208831}]},y={NORMAL:0,PESADA:1,GLOBO:2,PIEDRA:3,RACIMO:4,COMODIN:5,LLAVE:6,RODANTE:7,GEMELA:8},ne=[{id:y.NORMAL,name:"normal",radius:1,gravity:1,bounce:1,canBreak:!0,matchesAny:!1,split:0,life:1,score:1,breaksPane:!1},{id:y.PESADA,name:"pesada",radius:1.26,gravity:1.45,bounce:.45,canBreak:!0,matchesAny:!1,split:0,life:1,score:1.6,breaksPane:!0},{id:y.GLOBO,name:"globo",radius:.88,gravity:.4,bounce:1.55,canBreak:!0,matchesAny:!1,split:0,life:1.15,score:1.3,breaksPane:!1},{id:y.PIEDRA,name:"piedra",radius:1.12,gravity:1.25,bounce:.22,canBreak:!1,matchesAny:!1,split:0,life:1.55,score:0,breaksPane:!1},{id:y.RACIMO,name:"racimo",radius:1.1,gravity:1,bounce:.95,canBreak:!0,matchesAny:!1,split:3,life:1,score:1.4,breaksPane:!1},{id:y.COMODIN,name:"comodin",radius:1,gravity:1,bounce:1,canBreak:!0,matchesAny:!0,split:0,life:1,score:2.2,breaksPane:!0},{id:y.LLAVE,name:"llave",radius:.78,gravity:1.1,bounce:.7,canBreak:!1,matchesAny:!1,split:0,life:.85,score:0,breaksPane:!0,opensAnyBlock:!0},{id:y.RODANTE,name:"rodante",radius:.86,gravity:.95,bounce:.3,canBreak:!0,matchesAny:!1,split:0,life:1.1,score:1.5,breaksPane:!1,frictionScale:.15,spawnDriftScale:2.2},{id:y.GEMELA,name:"gemela",radius:.9,gravity:1.05,bounce:.85,canBreak:!0,matchesAny:!1,split:0,life:1,score:1.2,breaksPane:!1,twin:2,twinGap:.95}],T={maxPixelRatio:2,minPixelRatio:.75,bloom:{strength:.62,threshold:1.15},vignette:.42,chromaticAberration:.0016,grain:.004,shake:{barBreak:.26,armoredHit:.21,levelUp:.42,gameOver:.8}},W={best:"bnb.best.s2",settings:"bnb.settings",tutorial:"bnb.tutorialSeen",codex:"bnb.codex",scores:"bnb.scores.s2",logros:"bnb.logros",lang:"bnb.lang",padUsado:"bnb.padUsado",audio:"bnb.audio",subidaAlEntrar:"bnb.subidaAlEntrar",mundial:"bnb.mundial"},A={BOOT:"boot",MENU:"menu",PLAYING:"playing",PAUSED:"paused",GAME_OVER:"gameover"},v={BAR_SPAWNED:"bar:spawned",BAR_HIT:"bar:hit",BAR_CLEARED:"bar:cleared",BAR_PUSHED:"bar:pushed",BAR_UNBLOCKED:"bar:unblocked",BAR_RESEALED:"bar:resealed",BLOCK_DEBUT:"block:debut",KIND_DEBUT:"kind:debut",BALL_SPAWNED:"ball:spawned",BALL_BOUNCE:"ball:bounce",BALL_PASSED_HOLE:"ball:passedHole",BALL_DRAINED:"ball:drained",BALL_DISSOLVED:"ball:dissolved",COMBO:"combo",SCORE:"score",LEVEL_UP:"level:up",DANGER:"danger",DANGER_STACK:"danger:stack",DANGER_BALLS:"danger:balls",GAME_OVER:"game:over",REVIVED:"game:revived",GAME_START:"game:start",STATE_CHANGE:"state:change",DRAG_START:"drag:start",DRAG_END:"drag:end"},R={START:"ui:start",PAUSE:"ui:pause",RESUME:"ui:resume",RESTART:"ui:restart",MENU:"ui:menu",TOGGLE_SOUND:"ui:toggleSound",TOGGLE_MUSIC:"ui:toggleMusic",TOGGLE_HAPTICS:"ui:toggleHaptics",SET_QUALITY:"ui:setQuality",OPEN_RANK:"ui:openRank",OPEN_PROFILE:"ui:openProfile",OPEN_GUIDE:"ui:openGuide",OPEN_ONLINE_RANK:"ui:openOnlineRank",SIGN_IN:"ui:signIn",SET_THEME:"ui:setTheme",OPEN_SHOP:"ui:openShop",OPEN_PRIVACY:"ui:openPrivacy",BUY:"ui:buy",REVIVE:"ui:revive",REVIVE_NO:"ui:reviveNo",SOUND:"ui:sound"};class za{constructor(){this._map=new Map,this._muted=!1}on(e,a){let t=this._map.get(e);return t||this._map.set(e,t=[]),t.push(a),()=>this.off(e,a)}once(e,a){const t=this.on(e,o=>{t(),a(o)});return t}off(e,a){const t=this._map.get(e);if(!t)return;const o=t.indexOf(a);o>=0&&t.splice(o,1)}emit(e,a){if(this._muted)return;const t=this._map.get(e);if(!(!t||t.length===0))for(let o=0;o<t.length;o++)try{t[o](a)}catch(s){console.error(`[Events] handler de "${e}" falló:`,s)}}mute(e=!0){this._muted=e}clear(){this._map.clear()}}const p=new za;class ze{constructor(e=2654435769){this.seed(e)}seed(e){return this._s=e>>>0||1,this}next(){this._s=this._s+1831565813>>>0;let e=this._s;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,a){return e+(a-e)*this.next()}int(e,a){return Math.floor(this.range(e,a+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}tuple(e){return this.range(e[0],e[1])}sign(){return this.next()<.5?-1:1}}new ze(Math.random()*4294967295>>>0);let Fa=1;class Ke{constructor(){this.id=Fa++,this.reset()}reset(){return this.x=0,this.y=0,this.px=0,this.py=0,this.vx=0,this.vy=0,this.r=Y.radius,this.alive=!1,this.asleep=!1,this.sleepT=0,this.grounded=!1,this.colorIndex=0,this.kind=y.NORMAL,this.gravityScale=1,this.bounce=1,this.golden=!1,this.chain=0,this.lastBarId=-1,this.chainTimer=0,this.fresh=!1,this.spentAge=0,this.dissolve=0,this.squash=0,this.squashVel=0,this.squashNx=0,this.squashNy=1,this.spin=0,this.spinVel=0,this.age=0,this.birth=0,this.draining=!1,this.drainT=0,this}spawn(e,a,t,o,s,i=y.NORMAL){this.reset(),this.alive=!0,this.x=e,this.y=a,this.px=e,this.py=a,this.vx=t,this.vy=o,this.colorIndex=s,this.kind=i,this.fresh=!0,this.spentAge=0,this.dissolve=0;const n=ne[i]||ne[0];return this.r=Y.radius*n.radius,this.gravityScale=n.gravity,this.bounce=n.bounce,this.golden=i===y.COMODIN,this.birth=0,this}get spec(){return ne[this.kind]||ne[0]}matches(e){const a=this.spec;return a.canBreak?a.matchesAny?!0:this.colorIndex===e.colorIndex:!1}wake(){this.asleep=!1,this.sleepT=0}get palette(){return this.kind===y.PIEDRA?H.stone:this.kind===y.COMODIN?H.wild:this.kind===y.LLAVE?H.key:H.match[this.colorIndex%H.match.length]}impact(e,a,t){const o=Math.min(.32,Math.max(0,e-1.6)*.032);o>this.squash&&(this.squash=o,this.squashVel=0,this.squashNx=a,this.squashNy=t),this.spinVel+=(-a*this.vy+t*this.vx)*.35}updateVisual(e){this.age+=e,this.birth<1&&(this.birth=Math.min(1,this.birth+e*5.5)),this.squashVel+=(-this.squash*620-this.squashVel*30)*e,this.squash+=this.squashVel*e,Math.abs(this.squash)<.001&&Math.abs(this.squashVel)<.01&&(this.squash=0,this.squashVel=0),this.spinVel*=Math.exp(-e*2.2),this.spin+=(this.spinVel+this.vx*1.1)*e,this.draining&&(this.drainT+=e)}}class Va{constructor(e=128){this.items=[];for(let a=0;a<e;a++)this.items.push(new Ke);this.active=[]}acquire(){for(let a=0;a<this.items.length;a++)if(!this.items[a].alive)return this.items[a];const e=new Ke;return this.items.push(e),e}refreshActive(){this.active.length=0;for(let e=0;e<this.items.length;e++)this.items[e].alive&&this.active.push(this.items[e]);return this.active}clear(){for(let e=0;e<this.items.length;e++)this.items[e].reset();this.active.length=0}}let $e=1;const S={RISING:"rising",IDLE:"idle",ACTIVE:"active",DYING:"dying"};class ve{constructor(){this.id=$e++,this.reset()}reset(){return this.alive=!1,this.state=S.RISING,this.slot=0,this.y=_.spawnY,this.targetY=_.spawnY,this.holeX=0,this.holeTargetX=0,this.holeHalfWidth=P.holeHalfWidthBase,this.colorIndex=0,this.blockType=C.NINGUNO,this.paneHits=0,this.paneMaxHits=0,this.paneDamage=0,this.paneFlash=0,this.paneReject=0,this.paneTimer=0,this.paneTimerMax=0,this.paneRegen=0,this.paneRegenHold=!1,this.paneHitTimer=0,this.topBlockAge=0,this._justUnblocked=null,this._justResealed=!1,this.drift=0,this.driftPhase=0,this.driftCenter=0,this.dieT=0,this.dieDir=0,this.promote=0,this.promotionLock=0,this.pushPulse=0,this.age=0,this.birth=0,this}spawn(e,a,t,o,s,i,n=C.NINGUNO){this.reset(),this.id=$e++,this.alive=!0,this.state=S.RISING,this.slot=e,this.y=_.spawnY,this.targetY=ve.slotY(e),this.holeX=a,this.holeTargetX=a,this.holeHalfWidth=t,this.colorIndex=o,this.blockType=n;const l=this.blockSpec;return l.hits>0&&(this.paneMaxHits=l.hits,this.paneHits=l.hits,l.timer>0&&(this.paneTimerMax=E.fusibleTime(s),this.paneTimer=this.paneTimerMax)),i.chance(E.driftChance(s))&&(this.drift=E.driftSpeed(s),this.driftPhase=i.range(0,Math.PI*2),this.driftCenter=a),this}static slotY(e){return _.firstSlotY+e*P.slotPitch}get top(){return this.y+P.height*.5}get bottom(){return this.y-P.height*.5}get holeLeft(){return this.holeX-this.holeHalfWidth}get holeRight(){return this.holeX+this.holeHalfWidth}get isOpen(){return this.paneHits<=0}get blockSpec(){return Qe[this.blockType]||Qe[0]}get blockProgress(){const e=this.blockSpec;return this.paneHits<=0?e.regen>0&&this.paneRegen>0?this.paneRegen/e.regen:0:e.timer>0?this.paneTimer/(this.paneTimerMax||e.timer):this.paneMaxHits?this.paneHits/this.paneMaxHits:0}get palette(){return H.bars[this.colorIndex%H.bars.length]}get holeMin(){return-_.halfWidth+_.wallInset+this.holeHalfWidth}get holeMax(){return _.halfWidth-_.wallInset-this.holeHalfWidth}clampHole(e){return Math.max(this.holeMin,Math.min(this.holeMax,e))}pushUp(){this.slot+=1,this.targetY=ve.slotY(this.slot),this.pushPulse=1}setSlot(e){this.slot!==e&&(this.slot=e,this.targetY=ve.slotY(e),this.pushPulse=Math.max(this.pushPulse,.6))}update(e,a){if(this.age+=e,this.birth<1&&(this.birth=Math.min(1,this.birth+e*4)),this.y!==this.targetY){const s=this.targetY-this.y,i=P.riseSpeed*e,n=Math.sign(s)*Math.min(Math.abs(s),Math.max(i,Math.abs(s)*(1-Math.exp(-e/P.settleTime))));this.y+=n,Math.abs(this.targetY-this.y)<.002&&(this.y=this.targetY,this.state===S.RISING&&(this.state=S.IDLE))}else this.state===S.RISING&&(this.state=S.IDLE);if(this.drift>0&&this.state!==S.ACTIVE){this.driftPhase+=e*this.drift;const s=(this.holeMax-this.holeMin)*.42,i=(this.holeMax+this.holeMin)*.5;this.holeTargetX=i+Math.sin(this.driftPhase)*s}this.promotionLock>0&&(this.promotionLock-=e);const o=this.clampHole(this.holeTargetX)-this.holeX;if(Math.abs(o)>1e-5){const s=1-Math.exp(-26*e);let i=o*s;const n=P.holeMaxSpeed*e;Math.abs(i)>n&&(i=Math.sign(i)*n),this.holeX+=i}this._updateBlock(e,a),this.promote*=Math.exp(-e*3.2),this.pushPulse*=Math.exp(-e*5.5),this.paneFlash*=Math.exp(-e*7),this.paneReject*=Math.exp(-e*4.5),this.state===S.DYING&&(this.dieT+=e)}_updateBlock(e,a){if(this.state===S.DYING)return;const t=this.blockSpec;t.timer>0&&this.paneHits>0&&this.state!==S.RISING&&(this.paneTimer-=e*(this.state===S.ACTIVE?2:1),this.paneTimer<=0&&(this.paneTimer=0,this.paneHits=0,this.paneDamage=1,this.paneFlash=1,this._justUnblocked="reloj")),t.regen>0&&this.paneHits<=0&&this.paneRegen>0&&(this.paneRegenHold||(this.paneRegen-=e),this.paneRegen<=0&&(this.paneRegen=0,this.paneHits=t.hits,this.paneMaxHits=t.hits,this.paneDamage=0,this.paneFlash=1,this._justResealed=!0)),t.hitWindow>0&&this.paneHits>0&&this.paneHits<this.paneMaxHits&&(this.paneHitTimer-=e,this.paneHitTimer<=0&&(this.paneHitTimer=0,this.paneHits=this.paneMaxHits,this.paneDamage=0,this._justResealed=!0)),this.paneHits>0&&this.state===S.ACTIVE?(this.topBlockAge+=e,this.topBlockAge>P.topBlockFailsafe&&(this.topBlockAge=0,this.paneHits=0,this.paneDamage=1,this.paneFlash=1,this._justUnblocked="rescate")):this.topBlockAge=0}hitPane(){return this.paneHits<=0?!1:(this.paneHits-=1,this.paneFlash=1,this.paneDamage=1-this.paneHits/this.paneMaxHits,this.paneHits<=0)}kill(e){this.state=S.DYING,this.dieT=0,this.dieDir=e}}class Ya{constructor(e=24){this.items=[];for(let a=0;a<e;a++)this.items.push(new ve)}acquire(){for(let a=0;a<this.items.length;a++)if(!this.items[a].alive)return this.items[a];const e=new ve;return this.items.push(e),e}clear(){for(let e=0;e<this.items.length;e++)this.items[e].reset()}}function Wa(r,e,a,t,o,s,i,n){const l=r-a,c=e-t,d=Math.max(0,o-i),h=Math.max(0,s-i),g=Math.max(-d,Math.min(d,l)),u=Math.max(-h,Math.min(h,c));let f=l-g,m=c-u,b=Math.hypot(f,m);if(b>1e-9)n.nx=f/b,n.ny=m/b,n.d=b-i;else{const x=d-Math.abs(l),w=h-Math.abs(c);x<w?(n.nx=l>=0?1:-1,n.ny=0,n.d=-(x+i)):(n.nx=0,n.ny=c>=0?1:-1,n.d=-(w+i))}return n.d}const q={nx:0,ny:0,d:0};class Xa{constructor(){this.cx=0,this.cy=0,this.hx=0,this.hy=0,this.r=0,this.owner=null,this.kind="bar",this.vx=0,this.vy=0,this.active=!0}set(e,a,t,o,s,i,n,l=0,c=0){return this.cx=e,this.cy=a,this.hx=t,this.hy=o,this.r=s,this.owner=i,this.kind=n,this.vx=l,this.vy=c,this.active=!0,this}}function Qa(r,e){return r.cy-e.cy}class Ka{constructor(){this._pool=[],this.list=[],this.maxHalfHeight=0,this._cy=new Float64Array(64)}begin(){this.list.length=0,this.maxHalfHeight=0}acquire(){let e=this._pool[this.list.length];return e||(e=new Xa,this._pool[this.list.length]=e),this.list.push(e),e}finish(){const e=this.list;let a=0;for(let o=0;o<e.length;o++)e[o].hy>a&&(a=e[o].hy);this.maxHalfHeight=a,e.sort(Qa),this._cy.length<e.length&&(this._cy=new Float64Array(e.length*2));const t=this._cy;for(let o=0;o<e.length;o++)t[o]=e[o].cy;return this}lowerBound(e){const a=this._cy;let t=0,o=this.list.length;for(;t<o;){const s=t+o>>1;a[s]<e?t=s+1:o=s}return t}}function $a(r,e){const a=O.gravity,t=Math.exp(-.16*e),o=O.maxSpeed;for(let s=0;s<r.length;s++){const i=r[s];if(!i.alive||i.asleep)continue;i.vy+=a*(i.gravityScale||1)*e,i.vx*=t,i.vy*=t;const n=Math.hypot(i.vx,i.vy);if(n>o){const l=o/n;i.vx*=l,i.vy*=l}i.px=i.x,i.py=i.y,i.x+=i.vx*e,i.y+=i.vy*e}}const Je=_.ballSpawnY+.6;function Ja(r,e){const a=_.halfWidth,t=O.restitutionWall;for(let o=0;o<r.length;o++){const s=r[o];if(!s.alive)continue;s.y+s.r>Je&&(s.y=Je-s.r,s.vy>0&&(s.vy=0));const i=t*(s.bounce||1),n=O.friction*(s.spec.frictionScale??1);if(s.x-s.r<-a){const l=-a-(s.x-s.r);if(s.x+=l,s.vx<0){const c=-s.vx;s.vx=-s.vx*i,s.vy*=1-n*.5,c>1.2&&e&&e(s,c,1,0,-a,s.y,"wall"),s.wake()}}else if(s.x+s.r>a){const l=s.x+s.r-a;if(s.x-=l,s.vx>0){const c=s.vx;s.vx=-s.vx*i,s.vy*=1-n*.5,c>1.2&&e&&e(s,c,-1,0,a,s.y,"wall"),s.wake()}}}}function Za(r,e,a){const t=O.restitutionBar,o=O.positionCorrection,s=O.penetrationSlop,i=e.list,n=i.length;if(n===0)return;const l=e.maxHalfHeight,c=e._cy;for(let d=0;d<r.length;d++){const h=r[d];if(!h.alive)continue;const g=l+h.r,u=e.lowerBound(h.y-g),f=h.y+g,m=O.friction*(h.spec.frictionScale??1);for(let b=u;b<n&&!(c[b]>f);b++){const x=i[b];if(!x.active)continue;const w=h.x-x.cx,G=h.y-x.cy;if(Math.abs(w)>x.hx+h.r||Math.abs(G)>x.hy+h.r)continue;Wa(h.x,h.y,x.cx,x.cy,x.hx,x.hy,x.r,q);const X=h.r-q.d;if(X<=0)continue;const z=Math.max(0,X-s)*o;h.x+=q.nx*z,h.y+=q.ny*z;const L=h.vx-x.vx,_e=h.vy-x.vy,V=L*q.nx+_e*q.ny;if(V<0){const se=-V,ue=-(1+(se<1?0:t*(h.bounce||1)))*V;h.vx+=q.nx*ue,h.vy+=q.ny*ue;const K=-q.ny,$=q.nx,me=-((h.vx-x.vx)*K+(h.vy-x.vy)*$)*m;h.vx+=K*me,h.vy+=$*me,se>.9&&a&&a(h,se,q.nx,q.ny,h.x-q.nx*h.r,h.y-q.ny*h.r,x.kind,x.owner),se>.35&&h.wake()}else x.vy!==0&&q.ny>.5&&(h.vy=Math.max(h.vy,x.vy));q.ny>.55&&(h.grounded=!0,x.vx!==0&&(h.vx+=(x.vx-h.vx)*m))}}}function et(r,e,a){const t=O.restitutionBall,o=O.positionCorrection,s=O.penetrationSlop;e.rebuild(r);const i=e.pairs;for(let n=0;n<i.length;n+=2){const l=r[i[n]],c=r[i[n+1]];if(!l.alive||!c.alive)continue;let d=c.x-l.x,h=c.y-l.y;const g=l.r+c.r,u=d*d+h*h;if(u>=g*g||u<1e-12)continue;const f=Math.sqrt(u),m=d/f,b=h/f,x=g-f,w=Math.max(0,x-s)*o*.5;l.x-=m*w,l.y-=b*w,c.x+=m*w,c.y+=b*w;const G=c.vx-l.vx,X=c.vy-l.vy,z=G*m+X*b;if(z<0){const L=-z,V=-(1+(L<.8?0:t))*z*.5;l.vx-=m*V,l.vy-=b*V,c.vx+=m*V,c.vy+=b*V,L>1.4&&a&&a(l,L,m,b,l.x+m*l.r,l.y+b*l.r,"ball",c),L>.3&&(l.wake(),c.wake())}b<-.55&&c.grounded&&(l.grounded=!0),b>.55&&l.grounded&&(c.grounded=!0)}}function at(r,e){return r-e}class tt{constructor(e){this.cell=e,this.cols=Math.ceil(_.width/e)+2,this.rows=Math.ceil((_.height+6)/e)+2,this.buckets=new Array(this.cols*this.rows);for(let a=0;a<this.buckets.length;a++)this.buckets[a]=[];this.pairs=[],this._touched=[],this._x0=-_.halfWidth-e,this._y0=_.drainY-e*2}rebuild(e){const a=this.buckets,t=this._touched;for(let n=0;n<t.length;n++)a[t[n]].length=0;t.length=0,this.pairs.length=0;const o=this.cell,s=this.cols,i=this.rows-1;for(let n=0;n<e.length;n++){const l=e[n];if(!l.alive)continue;const c=Math.min(s-1,Math.max(0,(l.x-this._x0)/o|0)),h=Math.min(i,Math.max(0,(l.y-this._y0)/o|0))*s+c,g=a[h];g.length===0&&t.push(h),g.push(n)}t.sort(at);for(let n=0;n<t.length;n++){const l=t[n],c=a[l],d=l/s|0,h=l-d*s;for(let g=0;g<c.length;g++)for(let u=g+1;u<c.length;u++)this.pairs.push(c[g],c[u]);this._cross(c,h+1,d),this._cross(c,h-1,d+1),this._cross(c,h,d+1),this._cross(c,h+1,d+1)}}_cross(e,a,t){if(a<0||t<0||a>=this.cols||t>=this.rows)return;const o=this.buckets[t*this.cols+a];if(o.length!==0)for(let s=0;s<e.length;s++)for(let i=0;i<o.length;i++)this.pairs.push(e[s],o[i])}}function ot(r,e){const a=O.sleepSpeed;for(let t=0;t<r.length;t++){const o=r[t];if(!o.alive)continue;const s=o.vx*o.vx+o.vy*o.vy;o.grounded&&s<a*a?(o.sleepT+=e,o.sleepT>O.sleepTime&&(o.asleep=!0,o.vx=0,o.vy=0)):(o.sleepT=0,o.asleep=!1),o.grounded=!1}}function Ze(r,e){return r.slot-e.slot}class st{constructor(e){Ve(this,"_onImpact",(e,a,t,o,s,i,n,l)=>{if(e.impact(a,t,o),n==="pane"&&l&&l.paneHits>0){const c=l.blockSpec;if(c.needsImpact&&o>c.minNormalY&&a>c.minImpulse){let d=c.needsColor?e.matches(l):e.spec.canBreak;if(e.spec.opensAnyBlock&&(d=!0),!d){l.paneReject=1,p.emit(v.BAR_HIT,{bar:l,ball:e,hitsLeft:l.paneHits,broke:!1,block:l.blockType,valid:!1,x:s,y:i});return}c.hitWindow>0&&(l.paneHitTimer=E.dobleWindow(this.level)),e.spec.breaksPane&&!c.forceProof&&(l.paneHits=1);const h=l.hitPane();h&&(c.regen>0&&(l.paneRegen=E.membranaTime(this.level)),this.stats.armoredBroken+=1,this._addScore(c.needsColor?F.blockOpenedColor:F.blockOpened,"block",s,i),p.emit(v.BAR_UNBLOCKED,{bar:l,ball:e,cause:"golpe",x:s,y:i})),p.emit(v.BAR_HIT,{bar:l,ball:e,hitsLeft:l.paneHits,broke:h,block:l.blockType,valid:!0,x:s,y:i});return}}a>1.1&&p.emit(v.BALL_BOUNCE,{ball:e,impulse:a,nx:t,ny:o,x:s,y:i,kind:n})});this.rng=new ze(e??Math.random()*4294967295>>>0),this.balls=new Va(160),this.bars=new Ya(28),this.colliders=new Ka,this.grid=new tt(Y.radius*2.2),this.activeBars=[],this.activeBalls=[],this._scanBars=[],this._scanBalls=[],this._accumulator=0,this.reset()}reset(e){e!==void 0&&this.rng.seed(e),this.balls.clear(),this.bars.clear(),this.activeBars.length=0,this.activeBalls.length=0,this._topBar=null,this._topCount=0,this.time=0,this.running=!1,this.score=0,this.level=1,this.barsCleared=0,this.barsClearedThisLevel=0,this.ballsDrained=0,this.bestChain=0,this.combo=0,this.comboTimer=0,this.barTimer=.9,this.ballTimer=1.4,this.refillTimer=0,this.dangerRatio=0,this.dangerStack=0,this.dangerBalls=0,this._lastDangerStack=-1,this._lastDangerBalls=-1,this.dangerActive=!1,this.gameOver=!1,this.gameOverReason=null,this.overflowTimer=0,this.lastHoleX=0,this._pointerX=null,this._pointerIdle=0,this._lastPointerX=null,this._accumulator=0,this._debutBlockLevel=0,this._debutKindLevel=0,this.stats={barsCleared:0,ballsDrained:0,bestChain:0,bestCombo:0,maxLevel:1,duration:0,armoredBroken:0}}start(e=1){this.reset(this.rng._s),this.level=Math.max(1,Math.floor(e)||1),this.stats.maxLevel=this.level,this.running=!0;const a=E.minStack(this.level);for(let t=0;t<a;t++)this._spawnBar(!0);p.emit(v.GAME_START,{})}setPointerX(e){(this._lastPointerX===null||Math.abs(e-this._lastPointerX)>.004)&&(this._pointerIdle=0),this._lastPointerX=e,this._pointerX=e}clearPointer(){this._pointerX=null}get topBar(){const e=this._topBar;return(e===null?this.activeBars.length>0:!e.alive||e.state===S.DYING||this.activeBars.length!==this._topCount)&&this._recomputeTopBar(),this._topBar}_recomputeTopBar(){let e=null;for(let a=0;a<this.activeBars.length;a++){const t=this.activeBars[a];t.state!==S.DYING&&(!e||t.slot>e.slot)&&(e=t)}return this._topBar=e,this._topCount=this.activeBars.length,e}update(e){this.running&&(this.time+=e,this.stats.duration=this.time,this._pointerIdle+=e,this._refreshLists(),this._updateControl(e),this._updateSpawns(e),this._stepPhysics(e),this._updateEntities(e),this._updateCombo(e),this._checkProgress(),this._checkDanger(e))}_refreshLists(){const e=this.activeBars;e.length=0;let a=!0;for(let t=0;t<this.bars.items.length;t++){const o=this.bars.items[t];o.alive&&(e.length&&o.slot<e[e.length-1].slot&&(a=!1),e.push(o))}a||e.sort(Ze),this.activeBalls=this.balls.refreshActive(),this._recomputeTopBar()}_updateControl(e){const a=this.topBar;if(a){for(let t=0;t<this.activeBars.length;t++){const o=this.activeBars[t];o===a?o.state!==S.ACTIVE&&o.state!==S.DYING&&(o.state=S.ACTIVE,o.promote=1,o.promotionLock=.1,o.blockSpec.opensOnTop&&o.paneHits>0&&(o.paneHits=0,o.paneDamage=1,o.paneFlash=1,p.emit(v.BAR_UNBLOCKED,{bar:o,ball:null,cause:"cima",x:o.holeX,y:o.y}))):o.state===S.ACTIVE&&(o.state=S.IDLE)}this._pointerX!==null&&a.state===S.ACTIVE&&a.promotionLock<=0&&(a.holeTargetX=a.clampHole(this._pointerX))}}_updateSpawns(e){if(this.barTimer-=e,this.barTimer<=0&&(this.barTimer+=E.barInterval(this.level),this._spawnBar(!1)),this.refillTimer-=e,this.refillTimer<=0&&this.activeBars.length<E.minStack(this.level)&&(this.refillTimer=.42,this._spawnBar(!1)),this.ballTimer-=e,this.ballTimer<=0){this.ballTimer+=E.ballInterval(this.level);let t=E.maxBalls(this.level)-this.activeBalls.length;if(t>0){const o=this._spawnBall(t);t-=o,o===1&&t>0&&this.rng.chance(E.burstChance(this.level))&&this._spawnBall(t)}}}_spawnBar(e){const a=this._pickBlock();for(let h=0;h<this.activeBars.length;h++)this.activeBars[h].pushUp();this.activeBars.length&&p.emit(v.BAR_PUSHED,{count:this.activeBars.length});const t=E.holeHalfWidth(this.level),o=-_.halfWidth+_.wallInset+t,s=_.halfWidth-_.wallInset-t;let i=this.rng.range(o,s);const n=s-o;Math.abs(i-this.lastHoleX)<n*.22&&(i=i+Math.sign(i-this.lastHoleX||this.rng.sign())*n*.3,i=Math.max(o,Math.min(s,i))),this.lastHoleX=i;const l=E.colorCount(this.level),c=this.rng.int(0,l-1),d=this.bars.acquire();d.spawn(0,i,t,c,this.level,this.rng,a),e&&(d.y=d.targetY,d.state=S.IDLE,d.birth=1),this.activeBars.push(d),this.activeBars.sort(Ze),this._recomputeTopBar(),p.emit(v.BAR_SPAWNED,{bar:d})}_pickBlock(){if(this.level<5||this.activeBars.length===0)return C.NINGUNO;let e=0,a=0;for(let l=0;l<this.activeBars.length;l++){const c=this.activeBars[l];c.paneHits>0&&e++,c.blockType===C.COMPUERTA&&a++}if(e>=E.maxBlockedBars(this.level))return C.NINGUNO;const t=E.blockedChance(this.level)*(1-.7*this.dangerStack);if(!this.rng.chance(t))return C.NINGUNO;const o=E.debutBlock(this.level);if(o&&this._debutBlockLevel!==this.level)return this._debutBlockLevel=this.level,p.emit(v.BLOCK_DEBUT,{blockType:o,level:this.level}),o;const s={...E.blockWeights(this.level)};a>=E.maxCompuertas()&&(s.compuerta=0);let i=0;for(const l in s)i+=s[l];if(i<=0)return C.NINGUNO;let n=this.rng.next()*i;for(const l in s)if(n-=s[l],n<0)return C[l.toUpperCase()];return C.NINGUNO}_spawnBall(e=99){const a=Y.radius+.35;let t=this._pickKind(),o=ne[t]||ne[0];const s=o.twin||1;s>1&&e<s&&(t=y.NORMAL,o=ne[y.NORMAL]);const i=this._pickColor(),n=this._xDeNacimiento(a),l=-this.rng.tuple(Y.spawnSpeed),c=o.spawnDriftScale??1,d=this.rng.tuple(Y.spawnDrift)*c,h=o.twin||1,g=o.twinGap||0;let u=0;for(let f=0;f<h;f++){const m=h>1?(f-(h-1)*.5)*g:0,b=Math.max(-_.halfWidth+a,Math.min(_.halfWidth-a,n+m)),x=this.balls.acquire();x.spawn(b,_.ballSpawnY,d,l,i,t),u++,p.emit(v.BALL_SPAWNED,{ball:x})}return u}_xDeNacimiento(e){const a=-_.halfWidth+e,t=_.halfWidth-e,o=this.topBar;if(!o||!this.rng.chance(E.avoidHoleChance(this.level)))return this.rng.range(a,t);const s=o.holeHalfWidth+Y.radius,i=Math.max(a,o.holeX-s),n=Math.min(t,o.holeX+s),l=Math.max(0,i-a),c=Math.max(0,t-n),d=l+c;if(d<(t-a)*.25)return this.rng.range(a,t);const h=this.rng.next()*d;return h<l?a+h:n+(h-l)}_pickColor(){const e=E.colorCount(this.level),a=this.activeBars;if(a.length&&this.rng.chance(E.blockColorBias(this.level)))for(let t=a.length-1;t>=0;t--){const o=a[t];if(o.blockType===C.COLOR&&o.paneHits>0)return o.colorIndex%e}if(a.length&&this.rng.chance(E.matchBias(this.level))){const t=Math.min(3,a.length);return a[a.length-1-this.rng.int(0,t-1)].colorIndex%e}return a.length&&this.rng.chance(.55)?a[this.rng.int(0,a.length-1)].colorIndex%e:this.rng.int(0,e-1)}_pickKind(){const e={...E.kindChances(this.level)};let a=0;for(let n=0;n<this.activeBars.length;n++)this.activeBars[n].paneHits>0&&a++;a===0&&(e.llave=0);const t=E.debutKind(this.level);if(t>=0&&this._debutKindLevel!==this.level&&!(t===y.LLAVE&&a===0))return this._debutKindLevel=this.level,p.emit(v.KIND_DEBUT,{kind:t,level:this.level}),t;let o=0;for(const n in e)o+=e[n];const s=E.specialCap(this.level);if(o>s&&o>0){const n=s/o;for(const l in e)e[l]*=n}let i=this.rng.next();return(i-=e.comodin)<0?y.COMODIN:(i-=e.pesada)<0?y.PESADA:(i-=e.globo)<0?y.GLOBO:(i-=e.piedra)<0?y.PIEDRA:(i-=e.racimo)<0?y.RACIMO:(i-=e.llave)<0?y.LLAVE:(i-=e.rodante)<0?y.RODANTE:(i-=e.gemela)<0?y.GEMELA:y.NORMAL}_splitBall(e){const a=e.spec.split;if(!a)return;let t=0;for(let o=0;o<a&&!(this.activeBalls.length+t>=E.maxBalls(this.level));o++){t++;const s=this.balls.acquire(),i=o/a*Math.PI*2+this.rng.range(0,1);s.spawn(e.x+Math.cos(i)*.28,e.y-.15,Math.cos(i)*2.4,-2+Math.sin(i)*1.2,e.colorIndex,y.NORMAL),s.r*=.72,s.birth=.4,p.emit(v.BALL_SPAWNED,{ball:s})}}_stepPhysics(e){const a=O.fixedDt;this._accumulator+=e;let t=0;for(;this._accumulator>=a&&t<O.maxSubSteps;)this._substep(a),this._accumulator-=a,t++;t===O.maxSubSteps&&(this._accumulator=0)}_substep(e){const a=this.activeBalls;if(!(a.length===0&&this.activeBars.length===0)){for(let t=0;t<this.activeBars.length;t++){const o=this.activeBars[t];o._prevBottom=o.bottom,o._prevY=o.y}for(let t=0;t<this.activeBars.length;t++){const o=this.activeBars[t];if(o.update(e,this.level),o._justUnblocked){const s=o._justUnblocked;o._justUnblocked=null,p.emit(v.BAR_UNBLOCKED,{bar:o,ball:null,cause:s,x:o.holeX,y:o.y})}o._justResealed&&(o._justResealed=!1,p.emit(v.BAR_RESEALED,{bar:o,x:o.holeX,y:o.y}))}this._buildColliders(e),this._applyHoleAssist(e),$a(a,e);for(let t=0;t<O.solverIterations;t++){const o=t===0?this._onImpact:null;Za(a,this.colliders,o),et(a,this.grid,o),Ja(a,o)}ot(a,e),this._detectGraze(),this._holdMembranes(),this._detectPassThrough(),this._detectDrain()}}_detectGraze(){for(let e=0;e<this.activeBars.length;e++){const a=this.activeBars[e];if(!a.alive||a.paneHits<=0||a.state===S.DYING)continue;const t=a.blockSpec;if(!t.graze)continue;const o=a.top;for(let s=0;s<this.activeBalls.length;s++){const i=this.activeBalls[s];if(!i.alive||i.draining||i.y-i.r>o+t.grazeBand||i.y+i.r<o||Math.abs(i.x-a.holeX)>a.holeHalfWidth+t.grazeReach||i.asleep||Math.hypot(i.vx,i.vy)<t.grazeSpeed)continue;if(!(i.spec.opensAnyBlock||i.matches(a))){a.paneReject=Math.max(a.paneReject,.6);continue}a.paneHits=0,a.paneDamage=1,a.paneFlash=1,p.emit(v.BAR_UNBLOCKED,{bar:a,ball:i,cause:"roce",x:i.x,y:o}),this._addScore(F.blockOpenedColor,"block",i.x,o);break}}}_holdMembranes(){for(let e=0;e<this.activeBars.length;e++){const a=this.activeBars[e];if(!(a.blockSpec.regen<=0||a.paneRegen<=0)){a.paneRegenHold=!1;for(let t=0;t<this.activeBalls.length;t++){const o=this.activeBalls[t];if(!(!o.alive||o.vy>-1)&&!(o.y<a.top||o.y>a.top+2.8)&&!(Math.abs(o.x-a.holeX)>a.holeHalfWidth+o.r)&&o.matches(a)){a.paneRegenHold=!0;break}}}}}_buildColliders(e){const a=this.colliders;a.begin();const t=_.halfWidth+1.2,o=P.height*.5;for(let s=0;s<this.activeBars.length;s++){const i=this.activeBars[s];if(i.state===S.DYING)continue;const n=(i.y-i._prevY)/e,l=i.holeLeft,c=i.holeRight;{const d=(l+t)*.5;if(d>.02){const h=(l-t)*.5;a.acquire().set(h,i.y,d,o,Math.min(P.cornerRadius,d,o),i,"bar",0,n)}}{const d=(t-c)*.5;if(d>.02){const h=(c+t)*.5;a.acquire().set(h,i.y,d,o,Math.min(P.cornerRadius,d,o),i,"bar",0,n)}}i.paneHits>0&&a.acquire().set(i.holeX,i.y,i.holeHalfWidth,o*.86,.09,i,"pane",0,n)}a.finish()}_applyHoleAssist(e){const a=O.holeAssist;if(this._pointerIdle>=O.holeAssistIdle)return;const t=this.topBar;if(!t||!t.isOpen)return;const o=O.holeAssistRange,s=this.activeBalls;for(let i=0;i<s.length;i++){const n=s[i];if(!n.alive||n.asleep||n.chain>0||n.vy>-.5)continue;const l=n.y-t.top;if(l<0||l>o*1.6)continue;const c=t.holeX-n.x,d=t.holeHalfWidth+n.r*1.25;if(Math.abs(c)>d)continue;const h=1-Math.min(1,l/(o*1.6)),g=Math.abs(c)/d;n.vx+=Math.sign(c)*a*g*h*e}}_detectPassThrough(){const e=this._scanBars;e.length=0;for(let t=0;t<this.activeBars.length;t++)e.push(this.activeBars[t]);const a=this._scanBalls;a.length=0;for(let t=0;t<this.activeBalls.length;t++)a.push(this.activeBalls[t]);for(let t=0;t<e.length;t++){const o=e[t];if(!o.alive||o.state===S.DYING||!o.isOpen)continue;const s=o.bottom,i=o._prevBottom,n=o.y-o._prevY;for(let l=0;l<a.length;l++){const c=a[l];if(!c.alive||c.draining||c.lastBarId===o.id)continue;const d=c.py-i,h=c.y-s;if(!(d<0||h>=0||c.y-c.py-n>=-1e-4)&&!(Math.abs(c.x-o.holeX)>o.holeHalfWidth)){if(c.lastBarId=o.id,c.chainTimer=.75,!c.matches(o)){p.emit(v.BALL_PASSED_HOLE,{ball:c,bar:o});continue}this._clearBar(o,c);break}}}}_clearBar(e,a){a.lastBarId=e.id,a.chain+=1,a.chainTimer=.75,a.chain>this.stats.bestChain&&(this.stats.bestChain=a.chain),e.kill(Math.sign(a.x-e.holeX)||1),e.alive=!1,this.barsCleared+=1,this.barsClearedThisLevel+=1,this.stats.barsCleared=this.barsCleared,this.comboTimer=F.comboWindow,this.combo=Math.min(F.comboMax,this.combo+1),this.combo>this.stats.bestCombo&&(this.stats.bestCombo=this.combo);const t=Math.min(a.chain-1,F.chainCap)*F.chainStep,o=F.barCleared+t,s=Math.round(o*this.combo*(a.spec.score||1));this._addScore(s,"bar",e.holeX,e.y),p.emit(v.BAR_CLEARED,{bar:e,ball:a,chain:a.chain,combo:this.combo,x:e.holeX,y:e.y}),this.combo>1&&p.emit(v.COMBO,{value:this.combo,x:e.holeX,y:e.y}),this._splitBall(a);for(let i=0;i<this.activeBalls.length;i++){const n=this.activeBalls[i];n.y>e.y-.6&&n.y<e.y+3.2&&n.wake()}this._repackStack()}_repackStack(){this._refreshLists();for(let e=0;e<this.activeBars.length;e++)this.activeBars[e].setSlot(e)}_detectDrain(){const e=this.activeBalls;for(let a=0;a<e.length;a++){const t=e[a];if(!(!t.alive||t.draining)&&t.y-t.r<_.drainY){t.draining=!0,t.alive=!1,this.ballsDrained+=1,this.stats.ballsDrained=this.ballsDrained;const o=t.golden?F.goldenMultiplier:1,s=Math.round(F.ballDrained*o*Math.max(1,this.combo*.5));this._addScore(s,"drain",t.x,_.drainY+.3),p.emit(v.BALL_DRAINED,{ball:t,x:t.x,y:_.drainY+.3})}}}_addScore(e,a,t,o){this.score+=e,p.emit(v.SCORE,{total:this.score,delta:e,reason:a,x:t,y:o})}_updateEntities(e){for(let a=0;a<this.balls.items.length;a++){const t=this.balls.items[a];if((t.alive||t.draining)&&t.updateVisual(e),t.alive){t.spentAge+=e;const o=Y.spentFadeTime,s=Y.spentLifetime*(t.spec.life||1)-o;t.dissolve=t.spentAge<=s?0:Math.min(1,(t.spentAge-s)/o),t.dissolve>=1&&(t.alive=!1,p.emit(v.BALL_DISSOLVED,{ball:t,x:t.x,y:t.y}))}t.alive&&(t.asleep?(t.chain=0,t.lastBarId=-1,t.chainTimer=0):t.chainTimer>0&&(t.chainTimer-=e,t.chainTimer<=0&&(t.chain=0,t.lastBarId=-1)))}}_updateCombo(e){this.comboTimer>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.combo=0))}_checkProgress(){const e=E.barsPerLevel(this.level);if(this.barsClearedThisLevel>=e){const a=this.barsClearedThisLevel-e;this.barsClearedThisLevel=Math.min(a,Math.floor(e*.5));const t=this.level;this.level+=1,this.stats.maxLevel=this.level,this._addScore(F.levelClearBonus+F.levelClearScaling*t,"level",0,0),p.emit(v.LEVEL_UP,{level:this.level,previous:t})}}get levelProgress(){return Math.min(1,this.barsClearedThisLevel/E.barsPerLevel(this.level))}_checkDanger(e){let a=-1/0;for(let l=0;l<this.activeBars.length;l++){const c=this.activeBars[l].top;c>a&&(a=c)}const t=a===-1/0?0:Math.max(0,(a-(_.ceilingY-3.2))/3.2);let o=-1/0;for(let l=0;l<this.activeBalls.length;l++){const c=this.activeBalls[l];if(!c.asleep&&Math.abs(c.vy)>2.2)continue;const d=c.y+c.r;d>o&&(o=d)}const s=o===-1/0?0:Math.max(0,(o-(_.overflowY-2.6))/2.6);this.dangerStack=Math.min(1.2,t),this.dangerBalls=Math.min(1.2,s),this.dangerRatio=Math.max(this.dangerStack,this.dangerBalls),this.dangerStack!==this._lastDangerStack&&(this._lastDangerStack=this.dangerStack,p.emit(v.DANGER_STACK,{ratio:this.dangerStack})),this.dangerBalls!==this._lastDangerBalls&&(this._lastDangerBalls=this.dangerBalls,p.emit(v.DANGER_BALLS,{ratio:this.dangerBalls}));const i=this.dangerRatio>.55;if(i!==this.dangerActive&&(this.dangerActive=i,p.emit(v.DANGER,{active:i,ratio:this.dangerRatio})),a>_.ceilingY){this._triggerGameOver("bars");return}let n=!1;for(let l=0;l<this.activeBalls.length;l++){const c=this.activeBalls[l];if(c.y+c.r>_.overflowY&&(c.asleep||Math.abs(c.vy)<1.2)){n=!0;break}}if(n){if(this.overflowTimer+=e,this.overflowTimer>1.15){const l=a>_.ceilingY-1.6;this._triggerGameOver(l?"bars":"balls")}}else this.overflowTimer=Math.max(0,this.overflowTimer-e*1.5)}_triggerGameOver(e){this.gameOver||(this.gameOver=!0,this.gameOverReason=e,this.running=!1,this.stats.bestChain=Math.max(this.stats.bestChain,this.bestChain),p.emit(v.GAME_OVER,{reason:e,score:this.score,level:this.level,stats:{...this.stats}}))}revivir(){if(!this.gameOver)return!1;this._refreshLists();const e=this.activeBars.slice().sort((s,i)=>i.slot-s.slot);let a=0;for(let s=0;s<e.length&&s<3;s++){const i=e[s];i.kill(s%2===0?1:-1),i.alive=!1,a+=1}const t=_.overflowY-2.4;let o=0;for(let s=0;s<this.activeBalls.length;s++){const i=this.activeBalls[s];!i.alive||i.draining||i.y+i.r<t||(i.draining=!0,i.alive=!1,o+=1)}return this._repackStack(),this.gameOver=!1,this.gameOverReason=null,this.running=!0,this.overflowTimer=0,this.combo=0,this.comboTimer=0,this.dangerStack=0,this.dangerBalls=0,this.dangerRatio=0,this.dangerActive=!1,this._lastDangerStack=-1,this._lastDangerBalls=-1,p.emit(v.DANGER,{active:!1,ratio:0}),p.emit(v.REVIVED,{barras:a,bolas:o}),!0}}const it=`
// Rectángulo redondeado centrado en el origen. h = semiejes (incluyen r).
float sdRoundBox(vec2 p, vec2 h, float r) {
  vec2 q = abs(p) - h + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

float sdCircle(vec2 p, float r) { return length(p) - r; }

// Unión suave (mezcla polinómica), para fundir formas sin costuras.
float opSmoothUnion(float d1, float d2, float k) {
  float h = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
  return mix(d2, d1, h) - k * h * (1.0 - h);
}

// Antialiasing de un SDF con anchura de píxel explícita (uniform uAA =
// unidades de mundo por píxel). Evitamos fwidth() a propósito: no está
// garantizado en shaders GLSL ES 1.00 y algunos drivers móviles lo
// implementan de forma inconsistente en los bordes de los triángulos.
float sdMask(float d, float aa) {
  return 1.0 - smoothstep(-aa, aa, d);
}

// Máscara con anchura de borde explícita (para halos y brillos suaves).
float sdBand(float d, float from, float to) {
  return 1.0 - smoothstep(from, to, d);
}
`,Aa=`
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

// Ruido de valor con interpolación quíntica.
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash12(i + vec2(0.0, 0.0)), hash12(i + vec2(1.0, 0.0)), u.x),
             mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p, int octaves) {
  float a = 0.5;
  float sum = 0.0;
  for (int i = 0; i < 6; i++) {
    if (i >= octaves) break;
    sum += a * vnoise(p);
    p *= 2.02;
    a *= 0.5;
  }
  return sum;
}
`,wa=`
vec3 hue2rgb(float h) {
  return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
}

// Sube saturación conservando la luminancia percibida.
vec3 saturate3(vec3 c, float amount) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return mix(vec3(l), c, amount);
}

// Tonemap filmico ACES (aproximacion de Krzysztof Narkowicz).
//
// IMPORTANTE: devuelve valores LINEALES. Three.js aplica despues la
// conversion lineal->sRGB al escribir en el canvas, asi que este operador
// NO debe llevar gamma incorporada. La curva de Hejl/Burgess-Dawson, que
// es la otra candidata habitual, SI la lleva: usarla aqui produciria una
// doble correccion gamma y una imagen lavada y lechosa.
vec3 tonemapCandy(vec3 x) {
  x = max(vec3(0.0), x);
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

// Codificacion sRGB (curva de transferencia real, no un pow(1/2.2) burdo).
// La aplicamos NOSOTROS en la composicion final porque Three.js solo
// inserta su chunk de espacio de color en shaders que lo incluyen
// explicitamente, y los ShaderMaterial propios escriben en crudo.
vec3 linearToSRGB(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92,
             1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055,
             step(vec3(0.0031308), c));
}

// Dithering previo a la cuantización a 8 bits. Elimina el "banding" en
// degradados amplios, que es lo que más delata a un juego barato en
// pantallas OLED. Amplitud de 1 LSB: invisible, pero rompe las bandas.
// Sin indexación dinámica de matrices (no fiable en GLSL ES 1.00).
float ditherLsb(vec2 pos) {
  return (hash12(pos) - 0.5) / 255.0;
}
`,Ea=`
float easeOutCubic(float t)  { float u = 1.0 - t; return 1.0 - u * u * u; }
float easeOutQuint(float t)  { float u = 1.0 - t; return 1.0 - u * u * u * u * u; }
float easeInQuad(float t)    { return t * t; }
float easeOutBack(float t) {
  float c1 = 1.70158, c3 = c1 + 1.0, u = t - 1.0;
  return 1.0 + c3 * u * u * u + c1 * u * u;
}
float pulse(float t, float w) { return exp(-t * t / (w * w)); }
`,Ee=it+Aa+wa+Ea,rt=`
precision highp float;
attribute vec3 aQuad;
uniform vec2 uView;      // semiancho / semialto visibles, en unidades de mundo
uniform float uCenterY;  // Y del centro de la camara, en mundo
varying vec2 vWorld;
void main() {
  // El quad debe cubrir EXACTAMENTE lo que ve la camara. Como la camara se
  // ancla al suelo del terreno en pantallas altas, su centro no es el
  // origen del mundo: sin sumar uCenterY quedaba una banda sin pintar en
  // la parte superior. vWorld sigue siendo coordenada de MUNDO real, que
  // es lo que necesitan el raíl, la bandeja y la linea de techo.
  // Sobredimensionado del 22%: la sacudida de camara incluye una pequena
  // ROTACION, y un quad que cubra exactamente la vista deja las esquinas
  // sin pintar en cuanto gira un grado. vWorld sigue siendo coordenada de
  // mundo real, asi que los efectos anclados al mundo (rail, bandeja,
  // linea de techo) no se mueven; simplemente se extienden un poco mas.
  vWorld = aQuad.xy * uView * 2.44 + vec2(0.0, uCenterY);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorld, 0.0, 1.0);
}
`,nt=`
precision highp float;

${Ee}

varying vec2 vWorld;

uniform float uTime;
uniform vec2  uView;
// Y del centro de la camara, la misma que usa el vertex shader. El marco de
// peligro se mide respecto a ella: la camara NO esta en el origen (se ancla
// al suelo del terreno), asi que normalizar por p.y a secas desplazaba el
// marco media pantalla en los moviles altos.
uniform float uCenterY;
uniform float uHalfW;
uniform float uDrainY;
uniform float uCeilY;
uniform vec3  uTop;
uniform vec3  uMid;
uniform vec3  uBot;
uniform vec3  uAccent;
uniform float uDanger;      // 0..1 (maximo de los dos)
uniform float uDangerStack; // la pila se acerca al techo
uniform float uDangerBalls; // demasiadas bolas acumuladas
uniform float uDrainPulse;  // decae tras recoger una bola
uniform float uLevelFlash;  // destello al subir de nivel
uniform float uMenu;        // 1 mientras la partida automatica corre tras el menu
uniform float uAA;

// Orbe de bokeh suave con caída cuadrática.
float orb(vec2 p, vec2 c, float r) {
  float d = length(p - c) / r;
  float f = max(0.0, 1.0 - d * d);
  return f * f;
}

void main() {
  vec2 p = vWorld;
  // Coordenada vertical normalizada sobre la altura del MUNDO (no de la
  // vista): así el degradado es idéntico en cualquier relación de aspecto.
  float ny = clamp((p.y + 8.0) / 16.0, 0.0, 1.0);

  // -------------------------------------------------------------------
  // DEGRADADO DE AMBIENTE
  // Tres paradas con interpolación suave: cielo, medio y suelo.
  // -------------------------------------------------------------------
  vec3 col = mix(uBot, uMid, smoothstep(0.0, 0.58, ny));
  col = mix(col, uTop, smoothstep(0.52, 1.0, ny));

  // Aureola cálida alta: sugiere una fuente de luz fuera de cuadro,
  // coherente con la dirección de luz de bolas y barras.
  //
  // MUY contenida. El color base del fondo es casi negro (croma <12%), así
  // que un aporte de acento que parezca pequeño en abstracto puede ser
  // varias veces el color de fondo y devolver la escena al neón: con 0.16
  // el degradado morado oscuro se convertía en granate saturado.
  float halo = exp(-length((p - vec2(-2.2, 8.5)) * vec2(0.30, 0.22)));
  col += uAccent * halo * 0.045;

  // -------------------------------------------------------------------
  // BOKEH A LA DERIVA
  // -------------------------------------------------------------------
  float b = 0.0;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float sp = 0.055 + hash11(fi * 3.7) * 0.075;
    float ph = hash11(fi * 7.3) * 6.283;
    // Ascenso lento con deriva lateral senoidal: movimiento orgánico.
    float y = mod(-9.0 + fi * 3.1 + uTime * sp * 4.0, 22.0) - 11.0;
    float x = sin(uTime * sp * 1.7 + ph) * 5.4 + (hash11(fi * 1.9) - 0.5) * 6.0;
    float r = 1.5 + hash11(fi * 5.1) * 2.6;
    b += orb(p, vec2(x, y), r) * (0.35 + hash11(fi * 2.3) * 0.65);
  }
  col += uAccent * b * 0.030;

  // -------------------------------------------------------------------
  // PARALLAX DE FONDO
  // El tercio superior era degradado vacio en todas las capturas. Unas
  // siluetas muy desenfocadas que se desplazan mas despacio que el juego
  // dan profundidad sin competir con nada: van a croma bajisimo y solo
  // existen por encima de la linea de techo.
  // -------------------------------------------------------------------
  {
    float depth = smoothstep(2.0, 9.0, p.y);
    if (depth > 0.01) {
      vec2 pp = p * vec2(0.42, 0.30) + vec2(uTime * 0.055, uTime * 0.020);
      float blobs = fbm(pp, 2);
      float shape = smoothstep(0.52, 0.78, blobs);
      col += uAccent * shape * depth * 0.030;
      col = mix(col, col * 1.10, shape * depth * 0.35);
    }
  }

  // -------------------------------------------------------------------
  // HACES DE LUZ VERTICALES
  // Muy sutiles: sólo aportan textura y evitan que el fondo sea "plano".
  // -------------------------------------------------------------------
  float shafts = fbm(vec2(p.x * 0.34 + uTime * 0.035, p.y * 0.055), 3);
  col += uAccent * pow(shafts, 2.4) * 0.022 * smoothstep(-8.0, 6.0, p.y);

  // (Sin grano aquí: el composite ya aplica grano en espacio de PÍXEL y el
  // dither tras la codificación sRGB. Este grano estaba en coordenadas de
  // MUNDO, así que su tamaño dependía del zoom y se sumaba al otro: el
  // resultado era una capa de suciedad sobre colores planos.)

  // -------------------------------------------------------------------
  // MARCO EXTERIOR (pantallas más anchas que 9:16)
  // Oscurecemos fuera de los raíles para que la columna de juego lea sola.
  // -------------------------------------------------------------------
  float outside = smoothstep(uHalfW - 0.02, uHalfW + 0.35, abs(p.x));
  col = mix(col, col * 0.34, outside * 0.92);

  // -------------------------------------------------------------------
  // RAÍLES LATERALES
  // -------------------------------------------------------------------
  // Guarda de región: el resplandor cae como exp(-5d), o sea 3e-4 a 1,6
  // unidades del raíl — por debajo de un LSB de 8 bits. Lo que hay más
  // adentro de la columna de juego no puede recibir nada del raíl.
  float dRail = abs(abs(p.x) - uHalfW);
  if (dRail < 1.6) {
    // Resplandor interior: la luz que "derrama" el raíl hacia el terreno
    float railGlow = exp(-dRail * 5.0) * (1.0 - outside * 0.5);
    col += uAccent * railGlow * 0.14;
    // Filo brillante del raíl
    float railEdge = sdBand(dRail - 0.035, 0.0, 0.05);
    col += mix(uAccent, vec3(1.0), 0.55) * railEdge * 0.55;
  }

  // -------------------------------------------------------------------
  // BANDEJA DE RECOGIDA (abajo)
  //
  // Es el objetivo del jugador, asi que tiene que leerse al instante,
  // pero NO puede competir en brillo con las barras: es escenografia, no
  // accion. La resolvemos como un hueco RECESADO y oscuro con un labio
  // luminoso, no como una franja clara. Un rectangulo claro ahi abajo
  // ensuciaba el tercio inferior de la pantalla y aplanaba la escena.
  // -------------------------------------------------------------------
  // GUARDA DE REGIÓN. Todo lo que sigue vive a menos de ~2,5 unidades del
  // labio de la bandeja, pero el bloque no estaba acotado: se ejecutaba
  // entero —tres sdBand, dos sin, varios smoothstep— en CADA píxel de la
  // pantalla, incluida la mitad superior, donde no pinta absolutamente
  // nada. La condición es una banda horizontal, así que los grupos de
  // hilos son coherentes y la rama sale gratis.
  float dDrain = p.y - uDrainY;
  if (dDrain < 3.0) {
    vec3 drainCol = mix(uAccent, vec3(0.55, 1.0, 0.85), 0.5);

    if (dDrain < 0.0) {
      // Interior del receptaculo: se oscurece hacia abajo, como una boca.
      float depth = clamp(-dDrain / 1.5, 0.0, 1.0);
      col *= mix(1.0, 0.28, depth);
      // Resplandor interno que sube desde el fondo
      col += drainCol * (1.0 - depth) * 0.10 * (1.0 - outside);
      // Chevrones descendentes: indican direccion de entrada
      float chev = smoothstep(0.62, 0.98,
        sin(abs(p.x) * 2.2 + p.y * 3.0 + uTime * 2.4) * 0.5 + 0.5);
      col += drainCol * chev * 0.045 * (1.0 - depth) * (1.0 - outside);
    } else if (dDrain < 0.55) {
      // Sombra de contacto justo encima del labio: da profundidad al hueco.
      col *= mix(0.62, 1.0, smoothstep(0.0, 0.55, dDrain));
    }

    // Labio de la bandeja como PIEZA con material, no como una linea de 1px:
    // bisel claro arriba, nucleo luminoso y sombra debajo. Las dos rayas
    // finas de antes leian como un borde CSS mal puesto, no como diseno.
    float lip = sdBand(abs(dDrain) - 0.02, 0.0, 0.03);
    float lipTop = sdBand(abs(dDrain - 0.055) - 0.012, 0.0, 0.022);
    float lipBot = sdBand(abs(dDrain + 0.06) - 0.012, 0.0, 0.026);
    col += drainCol * lip * (0.75 + uDrainPulse * 2.2) * (1.0 - outside);
    col += mix(drainCol, vec3(1.0), 0.55) * lipTop * 0.45 * (1.0 - outside);
    col *= 1.0 - lipBot * 0.35 * (1.0 - outside);

    // Fogonazo al recoger una bola: una onda que baja por el receptaculo.
    if (uDrainPulse > 0.001) {
      float g = exp(-abs(dDrain) * 2.6);
      col += drainCol * uDrainPulse * g * 0.55 * (1.0 - outside);
    }

  }

  // AVISO DE EXCESO DE BOLAS, aqui abajo a proposito. Las dos derrotas
  // piden acciones opuestas: con la pila alta hay que romper barras, con
  // exceso de bolas hay que barrer para drenarlas. Poniendo esta senal en
  // la bandeja, el jugador mira justo al sitio al que tiene que llevar
  // las bolas. Antes ambas causas compartian un unico tinte rojo global y
  // era imposible saber cual de las dos te estaba matando.
  //
  // FUERA de la guarda de región de la bandeja: su caída es exponencial y
  // sigue valiendo un 19% a tres unidades del labio, así que recortarlo con
  // la bandeja habría dejado una costura horizontal visible en el momento
  // de máxima tensión. Su propia condición (un uniform) ya lo hace gratis
  // cuando no hay peligro.
  //
  // La caida es 1,15 y no 0,55: con 0,55 el tinte valia todavia un 33 % a
  // dos unidades del labio, o sea justo por detras de las dos barras mas
  // bajas, y las tenia el 13 % teñidas de rojo permanentemente mientras
  // durase el aviso. Ahora muere dentro de la bandeja, que es donde
  // significa algo.
  if (uDangerBalls > 0.01) {
    float pulseB = 0.5 + 0.5 * sin(uTime * (4.0 + uDangerBalls * 5.0));
    float near = exp(-max(0.0, dDrain) * 1.15);
    col = mix(col, vec3(1.0, 0.30, 0.22),
              near * uDangerBalls * (0.13 + pulseB * 0.17) * (1.0 - outside));
  }

  // -------------------------------------------------------------------
  // LÍNEA DE TECHO
  // Sólo aparece cuando hay peligro real: no debe distraer si todo va bien.
  // -------------------------------------------------------------------
  // Es la unica advertencia de muerte por pila, y era el elemento de MENOR
  // contraste de la pantalla: una raya discontinua lavanda que solo se veia
  // cuando ya habias perdido. Ahora engorda, se vuelve roja y late al ritmo
  // del riesgo, y ademas aparece una banda de zona muerta por encima.
  // Guarda de región: la línea mide como mucho 0,075 de grosor más 0,045
  // de desvanecido, así que fuera de 0,13 el aporte es EXACTAMENTE cero.
  // Sin la guarda, cada píxel de la pantalla pagaba un fract, un sin, un
  // sdBand y dos mix para sumar cero.
  // EN EL MENU NO SE DIBUJA. Ahi no hay partida del jugador ni derrota
  // posible, asi que una raya discontinua cruzando por debajo del subtitulo
  // no informa de nada: parece un artefacto de render. La linea solo tiene
  // sentido cuando existe la amenaza que anuncia.
  float dCeil = abs(p.y - uCeilY);
  if (dCeil < 0.13 && uMenu < 0.5) {
    float thick = 0.020 + uDangerStack * 0.055;
    float ceilLine = sdBand(dCeil - thick, 0.0, 0.045);
    float dash = step(0.45, fract(p.x * 1.5 - uTime * 0.6));
    float beat = 0.5 + 0.5 * sin(uTime * (3.0 + uDangerStack * 6.0));
    vec3 warn = mix(vec3(0.85, 0.55, 0.65), vec3(1.0, 0.22, 0.32), uDangerStack);
    col += warn * ceilLine * mix(dash, 1.0, uDangerStack)
         * (0.16 + uDangerStack * (1.3 + beat * 0.9)) * (1.0 - outside);
  }

  // Banda de zona muerta por encima de la linea. Mas corta y mas suave: es
  // el sitio por el que asoma la barra superior cuando la pila esta al
  // borde, y ahi el jugador todavia tiene que leer su color.
  if (uDangerStack > 0.01 && p.y > uCeilY && uMenu < 0.5) {
    float band = 1.0 - smoothstep(0.0, 1.5, p.y - uCeilY);
    col = mix(col, vec3(0.55, 0.05, 0.12), band * uDangerStack * 0.18 * (1.0 - outside));
  }

  // -------------------------------------------------------------------
  // PELIGRO
  // Viñeta roja que late desde los bordes. La frecuencia sube con el
  // riesgo: se percibe como pulso cardiaco.
  // -------------------------------------------------------------------
  //
  // MARCO, no vineta radial. La forma anterior usaba la DISTANCIA al centro
  // normalizada por la vista, y en una pantalla 9:16 eso vale 1,0 en el
  // borde SUPERIOR: medido, teñia de rojo un 37 % la franja de arriba, que
  // es exactamente donde vive la pila cuando el peligro se enciende. El
  // jugador perdia la lectura del color en el unico sitio donde le hacia
  // falta. Con max() en vez de length() y arrancando en 0,74 el tinte queda
  // en el reborde de la pantalla y el campo de juego no lo toca.
  if (uDanger > 0.001) {
    float beat = 0.5 + 0.5 * sin(uTime * (5.0 + uDanger * 5.0));
    float edge = smoothstep(0.74, 1.02,
      max(abs(p.x) / max(uView.x, 0.001), abs(p.y - uCenterY) / max(uView.y, 0.001)));
    col = mix(col, mix(col, vec3(0.85, 0.06, 0.18), 0.50),
              edge * uDanger * (0.24 + beat * 0.34));
  }

  // Destello al subir de nivel. Contenido: a 0.35 con decaimiento 2.6/s el
  // acento del nivel lavaba TODA la pantalla durante metro segundo y medio
  // mientras el jugador seguia jugando y las bolas seguian cayendo. La
  // celebracion no puede costarle informacion al jugador.
  col += uAccent * uLevelFlash * 0.14;

  col += ditherLsb(gl_FragCoord.xy);
  // Acotado como TODAS las demas capas. El dither puede bajar hasta -0,002 y
  // era la unica puerta abierta a un valor negativo dentro de sceneRT, que
  // es justo lo que alimenta la cadena de bloom.
  gl_FragColor = vec4(max(vec3(0.0), col), 1.0);
}
`;class lt{constructor(e){const a=new le(1,1,1,1);a.setAttribute("aQuad",a.attributes.position),this.material=new ce({vertexShader:rt,fragmentShader:nt,depthTest:!1,depthWrite:!1,transparent:!1,uniforms:{uTime:{value:0},uView:{value:[_.halfWidth,_.halfHeight]},uCenterY:{value:0},uHalfW:{value:_.halfWidth},uDrainY:{value:_.drainY},uCeilY:{value:_.ceilingY},uTop:{value:new N},uMid:{value:new N},uBot:{value:new N},uAccent:{value:new N},uDanger:{value:0},uDangerStack:{value:0},uDangerBalls:{value:0},uDrainPulse:{value:0},uLevelFlash:{value:0},uMenu:{value:0},uAA:{value:.004}}}),this.mesh=new he(a,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,this.mesh.position.z=-5,e.add(this.mesh),this.geometry=a,this._from=this._palette(0),this._to=this._palette(0),this._blend=1,this._apply(),this.drainPulse=0,this.levelFlash=0,this.danger=0,this._dangerTarget=0,this.dangerStack=0,this.dangerBalls=0,this._stackTarget=0,this._ballsTarget=0}_palette(e){const a=H.backgrounds[e%H.backgrounds.length];return{top:new N().setHex(a.top),mid:new N().setHex(a.mid),bot:new N().setHex(a.bot),accent:new N().setHex(a.accent)}}_apply(){const e=this.material.uniforms,a=this._blend;e.uTop.value.copy(this._from.top).lerp(this._to.top,a),e.uMid.value.copy(this._from.mid).lerp(this._to.mid,a),e.uBot.value.copy(this._from.bot).lerp(this._to.bot,a),e.uAccent.value.copy(this._from.accent).lerp(this._to.accent,a)}setLevel(e){const a=(e-1)%H.backgrounds.length,t=this._palette(a);if(t.top.getHex()===this._to.top.getHex()&&this._blend>=1)return;const o=this.material.uniforms;this._from={top:o.uTop.value.clone(),mid:o.uMid.value.clone(),bot:o.uBot.value.clone(),accent:o.uAccent.value.clone()},this._to=t,this._blend=0,this.levelFlash=1}pulseDrain(e=1){this.drainPulse=Math.min(1.4,this.drainPulse+e)}setDanger(e){this._dangerTarget=Math.min(1,Math.max(0,e))}setMenu(e){this.material.uniforms.uMenu.value=e?1:0}setDangerParts(e,a){this._stackTarget=Math.min(1,Math.max(0,e)),this._ballsTarget=Math.min(1,Math.max(0,a))}setView(e,a,t=0){this.material.uniforms.uView.value[0]=e,this.material.uniforms.uView.value[1]=a,this.material.uniforms.uCenterY.value=t}setAA(e){this.material.uniforms.uAA.value=e}update(e,a){const t=this.material.uniforms;t.uTime.value=a,this._blend<1&&(this._blend=Math.min(1,this._blend+e/1.1),this._apply()),this.drainPulse*=Math.exp(-e*5.5),this.levelFlash*=Math.exp(-e*5);const o=this._dangerTarget>this.danger?4:1.6;this.danger+=(this._dangerTarget-this.danger)*Math.min(1,e*o),t.uDrainPulse.value=this.drainPulse,t.uLevelFlash.value=this.levelFlash,t.uDanger.value=this.danger,this.dangerStack+=(this._stackTarget-this.dangerStack)*Math.min(1,e*3),this.dangerBalls+=(this._ballsTarget-this.dangerBalls)*Math.min(1,e*3),t.uDangerStack.value=this.dangerStack,t.uDangerBalls.value=this.dangerBalls}dispose(){this.geometry.dispose(),this.material.dispose()}}const ct=2.2,ht=1.5,dt=.88,ut=-.44,ea=40,mt=`
precision highp float;

attribute vec3 aQuad;        // -0.5..0.5 (z sin usar)
attribute float iY;          // centro Y de la barra
attribute vec2 iHole;        // (holeX, holeHalfWidth)
attribute vec3 iColCore;
attribute vec3 iColLight;
attribute vec3 iColDark;
attribute vec4 iAnim;        // armorDamage, promote, pushPulse, dieProgress
attribute vec4 iFlags;       // TIPO DE BLOQUEO, birth, seed(+/-=activa), dieDir
attribute vec2 iBlock;       // (blockProgress +cerrado/-abierto, flash +/-rechazo)

uniform float uQuadW;
uniform float uQuadH;
uniform float uLiveH;   // altura del quad de una barra viva (< uQuadH)
uniform float uLiveOff; // desplazamiento del centro de ese quad

varying vec2 vLocal;
varying vec2 vHole;
varying vec3 vColCore;
varying vec3 vColLight;
varying vec3 vColDark;
varying vec4 vAnim;
varying vec4 vFlags;
varying vec2 vBlock;

void main() {
  // Escala de nacimiento: la barra entra con un pequeño "pop" vertical.
  float birth = clamp(iFlags.y, 0.0, 1.0);
  float bs = mix(0.72, 1.0, birth);

  // Al ser empujada hacia arriba se aplasta un poco (squash de impulso).
  float push = iAnim.z;
  float sy = bs * (1.0 - push * 0.16);
  float sx = 1.0 + push * 0.03;

  // Altura del quad SEGÚN EL ESTADO: la barra viva no necesita sitio para
  // el despiece, y ese sitio de más lo paga el rasterizador entero.
  bool dying = iAnim.w > 0.0005;
  float qh = dying ? uQuadH : uLiveH;
  float qo = dying ? 0.0 : uLiveOff;
  float ly = aQuad.y * qh + qo;

  vec2 local = vec2(aQuad.x * uQuadW * sx, ly * sy);
  vLocal = vec2(aQuad.x * uQuadW, ly);

  vHole = iHole;
  vColCore = iColCore;
  vColLight = iColLight;
  vColDark = iColDark;
  vAnim = iAnim;
  vFlags = iFlags;
  vBlock = iBlock;

  gl_Position = projectionMatrix * modelViewMatrix
              * vec4(local.x, local.y + iY, 0.0, 1.0);
}
`,pt=`
precision highp float;

${Ee}

varying vec2 vLocal;
varying vec2 vHole;
varying vec3 vColCore;
varying vec3 vColLight;
varying vec3 vColDark;
varying vec4 vAnim;
varying vec4 vFlags;
// PRESUPUESTO DE VARYINGS: con este son 8 vectores, que es exactamente el
// minimo garantizado por GLSL ES 1.00. No cabe ni uno mas, y por eso el tipo
// de bloqueo viaja en iFlags.x (donde antes habia un booleano de blindaje) y
// el destello y el rechazo comparten componente por el signo.
varying vec2 vBlock;

uniform float uTime;
uniform float uAA;          // unidades de mundo por píxel
uniform float uHalfW;       // semiancho del mundo
uniform float uBarH;        // altura de la barra
uniform float uCorner;      // radio de esquina
uniform float uOuter;       // extensión de los segmentos fuera de pantalla
uniform vec3  uLightDir;    // la MISMA que usan las bolas

// Rota un punto alrededor del origen.
vec2 rot(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}

/**
 * SDF de la barra: unión de los dos segmentos. Durante la destrucción cada
 * segmento se separa, cae y rota de forma independiente.
 * Devuelve también, en el parametro de salida seg, cual de los dos
 * (-1 izquierda, +1 derecha) para poder teñirlos distinto al romperse.
 */
float barSdf(vec2 p, float die, out float seg) {
  float hy = uBarH * 0.5;
  float l = vHole.x - vHole.y;
  float r = vHole.x + vHole.y;

  // --- Segmento izquierdo ---
  float hxL = (l + uOuter) * 0.5;
  float cxL = (l - uOuter) * 0.5;
  // --- Segmento derecho ---
  float hxR = (uOuter - r) * 0.5;
  float cxR = (r + uOuter) * 0.5;

  // Despiece: separación lateral, caída y giro crecientes.
  // Los trozos salen a 10,6 wu/s (antes 2,6: mas LENTOS que sus propios
  // escombros, con lo que la barra no se rompia, se deslizaba entera) y
  // giran hasta 83 grados. Todo termina en 340 ms.
  float e = die * die;
  vec2 offL = vec2(-die * 3.6, -e * 7.5);
  vec2 offR = vec2( die * 3.6, -e * 7.5);
  float rotL = -die * 1.45 * vFlags.w;
  float rotR =  die * 1.45 * vFlags.w;

  float dL = 1e9, dR = 1e9;
  if (hxL > 0.005) {
    vec2 q = rot(p - vec2(cxL, 0.0) - offL, rotL);
    dL = sdRoundBox(q, vec2(hxL, hy), min(uCorner, min(hxL, hy)));
  }
  if (hxR > 0.005) {
    vec2 q = rot(p - vec2(cxR, 0.0) - offR, rotR);
    dR = sdRoundBox(q, vec2(hxR, hy), min(uCorner, min(hxR, hy)));
  }
  seg = dL <= dR ? -1.0 : 1.0;
  return min(dL, dR);
}

void main() {
  vec2 p = vLocal;
  float die = clamp(vAnim.w, 0.0, 1.0);
  // TIPO DE BLOQUEO (0 ninguno .. 7 doble). Antes era un booleano de
  // blindaje: los siete bloqueos nuevos se dibujaban todos igual, o sea
  // siete mecanicas distintas con la misma cara.
  int kb = int(vFlags.x + 0.5);
  float blocked = step(0.5, vFlags.x);
  float damage = vAnim.x;
  float promote = vAnim.y;
  float birth = clamp(vFlags.y, 0.0, 1.0);
  // El signo de la semilla codifica si esta es la barra que controla el
  // jugador. Se empaqueta ahi en vez de en un atributo nuevo porque ya usa
  // 7 varyings y el mínimo garantizado en GLSL ES 1.00 es 8: añadir uno más
  // dejaría el juego sin margen en GPUs móviles antiguas.
  float isActive = step(0.0, vFlags.z);
  float seed = abs(vFlags.z);
  float hy = uBarH * 0.5;

  float seg;
  float d = barSdf(p, die, seg);

  // ---------------------------------------------------------------------
  // SOMBRA PROYECTADA
  // Un SDF de la misma forma desplazado hacia abajo, con caída suave.
  // Da asiento a la barra sobre el fondo: sin esto todo flota.
  // ---------------------------------------------------------------------
  // ---------------------------------------------------------------------
  // PANEL DEL HUECO (cristal de las barras blindadas)
  //
  // Su SDF se calcula AQUÍ, antes que nada, porque los descartes tempranos
  // de abajo necesitan saber si el fragmento cae dentro del panel: el panel
  // vive en el hueco, donde el cuerpo y la sombra valen cero, y descartar
  // sin mirarlo borraría el cristal.
  // ---------------------------------------------------------------------
  float dPane = 1e9;
  float paneHalfH = hy * 0.86;
  if (blocked > 0.5) {
    dPane = sdRoundBox(p - vec2(vHole.x, 0.0),
                       vec2(vHole.y, paneHalfH), 0.09);
  }

  // ---------------------------------------------------------------------
  // DESCARTE TEMPRANO, PASO 1 (antes del SEGUNDO SDF)
  //
  // El quad de una barra es mayor que la barra: necesita sitio para la
  // sombra proyectada y, cuando se rompe, para el despiece. Sin esta
  // compuerta cada fragmento del margen ejecutaba el sombreado COMPLETO
  // —iluminación, blindaje con fbm, grietas de Voronoi, panel de cristal—
  // para acabar en el discard de la última línea. Con nueve barras
  // apiladas eso era la mayor parte del trabajo de la capa.
  //
  // La cota es de Lipschitz: barSdf es mínimo de rectángulos redondeados,
  // o sea una distancia real (gradiente <= 1), y la sombra evalúa el MISMO
  // campo desplazado 0.30, así que |d - dShadow| <= 0.30. Si d > 0.92,
  // entonces dShadow > 0.62 y la sombra ya está apagada: podemos salir sin
  // pagar la segunda evaluación del SDF, que es la mitad del prólogo.
  // ---------------------------------------------------------------------
  if (!(min(d, dPane) < 0.92)) discard;

  float segS;
  float dShadow = barSdf(p + vec2(0.0, 0.30), die, segS);
  float shadow = sdBand(dShadow, -0.05, 0.62) * 0.55 * (1.0 - die);

  // Paso 2: ahora la prueba es exacta. Más allá de 0.62 el fragmento no
  // puede aportar ni un LSB de alfa.
  if (!(min(min(d, dShadow), dPane) < 0.62)) discard;

  // ---------------------------------------------------------------------
  // CUERPO
  // ---------------------------------------------------------------------
  float body = sdMask(d, uAA);

  // Coordenada vertical normalizada dentro de la barra (-1 abajo, +1 arriba)
  float ny = clamp(p.y / hy, -1.0, 1.0);

  // ---------------------------------------------------------------------
  // DEGRADADO PRINCIPAL
  //
  // Clave para que lea como CARAMELO y no como plástico lavado: el color
  // del cuerpo tiene que ser el color puro en la MAYOR parte de la
  // superficie. El claro y el blanco son acentos estrechos, no la mitad
  // de la barra. Repartir el degradado uniformemente entre oscuro, medio
  // y claro es exactamente lo que produce ese aspecto pastel de juego
  // barato, porque la barra sólo mide una treintena de píxeles en pantalla
  // y el ojo promedia todo lo que hay dentro.
  // ---------------------------------------------------------------------
  // ---------------------------------------------------------------------
  // ILUMINACION REAL, COMPARTIDA CON LAS BOLAS
  //
  // Antes las barras se sombreaban con un degradado vertical arbitrario y
  // no recibian ninguna direccion de luz, mientras que las bolas si. El
  // resultado era que unas y otras parecian de dos juegos distintos: las
  // bolas eran objetos y las barras franjas de color. Aqui reconstruimos
  // la normal de un MEDIO CILINDRO tumbado (que es lo que es una barra
  // con los cantos redondeados) y la iluminamos con la misma uLightDir.
  // ---------------------------------------------------------------------
  float nyC = clamp(ny, -1.0, 1.0);
  float nzC = sqrt(max(0.0, 1.0 - nyC * nyC));

  // Curvatura lateral cerca de los labios del hueco: sin esto los extremos
  // redondeados siguen leyendose como un recorte plano en 2D.
  float dLip = min(abs(p.x - (vHole.x - vHole.y)),
                   abs(p.x - (vHole.x + vHole.y)));
  float capX = clamp(1.0 - dLip / max(uCorner, 1e-4), 0.0, 1.0)
             * sign(p.x - vHole.x);

  vec3 N = normalize(vec3(capX * 0.80, nyC * 0.92, nzC));
  vec3 L = normalize(uLightDir);
  vec3 V = vec3(0.0, 0.0, 1.0);
  float ndl = dot(N, L);

  // Difusa envolvente: el caramelo nunca llega a negro en sombra.
  vec3 col = mix(vColDark, vColCore, smoothstep(-0.45, 0.50, ndl));
  col = mix(col, vColLight, smoothstep(0.70, 1.0, ndl) * 0.40);

  // Especular ESTRECHO. El gloss anterior era una banda ancha del 26% que
  // lavaba media barra; un plastico brillante tiene un reflejo fino.
  vec3 H = normalize(L + V);
  float spec = pow(max(0.0, dot(N, H)), 46.0);
  col += vec3(1.0) * spec * 0.80;

  // Reflejo del cielo en la cara superior (luz ambiental direccional).
  col += vColLight * pow(clamp(N.y * 0.5 + 0.5, 0.0, 1.0), 3.0) * 0.14;

  // Oclusion en el vientre: da grosor y asienta la pieza sobre el fondo.
  col *= 1.0 - smoothstep(-0.25, -1.0, ny) * 0.40;

  // Bisel interior: rim claro justo dentro del contorno, solo donde da la
  // luz (abajo el bisel estaria en sombra).
  float rim = sdBand(abs(d + 0.05), 0.0, 0.055);
  col += mix(vColLight, vec3(1.0), 0.35) * rim * 0.22
       * clamp(ndl * 0.5 + 0.5, 0.0, 1.0);

  // Saturación extra en las medias tintas: compensa el lavado que provoca
  // sumar luz especular sobre un color ya claro.
  col = saturate3(col, 1.12);

  // ---------------------------------------------------------------------
  // JERARQUÍA: la barra activa destaca APAGANDO las demás
  //
  // Un halo no basta: se pierde entre el bloom y entre diez barras del
  // mismo color. Bajar la luminancia de las inactivas hace que la activa
  // salte a la vista en menos de 100 ms, funciona en escala de grises
  // (daltonismo) y no añade ni un elemento nuevo a la pantalla.
  //
  // POR LUMINANCIA, NO POR SATURACIÓN. Antes esto llevaba además un
  // saturate3(col, 0.80), y como en cualquier instante NUEVE de cada diez
  // barras están inactivas, ese 20 % de croma se lo comía casi toda la
  // pila. Y el croma es la regla del juego: medido, quitarlo sube la
  // separación mínima entre dos barras. Mezclar hacia vColDark ya oscurece
  // (que es la señal que sobrevive al daltonismo) SIN tocar el tono,
  // porque vColDark es el MISMO color, sólo que oscuro.
  //
  // Y lo que se le quita a la inactiva se le devuelve a la activa como
  // GANANCIA, que no toca el tono. Medido con las cinco barras del MISMO
  // color y una activa, la distancia entre la activa y una inactiva era:
  //   141,9  con el saturate3(0,80) de antes (pero costaba el croma de toda
  //          la pila: 49,6 de separacion minima entre colores)
  //    57,0  quitandolo sin mas
  //    89,3  quitandolo y subiendo la activa un 18 %  <- esto
  // y la separacion minima entre colores con una barra activa en la pila
  // sigue en 115,5. Ademas la activa lleva contorno blanco y un halo en los
  // labios siete veces mas fuerte, que son las senales locales que de verdad
  // dicen "esta es la tuya".
  if (isActive < 0.5) {
    col = mix(col, vColDark, 0.34);
  } else {
    col *= 1.18;
  }

  // =====================================================================
  // LOS SIETE BLOQUEOS DEL HUECO
  //
  // Un bloqueo es EXCLUSIVAMENTE una maquina de estados cuya unica salida es
  // dejar el hueco abierto. Ninguno rompe barras y ninguno anade una
  // condicion al cruce. De ahi las dos reglas que manda este bloque:
  //
  //   1. EL CUERPO DE LA BARRA NO SE PINTA NUNCA. Todo el bloqueo vive
  //      dentro de la ventana del hueco. El blindaje anterior desaturaba y
  //      oscurecia la barra ENTERA con vetas metalicas: se comia el color,
  //      que es la informacion que decide la jugada. (Regla 2 de
  //      docs/mecanicas-v1.4.md.)
  //   2. CADA TIPO TIENE SU SILUETA, la misma que dibuja su tarjeta del
  //      codex (src/ui/codex.js). Siete mecanicas distintas con el mismo
  //      aspecto son siete mecanicas que el jugador no puede aprender, y
  //      ademas el tutorial estaria mintiendo.
  //
  //   1 IMPACTO    cristal + 2 REMACHES en las esquinas + grietas
  //   2 COLOR      panel oscuro + OJO CIRCULAR del color de la barra
  //   3 ROCE       BANDA FINA de escarcha con el borde deshilachado
  //   4 FUSIBLE    ARCO PERIMETRAL que se vacia
  //   5 COMPUERTA  PLACA MACIZA opaca + 2 galones arriba
  //   6 MEMBRANA   ANILLOS CONCENTRICOS
  //   7 DOBLE      2 PUNTOS tipo led
  //
  // La ventana mide 53x22 px a tamano de juego, asi que las insignias van
  // GRANDES y de trazo grueso: a ese tamano se lee la forma, no el detalle.
  // =====================================================================
  float paneA = 0.0;
  vec3 paneCol = vec3(0.0);
  if (blocked > 0.5) {
    vec2 pp = p - vec2(vHole.x, 0.0);
    // Coordenadas de la ventana normalizadas por su SEMIALTURA: asi un
    // circulo dibujado aqui sale circular aunque la ventana sea ancha.
    vec2 w = pp / paneHalfH;
    float ax = vHole.y / paneHalfH;        // semiancho en esas unidades
    float e = length(w);
    float prog = clamp(abs(vBlock.x), 0.0, 1.0);
    float rej = max(0.0, -vBlock.y);       // golpe leido y RECHAZADO
    float flash = max(0.0, vBlock.y);      // el bloqueo acaba de cambiar
    float open = step(vBlock.x, -0.00001); // membrana abierta, recerrandose
    float base = sdMask(dPane, uAA);
    float frame = sdBand(abs(dPane + 0.050), 0.0, 0.055);

    if (kb == 1) {
      // BLINDAJE. Cristal translucido: se ve la caida a traves de el.
      paneCol = vec3(0.62, 0.80, 0.95);
      float sweep = sin((pp.x + pp.y) * 3.2 - uTime * 1.1 + seed * 6.0);
      paneCol += vec3(0.35) * pow(max(0.0, sweep), 8.0);
      paneCol += vec3(1.0) * frame * 0.7;
      paneA = base * (0.42 + damage * 0.25);
      // Grietas: red de Voronoi cuyo umbral se abre con el dano. Ahora
      // DENTRO de la ventana, no sobre el cuerpo de la barra.
      if (damage > 0.01) {
        vec2 cp = pp * 5.5 + seed * 12.0;
        vec2 gi = floor(cp);
        vec2 gf = fract(cp);
        float m1 = 8.0, m2 = 8.0;
        for (int y = -1; y <= 1; y++) {
          for (int x = -1; x <= 1; x++) {
            vec2 g = vec2(float(x), float(y));
            vec2 o = hash22(gi + g);
            float dd = length(g + o - gf);
            if (dd < m1) { m2 = m1; m1 = dd; }
            else if (dd < m2) { m2 = dd; }
          }
        }
        float crack = 1.0 - smoothstep(0.0, 0.05 * damage + 0.012, m2 - m1);
        paneCol = mix(paneCol, vec3(1.0), crack * damage * 0.9);
        paneA = max(paneA, base * crack * damage * 0.8);
      }
      // DOS REMACHES en las esquinas de arriba. GORDOS: a 26 px de ventana
      // un remache "realista" mide dos pixeles y no existe. Con este radio
      // miden 7 px y son lo que separa al blindaje de la compuerta de cima,
      // que es la otra insignia con forma de placa.
      float rv = min(length(w - vec2(-ax + 0.42, 0.45)),
                     length(w - vec2( ax - 0.42, 0.45)));
      float rivet = 1.0 - smoothstep(0.26, 0.36, rv);
      // OSCUROS sobre el cristal claro, con un filo brillante: en blanco
      // sobre blanco no se veian. El contraste es lo que se lee a 26 px.
      float rivetEdge = 1.0 - smoothstep(0.05, 0.11, abs(rv - 0.30));
      paneCol = mix(paneCol, vec3(0.13, 0.16, 0.26), rivet * 0.92);
      paneCol += vec3(1.0) * rivetEdge * 0.55;
      paneA = max(paneA, base * max(rivet, rivetEdge) * 0.95);

    } else if (kb == 2) {
      // CERROJO DE COLOR. El ojo lleva el COLOR DE LA BARRA: no es
      // decoracion, es el enunciado de la condicion (solo lo abre una bola
      // que encaja). Es el unico sitio del juego donde el color aparece
      // dentro del hueco, y por eso el panel va oscuro: para que ese punto
      // de color sea lo unico que canta.
      paneCol = vec3(0.09, 0.10, 0.17);
      paneA = base * 0.90;
      float iris = 1.0 - smoothstep(0.40, 0.49, e);
      float ring = sdBand(abs(e - 0.62), 0.0, 0.10);
      // El ojo lleva el color de la barra: CORE, casi sin claro. Con
      // vColLight * 0.30 el ojo de una barra lima salia (168,234,180),
      // menta palida, a distancia 214 de su propio cuerpo (64,219,95): el
      // unico sitio del juego donde el color entra en el hueco lo entraba
      // mal. Con 0.12 la distancia baja a 169 en el peor color y a 43-87 en
      // el resto, conservando el tono exacto (133 grados contra 132).
      paneCol = mix(paneCol, vColCore * 1.35 + vColLight * 0.12, iris);
      paneCol += vec3(0.90, 0.95, 1.0) * ring * 0.85;
      paneA = max(paneA, max(iris, ring) * 0.97);

    } else if (kb == 3) {
      // ESCARCHA. Lamina FINA pegada al borde de arriba (es por arriba por
      // donde se abre, rozando) y con el borde inferior deshilachado.
      float fray = 0.09 * sin(w.x * 7.0 + seed * 20.0)
                 + 0.05 * sin(w.x * 15.0 - seed * 11.0);
      float edge = uAA / paneHalfH * 1.5;
      float band = smoothstep(-edge, edge, w.y - (0.06 + fray));
      paneCol = vec3(0.84, 0.95, 1.0);
      float ice = pow(max(0.0, sin(w.x * 13.0 + seed * 7.0)), 10.0);
      paneCol += vec3(1.0) * ice * 0.45;
      paneA = base * band * 0.62;
      // Filo brillante justo en el borde deshilachado.
      float lip = 1.0 - smoothstep(0.0, 0.10, abs(w.y - (0.06 + fray)));
      paneA = max(paneA, base * lip * 0.85);
      paneCol += vec3(1.0) * lip * 0.35;

    } else if (kb == 4) {
      // COMPUERTA CON RELOJ. El arco recorre el PERIMETRO de la ventana y
      // se vacia: a 22 px de alto un reloj pequeno en el centro no se lee,
      // pero un contorno que se apaga si.
      paneCol = vec3(0.85, 0.48, 0.16);
      paneA = base * 0.42;
      float ang = atan(w.y, w.x / max(ax, 0.001));
      float t = fract(0.25 - ang / 6.28318);      // arranca arriba y gira
      float on = step(t, prog);
      paneCol += vec3(1.0, 0.88, 0.60) * frame * on * 1.7;
      paneA = max(paneA, frame * on);
      // Los ultimos segundos parpadean: el aviso llega antes de que se abra.
      float urge = step(prog, 0.28) * (0.5 + 0.5 * sin(uTime * 15.0));
      paneCol += vec3(1.0) * frame * on * urge * 0.9;

    } else if (kb == 5) {
      // COMPUERTA DE CIMA. La UNICA opaca: no se ve nada a traves de ella,
      // y eso ya dice que por aqui no se pasa hasta que la barra suba.
      paneCol = vec3(0.40, 0.43, 0.53);
      paneCol *= 0.80 + 0.40 * smoothstep(-1.0, 1.0, w.y);
      paneA = base * 0.985;
      // Dos galones apuntando ARRIBA, que es de donde viene su apertura.
      float g1 = 1.0 - smoothstep(0.10, 0.20, abs(w.y - (0.30 - abs(w.x) * 0.45)));
      float g2 = 1.0 - smoothstep(0.10, 0.20, abs(w.y - (-0.20 - abs(w.x) * 0.45)));
      float ch = max(g1, g2) * step(abs(w.x), ax * 0.72);
      paneCol += vec3(0.95, 0.97, 1.0) * ch * 0.55;
      paneCol += vec3(1.0) * frame * 0.30;

    } else if (kb == 6) {
      // MEMBRANA. Anillos concentricos que se ENCOGEN al abrirse y vuelven
      // a crecer mientras la ventana se cierra: el jugador ve cuanto le
      // queda sin leer ningun numero. (prog = 1 recien abierta, 0 = a punto
      // de recerrarse; cerrada, prog vale 1 y los anillos estan enteros.)
      float s = open > 0.5 ? (1.0 - prog) : 1.0;
      paneCol = vec3(0.90, 0.84, 1.0);
      paneA = base * mix(0.30, 0.06, open);
      float rr = sdBand(abs(e - 0.86 * s), 0.0, 0.11)
               + sdBand(abs(e - 0.54 * s), 0.0, 0.10)
               + sdBand(abs(e - 0.24 * s), 0.0, 0.09);
      float puls = open > 0.5 ? 1.0 : 0.82 + 0.18 * sin(uTime * 3.2 + seed * 6.0);
      paneA = max(paneA, clamp(rr, 0.0, 1.0) * 0.92 * puls);
      paneCol += vec3(1.0) * clamp(rr, 0.0, 1.0) * 0.30;

    } else if (kb == 7) {
      // CERROJO DOBLE. Dos leds: se apagan de uno en uno y se vuelven a
      // encender los dos si el segundo golpe llega tarde. Que se REARME se
      // tiene que ver, o el jugador cree que el juego se comio su golpe.
      paneCol = vec3(0.11, 0.13, 0.22);
      paneA = base * 0.80;
      float d1 = length(w - vec2(-0.44, 0.0));
      float d2 = length(w - vec2( 0.44, 0.0));
      float s1 = 1.0 - smoothstep(0.22, 0.30, d1);
      float s2 = 1.0 - smoothstep(0.22, 0.30, d2);
      float on1 = step(0.25, prog);
      float on2 = step(0.75, prog);
      vec3 vivo = vec3(1.0, 0.84, 0.42);
      vec3 muerto = vec3(0.20, 0.20, 0.26);
      paneCol = mix(paneCol, mix(muerto, vivo, on1), s1);
      paneCol = mix(paneCol, mix(muerto, vivo, on2), s2);
      paneA = max(paneA, max(s1, s2) * 0.95);
      paneCol += vec3(1.0) * frame * 0.22;

    } else {
      paneCol = vec3(0.62, 0.80, 0.95);
      paneA = base * 0.45;
      paneCol += vec3(1.0) * frame * 0.6;
    }

    // GOLPE RECHAZADO. Nunca en silencio: el jugador tiene que ver que su
    // golpe fue LEIDO y rechazado, no ignorado. La opacidad ya mato una
    // mecanica en este juego.
    paneCol = mix(paneCol, vec3(1.0, 0.34, 0.42), rej * 0.88);
    paneA = max(paneA, base * rej * 0.92);
    // Y el destello de "algo ha cambiado aqui" (se abrio, se recerro).
    paneCol += vec3(1.0) * flash * 0.55;
    paneA = max(paneA, base * flash * 0.55);
  }

  // ---------------------------------------------------------------------
  // RESALTE DE LA BARRA ACTIVA
  // Halo alrededor de los labios del hueco: dice al jugador dónde apuntar.
  // ---------------------------------------------------------------------
  // Antes esto era solo el valor promote, que decae en ~0,3 s: la barra
  // quedaba marcada durante un instante y después era indistinguible.
  float activeGlow = max(promote, isActive);
  float holeGlow = 0.0;
  {
    // Distancia a los dos labios del hueco
    vec2 lipL = vec2(vHole.x - vHole.y, 0.0);
    vec2 lipR = vec2(vHole.x + vHole.y, 0.0);
    float dl = length((p - lipL) * vec2(1.0, 0.85));
    float dr = length((p - lipR) * vec2(1.0, 0.85));
    holeGlow = exp(-min(dl, dr) * 3.4);
  }
  col += mix(vColLight, vec3(1.0), 0.5) * holeGlow
       * (0.08 + activeGlow * 0.62) * (isActive > 0.5 ? 0.9 + 0.1 * sin(uTime * 4.0) : 1.0);

  // Contorno blanco fino, sólo en la activa: la señal más barata e
  // inequívoca que existe para "este es el objeto que manejas".
  if (isActive > 0.5) {
    float outline = sdBand(abs(d), 0.0, uAA * 2.2);
    col += vec3(1.0) * outline * 0.55;
  }

  // ---------------------------------------------------------------------
  // COMPOSICIÓN
  // ---------------------------------------------------------------------
  // NACIMIENTO Y EMPUJE: golpes de LUZ, no capas de pintura blanca.
  //
  // Esto era una mezcla hacia blanco puro (0,28 por empuje, 0,55 por
  // nacimiento) sobre el CUERPO ENTERO. Medido con las cinco barras en la
  // pila: durante un empuje (pushPulse = 1, que dura ~0,3 s y ocurre cada
  // vez que nace una barra, o sea casi siempre a partir del nivel 14) la
  // separación perceptual mínima entre dos barras se hundía de 148 a 45, y
  // para un deuteranope de 118 a 12. Es decir: el efecto que anuncia el
  // empujón borraba, justo mientras dura, la única información con la que
  // se juega. Era el mayor problema de legibilidad del juego y no estaba
  // en el sombreado base ni en el bloom, sino aquí.
  //
  // La sustitución conserva el golpe y el tono:
  //   GANANCIA multiplicativa — escala los tres canales por igual, así que
  //   las razones R:G:B (el tono) no se mueven ni un LSB; la barra se pone
  //   incandescente, no blanca.
  //   FILO en el contorno — un golpe de luz se ve en el canto, que es donde
  //   no hay color que borrar. Es lo que da el "clac" visual.
  //
  // La ganancia va CONTENIDA (0,26) por una razon medida: el tonemap ACES
  // comprime las altas luces, asi que multiplicar mucho vuelve a juntar los
  // colores por arriba aunque el tono no se mueva. Con 0,85 la separacion
  // minima entre aqua y violeta para un deuteranope caia a 5; con 0,26 el
  // golpe se lee igual (lo lleva el filo, que va a 2,0) y el color aguanta.
  float lit = max(vAnim.z, birth < 1.0 ? (1.0 - birth) : 0.0);
  col *= 1.0 + lit * 0.26;
  col += mix(vColLight, vec3(1.0), 0.65) * rim * lit * 2.0;

  // Destrucción: la barra se pone incandescente y se desvanece.
  //
  // OJO: la gaussiana esta centrada en die=0.10, asi que en die=0 (barra
  // VIVA) todavia vale exp(-0.39)=0.68. Sin esta compuerta, TODAS las
  // barras vivas recibian un 61% de mezcla hacia blanco: salian lavadas
  // y el degradado vertical quedaba completamente aplastado.
  // Gaussiana ESTRECHA y temprana. Con centro 0.10 y anchura 0.16 valia
  // todavia 0.86 en die=0.16, es decir: la barra pasaba casi toda su corta
  // vida mezclada al 77% con blanco y se perdia su color por completo.
  // Ahora es un fogonazo de un par de fotogramas y despues cae hecha
  // pedazos DE SU COLOR, que es lo que hace legible qué acabas de romper.
  float dieGlow = die > 0.001 ? pulse(die - 0.05, 0.075) : 0.0;
  col = mix(col, mix(vColLight, vec3(1.0), 0.6), dieGlow * 0.65);
  float dieFade = 1.0 - smoothstep(0.45, 1.0, die);

  float alpha = body * dieFade;

  // Fundido: primero la sombra (detrás), luego el cuerpo, luego el panel.
  vec3 outCol = vec3(0.0);
  float outA = 0.0;

  // Sombra (negro suave)
  outA = shadow * (1.0 - body);
  outCol = vec3(0.02, 0.01, 0.05) * outA;

  // Cuerpo
  outCol = mix(outCol, col, alpha);
  outA = max(outA, alpha);

  // Panel de cristal encima del cuerpo
  float pa = paneA * dieFade;
  outCol = mix(outCol, paneCol, pa);
  outA = max(outA, pa);

  // Ver nota en BallLayer: guarda negada para atrapar NaN.
  if (!(outA > 0.004)) discard;

  outCol += ditherLsb(gl_FragCoord.xy);
  gl_FragColor = vec4(clamp(outCol, 0.0, 64.0), clamp(outA, 0.0, 1.0));
}
`;class ft{constructor(e){const a=_.width+ct*2,t=P.height+ht*2,o=new le(1,1,1,1),s=new He;s.index=o.index,s.setAttribute("aQuad",o.attributes.position),s.instanceCount=0,this._alloc(s,ea),o.dispose(),this.material=new ce({vertexShader:mt,fragmentShader:pt,transparent:!0,depthTest:!1,depthWrite:!1,blending:je,side:Te,uniforms:{uTime:{value:0},uAA:{value:.004},uHalfW:{value:_.halfWidth},uBarH:{value:P.height},uCorner:{value:P.cornerRadius},uOuter:{value:_.halfWidth+1.2},uQuadW:{value:a},uQuadH:{value:t},uLiveH:{value:dt*2},uLiveOff:{value:ut},uLightDir:{value:new va(-.38,.66,.65)}}}),this.mesh=new he(s,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,e.add(this.mesh),this.geometry=s,this.ghosts=[],this._c=new N}_alloc(e,a){const t=(o,s)=>{const i=new Ue(new Float32Array(a*s),s);return i.setUsage(Ge),e.setAttribute(o,i),i};this.aY=t("iY",1),this.aHole=t("iHole",2),this.aCore=t("iColCore",3),this.aLight=t("iColLight",3),this.aDark=t("iColDark",3),this.aAnim=t("iAnim",4),this.aFlags=t("iFlags",4),this.aBlock=t("iBlock",2),this._n=0,this._ranges=new Map;for(const o of[this.aY,this.aHole,this.aCore,this.aLight,this.aDark,this.aAnim,this.aFlags,this.aBlock])this._ranges.set(o,{start:0,count:0})}addGhost(e){this.ghosts.push({y:e.y,holeX:e.holeX,holeHalfWidth:e.holeHalfWidth,colorIndex:e.colorIndex,blockType:e.paneHits>0?e.blockType:0,blockProgress:e.paneHits>0?e.blockProgress:0,damage:e.paneDamage,seed:e.id*.618%1,dieDir:e.dieDir||1,t:0})}update(e,a,t){this.material.uniforms.uTime.value=t;for(let s=this.ghosts.length-1;s>=0;s--){const i=this.ghosts[s];i.t+=e,i.t>.42&&this.ghosts.splice(s,1)}this._n=0;for(let s=0;s<a.length;s++){const i=a[s];if(!i.alive)continue;const n=.05+i.id*.618%1*.95,l=i.paneHits>0,c=l||i.paneRegen>0,d=i.blockProgress;this._write(i.y,i.holeX,i.holeHalfWidth,i.palette,i.paneDamage,i.promote,i.pushPulse,0,c?i.blockType:0,i.birth,i.state===S.ACTIVE?n:-n,i.dieDir||1,l?d:-d,i.paneReject>i.paneFlash?-i.paneReject:i.paneFlash)}for(let s=0;s<this.ghosts.length;s++){const i=this.ghosts[s],n=H.bars[i.colorIndex%H.bars.length],l=Math.min(1,i.t/.34);this._write(i.y,i.holeX,i.holeHalfWidth,n,i.damage,0,0,l,i.blockType,1,-Math.abs(i.seed)-.05,i.dieDir,i.blockProgress,0)}const o=this._n;this.geometry.instanceCount=o,this._mark(this.aY,o),this._mark(this.aHole,o*2),this._mark(this.aCore,o*3),this._mark(this.aLight,o*3),this._mark(this.aDark,o*3),this._mark(this.aAnim,o*4),this._mark(this.aFlags,o*4),this._mark(this.aBlock,o*2)}_write(e,a,t,o,s,i,n,l,c,d,h,g,u=0,f=0){const m=this._n;if(m>=ea)return;if(!(Number.isFinite(e)&&Number.isFinite(a)&&Number.isFinite(t)&&Number.isFinite(d)&&Number.isFinite(h))){this.descartadas=(this.descartadas||0)+1;return}this.aY.array[m]=e,this.aHole.array[m*2]=a,this.aHole.array[m*2+1]=t;const b=this._c;b.setHex(o.core),this.aCore.array[m*3]=b.r,this.aCore.array[m*3+1]=b.g,this.aCore.array[m*3+2]=b.b,b.setHex(o.light),this.aLight.array[m*3]=b.r,this.aLight.array[m*3+1]=b.g,this.aLight.array[m*3+2]=b.b,b.setHex(o.dark),this.aDark.array[m*3]=b.r,this.aDark.array[m*3+1]=b.g,this.aDark.array[m*3+2]=b.b;const x=this.aAnim.array;x[m*4]=s,x[m*4+1]=i,x[m*4+2]=n,x[m*4+3]=l;const w=this.aFlags.array;w[m*4]=c,w[m*4+1]=d,w[m*4+2]=h,w[m*4+3]=g;const G=this.aBlock.array;G[m*2]=u,G[m*2+1]=f,this._n=m+1}_mark(e,a){if(e.needsUpdate=!0,a===0)return;const t=this._ranges.get(e);t.start=0,t.count=a,e.updateRanges.push(t)}setAA(e){this.material.uniforms.uAA.value=e}clearGhosts(){this.ghosts.length=0}dispose(){this.geometry.dispose(),this.material.dispose()}}const aa=200,bt=3.2,gt=`
precision highp float;

${Ea}

attribute vec3 aQuad;
attribute vec2 iPos;
attribute vec4 iData;   // radius, squash, squashNx, squashNy
attribute vec3 iCore;
attribute vec3 iLight;
attribute vec3 iGlow;
attribute vec4 iMisc;   // spin, TIPO, birth, seed(+/- = con energia)
attribute vec2 iVel;    // velocidad (solo vertex: la estela no cruza varyings)

varying vec2 vLocal;    // en radios: el disco unidad va de -1 a 1
varying float vRadius;
varying vec3 vCore;
varying vec3 vLight;
varying vec3 vGlow;
varying vec4 vMisc;
varying float vSquash;

uniform float uQuadScale;

/*
 * GLSL ES 1.00 no tiene isnan(), pero un NaN no es igual ni a si mismo, y un
 * infinito no cabe por debajo de 1e30. Con eso basta.
 */
bool finito(float x) { return (x == x) && (abs(x) < 1e30); }
bool finito2(vec2 v) { return finito(v.x) && finito(v.y); }

void main() {
  /*
   * UNA INSTANCIA CORRUPTA NO SE DIBUJA.
   *
   * Es la puerta de verdad: si un dato de la bola trae NaN o infinito, el
   * quad se manda fuera del volumen de recorte y no genera NI UN fragmento,
   * asi que da igual lo que hiciera el shader de fragmentos con el.
   *
   * Las guardas del fragmento siguen ahi como segunda linea, no como unica.
   */
  if (!(finito2(iPos) && finito2(iData.xy) && finito2(iData.zw)
        && finito2(iVel) && finito2(iMisc.xy) && finito2(iMisc.zw))) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);   // z > w: recortado siempre
    vLocal = vec2(0.0); vRadius = 0.0; vCore = vec3(0.0); vLight = vec3(0.0);
    vGlow = vec3(0.0); vMisc = vec4(0.0); vSquash = 0.0;
    return;
  }

  float r = iData.x;
  float squash = iData.y;
  vec2 n = normalize(iData.zw + vec2(1e-5, 0.0));

  // Nacimiento: entra con un "pop" elástico (overshoot).
  float birth = clamp(iMisc.z, 0.0, 1.0);
  float bs = birth < 1.0 ? easeOutBack(birth) : 1.0;
  // birth negativo transporta la disolucion: la bola se encoge antes de
  // desaparecer para que el jugador la vea marcharse.
  if (iMisc.z < 0.0) bs = clamp(1.0 + iMisc.z, 0.0, 1.0);

  vec2 q = aQuad.xy * uQuadScale;      // -1.6..1.6 en radios

  // ---- ESTELA POR VELOCIDAD ----
  // Es un juego de bolas cayendo y hasta ahora eran discos perfectamente
  // nitidos a 15 wu/s. Estirar el quad a lo largo del vector velocidad da
  // toda la sensacion de movimiento por CERO draw calls y cero particulas,
  // reutilizando la misma matematica del squash.
  float sp = length(iVel);
  if (sp > 1.5) {
    vec2 vn = iVel / sp;
    float k = min(0.42, (sp - 1.5) * 0.020);
    vec2 vt = vec2(-vn.y, vn.x);
    float alongV = dot(q, vn) * (1.0 + k);
    float acrossV = dot(q, vt) * (1.0 - k * 0.38);
    q = vn * alongV + vt * acrossV;
  }

  // Squash & stretch conservando volumen: comprime a lo largo de la normal
  // de impacto y estira en la tangente.
  vec2 t = vec2(-n.y, n.x);
  float along = dot(q, n);
  float across = dot(q, t);
  along  *= (1.0 - squash);
  across *= (1.0 + squash * 0.62);
  q = n * along + t * across;

  vLocal = aQuad.xy * uQuadScale;
  vRadius = r;
  vCore = iCore;
  vLight = iLight;
  vGlow = iGlow;
  vMisc = iMisc;
  vSquash = squash;

  gl_Position = projectionMatrix * modelViewMatrix
              * vec4(iPos + q * r * bs, 0.0, 1.0);
}
`,vt=`
precision highp float;

${Ee}

varying vec2 vLocal;
varying float vRadius;
varying vec3 vCore;
varying vec3 vLight;
varying vec3 vGlow;
varying vec4 vMisc;
varying float vSquash;

uniform float uTime;
uniform float uAA;       // unidades de mundo por pixel
uniform vec3 uLightDir;  // normalizada, apuntando HACIA la luz

void main() {
  vec2 puv = vLocal;                 // en radios, SIN deformar (sombra, estela)
  // Antialias en espacio de radios, ACOTADO. Con aaR = 0 el suavizado de
  // abajo divide por cero, y con aaR enorme la silueta se deshace: las dos
  // salidas producen mascaras sin sentido. El techo de 0,5 sigue siendo mas
  // grosor de borde del que puede necesitar ninguna pantalla.
  float aaR = clamp(uAA / max(vRadius, 1e-4), 1e-5, 0.5);

  // -------------------------------------------------------------------
  // TIPO DE BOLA
  //
  //   0 normal   1 pesada   2 globo    3 piedra   4 racimo
  //   5 comodin  6 llave    7 rodante  8 gemela
  //
  // A TAMANO DE JUEGO NO HAY INTERIOR. Medido a 375x812: la bola normal
  // tiene 35 px de diametro y el racimo 38,5. Tres pixeles y medio de
  // diferencia entre los dos tipos cuyo comportamiento mas se separa. Y el
  // interior util de una bola de 30 px, descontando contorno, brillo
  // especular y sombreado, son literalmente cuatro pixeles: cualquier
  // tratamiento de TEXTURA (costuras, granos, bandas finas) se ve
  // perfectamente en una captura ampliada y desaparece jugando.
  //
  // Por eso cada tipo se identifica por SILUETA o por ARO, nunca por
  // relleno, y el reparto sale de las tarjetas del codex (src/ui/codex.js):
  // el juego tiene que parecerse a su propio tutorial o el tutorial miente.
  //
  //   normal   circulo liso, sin marca (la linea base contra la que leer)
  //   pesada   aro de contorno grueso y oscuro + cinturon ecuatorial
  //   globo    GOTA: contorno estrechado abajo, con nudo
  //   piedra   contorno DENTADO
  //   racimo   TREBOL de tres lobulos (los tres pedazos en que se parte)
  //   comodin  ANILLO DE ARCOIRIS
  //   llave    plata + OJO DE CERRADURA calado
  //   rodante  ACHATADA (elipse ancha) + banda ecuatorial que gira
  //   gemela   ANILLO DOBLE exterior
  //
  // El COLOR no participa en la distincion de tipo: es la informacion que
  // decide la jugada y no puede cargar ademas con el tipo. Todos los
  // tratamientos de aqui abajo respetan el color del cuerpo.
  int kd = int(vMisc.y + 0.5);
  float golden = (kd == 5) ? 1.0 : 0.0;
  float spin = vMisc.x;
  // El signo de la semilla codifica si la bola lleva ahora mismo energia
  // suficiente para romper una barra. Sin senal visual la regla seria
  // injusta: el jugador no podria saber cuales cuentan.
  float fresh = step(0.0, vMisc.w);
  float seed = abs(vMisc.w);

  // -------------------------------------------------------------------
  // SOMBRA DE CONTACTO
  // Elipse difusa desplazada hacia abajo. Ancla la bola a la barra: sin
  // ella las bolas parecen pegatinas flotando.
  // -------------------------------------------------------------------
  vec2 sp = (puv - vec2(0.06, -0.30)) * vec2(1.0, 1.45);
  float shadow = (1.0 - smoothstep(0.55, 1.28, length(sp))) * 0.40;

  // -------------------------------------------------------------------
  // SILUETA
  //
  // uv pasa a ser la coordenada DE LA FORMA: el resto del shader trabaja
  // sobre un disco unidad y la deformacion se aplica una sola vez aqui, de
  // modo que sombreado, brillos, bandas y aros siguen automaticamente al
  // contorno de cada tipo (la banda de la rodante se achata con ella, el
  // sombreado del globo baja por la gota).
  // -------------------------------------------------------------------
  vec2 uv = puv;

  // RODANTE: achatada. Es la deformacion mas barata de leer que existe —
  // se reconoce por el ANCHO, sin necesidad de resolver un solo detalle— y
  // es literalmente lo que dice su tarjeta ("una bola achatada rueda a lo
  // largo de la barra"). Conserva el area: 1.24 x 0.80 = 0.99.
  if (kd == 7) uv = puv * vec2(1.0 / 1.24, 1.0 / 0.80);

  // GLOBO: gota. El contorno se estrecha hacia abajo hasta el nudo.
  if (kd == 2) uv.x = puv.x / (1.0 - 0.50 * clamp(-puv.y, 0.0, 1.0));

  float r2 = dot(uv, uv);
  float sr = sqrt(r2);

  float rr = 1.0;
  if (kd == 3) {
    // PIEDRA: contorno dentado. Reconocible de un vistazo incluso en
    // escala de grises, que es la prueba que importa.
    float ang = atan(uv.y, uv.x);
    rr = 0.93 + 0.075 * sin(ang * 7.0 + seed * 24.0)
              + 0.045 * sin(ang * 11.0 - seed * 13.0);
  } else if (kd == 4) {
    // RACIMO: trebol de TRES lobulos, uno arriba y dos abajo. La silueta
    // anuncia en cuantos pedazos se parte. Los valles son PROFUNDOS a
    // proposito (radio 0.78 frente a 1.08 en los lobulos, un 38 % de
    // variacion): con la amplitud suave que tenia antes la silueta leia
    // como un triangulo redondeado y se confundia con la gota del globo.
    float ang = atan(uv.y, uv.x);
    rr = 0.93 + 0.155 * cos(ang * 3.0 + 1.5708);
  }

  float dEdge = sr - rr;
  float mask = 1.0 - smoothstep(-aaR, aaR, dEdge);

  // -------------------------------------------------------------------
  // AROS EXTERIORES
  // Viven FUERA de la esfera, asi que no tapan ni un pixel de color: la
  // regla del juego sigue leyendose entera por debajo. Es el unico sitio
  // donde queda superficie libre a tamano de juego.
  // -------------------------------------------------------------------
  float halo = 0.0;
  if (kd == 8) {
    // GEMELA: ANILLO DOBLE. Nace en pareja, y el doble aro lo dice sin
    // depender de que las dos esten a la vez en pantalla.
    float a1 = 1.0 - smoothstep(0.045, 0.105, abs(sr - 1.15));
    float a2 = 1.0 - smoothstep(0.040, 0.100, abs(sr - 1.42));
    halo = max(a1, a2 * 0.80);
  }

  // Guarda NEGADA, igual que la del final y por el MISMO motivo: con un NaN
  // toda comparacion es falsa, asi que la forma directa NO descarta el
  // fragmento corrupto y se acaba pintando el cuadrilatero entero — el
  // rectangulo negro. Las tres capas restantes ya estaban escritas asi; esta
  // era la unica que quedaba sin proteger.
  if (!(mask >= 0.002 || shadow >= 0.004 || halo >= 0.004)) discard;

  // Normal reconstruida del hemisferio visible, ya en espacio de la forma.
  float z = sqrt(max(0.0, 1.0 - min(r2, 1.0)));
  vec3 n = normalize(vec3(uv, z + 1e-5));

  vec3 L = normalize(uLightDir);
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);

  float ndl = dot(n, L);

  // -------------------------------------------------------------------
  // COLOR BASE
  // -------------------------------------------------------------------
  // Difusa envolvente: el caramelo nunca es negro en la sombra.
  float wrap = ndl * 0.5 + 0.5;
  wrap = pow(clamp(wrap, 0.0, 1.0), 1.25);

  vec3 dark = vCore * 0.30;
  vec3 col = mix(dark, vCore, wrap);
  // MEZCLA HACIA EL CLARO, ESTRECHA Y CORTA.
  //
  // Estaba en 0,55 desde smoothstep(0,55 .. 1,0), y el centro de una bola
  // vista de frente cae dentro de esa rampa: el 29 % del pixel central era
  // vLight. Medido a tamano de juego, la bola cereza salia (233,154,184)
  // mientras su barra salia (231,52,133) — es decir, el jugador tenia que
  // emparejar dos colores que el propio motor pintaba distintos, y para un
  // deuteranope la aqua y la violeta caian a distancia 9,9 (o sea, la misma
  // bola). Ahora la rampa arranca donde de verdad empieza la luz rasante y
  // pesa la mitad: el brillo sigue estando, pero en el filo, no en la cara.
  col = mix(col, vLight, smoothstep(0.78, 1.0, wrap) * 0.30);

  // Transmisión subsuperficial: luz que entra por el lado iluminado y
  // reaparece difusa por el lado opuesto. Es lo que da el aspecto de
  // gominola en vez de bola de billar.
  float sss = pow(clamp(-ndl * 0.5 + 0.5, 0.0, 1.0), 3.0) * (1.0 - r2 * 0.4);
  col += vGlow * sss * 0.34;

  // Oclusión interior en el borde inferior (contacto con la superficie)
  col *= 1.0 - smoothstep(0.35, 1.0, -uv.y) * 0.22;

  // -------------------------------------------------------------------
  // ESPECULARES
  // -------------------------------------------------------------------
  float ndh = max(0.0, dot(n, H));
  // Principal: amplio y suave (fuente de luz grande)
  float spec1 = pow(ndh, 26.0) * 0.85;
  // Secundario: pequeño y duro, ligeramente desplazado -> "punto de luz"
  vec3 H2 = normalize(normalize(vec3(-0.55, 0.72, 0.62)) + V);
  float spec2 = pow(max(0.0, dot(n, H2)), 180.0) * 1.5;

  col += vec3(1.0) * (spec1 * 0.55 + spec2);

  // Reflejo del "cielo" en la parte superior (luz ambiental direccional)
  col += vLight * pow(clamp(n.y * 0.5 + 0.5, 0.0, 1.0), 3.5) * 0.16;

  // -------------------------------------------------------------------
  // BORDES
  // -------------------------------------------------------------------
  // Fresnel: el contorno de una esfera brillante siempre se aclara.
  float fres = pow(1.0 - z, 3.2);
  col += vGlow * fres * 0.30;

  // Luz de contra fría por el borde inferior derecho: separa del fondo.
  float rim = pow(1.0 - z, 4.5) * clamp(-dot(n, L) * 0.5 + 0.5, 0.0, 1.0);
  col += mix(vGlow, vec3(0.55, 0.72, 1.0), 0.45) * rim * 0.55;

  // Oscurecimiento del contorno extremo: cierra la silueta.
  col *= 1.0 - smoothstep(0.86, 1.0, sr) * 0.18;

  // -------------------------------------------------------------------
  // RASGOS DE CADA TIPO
  // -------------------------------------------------------------------

  // PESADA: cinturon ecuatorial ESTRECHO y, sobre todo, un aro de contorno
  // grueso y oscuro. El aro es lo que sobrevive a tamano de juego (es
  // contorno, no relleno) y lee como masa: una bola de plomo tiene el borde
  // negro. La banda ancha anterior se comia media bola de color.
  if (kd == 1) {
    float belt = 1.0 - smoothstep(0.045, 0.115, abs(uv.y + 0.04));
    col = mix(col, col * 0.34 + vec3(0.16, 0.18, 0.22), belt * 0.85);
    float shine = pow(max(0.0, 1.0 - abs(uv.y + 0.04) * 8.0), 3.0)
                * smoothstep(-0.6, 0.2, uv.x);
    col += vec3(1.0, 0.97, 0.9) * shine * 0.34;
    // Aro de contorno: por dentro del filo, para no ensanchar la silueta.
    // Es la marca que sobrevive a tamano de juego, asi que va fuerte; la
    // pesada es la bola mas grande (44 px) y aun con el aro le quedan 30 px
    // de color en el centro.
    float ring = smoothstep(0.60, 0.84, sr);
    col = mix(col, col * 0.16 + vec3(0.045, 0.05, 0.065), ring * 0.88);
  }

  // GLOBO: casi transparente, con un reflejo grande y el NUDO en la punta
  // de la gota. La silueta ya lo separa; esto solo lo remata.
  if (kd == 2) {
    col = mix(col, vLight, 0.28);
    float gloss = pow(max(0.0, 1.0 - length(uv - vec2(-0.34, 0.36)) * 2.1), 2.4);
    col += vec3(1.0) * gloss * 0.55;
    float knot = 1.0 - smoothstep(0.06, 0.15, length(uv - vec2(0.0, -0.86)));
    col = mix(col, vCore * 0.45, knot * 0.90);
  }

  // PIEDRA: mate y granulada. Sin especular: es lo que dice "esto no sirve".
  if (kd == 3) {
    float grain = fbm(uv * 6.0 + seed * 20.0, 3);
    col = mix(vec3(0.30, 0.32, 0.36), vec3(0.60, 0.62, 0.68), wrap);
    col *= 0.82 + grain * 0.36;
    col += vec3(0.05) * pow(1.0 - z, 3.0);
  }

  // RACIMO: los valles del trebol se oscurecen para que los tres lobulos se
  // separen tambien cuando la bola pasa por delante de algo claro.
  if (kd == 4) {
    float a2 = atan(uv.y, uv.x);
    float valley = smoothstep(-0.2, -0.9, cos(a2 * 3.0 + 1.5708));
    col = mix(col, col * 0.50, valley * 0.75 * smoothstep(0.25, 0.95, sr));
    col += vLight * (1.0 - valley) * smoothstep(0.75, 1.0, sr) * 0.16;
  }

  // LLAVE: plata + OJO DE CERRADURA calado. No tiene color propio (no rompe
  // ninguna barra), asi que aqui si se puede gastar el interior: el hueco
  // negro es la unica marca que se lee a 27 px, y es exactamente el dibujo
  // de su tarjeta. Frente a la PIEDRA, que tambien es incolora y hace lo
  // contrario: aquella es dentada y mate, esta es lisa, brillante y calada.
  if (kd == 6) {
    float head = 1.0 - smoothstep(0.20, 0.30, length(uv - vec2(0.0, 0.14)));
    // Vastago trapezoidal bajo la cabeza.
    float sw = 0.155 * (1.0 - smoothstep(0.10, -0.52, uv.y) * 0.42);
    float stem = (1.0 - smoothstep(sw, sw + 0.055, abs(uv.x)))
               * (1.0 - smoothstep(-0.46, -0.56, uv.y))
               * step(uv.y, 0.16);
    float hole = clamp(head + stem, 0.0, 1.0);
    // Reborde: el anillo exterior del calado se aclara antes de caer a
    // negro, para que el agujero no se confunda con una sombra.
    col += vec3(0.90, 0.95, 1.0) * smoothstep(0.35, 0.85, hole)
                                 * (1.0 - smoothstep(0.85, 1.0, hole)) * 0.55;
    col = mix(col, vec3(0.055, 0.065, 0.10), smoothstep(0.55, 0.95, hole) * 0.94);
  }

  // RODANTE: banda ecuatorial que GIRA. La silueta achatada ya la
  // identifica; la banda dice lo que hace (rodar) y da la velocidad.
  if (kd == 7) {
    float belt = 1.0 - smoothstep(0.10, 0.24, abs(uv.y));
    float tread = 0.5 + 0.5 * sin(uv.x * 5.5 + spin * 2.6);
    col = mix(col, col * 0.42, belt * 0.55);
    col += vLight * belt * tread * tread * 0.34;
  }

  // -------------------------------------------------------------------
  // COMODÍN (dorado): encaja con cualquier color
  // -------------------------------------------------------------------
  if (golden > 0.5) {
    // Anillo de ARCOIRIS: dice "encajo con cualquier color" sin texto.
    // Es la unica bola que rompe barras de un color distinto al suyo, asi
    // que tiene que ser imposible confundirla con una normal; si no, el
    // jugador ve romperse una barra con el color equivocado y cree que la
    // regla esta rota.
    float ra = atan(uv.y, uv.x) + uTime * 0.9;
    float band = smoothstep(0.62, 0.72, sr) * (1.0 - smoothstep(0.86, 0.96, sr));
    col = mix(col, hue2rgb(fract(ra / 6.2831)), band * 0.75);

    // Destello anisótropo que gira: lee como metal precioso.
    float ang = atan(uv.y, uv.x) + spin * 0.35 + uTime * 1.6;
    float shim = pow(max(0.0, sin(ang * 3.0)), 6.0);
    col += vec3(1.0, 0.88, 0.45) * shim * (0.35 + 0.35 * z);
    // Chispas orbitando
    float sparkle = pow(max(0.0, sin(ang * 7.0 - uTime * 4.0)), 40.0);
    col += vec3(1.0, 0.96, 0.8) * sparkle * 0.9 * smoothstep(0.55, 0.95, sr);
    col *= 1.06;
  }

  // Destello de impacto: al aplastarse, la bola se ilumina un instante.
  // GANANCIA, no pintura blanca: multiplicar los tres canales por igual deja
  // el tono intacto (mismo motivo que en BarLayer con el empuje).
  col *= 1.0 + vSquash * 0.45;
  col += vec3(1.0) * vSquash * 0.14;

  // ---- BOLA SIN ENERGIA ----
  // Ahora mismo no rompe nada: hay que barrerla o dejarla caer una ranura
  // entera para que vuelva a contar. Se apaga y pierde saturacion pero
  // conserva su tono, y el estado se refuerza por FORMA (un anillo) para
  // que se lea tambien en escala de grises.
  if (fresh < 0.5) {
    // Atenuacion CONTENIDA. A 0.52/0.70 el tablero entero se volvia crema:
    // como la mayoria de las bolas estan posadas en cualquier momento, el
    // juego perdia todo su color. La diferencia tiene que leerse sin
    // apagar la escena, y por eso el peso lo lleva el anillo (forma), no
    // la desaturacion.
    // POR LUMINANCIA, NO POR SATURACION. El croma es la regla del juego y
    // en cualquier instante la mayoria de las bolas del tablero estan
    // posadas: quitarles un 26 % de croma a casi todas es quitarselo al
    // juego. Oscurecer es una senal igual de clara, se lee tambien en
    // escala de grises y no toca el tono.
    col = saturate3(col, 0.94) * 0.72;
    float ring = smoothstep(0.78, 0.85, sr) * (1.0 - smoothstep(0.90, 0.97, sr));
    col += vec3(0.60, 0.66, 0.80) * ring * 0.42;
  } else {
    // Con energia: cantan un poco mas y llevan un halo caliente.
    col *= 1.06;
    col += vGlow * pow(1.0 - z, 5.0) * 0.22;
  }

  // El MISMO realce de croma que llevan las barras (saturate3 1.12). Bola y
  // barra salen de la misma lista de colores a proposito, asi que tienen que
  // salir tambien del mismo tratamiento: si una se satura y la otra no, el
  // jugador empareja dos colores que el motor ha separado.
  col = saturate3(col, 1.12);

  // -------------------------------------------------------------------
  // COMPOSICIÓN
  // -------------------------------------------------------------------
  vec3 outCol = vec3(0.015, 0.008, 0.035) * shadow;
  float outA = shadow * (1.0 - mask);

  outCol = mix(outCol, col, mask);
  outA = max(outA, mask);

  // Anillo doble de la GEMELA, por fuera del cuerpo. Va en el color de la
  // bola (no en blanco) para que el aro REFUERCE el color en vez de
  // competir con el: a tamano de juego el aro es mas superficie coloreada
  // que el propio contorno de la bola.
  if (kd == 8 && halo > 0.002) {
    vec3 hc = mix(vGlow, vec3(1.0), 0.30) * (fresh > 0.5 ? 1.0 : 0.72);
    float ha = halo * (1.0 - mask) * 0.92;
    outCol = mix(outCol, hc, ha);
    outA = max(outA, ha);
  }

  // Guarda NEGADA a propósito: con NaN toda comparación es falsa, así que
  // "outA < 0.004" NO descarta un fragmento corrupto y se acaba escribiendo
  // un rectángulo negro opaco en mitad del tablero. La forma negada sí lo
  // atrapa. El clamp final cierra la puerta a cualquier residuo.
  if (!(outA > 0.004)) discard;

  outCol += ditherLsb(gl_FragCoord.xy);
  gl_FragColor = vec4(clamp(outCol, 0.0, 64.0), clamp(outA, 0.0, 1.0));
}
`;class _t{constructor(e){const a=new le(1,1,1,1),t=new He;t.index=a.index,t.setAttribute("aQuad",a.attributes.position),t.instanceCount=0,this._alloc(t,aa),a.dispose(),this.material=new ce({vertexShader:gt,fragmentShader:vt,transparent:!0,depthTest:!1,depthWrite:!1,blending:je,side:Te,uniforms:{uTime:{value:0},uAA:{value:.004},uQuadScale:{value:bt},uLightDir:{value:new va(-.38,.66,.65)}}}),this.mesh=new he(t,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,e.add(this.mesh),this.geometry=t,this._c=new N,this.ghosts=[]}_alloc(e,a){const t=(o,s)=>{const i=new Ue(new Float32Array(a*s),s);return i.setUsage(Ge),e.setAttribute(o,i),i};this.aPos=t("iPos",2),this.aData=t("iData",4),this.aCore=t("iCore",3),this.aLight=t("iLight",3),this.aGlow=t("iGlow",3),this.aMisc=t("iMisc",4),this.aVel=t("iVel",2),this._n=0,this._ranges=new Map;for(const o of[this.aPos,this.aData,this.aCore,this.aLight,this.aGlow,this.aMisc,this.aVel])this._ranges.set(o,{start:0,count:0})}update(e,a,t,o=null){this.material.uniforms.uTime.value=t,this._n=0;for(let i=0;i<a.length;i++){const n=a[i];if(!n.alive)continue;const l=.05+n.id*.618%1*.95,c=n.dissolve>0?-n.dissolve:n.birth,d=o?n.matches(o):n.spec.canBreak;this._write(n.x,n.y,n.r,n.squash,n.squashNx,n.squashNy,n.palette,n.spin,n.kind,c,d?l:-l,n.vx,n.vy)}for(let i=this.ghosts.length-1;i>=0;i--){const n=this.ghosts[i];if(n.t+=e,n.t>.32){this.ghosts.splice(i,1);continue}const l=n.t/.32;this._write(n.x,n.y+l*.5,n.r*(1-l*l),0,0,1,n.pal,0,n.kind||0,1,Math.abs(n.seed)+.05,0,0)}const s=this._n;this.geometry.instanceCount=s,this._mark(this.aPos,s*2),this._mark(this.aData,s*4),this._mark(this.aCore,s*3),this._mark(this.aLight,s*3),this._mark(this.aGlow,s*3),this._mark(this.aMisc,s*4),this._mark(this.aVel,s*2)}_write(e,a,t,o,s,i,n,l,c,d,h,g=0,u=0){const f=this._n;if(f>=aa)return;if(!(Number.isFinite(e)&&Number.isFinite(a)&&Number.isFinite(t)&&Number.isFinite(o)&&Number.isFinite(s)&&Number.isFinite(i)&&Number.isFinite(g)&&Number.isFinite(u)&&Number.isFinite(d)&&Number.isFinite(h))){this.descartadas=(this.descartadas||0)+1;return}this.aPos.array[f*2]=e,this.aPos.array[f*2+1]=a,this.aData.array[f*4]=t,this.aData.array[f*4+1]=o,this.aData.array[f*4+2]=s,this.aData.array[f*4+3]=i;const m=this._c;m.setHex(n.core),this.aCore.array[f*3]=m.r,this.aCore.array[f*3+1]=m.g,this.aCore.array[f*3+2]=m.b,m.setHex(n.light),this.aLight.array[f*3]=m.r,this.aLight.array[f*3+1]=m.g,this.aLight.array[f*3+2]=m.b,m.setHex(n.glow),this.aGlow.array[f*3]=m.r,this.aGlow.array[f*3+1]=m.g,this.aGlow.array[f*3+2]=m.b,this.aMisc.array[f*4]=l,this.aMisc.array[f*4+1]=c,this.aMisc.array[f*4+2]=d,this.aMisc.array[f*4+3]=h,this.aVel.array[f*2]=g,this.aVel.array[f*2+1]=u,this._n=f+1}_mark(e,a){if(e.needsUpdate=!0,a===0)return;const t=this._ranges.get(e);t.start=0,t.count=a,e.updateRanges.push(t)}addGhost(e){this.ghosts.push({x:e.x,y:e.y,r:e.r,pal:e.palette,kind:e.kind,seed:e.id*.618%1,t:0})}setAA(e){!Number.isFinite(e)||e<=0||(this.material.uniforms.uAA.value=e)}clearGhosts(){this.ghosts.length=0}dispose(){this.geometry.dispose(),this.material.dispose()}}const D={SPARK:0,CHUNK:1,RING:2,PUFF:3,STAR:4,SHARD:5},Z=1100,yt=`
precision highp float;
attribute vec3 aQuad;
attribute vec2 iPos;
attribute vec4 iVis;    // size, rot, type, fade
attribute vec3 iCol;
attribute vec4 iExtra;  // stretch, seed, aspect, spare

varying vec2 vUv;
varying vec3 vCol;
varying vec4 vVis;
varying vec4 vExtra;

void main() {
  vUv = aQuad.xy * 2.0;             // -1..1
  vCol = iCol;
  vVis = iVis;
  vExtra = iExtra;

  float s = iVis.x;
  float a = iVis.y;
  float c = cos(a), sn = sin(a);

  // Estiramiento anisótropo: las chispas se alargan según su velocidad.
  vec2 q = aQuad.xy * s * vec2(1.0 + iExtra.x, 1.0 / (1.0 + iExtra.x * 0.55));
  q = vec2(q.x * c - q.y * sn, q.x * sn + q.y * c);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(iPos + q, 0.0, 1.0);
}
`,xt=`
precision highp float;

${Ee}

varying vec2 vUv;
varying vec3 vCol;
varying vec4 vVis;
varying vec4 vExtra;

void main() {
  float type = vVis.z;
  float fade = vVis.w;
  float seed = vExtra.y;
  vec2 p = vUv;
  float r = length(p);

  float a = 0.0;
  vec3 col = vCol;

  if (type < 0.5) {
    // ---- CHISPA: núcleo duro + halo suave ----
    a = pow(max(0.0, 1.0 - r), 2.2);
    col += vec3(1.0) * pow(max(0.0, 1.0 - r * 2.4), 3.0) * 0.9;

  } else if (type < 1.5) {
    // ---- ESCOMBRO: rectángulo redondeado con cara iluminada ----
    float d = sdRoundBox(p, vec2(0.78, 0.62), 0.24);
    a = 1.0 - smoothstep(0.0, 0.09, d);
    // Degradado de iluminación coherente con la luz global (arriba-izq)
    // normalize() de un vector nulo devuelve NaN. Con el sesgo anterior eso
    // pasaba justo en p = (-0.001, -0.001), un pixel de cada escombro.
    float pl = length(p);
    vec2 pdir = pl > 1e-5 ? p / pl : vec2(0.0, 1.0);
    float lit = clamp(dot(pdir, normalize(vec2(-0.4, 0.9))), 0.0, 1.0);
    col *= 0.62 + lit * 0.75;
    col += vec3(1.0) * (1.0 - smoothstep(0.0, 0.16, abs(d + 0.12))) * 0.30;

  } else if (type < 2.5) {
    // ---- ANILLO: onda de choque que se afina al expandirse ----
    // Grosor fino: con 0.10+0.24 el aro media 1,5 wu de grueso, 2,4 veces
    // la altura de una barra. Eso no es una onda de choque, es una pompa.
    float w = 0.035 + 0.075 * fade;
    a = smoothstep(w, 0.0, abs(r - 0.82)) * 0.90;
    col += vec3(1.0) * a * 0.45;

  } else if (type < 3.5) {
    // ---- POLVO: gaussiana suave ----
    a = exp(-r * r * 3.1) * 0.85;

  } else if (type < 4.5) {
    // ---- ESTRELLA de 4 puntas (destello de lente) ----
    vec2 q = abs(p);
    float cross = max(0.0, 1.0 - (q.x * 7.0 + q.y * 0.65))
                + max(0.0, 1.0 - (q.y * 7.0 + q.x * 0.65));
    float core = pow(max(0.0, 1.0 - r * 1.5), 4.0);
    a = clamp(cross * 0.55 + core, 0.0, 1.6);
    col += vec3(1.0) * core * 0.8;

  } else {
    // ---- ESQUIRLA DE CRISTAL: triángulo irregular translúcido ----
    float k = 0.55 + hash11(seed) * 0.35;
    vec2 q = p;
    float d = max(max(-q.y - k, q.x * 0.9 + q.y * 0.6 - k),
                  -q.x * 0.9 + q.y * 0.6 - k);
    a = (1.0 - smoothstep(0.0, 0.07, d)) * 0.85;
    // Reflejo interno del cristal
    col = mix(col, vec3(1.0), pow(max(0.0, 0.5 + 0.5 * sin((q.x + q.y) * 9.0 + seed * 20.0)), 6.0) * 0.8);
    col += vec3(1.0) * (1.0 - smoothstep(0.0, 0.10, abs(d + 0.07))) * 0.55;
  }

  a *= fade;
  // Guarda negada: atrapa NaN (ver nota en BallLayer).
  if (!(a > 0.006)) discard;
  gl_FragColor = vec4(clamp(col, 0.0, 64.0), clamp(a, 0.0, 1.0));
}
`;class ta{constructor(e,a,t){const o=new le(1,1,1,1),s=new He;s.index=o.index,s.setAttribute("aQuad",o.attributes.position),s.instanceCount=0;const i=(n,l)=>{const c=new Ue(new Float32Array(Z*l),l);return c.setUsage(Ge),s.setAttribute(n,c),c};this.aPos=i("iPos",2),this.aVis=i("iVis",4),this.aCol=i("iCol",3),this.aExtra=i("iExtra",4),this._ranges=new Map;for(const n of[this.aPos,this.aVis,this.aCol,this.aExtra])this._ranges.set(n,{start:0,count:0});this.material=new ce({vertexShader:yt,fragmentShader:xt,transparent:!0,depthTest:!1,depthWrite:!1,blending:a,side:Te,uniforms:{}}),this.mesh=new he(s,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t,e.add(this.mesh),this.geometry=s,this.count=0}begin(){this.count=0}push(e){if(!(Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.size)&&Number.isFinite(e.rot)&&Number.isFinite(e.fade)&&Number.isFinite(e.stretch)))return;const a=this.count;a>=Z||(this.aPos.array[a*2]=e.x,this.aPos.array[a*2+1]=e.y,this.aVis.array[a*4]=e.size,this.aVis.array[a*4+1]=e.rot,this.aVis.array[a*4+2]=e.type,this.aVis.array[a*4+3]=e.fade,this.aCol.array[a*3]=e.r,this.aCol.array[a*3+1]=e.g,this.aCol.array[a*3+2]=e.b,this.aExtra.array[a*4]=e.stretch,this.aExtra.array[a*4+1]=e.seed,this.count=a+1)}end(){this.geometry.instanceCount=this.count;const e=this.count;this._mark(this.aPos,e*2),this._mark(this.aVis,e*4),this._mark(this.aCol,e*3),this._mark(this.aExtra,e*4)}_mark(e,a){if(e.needsUpdate=!0,a===0)return;const t=this._ranges.get(e);t.start=0,t.count=a,e.updateRanges.push(t)}dispose(){this.geometry.dispose(),this.material.dispose()}}function At(){return{active:!1,additive:!0,x:0,y:0,vx:0,vy:0,age:0,ttl:1,size0:.2,size1:0,size:.2,rot:0,rotVel:0,r:1,g:1,b:1,type:D.SPARK,seed:0,gravity:-9,drag:1.6,stretch:0,fade:1,bounceY:-1/0}}class wt{constructor(e){this.additiveMesh=new ta(e,_a,30),this.normalMesh=new ta(e,je,25),this.pool=new Array(Z);for(let a=0;a<Z;a++)this.pool[a]=At(),this.pool[a].index=a;this._free=new Int32Array(Z);for(let a=0;a<Z;a++)this._free[a]=a;this._freeCount=Z,this._cursor=0,this._c=new N,this._c2=new N}_acquire(){if(this._freeCount>0)return this.pool[this._free[--this._freeCount]];const e=this.pool[this._cursor];return this._cursor=(this._cursor+1)%Z,e}_spawn(e,a,t,o){const s=this._acquire();return s.active=!0,s.additive=e,s.type=a,s.x=t,s.y=o,s.vx=0,s.vy=0,s.age=0,s.ttl=1,s.size0=.2,s.size1=0,s.size=.2,s.rot=0,s.rotVel=0,s.r=1,s.g=1,s.b=1,s.seed=0,s.gravity=0,s.drag=0,s.stretch=0,s.fade=1,s.bounceY=-1/0,s}_hex(e){return this._c.setHex(e),this._c}_hex2(e){return this._c2.setHex(e),this._c2}barBurst(e,a,t,o=1,s=!1){const i=this._hex(t.core),n=this._hex2(t.light),l=this._spawn(!0,D.RING,e,a);l.ttl=.24,l.size0=1,l.size1=4.2+o*.75,l.seed=Math.random(),l.r=n.r,l.g=n.g,l.b=n.b;const c=this._spawn(!0,D.PUFF,e,a);c.ttl=.26,c.size0=4.2,c.size1=.6,c.r=n.r,c.g=n.g,c.b=n.b;const d=this._spawn(!0,D.STAR,e,a);d.ttl=.2,d.size0=2.2+o*.4,d.size1=.3,d.rotVel=.6;const h=s?42:38,g=12,u=s?D.SHARD:D.CHUNK;for(let m=0;m<h;m++){const b=m%2===0?-1:1,x=m/h,w=m<8,G=5.5+Math.random()*7.5,X=b*(.15+Math.random()*.55),z=m<g,L=this._spawn(!1,u,e+b*(.5+x*4.3),a+(Math.random()-.5)*.55);L.vx=Math.cos(X)*G*b*.9+(Math.random()-.5)*1.5,L.vy=w?-1.5-Math.random()*4:1.2+Math.random()*5,L.ttl=.62+Math.random()*.4,L.size0=z?.85+Math.random()*.3:.2+Math.random()*.25,L.size1=.03,L.rot=Math.random()*6.28,L.rotVel=(Math.random()-.5)*13,L.seed=Math.random(),L.gravity=-17,L.drag=.7,L.bounceY=a-.93,L.r=i.r,L.g=i.g,L.b=i.b}const f=20+o*6;for(let m=0;m<f;m++){const b=Math.random()*Math.PI*2,x=3.5+Math.random()*9,w=this._spawn(!0,D.SPARK,e+(Math.random()-.5)*1.6,a+(Math.random()-.5)*.5);w.vx=Math.cos(b)*x,w.vy=Math.sin(b)*x*.85+1.6,w.ttl=.3+Math.random()*.42,w.size0=.11+Math.random()*.16,w.seed=Math.random(),w.gravity=-10,w.drag=2.4,w.r=n.r,w.g=n.g,w.b=n.b}}bounce(e,a,t,o,s,i){const n=Math.min(5,1+Math.floor(o*.35)),l=this._hex(t.light);for(let d=0;d<n;d++){const h=(Math.random()-.5)*1.7,g=s*Math.cos(h)-i*Math.sin(h),u=s*Math.sin(h)+i*Math.cos(h),f=1.1+Math.random()*o*.42,m=this._spawn(!0,D.SPARK,e,a);m.vx=g*f,m.vy=u*f,m.ttl=.14+Math.random()*.2,m.size0=.07+Math.random()*.09,m.seed=Math.random(),m.gravity=-7,m.drag=3.4,m.r=l.r,m.g=l.g,m.b=l.b}const c=this._spawn(!0,D.PUFF,e,a);c.vy=.4,c.ttl=.2,c.size0=.55,c.size1=1.1,c.drag=1.5,c.r=l.r*.5,c.g=l.g*.5,c.b=l.b*.5}drain(e,a,t,o,s=1){const i=1+Math.min(5,s-1)*.45,n=this._hex(o?16769162:t.light),l=this._spawn(!0,D.RING,e,a);if(l.ttl=.34,l.size0=.5,l.size1=3.4*i,l.r=n.r,l.g=n.g,l.b=n.b,s>=3){const d=this._spawn(!0,D.STAR,e,a);d.ttl=.3,d.size0=4,d.size1=.3,d.rotVel=.5}const c=Math.round((o?20:12)*i);for(let d=0;d<c;d++){const h=-Math.PI*.5+(Math.random()-.5)*Math.PI*1.35,g=2.6+Math.random()*5.5,u=this._spawn(!0,D.SPARK,e,a);u.vx=Math.cos(h+Math.PI)*g*.5,u.vy=Math.abs(Math.sin(h))*g+2.2,u.ttl=.34+Math.random()*.35,u.size0=.1+Math.random()*.14,u.seed=Math.random(),u.gravity=-6.5,u.drag=1.9,u.r=n.r,u.g=n.g,u.b=n.b}}paneHit(e,a,t){const o=t?26:9;for(let i=0;i<o;i++){const n=Math.random()*Math.PI*2,l=(t?4.5:2.2)+Math.random()*6,c=this._spawn(!1,D.SHARD,e+(Math.random()-.5)*.8,a+(Math.random()-.5)*.4);c.vx=Math.cos(n)*l,c.vy=Math.abs(Math.sin(n))*l*.8+1.5,c.ttl=.5+Math.random()*.5,c.size0=.1+Math.random()*.2,c.size1=.02,c.rot=Math.random()*6.28,c.rotVel=(Math.random()-.5)*16,c.seed=Math.random(),c.gravity=-16,c.drag=.8,c.r=.72,c.g=.88,c.b=1}const s=this._spawn(!0,D.STAR,e,a);s.ttl=t?.3:.16,s.size0=t?4:1.8,s.size1=.3,s.r=.85,s.g=.95,s.b=1}spawnTelegraph(e,a,t){const o=this._hex(t.light),s=this._spawn(!0,D.RING,e,a);s.ttl=.22,s.size0=3.4,s.size1=.45,s.r=o.r,s.g=o.g,s.b=o.b}dissolveBall(e,a,t){const o=this._hex(t.core);for(let s=0;s<7;s++){const i=Math.random()*Math.PI*2,n=this._spawn(!0,D.SPARK,e,a);n.vx=Math.cos(i)*1.6,n.vy=Math.sin(i)*1.6+.7,n.ttl=.26+Math.random()*.2,n.size0=.09,n.seed=Math.random(),n.gravity=-3.5,n.drag=2.6,n.r=o.r,n.g=o.g,n.b=o.b}}celebrate(e,a){for(let t=0;t<70;t++){const o=.72+Math.random()*.28,s=this._spawn(!1,D.CHUNK,(Math.random()-.5)*a*2,8.5+Math.random()*3);s.vx=(Math.random()-.5)*3.4,s.vy=-1.5-Math.random()*2.5,s.ttl=2.2+Math.random()*1.4,s.size0=.16+Math.random()*.16,s.size1=.14,s.rot=Math.random()*6.28,s.rotVel=(Math.random()-.5)*9,s.seed=Math.random(),s.gravity=-4.5,s.drag=.9,s.r=o,s.g=o,s.b=o*1.02}}update(e){this.additiveMesh.begin(),this.normalMesh.begin();const a=this.pool;for(let t=0;t<a.length;t++){const o=a[t];if(!o.active)continue;if(o.age+=e,o.age>=o.ttl){o.active=!1,this._free[this._freeCount++]=t;continue}const s=o.age/o.ttl;o.vy+=o.gravity*e;const i=Math.exp(-o.drag*e);o.vx*=i,o.vy*=i,o.x+=o.vx*e,o.y+=o.vy*e,o.rot+=o.rotVel*e,o.y<o.bounceY&&o.vy<0&&(o.y=o.bounceY,o.vy*=-.42,o.vx*=.72,o.rotVel*=.6,Math.abs(o.vy)<.6&&(o.bounceY=-1/0));const n=1-(1-s)*(1-s);if(o.size=o.size0+(o.size1-o.size0)*n,o.fade=s<.12?s/.12:1-(s-.12)/.88,o.fade=Math.max(0,o.fade),o.type===D.RING&&(o.fade*=1-s),o.type===D.SPARK){const l=Math.hypot(o.vx,o.vy);o.stretch=Math.min(2.6,l*.16),o.rot=Math.atan2(o.vy,o.vx)}else o.stretch=0;(o.additive?this.additiveMesh:this.normalMesh).push(o)}this.additiveMesh.end(),this.normalMesh.end()}get activeCount(){return this.additiveMesh.count+this.normalMesh.count}clear(){for(let e=0;e<this.pool.length;e++)this.pool[e].active=!1,this._free[e]=e;this._freeCount=Z,this._cursor=0,this.additiveMesh.begin(),this.additiveMesh.end(),this.normalMesh.begin(),this.normalMesh.end()}dispose(){this.additiveMesh.dispose(),this.normalMesh.dispose()}}const Et=`
precision highp float;
attribute vec3 aQuad;

uniform float uHoleX;
uniform float uHalfWidth;   // semiancho del hueco
uniform float uBottomY;     // parte superior de la barra activa
uniform float uTopY;        // borde superior de la vista

varying vec2 vUv;           // x: -1..1 a lo ancho del haz, y: 0 abajo .. 1 arriba

void main() {
  // Ensanchamos un poco para que quepa el desvanecido lateral.
  float w = uHalfWidth * 1.5;
  float h = uTopY - uBottomY;

  vUv = vec2(aQuad.x * 2.0, aQuad.y + 0.5);

  vec2 p = vec2(uHoleX + aQuad.x * 2.0 * w,
                uBottomY + (aQuad.y + 0.5) * h);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}
`,Ct=`
precision highp float;

${Ee}

varying vec2 vUv;

uniform vec3  uColor;
uniform float uTime;
uniform float uOpacity;
uniform float uAligned;     // 0..1: hay una bola cayendo alineada
uniform float uEdge;        // semiancho del hueco / semiancho del haz

void main() {
  float x = vUv.x;          // -1..1 sobre el ancho TOTAL del haz
  float y = clamp(vUv.y, 0.0, 1.0);

  // Desvanecido hacia arriba. Tiene que ser AGRESIVO: el haz debe leerse
  // como una insinuación que sale del hueco, no como una columna. Con una
  // caída suave ocupaba media pantalla de blanco y competía con las bolas,
  // que es exactamente el problema que venía a resolver.
  float fade = pow(1.0 - y, 2.6);

  // ---- Relleno interior: apenas un velo ----
  float inside = 1.0 - smoothstep(uEdge * 0.82, uEdge, abs(x));
  float fill = inside * 0.040;

  // ---- Raíles laterales: son los que dan BORDE al hueco ----
  // Es lo que impide confundirlo con la sombra entre dos filas. Finos y
  // sin llegar a blanco puro.
  float rail = sdBand(abs(abs(x) - uEdge) - 0.008, 0.0, 0.030);
  float rails = rail * 0.22;

  // ---- Flujo descendente ----
  // Marcas horizontales nítidas leían como PELDAÑOS de escalera: el haz
  // parecía una estructura sólida en mitad del tablero. Una onda suave sin
  // umbral duro lee como luz en movimiento, que es lo que queremos.
  float flow = sin(y * 34.0 - uTime * 4.2) * 0.5 + 0.5;
  float marks = flow * flow * inside * 0.030;

  // ---- Refuerzo por alineación: la bola va a entrar ----
  // Feedback positivo inmediato: el jugador ve que lo está haciendo bien
  // ANTES de que ocurra, que es cuando sirve de algo.
  float pulse = 0.5 + 0.5 * sin(uTime * 9.0);
  float boost = uAligned * (0.55 + pulse * 0.45);

  float a = (fill + rails + marks) * fade * uOpacity * (1.0 + boost * 1.9);

  vec3 col = mix(uColor, vec3(1.0), min(1.0, rails * 1.2 + boost * 0.45));

  if (!(a > 0.004)) discard;
  gl_FragColor = vec4(clamp(col * a, 0.0, 8.0), 1.0);
}
`;class kt{constructor(e){const a=new le(1,1,1,1);a.setAttribute("aQuad",a.attributes.position),this.material=new ce({vertexShader:Et,fragmentShader:Ct,transparent:!0,depthTest:!1,depthWrite:!1,blending:_a,side:Te,uniforms:{uHoleX:{value:0},uHalfWidth:{value:.9},uBottomY:{value:0},uTopY:{value:10},uColor:{value:new N(1,1,1)},uTime:{value:0},uOpacity:{value:0},uAligned:{value:0},uEdge:{value:1/1.5}}}),this.mesh=new he(a,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=15,this.mesh.visible=!1,e.add(this.mesh),this.geometry=a,this._c=new N,this._opacity=0,this._aligned=0}update(e,a,t,o,s,i=!0){const n=this.material.uniforms;n.uTime.value=s;const l=a&&i?1:0;if(this._opacity+=(l-this._opacity)*Math.min(1,e*7),this._opacity<.004){this.mesh.visible=!1;return}if(this.mesh.visible=!0,a){n.uHoleX.value=a.holeX,n.uHalfWidth.value=a.holeHalfWidth,n.uBottomY.value=a.top-.05,n.uTopY.value=o,n.uEdge.value=1/1.5;const c=a.palette;this._c.setHex(c.light),n.uColor.value.copy(this._c);let d=0;for(let h=0;h<t.length;h++){const g=t[h];if(!(!g.alive||g.vy>-.5)&&!(g.y<a.top)&&Math.abs(g.x-a.holeX)<a.holeHalfWidth-g.r*.35){d=1;break}}this._aligned+=(d-this._aligned)*Math.min(1,e*12)}n.uOpacity.value=this._opacity,n.uAligned.value=this._aligned}dispose(){this.geometry.dispose(),this.material.dispose()}}const ke=1;function ae(r){return Math.max(2,Math.floor(r/2)*2)}const Mt=`
precision highp float;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,St=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform vec2 tTexel;
uniform float uThreshold;
uniform float uSoftKnee;

void main() {
  // Box 4 taps: hace de downsample y de primer suavizado a la vez.
  vec3 c = texture2D(tDiffuse, vUv + tTexel * vec2(-1.0, -1.0)).rgb;
  c += texture2D(tDiffuse, vUv + tTexel * vec2( 1.0, -1.0)).rgb;
  c += texture2D(tDiffuse, vUv + tTexel * vec2(-1.0,  1.0)).rgb;
  c += texture2D(tDiffuse, vUv + tTexel * vec2( 1.0,  1.0)).rgb;
  c *= 0.25;

  float br = max(c.r, max(c.g, c.b));
  // Rodilla suave: los píxeles justo bajo el umbral entran gradualmente,
  // así el bloom no aparece/desaparece de golpe al moverse los objetos.
  float knee = uThreshold * uSoftKnee + 1e-5;
  float soft = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
  soft = soft * soft / (4.0 * knee);
  float contrib = max(soft, br - uThreshold) / max(br, 1e-5);

  gl_FragColor = vec4(c * contrib, 1.0);
}
`,Lt=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform vec2 uDir;      // (texelX, 0) o (0, texelY)

void main() {
  // Muestreo con offsets fraccionarios: 5 fetches = 9 taps gaussianos
  // gracias al filtrado bilineal del hardware.
  vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270270;
  c += texture2D(tDiffuse, vUv + uDir * 1.3846153846).rgb * 0.3162162162;
  c += texture2D(tDiffuse, vUv - uDir * 1.3846153846).rgb * 0.3162162162;
  c += texture2D(tDiffuse, vUv + uDir * 3.2307692308).rgb * 0.0702702703;
  c += texture2D(tDiffuse, vUv - uDir * 3.2307692308).rgb * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}
`,Tt=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse;
void main() { gl_FragColor = vec4(texture2D(tDiffuse, vUv).rgb, 1.0); }
`,Rt=`
precision highp float;
void main() { gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }
`,Ot=`
precision highp float;
uniform sampler2D tBg;
uniform vec2 uRes;
void main() { gl_FragColor = vec4(texture2D(tBg, gl_FragCoord.xy / uRes).rgb, 1.0); }
`,Dt=`
precision highp float;

${Aa}
${wa}

varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform sampler2D tBloom;
uniform sampler2D tBloom2;
uniform float uBloomStrength;
uniform float uBloom2Strength;
uniform float uVignette;
uniform float uAberration;
uniform float uGrain;
uniform float uTime;
uniform float uFlash;      // destello blanco a pantalla completa
uniform vec3  uFlashColor;
uniform vec2  uFlashPos;   // en uv: donde ocurrio el evento
uniform float uDanger;
uniform float uDesat;      // desaturación (pausa / fin de partida)
uniform float uDim;        // atenuado del fondo cuando hay menu encima
uniform vec2  uResolution;
uniform int   uBloomLevels;

void main() {
  vec2 uv = vUv;
  vec2 centered = uv - 0.5;
  float r2 = dot(centered, centered);

  // -------------------------------------------------------------------
  // ABERRACIÓN CROMÁTICA
  // Desplazamiento radial creciente hacia los bordes: imita una lente
  // real. Muy sutil — si se nota, está mal calibrada.
  // -------------------------------------------------------------------
  vec3 col;
  if (uAberration > 0.00001) {
    vec2 off = centered * r2 * uAberration * 4.0;
    col.r = texture2D(tDiffuse, uv + off).r;
    col.g = texture2D(tDiffuse, uv).g;
    col.b = texture2D(tDiffuse, uv - off).b;
  } else {
    col = texture2D(tDiffuse, uv).rgb;
  }

  // -------------------------------------------------------------------
  // BLOOM
  // -------------------------------------------------------------------
  if (uBloomLevels > 0) {
    vec3 bloom = texture2D(tBloom, uv).rgb * uBloomStrength;
    if (uBloomLevels > 1) {
      bloom += texture2D(tBloom2, uv).rgb * uBloom2Strength;
    }
    // Suma con "screen" en las altas luces: evita que el bloom lave los
    // colores saturados (el defecto clásico del bloom aditivo puro).
    //
    // EL max() NO ES DECORATIVO. Aquí el color todavía es HDR —el destino es
    // de media precisión justamente para permitir valores por encima de 1—
    // así que el factor 1 - col*0,55 se vuelve NEGATIVO en cuanto un canal pasa de
    // 1,82. A partir de ahí el bloom dejaba de sumar luz y empezaba a
    // RESTARLA, y donde más bloom había, más restaba: justo en el centro de
    // un destello. El resultado era una mancha negra con la forma del
    // fulgor —una elipse, o una raya si venía de una chispa estirada— que
    // aparecía y desaparecía con él.
    //
    // Sólo salía con varios destellos superpuestos, que es exactamente lo
    // que pasa al romper barras en cadena. Medido: ocho destellos a la vez
    // dejaban la zona en negro absoluto (brillo mínimo 0 sobre 255) durante
    // seis fotogramas.
    //
    // Con el recorte, un píxel ya saturado simplemente deja de recibir
    // bloom, que es lo que la línea pretendía desde el principio.
    // DOS recortes, no uno. El de la derecha protege el FACTOR; este
    // protege el propio bloom, que llega de una cadena de umbral capaz de
    // multiplicar por 1e5 y de dos desenfoques. Un bloom negativo resta luz
    // y el tonemap lo deja en negro puro y opaco: la misma familia de
    // fallo que ya mordio a este fichero una vez.
    col = col + max(vec3(0.0), bloom) * max(vec3(0.0), 1.0 - col * 0.55);
  }

  // -------------------------------------------------------------------
  // GRADE
  // -------------------------------------------------------------------
  col = tonemapCandy(col);
  // Saturación global casi neutra. Subirla un 14% aquí saturaba el FONDO
  // tanto como los caramelos, que es justo lo contrario de lo que se busca:
  // el croma se añade en los objetos (BarLayer y BallLayer llevan su propio
  // saturate3), no en toda la imagen.
  col = saturate3(col, 1.02);

  if (uDesat > 0.001) col = saturate3(col, 1.0 - uDesat * 0.85) * (1.0 - uDesat * 0.35);

  // Viñeta: oscurece y desatura ligeramente las esquinas, concentra la
  // mirada en la columna de juego.
  float vig = 1.0 - uVignette * smoothstep(0.16, 0.78, r2);
  col *= vig;

  // Tinte de peligro en el marco. OSCURECE y desatura: antes multiplicaba
  // el rojo por 1.25 y ACLARABA la escena justo en el momento de maxima
  // tension, subiendo el ruido visual cuando el jugador mas necesitaba
  // leer el tablero. Y se limita al borde exterior, no a media pantalla.
  //
  // LA REGLA DEL JUEGO ES EL COLOR. Reducido y estrechado todavia mas
  // (0,42..0,80 -> 0,54..0,88 y peso 0,85 -> 0,60): con la pila arriba, que
  // es cuando esto se enciende, el jugador tiene que distinguir ambar de
  // cereza en la esquina superior o pierde. Un tinte que destruye el 85 %
  // del croma de la esquina no es tension, es informacion borrada.
  if (uDanger > 0.001) {
    float lum = dot(col, vec3(0.333));
    vec3 warn = vec3(lum) * vec3(1.15, 0.42, 0.48) * 0.72;
    col = mix(col, warn, uDanger * smoothstep(0.54, 0.88, r2) * 0.60);
  }

  // Atenuado de menu: oscurece y desatura MUY suavemente el juego que se
  // esta jugando solo detras de la interfaz, para que los botones y el
  // titulo destaquen sin apagar el espectaculo.
  //
  // CON FORMA, no plano. Un velo uniforme apaga por igual la banda donde
  // hay texto (que lo necesita para leerse) y la franja central vacia, que
  // es justo donde la partida automatica tendria que verse. La interfaz del
  // menu vive arriba (titulo) y abajo (MEJOR / JUGAR); el centro se abre.
  if (uDim > 0.001) {
    float k = clamp(smoothstep(0.34, 0.08, vUv.y)
                  + smoothstep(0.58, 0.86, vUv.y), 0.0, 1.0);
    float d = uDim * mix(0.38, 1.0, k);
    col = saturate3(col, 1.0 - d * 0.30) * (1.0 - d * 0.52);
  }

  // Destello de evento (rotura, cadena, subida de nivel).
  //
  // RADIAL, no a pantalla completa. Un destello plano obliga a mantenerlo
  // bajisimo para no cegar, y aun asi lava la mitad superior de la pantalla
  // justo cuando el jugador necesita leer las bolas que caen. Concentrando
  // la energia donde ocurrio el golpe se puede subir la intensidad, se
  // siente LOCAL (que es lo que paso) y la zona de lectura queda intacta.
  //
  // Y SOBRE TODO: EL DESTELLO ILUMINA EL ESCENARIO, NO LAS PIEZAS.
  //
  // Medido: con la caida anterior (exp(-d^2*9), tope 0,45) una cadena de
  // cinco roturas desplazaba el color de CADA barra 73 unidades de
  // distancia perceptual, cuando dos colores distintos del juego solo se
  // separan 45. Es decir: durante el destello una barra ambar podia caer
  // mas cerca del verde que del ambar sin destello. Eso no es un efecto,
  // es borrar la unica informacion con la que se juega.
  //
  // Dos cambios y ninguno le quita contundencia (el hit-stop, la sacudida
  // y las particulas siguen intactos):
  //   1. la caida pasa de 9 a 34, asi que el radio a media intensidad baja
  //      de 0,28 a 0,14 de pantalla: el destello ocurre DONDE ocurrio;
  //   2. se apaga sobre lo que ya es claro. Barras y bolas son lo mas
  //      brillante de la escena y son justo lo que hay que leer por su
  //      color; el fondo, que es oscuro, recibe el destello entero.
  float fd = distance(uv, uFlashPos);
  float fk = uFlash * exp(-fd * fd * 34.0);
  if (fk > 0.0008) {
    float flum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    // La compuerta de luminancia se REAJUSTO al bajar la paleta de brillo.
    // Estaba en 0,12..0,80, calibrada contra unos colores que salian casi
    // blancos (el violeta medía 209,197,229). Con la paleta nueva el violeta
    // mide 156,87,231 —luminancia 0,20 en vez de 0,59— y caia por debajo de
    // la rampa: el destello lo desplazaba 76,9, ocho veces mas que antes.
    // Con 0,035..0,28 el desplazamiento maximo vuelve a 43,2, que sigue
    // siendo un tercio de la separacion minima entre dos colores (126), o
    // sea que el destello no puede cambiar la identidad de una pieza. El
    // fondo, cuya luminancia es 0,02-0,03, sigue recibiendo el destello
    // entero: la energia va al escenario, que es de donde no se lee nada.
    col += uFlashColor * fk * (1.0 - smoothstep(0.035, 0.28, flum));
  }

  // -------------------------------------------------------------------
  // GRANO
  // Animado por frame, en luminancia: da cohesión "de película" y ayuda
  // a disimular el banding residual.
  // -------------------------------------------------------------------
  if (uGrain > 0.0001) {
    float g = hash12(gl_FragCoord.xy + vec2(uTime * 137.0, uTime * 311.0)) - 0.5;
    col += g * uGrain * (0.35 + (1.0 - dot(col, vec3(0.333))) * 0.65);
  }

  // Lineal -> sRGB al final de todo. El dithering se aplica DESPUES de la
  // codificacion, que es donde ocurre la cuantizacion a 8 bits.
  col = linearToSRGB(col);
  col += ditherLsb(gl_FragCoord.xy + uTime);

  gl_FragColor = vec4(col, 1.0);
}
`;class Bt{constructor(e,a="high"){this.renderer=e,this.quality=a,this._scene=new ya,this._camera=new xa(-1,1,1,-1,0,1),this._geo=new le(2,2),this._quad=new he(this._geo,null),this._quad.frustumCulled=!1,this._scene.add(this._quad);const t=e.capabilities;this._type=t.isWebGL2?Ia:Na;const o={minFilter:Ye,magFilter:Ye,format:Pa,type:this._type,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this._rtOpts=o,this.sceneRT=new fe(2,2,o),this.bgRT=new fe(2,2,o),this.bgScale=1,this.bloomA=new fe(2,2,o),this.bloomB=new fe(2,2,o),this.bloomC=new fe(2,2,o),this.bloomD=new fe(2,2,o);const s=(i,n)=>new ce({vertexShader:Mt,fragmentShader:i,uniforms:n,depthTest:!1,depthWrite:!1,blending:We});this.matThreshold=s(St,{tDiffuse:{value:null},tTexel:{value:new ye},uThreshold:{value:T.bloom.threshold},uSoftKnee:{value:.6}}),this.matBlur=s(Lt,{tDiffuse:{value:null},uDir:{value:new ye}}),this.matCopy=s(Tt,{tDiffuse:{value:null}}),this.matBgQuad=new ce({vertexShader:Rt,fragmentShader:Ot,uniforms:{tBg:{value:null},uRes:{value:new ye(2,2)}},depthTest:!1,depthWrite:!1,blending:We}),this.bgQuad=new he(new le(1,1,1,1),this.matBgQuad),this.bgQuad.frustumCulled=!1,this.bgQuad.renderOrder=-1e3,this.bgQuad.visible=!1,this._bgQuadEnEscena=!1,this.matComposite=s(Dt,{tDiffuse:{value:null},tBloom:{value:null},tBloom2:{value:null},uBloomStrength:{value:T.bloom.strength},uBloom2Strength:{value:T.bloom.strength*.65},uVignette:{value:T.vignette},uAberration:{value:T.chromaticAberration},uGrain:{value:T.grain},uTime:{value:0},uFlash:{value:0},uFlashColor:{value:new N(1,1,1)},uFlashPos:{value:new ye(.5,.5)},uDanger:{value:0},uDesat:{value:0},uDim:{value:0},uResolution:{value:new ye(1,1)},uBloomLevels:{value:2}}),this.flash=0,this._flashDecay=6,this.setQuality(a)}setQuality(e){this.quality=e;const a=this.matComposite.uniforms;e==="low"?(a.uBloomLevels.value=0,a.uAberration.value=0,a.uGrain.value=0,a.uVignette.value=T.vignette*.8):e==="medium"?(a.uBloomLevels.value=1,a.uAberration.value=0,a.uGrain.value=T.grain*.6,a.uVignette.value=T.vignette):(a.uBloomLevels.value=2,a.uAberration.value=T.chromaticAberration,a.uGrain.value=T.grain,a.uVignette.value=T.vignette)}setBackgroundScale(e){this.bgScale=Math.min(1,Math.max(.25,e)),this._w&&this.setSize(this._cssW,this._cssH,this._dpr)}setSize(e,a,t){const o=Math.max(2,Math.floor(e*t)),s=Math.max(2,Math.floor(a*t));this._w=o,this._h=s,this._cssW=e,this._cssH=a,this._dpr=t,this.sceneRT.setSize(ae(o),ae(s)),this.bgRT.setSize(ae(o*this.bgScale),ae(s*this.bgScale));const i=ae(o/4),n=ae(s/4),l=ae(o/8),c=ae(s/8);this.bloomA.setSize(i,n),this.bloomB.setSize(i,n),this.bloomC.setSize(l,c),this.bloomD.setSize(l,c),this.matComposite.uniforms.uResolution.value.set(o,s)}triggerFlash(e,a,t=6,o=.45,s=null){this.flash=Math.min(o,this.flash+e),a&&this.matComposite.uniforms.uFlashColor.value.copy(a),s?this.matComposite.uniforms.uFlashPos.value.set(s.x,s.y):this.matComposite.uniforms.uFlashPos.value.set(.5,.5),this._flashDecay=t}setDanger(e){this.matComposite.uniforms.uDanger.value=e}setDesaturation(e){this.matComposite.uniforms.uDesat.value=e}setDim(e){this.matComposite.uniforms.uDim.value=Math.min(1,Math.max(0,e))}get dim(){return this.matComposite.uniforms.uDim.value}_blit(e,a){this._quad.material=e,this.renderer.setRenderTarget(a),this.renderer.clear(!0,!1,!1),this.renderer.render(this._scene,this._camera)}update(e){this.flash*=Math.exp(-e*this._flashDecay),this.flash<.002&&(this.flash=0),this.matComposite.uniforms.uFlash.value=this.flash}render(e,a,t){const o=this.renderer,s=this.matComposite.uniforms.uBloomLevels.value;if(this.bgScale<1&&this._dosPasadas?(a.layers.set(ke),o.setRenderTarget(this.bgRT),o.clear(!0,!1,!1),o.render(e,a),a.layers.set(0),this.bgQuad.visible=!1,this.matCopy.uniforms.tDiffuse.value=this.bgRT.texture,this._blit(this.matCopy,this.sceneRT),o.setRenderTarget(this.sceneRT),o.render(e,a)):this.bgScale<1?(a.layers.set(ke),o.setRenderTarget(this.bgRT),o.clear(!0,!1,!1),o.render(e,a),this._bgQuadEnEscena||(e.add(this.bgQuad),this._bgQuadEnEscena=!0),this.matBgQuad.uniforms.tBg.value=this.bgRT.texture,this.matBgQuad.uniforms.uRes.value.set(this.sceneRT.width,this.sceneRT.height),this.bgQuad.visible=!0,a.layers.set(0),o.setRenderTarget(this.sceneRT),o.clear(!0,!1,!1),o.render(e,a),this.bgQuad.visible=!1):(this.bgQuad.visible=!1,a.layers.set(0),a.layers.enable(ke),o.setRenderTarget(this.sceneRT),o.clear(!0,!1,!1),o.render(e,a)),s>0){this.matThreshold.uniforms.tDiffuse.value=this.sceneRT.texture,this.matThreshold.uniforms.tTexel.value.set(1/this.sceneRT.width,1/this.sceneRT.height),this._blit(this.matThreshold,this.bloomA);const i=this.bloomA.width,n=this.bloomA.height;if(this.matBlur.uniforms.tDiffuse.value=this.bloomA.texture,this.matBlur.uniforms.uDir.value.set(1/i,0),this._blit(this.matBlur,this.bloomB),this.matBlur.uniforms.tDiffuse.value=this.bloomB.texture,this.matBlur.uniforms.uDir.value.set(0,1/n),this._blit(this.matBlur,this.bloomA),s>1){this.bloomC.width;const l=this.bloomC.height;this.matBlur.uniforms.tDiffuse.value=this.bloomA.texture,this.matBlur.uniforms.uDir.value.set(1.6/i,0),this._blit(this.matBlur,this.bloomC),this.matBlur.uniforms.tDiffuse.value=this.bloomC.texture,this.matBlur.uniforms.uDir.value.set(0,1.6/l),this._blit(this.matBlur,this.bloomD),this.matComposite.uniforms.tBloom2.value=this.bloomD.texture}this.matComposite.uniforms.tBloom.value=this.bloomA.texture}this.matComposite.uniforms.tDiffuse.value=this.sceneRT.texture,this.matComposite.uniforms.uTime.value=t,this._quad.material=this.matComposite,o.setRenderTarget(null),o.clear(!0,!1,!1),o.render(this._scene,this._camera)}dispose(){this.sceneRT.dispose(),this.bgRT.dispose(),this.bloomA.dispose(),this.bloomB.dispose(),this.bloomC.dispose(),this.bloomD.dispose(),this._geo.dispose(),this.matThreshold.dispose(),this.matBlur.dispose(),this.matCopy.dispose(),this._bgQuadEnEscena&&this.bgQuad.parent&&this.bgQuad.parent.remove(this.bgQuad),this._bgQuadEnEscena=!1,this.bgQuad.geometry.dispose(),this.matBgQuad.dispose(),this.matComposite.dispose()}}const oa=15,It=20,Nt=17.4,Pt=6e3,Be=.25,qt=250,xe=60,sa=600,ia=2,ra=r=>Math.round(r/Be)*Be,na=106,Ht=14,jt=1.22,Ut=.4;class re{constructor(e,a={}){this.canvas=e,this.renderer=new qa({canvas:e,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:/[?&]capture=1/.test(typeof location<"u"?location.search:""),failIfMajorPerformanceCaveat:!1}),this.renderer.setClearColor(new N(722968),1),this.renderer.outputColorSpace=Ha,this.renderer.toneMapping=ja,this.renderer.autoClear=!1,this.scene=new ya,this.camera=new xa(-1,1,1,-1,-100,100),this.camera.position.z=10,this.background=new lt(this.scene),this.background.mesh.layers.set(ke),this.bars=new ft(this.scene),this.guide=new kt(this.scene),this.balls=new _t(this.scene),this.particles=new wt(this.scene),this.quality=a.quality||this._detectQuality(),this.post=new Bt(this.renderer,this.quality),this._qualityDprCap=re.dprCap(this.quality),this.post.setBackgroundScale(re.bgScale(this.quality)),this.viewHalfW=_.halfWidth,this.viewHalfH=_.halfHeight,this.safeTop=a.safeTop!=null?a.safeTop:na,this.safeBottom=a.safeBottom!=null?a.safeBottom:0,this.cssWidth=1,this.cssHeight=1,this.pixelRatio=1,this._maxPixelRatio=Math.min(T.maxPixelRatio,typeof devicePixelRatio=="number"?devicePixelRatio:1),this.trauma=0,this.vfxScale=1,this._menu=!1,this._menuPanK=.26,this._menuPan=0,this._dangerStack=0,this._dangerBalls=0,this.shakeTime=0,this._shakeX=0,this._shakeY=0,this._evColor=new N,this._evPoint={x:0,y:0},this._evUv={x:0,y:0},this.time=0,this._ft=new Float64Array(xe),this._ftSort=new Float64Array(xe),this._ftHead=0,this._ftCount=0,this._perfCheck=0,this._downgrades=0,this._stable=0,this._probing=0,this._autoQuality=a.autoQuality!==!1,this._warmup=3,this._bindEvents(),this.resize()}_detectQuality(){const e=navigator.deviceMemory||4,a=navigator.hardwareConcurrency||4;return/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"")||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent||"")?e<=2||a<=4?"low":"medium":"high"}static dprCap(e){return e==="low"?1:e==="medium"?1.5:T.maxPixelRatio}static bgScale(e){return e==="high"?1:.5}setQuality(e){this.quality=e,this.post.setQuality(e),this.post.setBackgroundScale(re.bgScale(e)),this._qualityDprCap=re.dprCap(e),this.resize()}_bindEvents(){const e=[];e.push(p.on(v.BAR_CLEARED,a=>{const t=a.bar.palette,o=a.bar.paneMaxHits>0;this.bars.addGhost(a.bar),this.particles.barBurst(a.x,a.y,t,a.chain,o),this.addTrauma(T.shake.barBreak*(1+a.chain*.35)),this.post.triggerFlash((.05+Math.min(5,a.chain)*.028)*this.vfxScale,this._evColor.setHex(t.light),15,.45,this._uv(a.x,a.y))})),e.push(p.on(v.BAR_HIT,a=>{this.particles.paneHit(a.x,a.y,a.broke),this.addTrauma(T.shake.armoredHit*(a.broke?2.2:1)),a.broke&&this.post.triggerFlash(.12*this.vfxScale,this._evColor.setRGB(.8,.92,1),14,.45,this._uv(a.x,a.y))})),e.push(p.on(v.BALL_BOUNCE,a=>{a.impulse<2.2||(this.particles.bounce(a.x,a.y,a.ball.palette,a.impulse,a.nx,a.ny),a.impulse>7&&this.addTrauma(.012*Math.min(3,a.impulse/7)))})),e.push(p.on(v.BALL_DRAINED,a=>{const t=Math.max(1,a.ball.chain||1);this.balls.addGhost(a.ball),this.particles.drain(a.x,a.y,a.ball.palette,a.ball.golden,t),this.addTrauma(.1+Math.min(5,t-1)*.09),this.background.pulseDrain((a.ball.golden?1.2:.7)*(1+(t-1)*.3))})),e.push(p.on(v.LEVEL_UP,a=>{this.background.setLevel(a.level),this.vfxScale>.6&&this.particles.celebrate(H.balls,_.halfWidth),this.addTrauma(T.shake.levelUp);const t=H.backgrounds[(a.level-1)%H.backgrounds.length];this.post.triggerFlash(.3*this.vfxScale,this._evColor.setHex(t.accent),6,.8)})),e.push(p.on(v.GAME_OVER,()=>{this.addTrauma(T.shake.gameOver),this.post.triggerFlash(.55,this._evColor.setRGB(1,.35,.45),2.2,.9)})),e.push(p.on(v.DANGER,a=>{this.background.setDanger(a.active?Math.min(1,a.ratio):0)})),e.push(p.on(v.DANGER_STACK,a=>{this._dangerStack=a.ratio,this.background.setDangerParts(this._dangerStack,this._dangerBalls||0)})),e.push(p.on(v.DANGER_BALLS,a=>{this._dangerBalls=a.ratio,this.background.setDangerParts(this._dangerStack||0,this._dangerBalls)})),e.push(p.on(v.BALL_SPAWNED,a=>{this.particles.spawnTelegraph(a.ball.x,a.ball.y-.6,a.ball.palette)})),e.push(p.on(v.BALL_DISSOLVED,a=>{this.particles.dissolveBall(a.x,a.y,a.ball.palette)})),e.push(p.on(v.COMBO,a=>{const t=Math.min(1,(a.value-1)/7);this.background.pulseDrain(.25+t*.5),this.addTrauma(.04+t*.1),a.value>=4&&this.post.triggerFlash((.05+t*.1)*this.vfxScale,this._evColor.setHex(H.golden.glow),12,.45,this._uv(a.x,a.y))})),e.push(p.on(v.BAR_PUSHED,a=>{this.addTrauma(.02+Math.min(8,a.count)*.006)})),e.push(p.on(v.GAME_START,()=>{this.particles.clear(),this.bars.clearGhosts(),this.balls.clearGhosts(),this.background.setLevel(1),this.background.setDanger(0),this.trauma=0})),this._unbind=e}setVfxScale(e){this.vfxScale=Math.min(1,Math.max(0,e)),this.setMenuMode(this.vfxScale<.6)}setMenuMode(e){const a=!!e;a!==this._menu&&(this._menu=a,this.background.setMenu(a))}addTrauma(e){this.trauma=Math.min(1,this.trauma+e*(this.vfxScale??1))}_uv(e,a){const t=this.worldToScreen(e,a,this._evPoint),o=this._evUv;return o.x=Math.min(1,Math.max(0,t.x/Math.max(1,this.cssWidth))),o.y=Math.min(1,Math.max(0,1-t.y/Math.max(1,this.cssHeight))),o}static frame(e,a,t=na,o=0){const s=e/a;let i=Math.max(_.height,_.width/s)/2;const n=i,l=_.drainY-.85;let c=0;const d=Math.max(0,Math.min(o,a*.3)),h=t>0?t+Ht:0;if(h>0&&h+d<a*.62){const u=(a-h-d)/a,f=_.ceilingY-l;f/(2*u)>i&&(c=Math.min(Ut,f/(2*u)-i),i=Math.min((f-c)/(2*u),n*jt))}const g=a>0?2*i*d/a:0;return{viewHalfW:i*s,viewHalfH:i,camY:Math.max(0,l+c+i-g),zoomOut:i/n}}setSafeTop(e){const a=Math.max(0,+e||0);Math.abs(a-this.safeTop)<.5||(this.safeTop=a,this.resize())}setSafeBottom(e){const a=Math.max(0,+e||0);Math.abs(a-this.safeBottom)<.5||(this.safeBottom=a,this.resize())}resize(){const e=this.canvas.parentElement||document.body,a=Math.max(1,e.clientWidth||window.innerWidth),t=Math.max(1,e.clientHeight||window.innerHeight);this.cssWidth=a,this.cssHeight=t;const o=re.frame(a,t,this.safeTop,this.safeBottom);this.viewHalfW=o.viewHalfW,this.viewHalfH=o.viewHalfH,this.baseCameraY=o.camY,this.cameraY=o.camY-(this._menuPan||0),this.camera.left=-this.viewHalfW,this.camera.right=this.viewHalfW,this.camera.top=this.viewHalfH,this.camera.bottom=-this.viewHalfH,this.camera.updateProjectionMatrix(),this.pixelRatio=Math.min(this._maxPixelRatio,this._qualityDprCap??T.maxPixelRatio,typeof devicePixelRatio=="number"?devicePixelRatio:1),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(a,t,!1),this.post.setSize(a,t,this.pixelRatio),this.background.setView(this.viewHalfW,this.viewHalfH,this.baseCameraY-this._menuPan);const s=Math.max(64,t*this.pixelRatio),i=2*this.viewHalfH/s*.85;this.background.setAA(i),this.bars.setAA(i),this.balls.setAA(i)}worldToScreen(e,a,t={x:0,y:0}){const o=(e-this.camera.position.x)/this.viewHalfW,s=(a-this.camera.position.y)/this.viewHalfH;return t.x=(o*.5+.5)*this.cssWidth,t.y=(1-(s*.5+.5))*this.cssHeight,t}screenToWorld(e,a,t={x:0,y:0}){const o=e/this.cssWidth*2-1,s=1-a/this.cssHeight*2;return t.x=o*this.viewHalfW+this.camera.position.x,t.y=s*this.viewHalfH+this.camera.position.y,t}update(e,a){if(this.time+=e,this.trauma>0){this.trauma=Math.max(0,this.trauma-e*2.6),this.shakeTime+=e*76;const s=this.trauma*this.trauma*.55;this._shakeX=s*.7*(Math.sin(this.shakeTime*1)*.6+Math.sin(this.shakeTime*2.31+1.7)*.4),this._shakeY=s*1.35*(Math.sin(this.shakeTime*1.37+.9)*.6+Math.sin(this.shakeTime*2.93+3.1)*.4),this.camera.rotation.z=s*.09*Math.sin(this.shakeTime*1.71+2.4)}else this._shakeX*=Math.exp(-e*12),this._shakeY*=Math.exp(-e*12),this.camera.rotation.z*=Math.exp(-e*12);const t=this._menu?this.viewHalfH*this._menuPanK:0;Math.abs(t-this._menuPan)>1e-4&&(this._menuPan+=(t-this._menuPan)*Math.min(1,e*3.4),this.background.setView(this.viewHalfW,this.viewHalfH,this.baseCameraY-this._menuPan)),this.cameraY=(this.baseCameraY||0)-this._menuPan,this.camera.position.x=this._shakeX,this.camera.position.y=this.cameraY+this._shakeY,this.background.update(e,this.time),this.post.setDanger(this.background.danger),this.post.update(e),a?(this.bars.update(e,a.activeBars,this.time),this.balls.update(e,a.activeBalls,this.time,a.topBar),this.guide.update(e,a.topBar,a.activeBalls,Math.min(_.ceilingY+.4,this.cameraY+this.viewHalfH),this.time,this.guideEnabled!==!1)):(this.bars.update(e,[],this.time),this.balls.update(e,[],this.time),this.guide.update(e,null,[],0,this.time,!1)),this.particles.update(e)}render(){this.post.render(this.scene,this.camera,this.time)}trackPerformance(e){if(!this._autoQuality)return;if(e>qt){this._ftCount=0,this._ftHead=0,this._perfCheck=0;return}if(this._warmup>0){this._warmup-=e/1e3,this._ftCount=0,this._ftHead=0,this._perfCheck=0;return}if(this._ft[this._ftHead]=e,this._ftHead=(this._ftHead+1)%xe,this._ftCount<xe&&this._ftCount++,this._perfCheck+=e,this._perfCheck<sa||this._ftCount<xe)return;this._perfCheck=0;const a=this._ftCount,t=this._ftSort;for(let n=0;n<a;n++)t[n]=this._ft[n];t.subarray(0,a).sort();const o=t[Math.min(a-1,Math.floor(a*.9))],s=Math.min(T.maxPixelRatio,this._qualityDprCap,typeof devicePixelRatio=="number"?devicePixelRatio:1),i=this.pixelRatio;if(o>It){if(this._stable=0,this._probing>0){this._maxPixelRatio=this._probing,this._probing=0,this._downgrades=ia,this.resize(),this._resetWindow(.35);return}let n=0;for(let c=0;c<a;c++)n+=t[c];n/=a;const l=Math.max(T.minPixelRatio,ra(i*Math.sqrt(oa/Math.max(n,oa))));l<i-.001?(this._maxPixelRatio=l,this.resize(),this._resetWindow(.35),this._downgrades++):this.quality!=="low"&&(this.setQuality(this.quality==="high"?"medium":"low"),this._resetWindow(1),this._downgrades++);return}if(this._probing=0,o>Nt){this._stable=0;return}this._stable+=sa,!(this._stable<Pt)&&(this._downgrades>=ia||i>=s-.001||(this._stable=0,this._probing=i,this._maxPixelRatio=Math.min(s,ra(i+Be)),this.resize(),this._resetWindow(.35)))}_resetWindow(e){this._ftCount=0,this._ftHead=0,this._perfCheck=0,this._stable=0,this._warmup=e}get info(){return{calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,particles:this.particles.activeCount,quality:this.quality,dpr:this.pixelRatio}}dispose(){this._unbind&&this._unbind.forEach(e=>e()),this.background.dispose(),this.guide.dispose(),this.bars.dispose(),this.balls.dispose(),this.particles.dispose(),this.post.dispose(),this.renderer.dispose()}}const Gt=_.halfWidth-_.wallInset-P.holeHalfWidthMin,zt=.22;class Ft{constructor(e,a){this.canvas=e,this.renderer=a,this.worldX=null,this.active=!1,this.pointerType="mouse",this.screenX=0,this.screenY=0,this.holeXProvider=null,this.holeLimitProvider=null,this._grabX=0,this._anchorX=0,this._lastX=null,this._keyLeft=!1,this._keyRight=!1,this._keyX=0,this._tmp={x:0,y:0},this._activePointerId=null,this.enabled=!0,this._rect=null,this._invalidarRect=()=>{this._rect=null},this._bind()}_rectNow(){return this._rect===null&&(this._rect=this.canvas.getBoundingClientRect()),this._rect}_holeNow(){if(this.holeXProvider){const e=this.holeXProvider();if(typeof e=="number"&&Number.isFinite(e))return e}return this._lastX}_limit(){let e=Gt;if(this.holeLimitProvider){const a=this.holeLimitProvider();typeof a=="number"&&Number.isFinite(a)&&a>0&&(e=a)}return e+zt}_bind(){const e=this.canvas,a={passive:!1};this._onDown=t=>{if(!this.enabled||this._activePointerId!==null)return;this._activePointerId=t.pointerId,this.pointerType=t.pointerType||"mouse",this.active=!0;const o=this._toWorld(t);this._grabX=o.x;const s=this._holeNow();this._anchorX=s!==null?s:o.x,this.worldX=this._anchorX,this._lastX=this._anchorX,p.emit(v.DRAG_START,{x:o.x});try{e.setPointerCapture(t.pointerId)}catch{}t.preventDefault()},this._onMove=t=>{if(!this.enabled||this._activePointerId!==t.pointerId||!this.active)return;const o=this._toWorld(t),s=this.pointerType==="touch"?1.18:1;this.worldX=this._anchorX+(o.x-this._grabX)*s,t.preventDefault()},this._onUp=t=>{if(this._activePointerId===t.pointerId){this._activePointerId=null,this.active=!1,this.worldX=null,p.emit(v.DRAG_END,{x:this._lastX??0});try{e.releasePointerCapture(t.pointerId)}catch{}}},e.addEventListener("pointerdown",this._onDown,a),window.addEventListener("pointermove",this._onMove,a),window.addEventListener("pointerup",this._onUp),window.addEventListener("pointercancel",this._onUp),this._onContext=t=>t.preventDefault(),e.addEventListener("contextmenu",this._onContext),this._onKeyDown=t=>{(t.code==="ArrowLeft"||t.code==="KeyA")&&(this._keyLeft=!0,t.preventDefault()),(t.code==="ArrowRight"||t.code==="KeyD")&&(this._keyRight=!0,t.preventDefault())},this._onKeyUp=t=>{(t.code==="ArrowLeft"||t.code==="KeyA")&&(this._keyLeft=!1),(t.code==="ArrowRight"||t.code==="KeyD")&&(this._keyRight=!1)},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("resize",this._invalidarRect),window.addEventListener("orientationchange",this._invalidarRect),window.addEventListener("scroll",this._invalidarRect,!0)}addSurface(e){!e||!this._onDown||(e.addEventListener("pointerdown",this._onDown,{passive:!1}),e.addEventListener("contextmenu",this._onContext),(this._superficies||(this._superficies=[])).push(e))}_toWorld(e){const a=this._rectNow();return this.screenX=e.clientX-a.left,this.screenY=e.clientY-a.top,this.renderer.screenToWorld(this.screenX,this.screenY,this._tmp)}update(e){if(this._keyLeft||this._keyRight){const a=(this._keyRight?1:0)-(this._keyLeft?1:0);this._keyX===0&&(this._keyX=this._holeNow()??0),this._keyX+=a*11*e;const t=this._limit();this._keyX=Math.max(-t,Math.min(t,this._keyX)),this.worldX=this._keyX}else this._keyX=0,!this.active&&this.worldX!==null&&(this.worldX=null);if(this.worldX!==null){const a=this._limit();this.worldX=Math.max(-a,Math.min(a,this.worldX)),this._lastX=this.worldX}return this.worldX}reset(){this.worldX=null,this._lastX=null,this.active=!1,this._activePointerId=null,this._keyLeft=this._keyRight=!1,this._keyX=0}setEnabled(e){this.enabled=e,e||(this.active=!1,this._activePointerId=null,this.worldX=null)}dispose(){const e=this.canvas;for(const a of this._superficies||[])a.removeEventListener("pointerdown",this._onDown),a.removeEventListener("contextmenu",this._onContext);this._superficies&&(this._superficies.length=0),e.removeEventListener("pointerdown",this._onDown),window.removeEventListener("pointermove",this._onMove),window.removeEventListener("pointerup",this._onUp),window.removeEventListener("pointercancel",this._onUp),e.removeEventListener("contextmenu",this._onContext),window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("resize",this._invalidarRect),window.removeEventListener("orientationchange",this._invalidarRect),window.removeEventListener("scroll",this._invalidarRect,!0)}}class Vt{constructor(e=.82,a=24301){this.skill=e,this.rng=new ze(a),this.reset()}reset(){this.aim=0,this.cooldown=0,this._target=null,this._barrido=1}update(e,a){const t=e.topBar;if(!t)return this.aim;if(this.cooldown-=a,this.cooldown>0)return this.aim;const o=.07+(1-this.skill)*.38;this.cooldown=o*(.7+this.rng.next()*.6);let s=null,i=1/0;const n=e.activeBalls;for(let g=0;g<n.length;g++){const u=n[g];if(!u.alive||u.asleep||!u.matches(t))continue;const f=u.y-t.top-u.r;if(f<-.2)continue;const m=f/Math.max(.5,-u.vy);m<i&&(i=m,s=u)}if(!s)return this.aim+=(this._barrido??(this._barrido=1))*3.6*o,this.aim>4.1&&(this.aim=4.1,this._barrido=-1),this.aim<-4.1&&(this.aim=-4.1,this._barrido=1),this.aim;const l=Math.min(1.5,i);let c=s.x+s.vx*l*(.35+this.skill*.45);const d=Math.max(1e-6,this.rng.next()),h=Math.sqrt(-2*Math.log(d))*Math.cos(2*Math.PI*this.rng.next());return c+=h*(1-this.skill)*1.3,this.aim=Math.max(-_.halfWidth,Math.min(_.halfWidth,c)),this.aim}}const Ae="codex",Ie={SHOW:"codex:show",CLOSED:"codex:closed"},la=W.codex,B={schema:1,maxPerRun:3,maxDebutExtra:2,minGap:25,minGapToast:8,warmup:6,dangerCeil:.7,levelUpDelay:1.9,reentry:.9,get ballTriggerY(){return _.halfHeight-1.4},rushDismiss:1.2,rushCount:2,veteranRuns:25},ca=[{id:"ball:piedra",mode:"pause",prio:10,kind:y.PIEDRA},{id:"ball:comodin",mode:"pause",prio:9,kind:y.COMODIN},{id:"ball:llave",mode:"pause",prio:9,kind:y.LLAVE},{id:"ball:pesada",mode:"pause",prio:8,kind:y.PESADA},{id:"ball:globo",mode:"pause",prio:8,kind:y.GLOBO},{id:"ball:racimo",mode:"pause",prio:8,kind:y.RACIMO},{id:"ball:rodante",mode:"pause",prio:7,kind:y.RODANTE},{id:"ball:gemela",mode:"pause",prio:7,kind:y.GEMELA},{id:"block:impacto",mode:"pause",prio:10,block:1},{id:"block:color",mode:"pause",prio:10,block:2},{id:"block:roce",mode:"pause",prio:9,block:3},{id:"block:fusible",mode:"pause",prio:9,block:4},{id:"block:compuerta",mode:"pause",prio:9,block:5},{id:"block:membrana",mode:"pause",prio:9,block:6},{id:"block:doble",mode:"pause",prio:9,block:7},{id:"bar:drift",mode:"pause",prio:7,drift:!0},{id:"ball:burst",mode:"toast",prio:6,burst:!0},{id:"ball:dissolve",mode:"pause",prio:9,onEvent:v.BALL_DISSOLVED},{id:"color:3",mode:"pause",prio:7,onLevel:2},{id:"color:4",mode:"pause",prio:7,onLevel:7},{id:"color:5",mode:"pause",prio:7,onLevel:12},{id:"color:6",mode:"pause",prio:7,onLevel:22},{id:"color:7",mode:"pause",prio:7,onLevel:26},{id:"hole:narrow",mode:"pause",prio:5,onLevel:6},{id:"danger:balls",mode:"toast",prio:4,onEvent:v.DANGER_BALLS},{id:"chain:first",mode:"toast",prio:3,onEvent:v.BAR_CLEARED,guard:r=>(r.chain||0)>=2}];class Yt{constructor(){const e=this._load();this.seen=new Set(e.seen),this.runs=e.runs,this.off=e.off,this.veteranSinHistorial=this.runs>B.veteranRuns&&this.seen.size===0,this.veteranSinHistorial&&(this.off=!0),this._reset(),this._bindEvents();try{const a=new URLSearchParams(globalThis.location?.search||"");if(a.has("codex")){const t=a.get("codex");t==="reset"&&this.reiniciar(),t==="off"&&(this.off=!0)}}catch{}}_reset(){this._openId&&this._marcarVisto(this._openId),this._runShown=new Set,this._shownThisRun=0,this._runT=0,this._cool=0,this._coolToast=0,this._openId=null,this._openFor=0,this._rush=0,this._offRun=!1,this._pendientes=[],this._lastActiveId=0,this._lastLevel=1,this._levelPending=0,this._levelWait=0,this._settled=new Set,this._spawnFrame=new Map}startRun(){this._reset(),this.runs+=1,this._save()}_bindEvents(){for(const e of ca)e.onEvent&&p.on(e.onEvent,a=>{this.off||this.seen.has(e.id)||this._runShown.has(e.id)||e.guard&&!e.guard(a||{})||this._pendientes.push({p:e,x:a?.x??0,y:a?.y??0,r:0})});p.on(v.BALL_SPAWNED,()=>{this._spawnFrame.set(this._frameId,(this._spawnFrame.get(this._frameId)||0)+1)}),this._frameId=0}update(e,a,t){if(this._frameId++,this._openId)return this._openFor+=e,!1;if(t!==A.PLAYING||this.off||this._offRun||(this._runT+=e,this._cool>0&&(this._cool-=e),this._coolToast>0&&(this._coolToast-=e),a.level!==this._lastLevel&&(this._lastLevel=a.level,this._levelPending=a.level,this._levelWait=B.levelUpDelay),this._levelWait>0&&(this._levelWait-=e),this._runT<B.warmup)||(a.dangerRatio||0)>B.dangerCeil)return!1;const o=this._cool<=0,s=o&&this._shownThisRun<B.maxPerRun,i=o&&this._shownThisRun<B.maxPerRun+B.maxDebutExtra,n=this._coolToast<=0;if(!i&&!n)return!1;const l=this._buscar(a,s,i,n);return l?(this._disparar(l.p,l.hit),l.p.mode==="pause"):!1}_buscar(e,a,t,o){const s=this._estrenosDe(e.level);let i=null,n=-1;const l=(c,d)=>{if(!d||this.seen.has(c.id)||this._runShown.has(c.id))return;const h=s.has(c.id);if(c.mode!=="pause"){if(!o)return}else if(h?!t:!a)return;const g=c.prio+(h?6:0);g>n&&(i={p:c,hit:d},n=g)};for(const c of this._pendientes)l(c.p,c);this._pendientes.length=0;for(const c of ca)c.onEvent||this.seen.has(c.id)||this._runShown.has(c.id)||l(c,this._evaluar(c,e));return i}_estrenosDe(e){if(this._estrenoNivel===e)return this._estrenoSet;const a=new Set;try{const t=E.debutBlock?.(e);if(t){const s=Object.keys(C).find(i=>C[i]===t);s&&a.add(`block:${s.toLowerCase()}`)}const o=E.debutKind?.(e);if(o>=0){const s=Object.keys(y).find(i=>y[i]===o);s&&a.add(`ball:${s.toLowerCase()}`)}}catch{}return this._estrenoNivel=e,this._estrenoSet=a,a}_evaluar(e,a){if(e.kind!==void 0){if(e.kind===void 0||e.kind<0)return null;for(const t of a.activeBalls)if(!(!t.alive||t.kind!==e.kind)&&!(t.y>B.ballTriggerY))return{x:t.x,y:t.y,r:t.r};return null}if(e.block!==void 0){const t=a.topBar;return!t||!t.alive||(t.blockType||0)!==e.block||!(t.paneHits>0)?null:{x:t.holeX,y:t.y,r:(t.holeHalfWidth||1)*1.4}}if(e.drift){for(const t of a.activeBars)if(!(!t.alive||!(t.drift>0))&&t!==a.topBar&&!(Math.abs(t.y-t.targetY)>.02))return{x:t.holeX,y:t.y,r:(t.holeHalfWidth||1)*1.4};return null}if(e.burst){let t=0;for(const o of a.activeBalls)o.alive&&o.y<=B.ballTriggerY&&o.y>_.halfHeight-4.5&&t++;return t>=2?{x:0,y:_.halfHeight-2.4,r:2.2}:null}if(e.onLevel!==void 0){if(this._levelPending!==e.onLevel||this._levelWait>0)return null;const t=a.topBar;return{x:t?t.holeX:0,y:t?t.y:0,r:0}}return null}_disparar(e,a){this._runShown.add(e.id),e.mode==="pause"?(this._openId=e.id,this._openFor=0,this._shownThisRun+=1,this._cool=B.minGap,this._coolToast=Math.max(this._coolToast,B.minGapToast)):this._coolToast=B.minGapToast,e.onLevel!==void 0&&(this._levelPending=0),p.emit(Ie.SHOW,{id:e.id,mode:e.mode,x:a.x||0,y:a.y||0,r:a.r||0}),e.mode!=="pause"&&this._marcarVisto(e.id)}close(){if(!this._openId)return;const e=this._openId,a=this._openFor;this._openId=null,this._marcarVisto(e),a<B.rushDismiss?(this._rush+=1,this._rush>=B.rushCount&&(this._offRun=!0)):this._rush=0,p.emit(Ie.CLOSED,{id:e})}_marcarVisto(e){this.seen.add(e),this._save()}get ofreceApagar(){return this._shownThisRun>=2||this.seen.size>=2}setEnabled(e){this.off=!e,this._save()}reiniciar(){this.seen.clear(),this.off=!1,this._rush=0,this._runShown=new Set,this._shownThisRun=0,this._save()}_load(){const e={v:B.schema,seen:[],off:!1,runs:0};try{const a=globalThis.localStorage?.getItem(la),t=a?JSON.parse(a):null;return!t||t.v!==B.schema||!Array.isArray(t.seen)?e:{v:B.schema,seen:t.seen.filter(o=>typeof o=="string"),off:t.off===!0,runs:Number.isFinite(t.runs)?t.runs:0}}catch{return e}}_save(){try{globalThis.localStorage?.setItem(la,JSON.stringify({v:B.schema,seen:[...this.seen],off:this.off,runs:this.runs}))}catch{}}}const ha=25;class Wt{constructor(e=W.scores){this.id="local",this.nombre="En este aparato",this._clave=e,this._lista=this._cargar()}disponible(){return!0}identificado(){return!0}async entrar(){return!0}_cargar(){try{const e=globalThis.localStorage?.getItem(this._clave),a=e?JSON.parse(e):null;return Array.isArray(a)?a.filter(t=>t&&Number.isFinite(t.score)).map(t=>({score:Math.round(t.score),nivel:Number.isFinite(t.nivel)?t.nivel:1,fecha:Number.isFinite(t.fecha)?t.fecha:0,logros:Array.isArray(t.logros)?t.logros.filter(o=>typeof o=="string").slice(0,12):[]})).sort((t,o)=>o.score-t.score).slice(0,ha):[]}catch{return[]}}_guardar(){try{globalThis.localStorage?.setItem(this._clave,JSON.stringify(this._lista))}catch{}}async enviar(e,a={}){const t={score:Math.round(e),nivel:a.nivel||1,fecha:a.fecha||0,logros:Array.isArray(a.logros)?a.logros.slice(0,12):[]};this._lista.push(t),this._lista.sort((s,i)=>i.score-s.score),this._lista=this._lista.slice(0,ha),this._guardar();const o=this._lista.indexOf(t)+1;return{puesto:o||0,total:this._lista.length,esMejor:o===1}}async top(e=10){return this._lista.slice(0,e).map((a,t)=>({puesto:t+1,score:a.score,nivel:a.nivel,fecha:a.fecha,logros:a.logros||[],yo:!0}))}async puestoDe(e){let a=1;for(const t of this._lista)t.score>e&&a++;return a}borrar(){this._lista=[],this._guardar()}}class Xt{constructor(){this.local=new Wt,this.online=null,this.nube=null}registrarNube(e){e&&typeof e.top=="function"&&(this.nube=e)}hayNube(){try{return!!(this.nube&&this.nube.disponible())}catch{return!1}}registrarOnline(e){e&&typeof e.enviar=="function"&&(this.online=e)}hayOnline(){try{return!!(this.online&&this.online.disponible())}catch{return!1}}hayOnlineConfigurado(){try{return!!(this.online&&(typeof this.online.configurado=="function"?this.online.configurado():this.online.disponible()))}catch{return!1}}async enviar(e,a={},t=null){const o=await this.local.enviar(e,a);return this.hayOnline()&&Promise.resolve().then(()=>this.online.enviar(e,a)).catch(()=>{}),this.hayNube()&&Promise.resolve().then(()=>this.nube.enviar(e,a,t)).catch(()=>{}),o}}function zo(r){return r>0?"rank.worldRank":r<0?"rank.worldPending":"rank.noWorldScore"}function Qt(r){const e=r||[],a=new Map;let t=!0;for(const o of e){const s=Number(o.puesto)||0;if(s<=0){t=!1;break}if(a.has(s)&&a.get(s)!==o.score){t=!1;break}a.set(s,o.score)}return e.map((o,s)=>t?{...o,puesto:Number(o.puesto),aprox:!1}:{...o,puesto:s+1,aprox:!0})}function Kt(r,e,a,t=""){const o=typeof t=="string"?{id:t}:t||{},s=o.id||"",i=o.nombre||"",n=[],l=new Map,c=u=>!!u.yo||!!s&&(u.playerId||u.id)===s||!!i&&u.nombre===i,d=u=>{const f=u.playerId||u.id||"",m=u.nombre||"";return f&&l.get(`id:${f}`)||m&&l.get(`nombre:${m}`)||c(u)&&l.get("yo")||null},h=(u,f)=>{const m=f.playerId||f.id||"",b=f.nombre||"";m&&l.set(`id:${m}`,u),b&&l.set(`nombre:${b}`,u),u.yo&&l.set("yo",u)},g=(u,f)=>{if(!u)return;const m=Number(u.score)||0;if(m<=0)return;let b=d(u);b||(b={score:0,nombre:"",avatar:"",logros:[],yo:!1,verificada:!1},n.push(b)),!b.nombre&&u.nombre&&(b.nombre=u.nombre),!b.avatar&&u.avatar&&(b.avatar=u.avatar),!b.logros?.length&&u.logros?.length&&(b.logros=u.logros),c(u)&&(b.yo=!0),m>b.score&&(b.score=m,b.verificada=f),h(b,u)};for(const u of r||[])g(u,!0);for(const u of e||[])g(u,!1);return a&&(s||i)&&g({playerId:s,nombre:i,avatar:o.avatar||"",score:a.score,yo:!0},!1),n.sort((u,f)=>f.score-u.score).map((u,f)=>({...u,puesto:f+1}))}const Ca={CHANGED:"i18n:changed"},Me=[{id:"en",nombre:"English",corto:"EN"},{id:"es",nombre:"Español",corto:"ES"}],Le="en",te={en:{"menu.tagline":"Slip the balls through. Break the bars.","menu.play":"PLAY","menu.best":"BEST","menu.help":"How to play","menu.rank":"Leaderboard","menu.sound":"Sound","menu.music":"Music","menu.haptics":"Vibration","menu.language":"Language","menu.exit":"Quit","hud.level":"LEVEL","hud.combo":"COMBO","hud.pause":"Pause","hud.danger":"DANGER!","pad.hint":"Drag here without covering the board","pad.label":"Steering bar","levelup.kicker":"LEVEL UP","levelup.level":"LEVEL {n}","pause.title":"PAUSED","pause.resume":"RESUME","pause.restart":"RESTART","pause.menu":"MENU","pause.musicTheme":"MUSIC","pause.musicChange":"Change the music","over.title":"GAME OVER","over.aria":"Game over","over.record":"NEW RECORD!","over.score":"SCORE","over.best":"Best","over.retry":"RETRY","over.menu":"MENU","over.rank":"LEADERBOARD","over.level":"Level","over.bars":"Bars","over.bestChain":"Best chain","over.bestCombo":"Best combo","over.time":"Time","over.reasonStack":"The stack reached the top.","over.reasonBalls":"The balls piled up to the top.","revive.title":"KEEP GOING?","revive.aria":"Continue this run","revive.what":"The top three bars get swept away.","revive.watch":"WATCH AN AD, KEEP PLAYING","revive.free":"KEEP PLAYING","revive.unlocked":"You own the unlock, so no ad.","revive.once":"Once per run.","revive.no":"No thanks","revive.failed":"The ad didn't finish, so the run ends here.","shop.title":"UNLOCK EVERYTHING","shop.aria":"Unlock everything","shop.once":"One payment. No subscription, nothing recurring.","shop.themes":"All {n} music themes","shop.noads":"Carry on after dying without watching an ad","shop.future":"And whatever gets added later","shop.fair":"It changes nothing about how the game plays: same bars, same balls, same leaderboard.","shop.buy":"UNLOCK","shop.buyPrice":"UNLOCK · {price}","shop.later":"Not now","shop.thanks":"Thank you. Everything is unlocked.","shop.failed":"The purchase didn't go through.","shop.locked":"{n} more themes","shop.lockedOne":"1 more theme","menu.shop":"Unlock everything","menu.privacy":"Privacy options","rank.title":"LEADERBOARD","rank.empty":"No runs yet. Play one and it will show up here.","rank.level":"level","rank.worldRank":"You are ranked {n} in the world.","rank.worldPending":"Your score is in. Google has not ranked you yet.","rank.rankApprox":"Position within this list. Google has not given this player an official world rank yet.","rank.hiddenProfile":"Other players cannot see you yet. Open the Google leaderboard below, tap Settings and turn on «Show off your score». Everyone has it off until they turn it on — that is why so few names appear here.","rank.noWorldScore":"Send a run to enter the world leaderboard.","rank.openWorld":"OPEN WORLD LEADERBOARD","rank.runAchievements":"Unlocked in this run","rank.world":"World","rank.device":"This device","rank.worldEmpty":"Nobody on the world board yet. Be the first.","rank.worldLoading":"Asking Google…","rank.worldOffline":"Could not reach the world board. Your runs are below.","rank.signIn":"SIGN IN WITH GOOGLE","rank.signInWhy":"Sign in to appear on the world board.","rank.noRunAchievements":"no achievements this run","profile.title":"YOUR PROFILE","profile.open":"Profile and achievements","profile.progress":"{a} of {b} achievements","profile.best":"Best score","profile.runs":"Runs played","profile.topLevel":"Highest level","profile.done":"Unlocked","profile.todo":"Still locked","profile.allDone":"Every achievement unlocked. Nothing left to hide.","profile.noneYet":"Nothing unlocked yet. Play a run and they start falling.","profile.account":"Google Play Games","menu.guide":"Field guide","guide.title":"Field guide","guide.balls":"Balls","guide.bars":"Bars","guide.rules":"Rules of the board","guide.level":"Level {n}","guide.level1":"From the start","guide.anytime":"Any time","guide.seen":"Already met","guide.ahead":"Not yet","guide.lead":"Everything that can turn up, in the order it turns up.","profile.signedOut":"Not signed in. Your runs stay on this phone.","common.close":"Close","common.next":"NEXT","common.gotIt":"GOT IT!","common.continue":"CONTINUE","common.new":"NEW","common.howToPlay":"HOW TO PLAY","common.achievement":"ACHIEVEMENT!","common.chain":"CHAIN x{n}","common.combo":"COMBO x{n}","common.amazing":"Amazing!","common.redHot":"RED HOT!","common.narrower":"The gap gets narrower","common.faster":"The bars rise faster","tut.drag.title":"Hold and drag","tut.drag.body":"Press and hold anywhere, then drag to move the gap in the top bar. Let go and it stays put. Use the bar at the bottom and your hand never covers the board.","tut.drag.aria":"A finger holds down and drags, and the gap in the bar follows it","tut.colour.title":"Match the colour","tut.colour.body":"A bar breaks when a ball of ITS colour goes through. That is the only rule, and it works on any bar.","tut.colour.aria":"A green ball goes through the green bar and breaks it; a pink one stays on top","tut.stack.title":"Keep them down","tut.stack.body":"Every new bar pushes the stack upwards. If it reaches the ceiling, the run is over.","tut.stack.aria":"The bars pile upwards; if they reach the ceiling the run ends","codex.ball_comodin.title":"Wildcard ball","codex.ball_comodin.body":"The gold one matches any colour. Save it for the bar that keeps beating you.","codex.ball_comodin.aria":"A gold ball works on a green bar just as well as on a pink one","codex.ball_pesada.title":"Heavy ball","codex.ball_pesada.body":"Bigger, and it falls a lot faster. You get less time to line the gap up.","codex.ball_pesada.aria":"A large ball drops much faster than a normal one and reaches the bar sooner","codex.ball_globo.title":"Balloon ball","codex.ball_globo.body":"It drifts down and bounces a lot, so it stays in play longer. You get more than one go.","codex.ball_globo.aria":"A light ball floats down and bounces off the bar several times instead of settling","codex.ball_piedra.title":"Stone ball","codex.ball_piedra.body":"It has no colour, so it breaks nothing. Drain it to the bottom to get it out of the way.","codex.ball_piedra.aria":"A grey stone ball does not break the bar: it sits on top and gets in the way","codex.ball_racimo.title":"Cluster ball","codex.ball_racimo.body":"Break a bar and it splits into three balls of its colour. Great for chains, but it fills the board.","codex.ball_racimo.aria":"A ball goes through the bar and splits into three smaller balls of the same colour","codex.ball_llave.title":"Key ball","codex.ball_llave.body":"It breaks no bars, but opens any lock in one touch. Spend it on the lock holding you up.","codex.ball_llave.aria":"A silver key-shaped ball opens the lock on a bar without breaking the bar","codex.ball_rodante.title":"Roller ball","codex.ball_rodante.body":"Barely any friction: instead of settling it rolls along the bar. Good for a distant gap.","codex.ball_rodante.aria":"A flattened ball rolls along the bar until it reaches the gap and slips through","codex.ball_gemela.title":"Twin balls","codex.ball_gemela.body":"They arrive in pairs, same colour. They are the ammunition for locks that want two hits.","codex.ball_gemela.aria":"Two identical balls of the same colour fall together, joined by a thread of light","codex.ball_dissolve.title":"Balls expire","codex.ball_dissolve.body":"Every ball lasts a few seconds, then shrinks and vanishes. Use it while it is still whole.","codex.ball_dissolve.aria":"A ball that has been on the board a while shrinks away until it is gone","codex.ball_burst.title":"Balls in pairs","codex.ball_burst.body":"From now on two balls drop at once. Pick the one you are aiming at before they arrive.","codex.ball_burst.aria":"Two balls of different colours fall at the same time towards the same bar","codex.block_impacto.title":"Armour","codex.block_impacto.body":"Glass covers the gap. Break it with any two balls, or with one heavy ball in a single hit.","codex.block_impacto.aria":"A pane of glass with two rivets covers the gap; one hit cracks it and the second breaks it","codex.block_color.title":"Colour lock","codex.block_color.body":"Only a ball in the bar colour opens it. Others bounce off: the eye in the middle says which.","codex.block_color.aria":"A lock with an eye in the bar colour turns away a ball of another colour and opens for its own","codex.block_roce.title":"Frost","codex.block_roce.body":"No need to hit it: a ball of its colour grazing over the top is enough to melt it away.","codex.block_roce.aria":"A thin sheet of frost covers the gap and melts when a ball of the same colour grazes past","codex.block_fusible.title":"Timed gate","codex.block_fusible.body":"It opens on its own when its countdown runs out. Work another bar and come back in time.","codex.block_fusible.aria":"An arc around the gap drains away and, once it runs out, the gate opens by itself","codex.block_compuerta.title":"Top gate","codex.block_compuerta.body":"Sealed while the bar waits below, it opens once the bar reaches the top. It cuts chains dead.","codex.block_compuerta.aria":"A solid plate seals the gap while the bar climbs the stack and splits open at the top","codex.block_membrana.title":"Membrane","codex.block_membrana.body":"One hit opens it, but it seals itself again within seconds. Have the right colour ready first.","codex.block_membrana.aria":"Concentric rings open when they are hit and close again if nobody goes through","codex.block_doble.title":"Double lock","codex.block_doble.body":"It wants two hits back to back, with barely a pause. Take too long and it rearms.","codex.block_doble.aria":"Two lights on the lock go out after two quick hits; take too long and they come back on","codex.color_3.title":"Third colour","codex.color_3.body":"A new colour joins in. Every bar still needs a ball of its own colour to break.","codex.color_3.aria":"Three different colours of bar and ball appear","codex.color_4.title":"Fourth colour","codex.color_4.body":"Four colours on the board now. Check the colour of the top bar before you move the gap.","codex.color_4.aria":"Four different colours of bar and ball appear","codex.color_5.title":"Fifth colour","codex.color_5.body":"All five colours are in play. The ball you need is scarce now, so do not waste any.","codex.color_5.aria":"All five different colours of bar and ball appear","codex.color_6.title":"Sixth colour","codex.color_6.body":"Yellow joins in. Six colours means the ball you want turns up less often than ever: chain, or wait.","codex.color_6.aria":"All six different colours of bar and ball appear, including yellow","codex.color_7.title":"Seventh colour","codex.color_7.body":"Teal makes seven. One loose ball in seven is the one you need, so stop waiting for it and build chains.","codex.color_7.aria":"All seven different colours of bar and ball appear, including teal","codex.bar_drift.title":"Drifting gap","codex.bar_drift.body":"The gap slides on its own while the bar waits below. It settles once it reaches the top.","codex.bar_drift.aria":"The gap of a bar waiting in the stack swings from side to side on its own","codex.hole_narrow.title":"The gap shrinks","codex.hole_narrow.body":"The gap is narrower than it was at the start. Line it up early, not right over the ball.","codex.hole_narrow.aria":"The gap in the bar is now narrower than it was at the start","codex.danger_balls.title":"Board full","codex.danger_balls.body":"You lose if the balls pile up to the ceiling. Sweep the gap side to side to drain them.","codex.danger_balls.aria":"Balls build up on top of the bar and reach the red line at the ceiling","codex.chain_first.title":"Chain reaction","codex.chain_first.body":"One ball through several bars in a row multiplies your points. Line up the gaps in the stack.","codex.chain_first.aria":"A ball goes through two bars in a row because their gaps are lined up","logro.primera-cadena.name":"Two in one","logro.primera-cadena.hint":"Break two bars with the same ball.","logro.cadena-cinco.name":"Cascade","logro.cadena-cinco.hint":"Break five bars with the same ball.","logro.combo-ocho.name":"No breather","logro.combo-ocho.hint":"Reach the top combo.","logro.nivel-diez.name":"Halfway up","logro.nivel-diez.hint":"Reach level 10.","logro.nivel-veinte.name":"All the way up","logro.nivel-veinte.hint":"Reach level 20.","logro.cerrajero.name":"Locksmith","logro.cerrajero.hint":"Open all seven kinds of lock.","logro.llavero.name":"The right key","logro.llavero.hint":"Open a colour lock with a key ball.","logro.sin-piedra.name":"Clear ground","logro.sin-piedra.hint":"Drain five stones in one run.","logro.limpio.name":"Clean board","logro.limpio.hint":"Leave the board with no loose balls past level 5.","tema.original.nombre":"Original","tema.original.caracter":"Background texture. Never in the way, never remembered.","tema.epico.nombre":"Epic","tema.epico.caracter":"The biggest of them. Feels like a quest.","tema.arcade.nombre":"Arcade","tema.arcade.caracter":"The catchiest. It sticks, for better or worse.","tema.neon.nombre":"Neon","tema.neon.caracter":"Best match for how the game looks. Sleek, not epic.","tema.aventura.nombre":"Adventure","tema.aventura.caracter":"Epic without the solemnity. The brightest with a tune.","tema.cristal.nombre":"Crystal","tema.cristal.caracter":"Warm and wooden. The calmest, but you still hum it.","tema.cinetico.nombre":"Kinetic","tema.cinetico.caracter":"Constant drive. Closest to a mobile arcade.","tema.orquestal.nombre":"Orchestral","tema.orquestal.caracter":"The truly epic one. Orchestra meets synth.","tema.pulso.nombre":"Pulse","tema.pulso.caracter":"Electronic and tense. Builds pressure without rushing.","tema.pulso-amplio.nombre":"Pulse · Wide","tema.pulso-amplio.caracter":"It breathes. Fewer hits, more room, the tune holds.","tema.pulso-garra.nombre":"Pulse · Claw","tema.pulso-garra.caracter":"Aggressive and driving. The one that pushes hardest.","tema.pulso-cristal.nombre":"Pulse · Crystal","tema.pulso-cristal.caracter":"Bright without losing the drive. The least dark.","tema.aurora.nombre":"Aurora","tema.aurora.caracter":"Luminous and hopeful. Epic up top, not down low."},es:{"menu.tagline":"Cuela las bolas. Rompe las barras.","menu.play":"JUGAR","menu.best":"MEJOR","menu.help":"Cómo se juega","menu.rank":"Clasificación","menu.sound":"Sonido","menu.music":"Música","menu.haptics":"Vibración","menu.language":"Idioma","menu.exit":"Salir","hud.level":"NIVEL","hud.combo":"COMBO","hud.pause":"Pausa","hud.danger":"¡PELIGRO!","pad.hint":"Arrastra aquí sin tapar el tablero","pad.label":"Barra de control","levelup.kicker":"SUBES DE NIVEL","levelup.level":"NIVEL {n}","pause.title":"PAUSA","pause.resume":"REANUDAR","pause.restart":"REINICIAR","pause.menu":"MENÚ","pause.musicTheme":"MÚSICA","pause.musicChange":"Cambiar la música","over.title":"FIN","over.aria":"Fin de la partida","over.record":"¡NUEVO RÉCORD!","over.score":"PUNTUACIÓN","over.best":"Mejor","over.retry":"REINTENTAR","over.menu":"MENÚ","over.rank":"CLASIFICACIÓN","over.level":"Nivel","over.bars":"Barras","over.bestChain":"Mejor cadena","over.bestCombo":"Mejor combo","over.time":"Duración","over.reasonStack":"La pila llegó al techo.","over.reasonBalls":"Las bolas se amontonaron hasta arriba.","revive.title":"¿SIGUES?","revive.aria":"Continuar la partida","revive.what":"Se barren las tres barras de arriba.","revive.watch":"VER UN ANUNCIO Y SEGUIR","revive.free":"SEGUIR","revive.unlocked":"Lo tienes desbloqueado: sin anuncio.","revive.once":"Una vez por partida.","revive.no":"No, gracias","revive.failed":"El anuncio no ha terminado, así que la partida acaba aquí.","shop.title":"DESBLOQUEA TODO","shop.aria":"Desbloquear todo","shop.once":"Un solo pago. Ni suscripción ni nada que se repita.","shop.themes":"Los {n} temas musicales","shop.noads":"Seguir tras morir sin ver ningún anuncio","shop.future":"Y lo que se añada más adelante","shop.fair":"No cambia nada de cómo se juega: las mismas barras, las mismas bolas y la misma clasificación.","shop.buy":"DESBLOQUEAR","shop.buyPrice":"DESBLOQUEAR · {price}","shop.later":"Ahora no","shop.thanks":"Gracias. Ya está todo desbloqueado.","shop.failed":"La compra no se ha completado.","shop.locked":"{n} temas más","shop.lockedOne":"1 tema más","menu.shop":"Desbloquear todo","menu.privacy":"Opciones de privacidad","rank.title":"CLASIFICACIÓN","rank.empty":"Todavía no hay partidas. Juega una y aparecerá aquí.","rank.level":"nivel","rank.worldRank":"Vas en el puesto {n} del mundo.","rank.worldPending":"Tu marca está enviada. Google todavía no te ha dado puesto.","rank.rankApprox":"Posición dentro de esta lista. Google todavía no le ha dado a este jugador un puesto mundial oficial.","rank.hiddenProfile":"Los demás jugadores todavía no te ven. Abre la clasificación de Google aquí abajo, pulsa Ajustes y activa «Presume de tu puntuación». Viene apagado para todo el mundo hasta que se enciende: por eso aparecen tan pocos nombres.","rank.noWorldScore":"Envía una partida para entrar en la clasificación mundial.","rank.openWorld":"VER CLASIFICACIÓN MUNDIAL","rank.runAchievements":"Conseguidos en esta partida","rank.world":"Mundial","rank.device":"Este aparato","rank.worldEmpty":"Todavía no hay nadie en la mundial. Sé el primero.","rank.worldLoading":"Preguntando a Google…","rank.worldOffline":"No se pudo llegar a la mundial. Abajo están tus partidas.","rank.signIn":"ENTRAR CON GOOGLE","rank.signInWhy":"Entra para aparecer en la clasificación mundial.","rank.noRunAchievements":"sin logros en esta partida","profile.title":"TU PERFIL","profile.open":"Perfil y logros","profile.progress":"{a} de {b} logros","profile.best":"Mejor puntuación","profile.runs":"Partidas jugadas","profile.topLevel":"Nivel más alto","profile.done":"Conseguidos","profile.todo":"Por desbloquear","profile.allDone":"Todos los logros desbloqueados. No queda nada escondido.","profile.noneYet":"Todavía no hay ninguno. Juega una partida y empiezan a caer.","profile.account":"Google Play Juegos","menu.guide":"Guía","guide.title":"Guía","guide.balls":"Bolas","guide.bars":"Barras","guide.rules":"Reglas del tablero","guide.level":"Nivel {n}","guide.level1":"Desde el principio","guide.anytime":"En cualquier momento","guide.seen":"Ya la has visto","guide.ahead":"Todavía no","guide.lead":"Todo lo que puede aparecer, en el orden en que aparece.","profile.signedOut":"Sin sesión. Tus partidas se quedan en este teléfono.","common.close":"Cerrar","common.next":"SIGUIENTE","common.gotIt":"¡ENTENDIDO!","common.continue":"SEGUIR","common.new":"NUEVO","common.howToPlay":"CÓMO SE JUEGA","common.achievement":"¡LOGRO!","common.chain":"¡CADENA x{n}!","common.combo":"¡COMBO x{n}!","common.amazing":"¡Increíble!","common.redHot":"¡AL ROJO VIVO!","common.narrower":"El hueco se estrecha","common.faster":"Las barras suben más rápido","tut.drag.title":"Mantén y arrastra","tut.drag.body":"Mantén pulsado y arrastra para mover el hueco de la barra de arriba. Al soltar, se queda donde esté. Usa la barra de abajo y la mano no te tapa el tablero.","tut.drag.aria":"Un dedo mantiene pulsado y arrastra: el hueco de la barra le sigue","tut.colour.title":"Del mismo color","tut.colour.body":"Una barra se rompe si la atraviesa una bola de SU color. Es la única regla, y vale para cualquier barra.","tut.colour.aria":"Una bola verde atraviesa la barra verde y la rompe; una bola rosa se queda encima","tut.stack.title":"No dejes que suban","tut.stack.body":"Cada barra nueva empuja la pila hacia arriba. Si llega al techo, se acabó la partida.","tut.stack.aria":"Las barras se apilan hacia arriba; si llegan al techo se acaba la partida","codex.ball_comodin.title":"Bola comodín","codex.ball_comodin.body":"La dorada encaja con cualquier color. Guárdala para la barra que se te esté resistiendo.","codex.ball_comodin.aria":"Una bola dorada sirve igual para una barra verde que para una barra rosa","codex.ball_pesada.title":"Bola pesada","codex.ball_pesada.body":"Es más grande y cae bastante más rápido. Tienes menos tiempo para colocar el hueco.","codex.ball_pesada.aria":"Una bola grande cae mucho más deprisa que una normal y llega antes a la barra","codex.ball_globo.title":"Bola globo","codex.ball_globo.body":"Cae despacio y rebota mucho, así que aguanta más en el tablero. Te dará más de una oportunidad.","codex.ball_globo.aria":"Una bola ligera baja flotando y rebota varias veces sobre la barra en vez de posarse","codex.ball_piedra.title":"Bola de piedra","codex.ball_piedra.body":"No tiene color, así que no rompe ninguna barra. Bájala hasta el fondo para quitarla de en medio.","codex.ball_piedra.aria":"Una bola gris de piedra no rompe la barra: se queda encima estorbando","codex.ball_racimo.title":"Bola racimo","codex.ball_racimo.body":"Al romper una barra se parte en tres bolas de su color. Encadena muy bien, pero te llena el tablero.","codex.ball_racimo.aria":"Una bola atraviesa la barra y al pasar se parte en tres bolas más pequeñas del mismo color","codex.ball_llave.title":"Bola llave","codex.ball_llave.body":"No rompe ninguna barra, pero abre cualquier bloqueo de un toque. Gástala en el cerrojo que te frena.","codex.ball_llave.aria":"Una bola plateada con forma de llave abre el cerrojo de una barra sin romperla","codex.ball_rodante.title":"Bola rodante","codex.ball_rodante.body":"Casi no roza: en vez de posarse rueda por encima de la barra. Sirve para alcanzar un hueco lejano.","codex.ball_rodante.aria":"Una bola achatada rueda a lo largo de la barra hasta llegar al hueco y colarse","codex.ball_gemela.title":"Bolas gemelas","codex.ball_gemela.body":"Nacen de dos en dos, del mismo color. Son la munición para los cerrojos que piden dos golpes.","codex.ball_gemela.aria":"Dos bolas idénticas del mismo color caen juntas, unidas por un hilo de luz","codex.ball_dissolve.title":"Las bolas caducan","codex.ball_dissolve.body":"Cada bola dura unos segundos y luego se encoge y desaparece. Úsala mientras esté entera.","codex.ball_dissolve.aria":"Una bola que lleva un rato en el tablero se va encogiendo hasta desaparecer","codex.ball_burst.title":"Bolas por parejas","codex.ball_burst.body":"A partir de ahora caen dos bolas a la vez. Elige a cuál apuntas antes de que lleguen.","codex.ball_burst.aria":"Dos bolas de colores distintos caen a la vez hacia la misma barra","codex.block_impacto.title":"Blindaje","codex.block_impacto.body":"Un cristal tapa el hueco. Rómpelo con dos bolas cualesquiera, o con una pesada de un golpe.","codex.block_impacto.aria":"Un cristal con dos remaches tapa el hueco; al golpearlo se agrieta y al segundo golpe se rompe","codex.block_color.title":"Cerrojo de color","codex.block_color.body":"Sólo lo abre una bola del color de la barra. Otra rebota: el ojo del centro dice cuál pide.","codex.block_color.aria":"Un cerrojo con un ojo del color de la barra rechaza una bola de otro color y se abre con la del suyo","codex.block_roce.title":"Escarcha","codex.block_roce.body":"No hace falta golpearla: basta rozarla por encima con una bola de su color y se deshace.","codex.block_roce.aria":"Una lámina fina de escarcha tapa el hueco y se deshace cuando una bola del mismo color pasa rozándola","codex.block_fusible.title":"Compuerta con reloj","codex.block_fusible.body":"Se abre sola cuando se acaba su cuenta atrás. Ocúpate de otra barra y vuelve a tiempo.","codex.block_fusible.aria":"Un arco alrededor del hueco se va vaciando y, al terminarse, la compuerta se abre sola","codex.block_compuerta.title":"Compuerta de cima","codex.block_compuerta.body":"Está sellada mientras la barra espera abajo, y se abre al llegar arriba. Corta las cadenas en seco.","codex.block_compuerta.aria":"Una placa maciza sella el hueco mientras la barra sube por la pila y se abre en dos al llegar arriba","codex.block_membrana.title":"Membrana","codex.block_membrana.body":"Un golpe la abre, pero se vuelve a cerrar sola en pocos segundos. Ten lista la bola del color.","codex.block_membrana.aria":"Unos anillos concéntricos se abren al golpearlos y se van cerrando otra vez si nadie los cruza","codex.block_doble.title":"Cerrojo doble","codex.block_doble.body":"Pide dos golpes seguidos, casi sin pausa. Si tardas, se rearma y hay que empezar otra vez.","codex.block_doble.aria":"Dos luces sobre el cerrojo se apagan con dos golpes seguidos; si se tarda, vuelven a encenderse","codex.color_3.title":"Tercer color","codex.color_3.body":"Entra un color nuevo en juego. Cada barra sigue necesitando una bola del suyo para romperse.","codex.color_3.aria":"Aparecen tres colores distintos de barra y de bola","codex.color_4.title":"Cuarto color","codex.color_4.body":"Ya hay cuatro colores en el tablero. Mira el color de la barra de arriba antes de mover el hueco.","codex.color_4.aria":"Aparecen cuatro colores distintos de barra y de bola","codex.color_5.title":"Quinto color","codex.color_5.body":"Están los cinco colores en juego. La bola que necesitas escasea, así que no desperdicies ninguna.","codex.color_5.aria":"Aparecen los cinco colores distintos de barra y de bola","codex.color_6.title":"Sexto color","codex.color_6.body":"Entra el amarillo. Con seis colores, la bola que quieres aparece menos que nunca: encadena o espera.","codex.color_6.aria":"Aparecen los seis colores distintos de barra y de bola, con el amarillo","codex.color_7.title":"Séptimo color","codex.color_7.body":"Con el turquesa ya son siete. Una bola suelta de cada siete es la que necesitas: deja de esperarla y encadena.","codex.color_7.aria":"Aparecen los siete colores distintos de barra y de bola, con el turquesa","codex.bar_drift.title":"Hueco móvil","codex.bar_drift.body":"El hueco se mueve solo mientras la barra espera abajo. Se queda quieto cuando llega arriba.","codex.bar_drift.aria":"El hueco de una barra que espera en la pila oscila de un lado a otro por su cuenta","codex.hole_narrow.title":"El hueco encoge","codex.hole_narrow.body":"El hueco es más estrecho que al empezar. Colócalo antes, no justo encima de la bola.","codex.hole_narrow.aria":"El hueco de la barra es ahora más estrecho de lo que era al principio","codex.danger_balls.title":"Tablero lleno","codex.danger_balls.body":"Si las bolas se amontonan hasta el techo, pierdes. Barre el hueco de lado a lado para que bajen.","codex.danger_balls.aria":"Las bolas se acumulan sobre la barra y llegan hasta la línea roja del techo","codex.chain_first.title":"Has encadenado","codex.chain_first.body":"Una bola que atraviesa varias barras seguidas multiplica los puntos. Alinea los huecos de la pila.","codex.chain_first.aria":"Una bola atraviesa dos barras seguidas porque sus huecos están alineados","logro.primera-cadena.name":"Dos de un tiro","logro.primera-cadena.hint":"Rompe dos barras con la misma bola.","logro.cadena-cinco.name":"Cascada","logro.cadena-cinco.hint":"Rompe cinco barras con la misma bola.","logro.combo-ocho.name":"Sin respirar","logro.combo-ocho.hint":"Llega al combo máximo.","logro.nivel-diez.name":"Media subida","logro.nivel-diez.hint":"Llega al nivel 10.","logro.nivel-veinte.name":"Hasta arriba","logro.nivel-veinte.hint":"Llega al nivel 20.","logro.cerrajero.name":"Cerrajero","logro.cerrajero.hint":"Abre los siete tipos de bloqueo.","logro.llavero.name":"La llave correcta","logro.llavero.hint":"Abre un cerrojo de color con una bola llave.","logro.sin-piedra.name":"Terreno despejado","logro.sin-piedra.hint":"Drena cinco piedras en una partida.","logro.limpio.name":"Tablero limpio","logro.limpio.hint":"Deja el tablero sin bolas sueltas pasado el nivel 5.","tema.original.nombre":"Original","tema.original.caracter":"Textura de fondo. No estorba, pero no se recuerda.","tema.epico.nombre":"Épico","tema.epico.caracter":"El más grande de todos. Da sensación de gesta.","tema.arcade.nombre":"Arcade","tema.arcade.caracter":"El más pegadizo. Se te queda dentro, para bien y para mal.","tema.neon.nombre":"Neón","tema.neon.caracter":"El que mejor pega con el aspecto del juego. Elegante, no épico.","tema.aventura.nombre":"Aventura","tema.aventura.caracter":"Épico sin ser solemne. El más alegre de los que llevan melodía.","tema.cristal.nombre":"Cristal","tema.cristal.caracter":"Cálido y de madera. El más sereno, pero con melodía que se recuerda.","tema.cinetico.nombre":"Cinético","tema.cinetico.caracter":"Empuje constante. El que más se parece a los arcades de móvil.","tema.orquestal.nombre":"Orquestal","tema.orquestal.caracter":"El épico de verdad. Híbrido de orquesta y sintetizador.","tema.pulso.nombre":"Pulso","tema.pulso.caracter":"Electrónico y tenso. Sube la presión sin acelerar.","tema.pulso-amplio.nombre":"Pulso · Amplio","tema.pulso-amplio.caracter":"Respira. Menos golpes, más espacio, la melodía se sostiene.","tema.pulso-garra.nombre":"Pulso · Garra","tema.pulso-garra.caracter":"Agresivo y con empuje. El que más tira hacia adelante.","tema.pulso-cristal.nombre":"Pulso · Cristal","tema.pulso-cristal.caracter":"Luminoso sin dejar de empujar. El menos oscuro de los tres.","tema.aurora.nombre":"Aurora","tema.aurora.caracter":"Luminoso y esperanzado. Épico por arriba, no por abajo."}};function $t(r){return Object.keys(te[r]||{})}function Jt(){try{const r=globalThis.location&&globalThis.location.search;if(r){const e=new URLSearchParams(r).get("lang");if(e&&te[e])return e}}catch{}try{const r=globalThis.localStorage?.getItem(W.lang);if(r&&te[r])return r}catch{}return Le}let de=Jt();function Zt(){return de}function I(r,e){let a=te[de]&&te[de][r]||te[Le]&&te[Le][r]||r;if(e)for(const t in e)a=a.split(`{${t}}`).join(String(e[t]));return a}function eo(r){if(!te[r]||r===de)return!1;de=r;try{globalThis.localStorage?.setItem(W.lang,r)}catch{}try{globalThis.document?.documentElement?.setAttribute("lang",r)}catch{}return p.emit(Ca.CHANGED,{lang:r}),!0}function ao(){const r=Me.findIndex(e=>e.id===de);return Me[(r+1)%Me.length].id}try{globalThis.document?.documentElement?.setAttribute("lang",de)}catch{}const to=Object.freeze(Object.defineProperty({__proto__:null,DEFAULT_LANG:Le,I18N_EVENT:Ca,LANGS:Me,lang:Zt,langKeys:$t,nextLang:ao,setLang:eo,t:I},Symbol.toStringTag,{value:"Module"})),oo={UNLOCKED:"logro:conseguido"},oe=[{id:"primera-cadena",icono:"chain",get nombre(){return I("logro.primera-cadena.name")},get pista(){return I("logro.primera-cadena.hint")},google:"",test:r=>r.mejorCadena>=2},{id:"cadena-cinco",icono:"burst",get nombre(){return I("logro.cadena-cinco.name")},get pista(){return I("logro.cadena-cinco.hint")},google:"",test:r=>r.mejorCadena>=5},{id:"combo-ocho",icono:"spark",get nombre(){return I("logro.combo-ocho.name")},get pista(){return I("logro.combo-ocho.hint")},google:"",test:r=>r.mejorCombo>=8},{id:"nivel-diez",icono:"flag",get nombre(){return I("logro.nivel-diez.name")},get pista(){return I("logro.nivel-diez.hint")},google:"",test:r=>r.nivelMaximo>=10},{id:"nivel-veinte",icono:"crown",get nombre(){return I("logro.nivel-veinte.name")},get pista(){return I("logro.nivel-veinte.hint")},google:"",test:r=>r.nivelMaximo>=20},{id:"cerrajero",icono:"lock",get nombre(){return I("logro.cerrajero.name")},get pista(){return I("logro.cerrajero.hint")},google:"",test:r=>r.bloqueosAbiertos.size>=7},{id:"llavero",icono:"key",get nombre(){return I("logro.llavero.name")},get pista(){return I("logro.llavero.hint")},google:"",test:r=>r.llaveEnCerrojo},{id:"sin-piedra",icono:"stone",get nombre(){return I("logro.sin-piedra.name")},get pista(){return I("logro.sin-piedra.hint")},google:"",test:r=>r.piedrasDrenadas>=5},{id:"limpio",icono:"clean",get nombre(){return I("logro.limpio.name")},get pista(){return I("logro.limpio.hint")},google:"",test:r=>r.tableroLimpio}];function so(r){let e=0;for(let a=0;a<oe.length&&a<30;a++)r&&r.indexOf(oe[a].id)!==-1&&(e|=1<<a);return`L1.${e.toString(36)}`}function io(r){if(typeof r!="string"||!r.startsWith("L1."))return[];const e=parseInt(r.slice(3),36);if(!Number.isFinite(e)||e<0)return[];const a=[];for(let t=0;t<oe.length&&t<30;t++)e&1<<t&&a.push(oe[t].id);return a}class ro{constructor({online:e=null}={}){this.online=e,this.conseguidos=new Set(this._cargar()),this._ctx=this._contextoVacio(),this._bind()}_contextoVacio(){return{mejorCadena:0,mejorCombo:0,nivelMaximo:1,bloqueosAbiertos:new Set,llaveEnCerrojo:!1,piedrasDrenadas:0,tableroLimpio:!1}}_cargar(){try{const e=globalThis.localStorage?.getItem(W.logros),a=e?JSON.parse(e):null;return Array.isArray(a)?a.filter(t=>typeof t=="string"):[]}catch{return[]}}_guardar(){try{globalThis.localStorage?.setItem(W.logros,JSON.stringify([...this.conseguidos]))}catch{}}nuevaPartida(){this._ctx=this._contextoVacio()}_bind(){const e=(a,t)=>p.on(a,o=>{try{t(o||{})}catch{}});e(v.BAR_CLEARED,a=>{const t=this._ctx;a.chain>t.mejorCadena&&(t.mejorCadena=a.chain),a.combo>t.mejorCombo&&(t.mejorCombo=a.combo),this._revisar()}),e(v.LEVEL_UP,a=>{a.level>this._ctx.nivelMaximo&&(this._ctx.nivelMaximo=a.level),this._revisar()}),e(v.BAR_UNBLOCKED,a=>{const t=this._ctx,o=a.bar&&a.bar.blockType;o&&a.cause!=="rescate"&&a.cause!=="cima"&&t.bloqueosAbiertos.add(o),o===C.COLOR&&a.ball&&a.ball.spec&&a.ball.spec.opensAnyBlock&&(t.llaveEnCerrojo=!0),this._revisar()}),e(v.BALL_DRAINED,a=>{a.ball&&a.ball.spec&&a.ball.spec.canBreak===!1&&!a.ball.spec.opensAnyBlock&&(this._ctx.piedrasDrenadas++,this._revisar())})}observar(e){e&&(e.level>this._ctx.nivelMaximo&&(this._ctx.nivelMaximo=e.level),e.level>5&&e.activeBalls&&e.activeBalls.length===0&&(this._ctx.tableroLimpio=!0),this._revisar())}_revisar(){for(const e of oe){if(this.conseguidos.has(e.id))continue;let a=!1;try{a=!!e.test(this._ctx)}catch{a=!1}a&&this._conseguir(e)}}_conseguir(e){this.conseguidos.add(e.id),this._guardar(),p.emit(oo.UNLOCKED,{id:e.id,icono:e.icono,nombre:e.nombre,pista:e.pista}),this.online&&e.google&&Promise.resolve().then(()=>this.online.logro(e.google)).catch(()=>{})}lista(){return oe.map(e=>({id:e.id,icono:e.icono,nombre:e.nombre,pista:e.pista,hecho:this.conseguidos.has(e.id)}))}cumplidosAhora(){const e=[];for(const a of oe){let t=!1;try{t=!!a.test(this._ctx)}catch{t=!1}t&&e.push(a.id)}return e}get progreso(){return{hechos:this.conseguidos.size,total:oe.length}}reiniciar(){this.conseguidos.clear(),this._guardar()}}const Oe="0",da=25;class no{constructor({leaderboardId:e}={}){this.id="playgames",this.nombre="Google Play Juegos",this.leaderboardId=e||"",this._plugin=null,this._auth=!1,this._probado=!1}puente(){return this._puente()}_puente(){if(this._plugin)return this._plugin;const e=globalThis.Capacitor;if(!e||!e.isNativePlatform||!e.isNativePlatform())return null;const a=e.Plugins&&e.Plugins.PlayGames;return a?(this._plugin=a,a):null}async preparar(){this._probado=!0;const e=this._puente();if(!e)return!1;if(!this.leaderboardId)try{const a=await e.getConfig();if(!a||!a.configured)return!1;this.leaderboardId=a.leaderboardId}catch{return!1}if(!this.leaderboardId||this.leaderboardId===Oe)return!1;try{const a=await e.isAuthenticated();this._auth=!!(a&&a.authenticated)}catch{this._auth=!1}return!0}configurado(){return!!this._puente()&&!!this.leaderboardId&&this.leaderboardId!==Oe}disponible(){return this._auth&&this.configurado()}identificado(){return this._auth}async jugador(){const e=this._puente();if(!e||!this.disponible()||typeof e.getPlayer!="function")return null;try{const a=await e.getPlayer();return!a||!(a.name||a.avatar)?null:{id:a.id||"",nombre:a.name||"",avatar:a.avatar||""}}catch{return null}}async entrar(){const e=this._puente();if(!e)return!1;try{const a=await e.signIn();this._auth=!!(a&&a.authenticated)}catch{this._auth=!1}return this._auth}async enviar(e,a={}){const t=this._puente();if(!t||!this.disponible())return null;try{await t.submitScore({leaderboardId:this.leaderboardId,score:Math.round(e),tag:so(a.logros||[])})}catch{}return null}async top(e=da){const a=this._puente();if(!a||!this.disponible()||typeof a.loadTopScores!="function")return null;try{const t=await a.loadTopScores({leaderboardId:this.leaderboardId,max:Math.max(1,Math.min(da,e))}),o=t&&t.entries||[];return Qt(o.map(s=>({puesto:Number(s.rank)||0,playerId:s.playerId||"",score:Number(s.score)||0,nombre:s.name||"",avatar:s.avatar||"",logros:io(s.tag),yo:!!s.yo,invisible:!!s.soloMia})))}catch{return null}}async miPuesto(){const e=this._puente();if(!e||!this.disponible())return null;try{const a=await e.getPlayerScore({leaderboardId:this.leaderboardId});return!a||!a.hasScore?null:{puesto:a.rank,score:a.score,texto:a.displayRank}}catch{return null}}async abrir(){const e=this._puente();if(!e||!this.disponible())return!1;try{return await e.showLeaderboard({leaderboardId:this.leaderboardId}),!0}catch{return!1}}async logro(e){const a=this._puente();if(!(!a||!this.disponible()||!e||e===Oe))try{await a.unlockAchievement({achievementId:e})}catch{}}async abrirLogros(){const e=this._puente();if(!e||!this.disponible())return!1;try{return await e.showAchievements(),!0}catch{return!1}}}const ka="bnb.comprado.v1";function ua(){const r=globalThis.Capacitor;if(!r||!r.isNativePlatform||!r.isNativePlatform())return null;const e=r.Plugins&&r.Plugins.Billing;return e&&typeof e.estado=="function"?e:null}function lo(){try{return globalThis.localStorage?.getItem(ka)==="1"}catch{return!1}}function ma(r){try{globalThis.localStorage?.setItem(ka,r?"1":"0")}catch{}}function co(){try{return new URLSearchParams(globalThis.location?.search||"").get("tienda")==="simula"}catch{return!1}}class ho{constructor(){this._hayTienda=!1,this._comprado=!1,this._precio=null,this._listo=!1,this._oyentes=new Set}async init(){if(co()){this._hayTienda=!0,this._comprado=!1,this._precio="2,99 €",this._listo=!0,console.warn("[compras] ?tienda=simula: tienda FINGIDA, no se cobra nada."),this._avisar();return}const e=ua();if(!e){this._hayTienda=!1,this._comprado=!0,this._listo=!0,this._avisar();return}this._comprado=lo(),this._avisar();try{const a=await e.estado();this._hayTienda=!!a?.disponible,this._hayTienda?(this._comprado=!!a.comprado,ma(this._comprado)):this._comprado=!0,this._precio=typeof a?.precio=="string"?a.precio:null}catch{this._hayTienda=!1,this._comprado=!0}this._listo=!0,this._avisar()}get hayTienda(){return this._hayTienda}get comprado(){return this._comprado}get precio(){return this._precio}get vendible(){return this._hayTienda&&!this._comprado}async comprar(){const e=ua();if(!e||typeof e.comprar!="function")return{comprado:!1,cancelado:!1};let a;try{a=await e.comprar()}catch{return{comprado:!1,cancelado:!1}}return a&&a.comprado&&(this._comprado=!0,ma(!0),this._avisar()),{comprado:!!a?.comprado,cancelado:!!a?.cancelado}}alCambiar(e){return typeof e=="function"&&this._oyentes.add(e),()=>this._oyentes.delete(e)}_avisar(){for(const e of this._oyentes)try{e(this)}catch{}}}const ie=new ho;function be(){const r=globalThis.Capacitor;if(!r||!r.isNativePlatform||!r.isNativePlatform())return null;const e=r.Plugins&&r.Plugins.Ads;return e&&typeof e.mostrar=="function"?e:null}class uo{constructor(){this._prueba=!0,this._hay=!1,this._permiso=!1,this._opciones=!1}async init(){const e=be();if(e){try{const a=await e.getConfig();this._hay=!!a?.disponible,this._prueba=!!a?.prueba,this._prueba&&console.warn("[anuncios] identificadores de PRUEBA de AdMob: no se ingresa nada.")}catch{this._hay=!1}if(this._hay)try{const a=await e.consentir();this._permiso=!!a?.puedeAnuncios,this._opciones=!!a?.opcionesPrivacidad}catch{this._permiso=!1}}}get opcionesPrivacidad(){return this._opciones}async abrirOpcionesPrivacidad(){const e=be();if(!(!e||typeof e.abrirOpcionesPrivacidad!="function"))try{const a=await e.abrirOpcionesPrivacidad();this._permiso=!!a?.puedeAnuncios,this._opciones=!!a?.opcionesPrivacidad}catch{}}get activos(){return this._hay&&this._permiso&&!ie.comprado}silenciar(e){const a=be();a&&typeof a.silenciar=="function"&&a.silenciar({silencio:!!e}).catch(()=>{})}precargar(){if(!this.activos)return;const e=be();e&&typeof e.precargar=="function"&&e.precargar().catch(()=>{})}async listo(){if(!this.activos)return!1;const e=be();if(!e||typeof e.listo!="function")return!1;try{return!!(await e.listo())?.listo}catch{return!1}}async mostrar(){const e=be();if(!e)return!1;try{return!!(await e.mostrar())?.recompensa}catch{return!1}}}const J=new uo,mo=1,Ne=65535,Ma=_.halfWidth*2;function po(r){return r==null||!Number.isFinite(r)?null:fo(Sa(r))}function Sa(r){const e=(r+_.halfWidth)/Ma,a=Math.round(e*(Ne-1))+1;return Math.max(1,Math.min(Ne,a))}function fo(r){return r===0?null:(r-1)/(Ne-1)*Ma-_.halfWidth}class bo{constructor(){this.semilla=0,this._codigos=[],this._activa=!1}empezar(e){this.semilla=e>>>0,this._codigos=[],this._activa=!0}paso(e){this._activa&&this._codigos.push(e==null?0:Sa(e))}parar(){this._activa=!1}get pasos(){return this._codigos.length}async empaquetar(){const e=new Uint16Array(this._codigos),a=new Uint8Array(e.buffer,e.byteOffset,e.byteLength);let t=!1,o=a;try{if(typeof CompressionStream=="function"){const s=new CompressionStream("gzip"),i=s.writable.getWriter();i.write(a),i.close(),o=new Uint8Array(await new Response(s.readable).arrayBuffer()),t=!0}}catch{}return{formato:mo,semilla:this.semilla,pasos:this._codigos.length,comprimido:t,datos:go(o)}}}function go(r){let e="";for(let a=0;a<r.length;a+=8192)e+=String.fromCharCode(...r.subarray(a,a+8192));return btoa(e)}async function vo(r){const e=new TextEncoder().encode(r),a=await crypto.subtle.digest("SHA-256",e);let t="";for(const o of new Uint8Array(a))t+=String.fromCharCode(o);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function _o(r,e,a){return`${r}:${Math.floor(Number(e)||0)}:${a||""}`}const yo=25;class xo{constructor({url:e,clave:a,webClientId:t,playGames:o}){this.id="nube",this._url=e||"",this._clave=a||"",this._webClientId=t||"",this._pg=o||null,this._yo=""}disponible(){return!!(this._url&&this._clave&&this._webClientId&&this._pg)}async _llamar({score:e=0,meta:a={},repeticion:t=null}={}){if(!this.disponible())return null;try{const{authCode:o}=await this._pg.authCodeServidor({webClientId:this._webClientId});if(!o)return null;const s=t?t.datos:"",i=await vo(_o(o,e,s)),{token:n}=await this._pg.tokenIntegridad({nonce:i});if(!n)return null;const l=await fetch(this._url,{method:"POST",headers:{"content-type":"application/json",apikey:this._clave,authorization:`Bearer ${this._clave}`},body:JSON.stringify({authCode:o,integrityToken:n,score:Math.floor(e),nivel:a.nivel||null,logros:a.logros||null,leaderboardId:a.leaderboardId||this._pg?.leaderboardId||"",repeticion:t})});if(!l.ok)return null;const c=await l.json();return this._yo=c.yo||"",c}catch{return null}}async enviar(e,a={},t=null){return t?this._llamar({score:e,meta:a,repeticion:t}):this._llamar({score:0,meta:a})}async top(e=yo){const a=await this._llamar({score:0});return!a||!Array.isArray(a.filas)?null:a.filas.slice(0,e).map((t,o)=>({puesto:o+1,playerId:t.playerId||"",score:Number(t.score)||0,nombre:t.nombre||"",avatar:t.avatar||"",logros:t.logros?String(t.logros).split(",").filter(Boolean):[],yo:t.playerId===this._yo,heredada:!!t.heredada}))}}const Ao={url:"https://nuvsosycgfewzcyuasjl.supabase.co/functions/v1/ranking",clave:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im51dnNvc3ljZ2Zld3pjeXVhc2psIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM3MTE2MjcsImV4cCI6MjA5OTI4NzYyN30.8Mnh8MPFgg20E6lWq3DHiGdLZ05pt0bcomtCsd_yxN8",webClientId:"146038873056-gg37u2k5llrcmvqi5mf1eg5n00f67n2s.apps.googleusercontent.com"},pa=W.best,fa=4,wo=42,Eo=250,we=1/60,Co=5,ba=.042,ko=.03,Mo=.2;class So{constructor({canvas:e,uiRoot:a}){this.canvas=e,this.uiRoot=a,this.world=new st,this.renderer=new re(e),this.input=new Ft(e,this.renderer),this.input.holeXProvider=()=>{const t=this.world.topBar;return t?t.holeX:null},this.input.holeLimitProvider=()=>{const t=this.world.topBar;return t?t.holeMax:null},this.ui=null,this.audio=null,this.codex=new Yt,this.leaderboards=new Xt,this.achievements=new ro,this._prepararOnline(),this.demo=new Vt(.82),this.demoMode=!1,this._demoRestart=0,this._dimTarget=0,this.state=A.BOOT,this.running=!1,this._raf=0,this._last=0,this._hitStop=0,this._hitStopScale=.12,this._slowMo=0,this._slowMoTotal=.4,this._timeScale=1,this._acc=0,this.repeticion=new bo,this._fpsAccum=0,this._fpsFrames=0,this.fps=60,this.best=this._loadBest(),this._uiState={score:0,best:this.best,level:1,progress:0,combo:0,danger:0,fps:60,pressing:!1,pressX:0,pressY:0,holeX:null,holeY:null,holeW:0},this._bind()}async _prepararOnline(){try{const e=new no;if(!await e.preparar())return;if(this.leaderboards.registrarOnline(e),this.achievements.online=e,!e.identificado())try{await e.entrar()}catch{}e.identificado()&&this._rescatarMarcaLocal();const t=new xo({...Ao,playGames:e.puente?.()});t.disponible()&&this.leaderboards.registrarNube(t),this._recuperarMarcaDeLaNube()}catch{}}attachUi(e){this.ui=e,this.audio&&e.setThemes?.(this.audio.themes,this.audio.theme),this._sincronizarCompra(),e.setWorldToScreen&&e.setWorldToScreen((a,t)=>this.renderer.worldToScreen(a,t)),e.elPad&&this.input.addSurface(e.elPad),e.show(this.state===A.PLAYING?"hud":"menu"),this._syncSafeTop()}_syncSafeTop(){const e=this.ui?.hudReserve?.();typeof e=="number"&&e>0&&this.renderer.setSafeTop(e);const a=this.ui?.padReserve?.();typeof a=="number"&&this.renderer.setSafeBottom(a)}_mundialGuardada(){try{const e=localStorage.getItem(W.mundial);if(!e)return null;const a=JSON.parse(e);return Array.isArray(a)&&a.length?a:null}catch{return null}}_guardarMundial(e){if(!(!Array.isArray(e)||!e.length))try{localStorage.setItem(W.mundial,JSON.stringify(e))}catch{}}async _abrirRanking(){const e=this.leaderboards,a=e.hayOnlineConfigurado(),t=e.hayOnline(),o=await e.local.top(10),s=this._mundialGuardada();if(this.ui?.openRanking?.({partidas:o,mundial:s,cargandoMundial:t&&!s,logros:this.achievements.lista(),online:{disponible:a,identificado:t,puesto:0}}),!t)return;const[i,n,l,c]=await Promise.all([e.hayNube()?e.nube.top(25).catch(()=>null):null,e.online.top?e.online.top(25).catch(()=>null):null,e.online.miPuesto?e.online.miPuesto().then(u=>u?u.puesto:0).catch(()=>0):0,e.local.top(1).then(u=>u&&u[0]||null).catch(()=>null)]),d=Array.isArray(i)||Array.isArray(n),h=await e.online.jugador?.().catch(()=>null),g=d?Kt(i,n,c,h||""):null;g&&this._guardarMundial(g),this.ui?.actualizarRanking?.({mundial:g||s,puesto:l})}async _rescatarMarcaLocal(){const e=this.leaderboards;if(e.hayOnline())try{const a=await e.local.top(1),t=a&&a[0];if(!t||!t.score)return;const o=await e.online.jugador?.().catch(()=>null),s=`${o&&o.id||"?"}:${t.score}`;let i="";try{i=localStorage.getItem(W.subidaAlEntrar)||""}catch{}if(i===s)return;await e.online.enviar(t.score,{nivel:t.nivel,logros:t.logros||[]});try{localStorage.setItem(W.subidaAlEntrar,s)}catch{}}catch{}}async _recuperarMarcaDeLaNube(){const e=this.leaderboards;try{let a=0;if(e.hayNube()){const o=(await e.nube.top(25)||[]).find(s=>s.yo);o&&(a=Number(o.score)||0)}if(!a&&e.hayOnline()&&e.online.miPuesto){const t=await e.online.miPuesto().catch(()=>null);t&&(a=Number(t.score)||0)}a>(this.best||0)&&(this.best=a,this._saveBest(a),this._uiState.best=a)}catch{}}async _abrirPerfil(){const e=this.leaderboards,a=await e.local.top(999);let t=1,o=0;for(const l of a)l.nivel>t&&(t=l.nivel),l.score>o&&(o=l.score);const s=e.hayOnlineConfigurado(),i=e.hayOnline(),n=i&&e.online.jugador?await e.online.jugador().catch(()=>null):null;this.ui?.openPerfil?.({logros:this.achievements.lista(),best:Math.max(o,this.best||0),partidas:a.length,nivelMax:t,google:{configurado:s,identificado:i,nombre:n?n.nombre:"",avatar:n?n.avatar:""}})}attachAudio(e){this.audio=e,this.ui?.setThemes?.(e.themes,e.theme)}_bind(){p.on(R.START,async()=>{const e=this.leaderboards;if(e.hayOnlineConfigurado()&&!e.hayOnline()){try{await e.online.entrar()}catch{}e.hayOnline()&&this._rescatarMarcaLocal()}this.startGame()}),p.on(R.RESTART,()=>this.startGame()),p.on(R.PAUSE,()=>this.pause()),p.on(R.RESUME,()=>this.resume()),p.on(R.MENU,()=>this.toMenu()),p.on(R.SET_QUALITY,e=>this.renderer.setQuality(e.quality)),p.on(Ie.CLOSED,()=>this.resumeFromCodex()),p.on(R.OPEN_RANK,()=>this._abrirRanking()),p.on(R.SIGN_IN,async e=>{const a=this.leaderboards;if(a.hayOnlineConfigurado()){try{await a.online.entrar()}catch{}e&&e.desde==="perfil"?this._abrirPerfil():this._abrirRanking()}}),p.on(R.OPEN_PROFILE,()=>this._abrirPerfil()),p.on(R.OPEN_GUIDE,()=>{this.ui?.openGuia?.({vistos:[...this.codex.seen]})}),p.on(R.OPEN_ONLINE_RANK,()=>{this.leaderboards.hayOnline()&&this.leaderboards.online.abrir()}),p.on(v.BAR_CLEARED,e=>{const a=Math.min(6,e.chain||1);this._hitStop=Math.max(this._hitStop,Math.min(Mo,ba+(a-1)*ko)),this._hitStopScale=a>=3?.04:.12,a>=4&&(this._slowMoTotal=.4,this._slowMo=.4)}),p.on(v.BAR_HIT,e=>{e.broke&&(this._hitStop=Math.max(this._hitStop,ba*.7))}),p.on(v.GAME_OVER,e=>{if(this.demoMode){this._demoRestart=1.6;return}this._finPendiente=e,this._prepararOferta(),this._setState(A.GAME_OVER),this.renderer.post.setDesaturation(0),this._gameOverT=0,this.input.setEnabled(!1)}),p.on(R.OPEN_SHOP,()=>this.ui?.openTienda()),p.on(R.OPEN_PRIVACY,async()=>{await J.abrirOpcionesPrivacidad(),this.ui?.setOpcionesPrivacidad(J.opcionesPrivacidad)}),p.on(R.TOGGLE_SOUND,e=>J.silenciar(!e?.enabled)),p.on(R.BUY,async()=>{const e=await ie.comprar();this.ui?.resultadoCompra(e),e.comprado&&this._sincronizarCompra()}),p.on(R.REVIVE,async e=>{if(this._esperandoRevivir){if(e&&e.conAnuncio){this.audio?.suspend?.();const a=await J.mostrar();if(this.audio?.resume?.(),!a){this.ui?.revivirFallido();return}}this._revivir()}}),p.on(R.REVIVE_NO,()=>{this._esperandoRevivir&&(this._esperandoRevivir=!1,this._cerrarPartida(),this.ui?.show("gameover"))}),this._onVisibility=()=>{document.hidden&&this.state===A.PLAYING&&this.pause()},document.addEventListener("visibilitychange",this._onVisibility),window.addEventListener("blur",this._onVisibility),this._onResize=()=>{this.renderer.resize(),this._syncSafeTop()},window.addEventListener("resize",this._onResize),window.addEventListener("orientationchange",this._onResize),this._onKey=e=>{this.state!==Ae&&((e.code==="Escape"||e.code==="KeyP")&&(this.state===A.PLAYING?this.pause():this.state===A.PAUSED&&this.resume()),e.code==="Space"&&(this.state===A.MENU||this.state===A.GAME_OVER)&&(e.preventDefault(),this.startGame()))},window.addEventListener("keydown",this._onKey)}_setState(e){if(this.state===e)return;const a=this.state;this.state=e,p.emit(v.STATE_CHANGE,{from:a,to:e})}_prepararOferta(){if(this._revOferta=null,this._esperandoRevivir=!1,this._reviveUsada){this._revOferta=!1;return}if(ie.comprado){this._revOferta={conAnuncio:!1};return}J.listo().then(e=>{this._revOferta=e?{conAnuncio:!0}:!1}).catch(()=>{this._revOferta=!1})}_revivir(){if(this._esperandoRevivir=!1,this._reviveUsada=!0,this.ui?.revivirHecho(),!this.world.revivir()){this._cerrarPartida(),this.ui?.show("gameover");return}this._gameOverShown=!1,this._gameOverT=0,this.renderer.post.setDesaturation(0),this.input.reset(),this.input.setEnabled(!0),this._setState(A.PLAYING),this.ui?.show("hud")}_cerrarPartida(){const e=this._finPendiente;if(!e)return;this._finPendiente=null,e.score>this.best&&(this.best=e.score,this._saveBest(e.score),clearTimeout(this._recordTimer),this._recordTimer=setTimeout(()=>this.audio?.onRecord?.(),900)),this._uiState.best=this.best;const a=Math.max(e.score,this.world.score||0);this.repeticion.parar(),this.repeticion.empaquetar().then(t=>this._enviarMarca(a,t)).catch(()=>this._enviarMarca(a,null))}_enviarMarca(e,a){this.leaderboards.enviar(e,{nivel:this.world.level,fecha:Date.now(),logros:this.achievements.cumplidosAhora(),leaderboardId:this.leaderboards.online?.leaderboardId||""},a).then(t=>{this._uiState.puesto=t?t.puesto:0,this._uiState.totalPartidas=t?t.total:0}).catch(()=>{})}_sincronizarCompra(){this.ui?.setBloqueoTemas(ie.vendible),this.ui?.setTienda({precio:ie.precio,temas:this.audio?.themes?.length||13})}async _iniciarTienda(){await ie.init(),this._sincronizarCompra(),await J.init(),J.silenciar(!!this.audio?.muted),this.ui?.setOpcionesPrivacidad(J.opcionesPrivacidad),ie.alCambiar(()=>this._sincronizarCompra())}startGame(){this.demoMode=!1,this._demoRestart=0,this._reviveUsada=!1,this._finPendiente=null,this._esperandoRevivir=!1,J.precargar();const e=Math.random()*4294967295>>>0;this.world.reset(e),this.world.start(),this.repeticion.empezar(e),this.codex.startRun(),this.achievements.nuevaPartida(),this.input.reset(),this.input.setEnabled(!0),this.renderer.post.setDesaturation(0),this._hitStop=0,this._acc=0,this._gameOverT=0,this._setState(A.PLAYING),this.ui?.show("hud"),this.audio?.unlock?.()}pauseForCodex(){this.state===A.PLAYING&&(this._setState(Ae),this.audio?.suspend?.(),this.input.reset(),this.input.setEnabled(!1))}resumeFromCodex(){if(this.state!==Ae)return;this._setState(A.PLAYING),this.audio?.resume?.(),this.input.reset(),this.input.setEnabled(!0),this._last=performance.now(),this._hitStop=0;const e=this.ui?._reduced?.25:B.reentry;this._slowMoTotal=e,this._slowMo=e}pause(){this.state===A.PLAYING&&(this._setState(A.PAUSED),this.ui?.show("pause"),this.audio?.suspend?.(),this.input.setEnabled(!1))}resume(){this.state===A.PAUSED&&(this._setState(A.PLAYING),this.ui?.show("hud"),this.audio?.resume?.(),this.input.setEnabled(!0),this._last=performance.now())}toMenu(){this.state===A.PLAYING&&(this.world.score||0)>0&&!this._finPendiente&&(this._finPendiente={score:this.world.score,level:this.world.level,reason:"salida"},this._cerrarPartida()),this.renderer.particles.clear(),this.renderer.bars.clearGhosts(),this.renderer.balls.clearGhosts(),this.renderer.post.setDesaturation(0),this.input.reset(),this.input.setEnabled(!1),this._setState(A.MENU),this.ui?.show("menu"),this.audio?.resume?.(),this._startDemo()}_startDemo(){this.demoMode=!0,this._demoRestart=0,this._demoTime=0,this.demo.reset(),this.world.reset(),this.world.start()}start(){if(this.running)return;this.running=!0,this._last=performance.now(),this._setState(A.MENU),this.ui?.show("menu"),this._startDemo(),this._iniciarTienda().catch(()=>{});const e=a=>{this._raf=requestAnimationFrame(e),this._frame(a)};this._raf=requestAnimationFrame(e)}stop(){this.running=!1,cancelAnimationFrame(this._raf)}_frame(e){const a=e-this._last;this._last=e;const t=Math.min(.05,Math.max(0,a/1e3));if(a>Eo?(this._fpsAccum=0,this._fpsFrames=0):(this._fpsAccum+=a,this._fpsFrames++,this._fpsAccum>400&&(this.fps=Math.round(this._fpsFrames*1e3/this._fpsAccum),this._fpsAccum=0,this._fpsFrames=0)),this.state===A.PLAYING&&this.renderer.trackPerformance(a),!(this.state===Ae||this.state===A.PAUSED))if(this._hitStop>0)this._hitStop-=t,this._timeScale=this._hitStopScale||.12;else if(this._slowMo>0){this._slowMo-=t;const h=1-this._slowMo/this._slowMoTotal;this._timeScale=.3+.7*h*h}else this._timeScale+=(1-this._timeScale)*Math.min(1,t*18);const i=t*this._timeScale;switch(this.state){case A.PLAYING:{for(this._acc=Math.min(this._acc+i,we*Co);this._acc>=we;){const h=po(this.input.update(we));h!==null?this.world.setPointerX(h):this.world.clearPointer(),this.world.update(we),this.repeticion.paso(h),this._acc-=we}break}case A.GAME_OVER:{if(this._gameOverT=(this._gameOverT||0)+t,this.renderer.post.setDesaturation(Math.min(.72,this._gameOverT*.9)),!this._gameOverShown){this.world.running=!0,this.world.update(i*.28),this.world.running=!1;const h=this._revOferta===null&&this._gameOverT<1.5;this._gameOverT>.85&&!h&&(this._gameOverShown=!0,this._revOferta?(this._esperandoRevivir=!0,this.ui?.openRevivir(this._revOferta)):(this._cerrarPartida(),this.ui?.show("gameover")))}break}case A.MENU:{this.demoMode&&(this._demoRestart>0?(this._demoRestart-=t,this._demoRestart<=0&&this._startDemo()):(this._demoTime+=t,this.world.setPointerX(this.demo.update(this.world,t)),this.world.update(i),this.world.level>fa&&(this.world.level=fa,this.world.barsClearedThisLevel=0),this._demoTime>wo&&this._startDemo()));break}}this.state===A.PLAYING&&(this._logroT=(this._logroT||0)+t,this._logroT>1&&(this._logroT=0,this.achievements.observar(this.world))),this.codex.update(t,this.world,this.state)&&this.pauseForCodex(),this._dimTarget=this.state===A.MENU?.44:this.state===A.PAUSED?.32:0,this.renderer.setVfxScale(this.state===A.MENU?.3:1);const n=this.renderer.post;n.setDim(n.dim+(this._dimTarget-n.dim)*Math.min(1,t*4.5)),this.state!==A.GAME_OVER&&(this._gameOverShown=!1);const l=this.state===A.PAUSED?t*.15:this.state===Ae?t*.08:t;this.renderer.update(l,this.world),this.renderer.render();const c=this._uiState;c.score=this.world.score,c.best=this.best,c.level=this.world.level,c.progress=this.world.levelProgress,c.combo=this.world.combo,c.danger=this.world.dangerRatio,c.fps=this.fps,c.pressing=this.state===A.PLAYING&&this.input.active,c.pressX=this.input.screenX,c.pressY=this.input.screenY;const d=this.world.topBar;c.holeX=d?d.holeX:null,c.holeY=d?d.y:null,c.holeW=d?d.holeHalfWidth:0,this.ui?.update(t,c),this.audio?.update?.(t,{level:this.world.level,combo:this.world.combo,danger:Math.min(1,this.world.dangerRatio),playing:this.state===A.PLAYING,paused:this.state===A.PAUSED,menu:this.state===A.MENU})}_loadBest(){try{const e=parseInt(localStorage.getItem(pa)||"0",10);return Number.isFinite(e)&&e>0?e:0}catch{return 0}}_saveBest(e){try{localStorage.setItem(pa,String(e))}catch{}}dispose(){this.stop(),document.removeEventListener("visibilitychange",this._onVisibility),window.removeEventListener("blur",this._onVisibility),window.removeEventListener("resize",this._onResize),window.removeEventListener("orientationchange",this._onResize),window.removeEventListener("keydown",this._onKey),clearTimeout(this._recordTimer),this.input.dispose(),this.renderer.dispose(),this.ui?.dispose?.(),this.audio?.dispose?.()}}const Lo="bnb.settings",To={barCleared:14,chain:[12,26,18],paneHit:8,paneBroke:[10,30,22],levelUp:[18,40,18,40,30],gameOver:[30,60,90]},Ro={barCleared:"Light",chain:"Medium",paneHit:"Light",paneBroke:"Medium",levelUp:"Heavy",gameOver:"Heavy"};class Oo{constructor(e){this.bus=e,this.enabled=this._loadPreference(),this._native=null,this._lastAt=0,this._offs=[],this._detectNative(),this._bind()}_loadPreference(){try{const e=localStorage.getItem(Lo);if(!e)return!0;const a=JSON.parse(e);return a&&typeof a.haptics=="boolean"?a.haptics:!0}catch{return!0}}_detectNative(){try{if(typeof window>"u")return;const e=window.Capacitor;if(!e?.isNativePlatform?.())return;this._native=e.Plugins?.Haptics||null}catch{this._native=null}}_bind(){const e=(a,t)=>this._offs.push(this.bus.on(a,t));e(v.BAR_CLEARED,a=>{this.fire((a.chain||1)>1?"chain":"barCleared")}),e(v.BAR_HIT,a=>this.fire(a.broke?"paneBroke":"paneHit")),e(v.LEVEL_UP,()=>this.fire("levelUp")),e(v.GAME_OVER,()=>this.fire("gameOver")),e(R.TOGGLE_HAPTICS,a=>{this.enabled=a&&typeof a.enabled=="boolean"?a.enabled:!this.enabled,this.enabled&&this.fire("paneHit",!0)})}fire(e,a=!1){if(!this.enabled)return;const t=typeof performance<"u"?performance.now():Date.now();if(!(!a&&t-this._lastAt<60)){if(this._lastAt=t,this._native){this._native.impact({style:Ro[e]||"Light"}).catch(()=>{});return}try{navigator.vibrate?.(To[e]??12)}catch{}}}dispose(){this._offs.forEach(e=>e()),this._offs.length=0;try{navigator.vibrate?.(0)}catch{}}}const U=80,Q=160,Do=6,ge=22,Bo=340,Io=.74;function La(){try{const r=globalThis.location&&globalThis.location.search;return r?new URLSearchParams(r).get("diag"):null}catch{return null}}function Ta(){const r=La();return r!==null&&r!=="0"&&r!=="false"}function Ra(){return La()==="play"}function Oa(){try{const r=globalThis.location&&globalThis.location.search;if(!r)return[];const e=new URLSearchParams(r).get("sin");return e?e.split(",").map(a=>a.trim()).filter(Boolean):[]}catch{return[]}}class No{constructor(e,a,t){this.canvas=e,this.estado=t||(()=>({})),this.avisos=[],this._n=0,this._buf=document.createElement("canvas"),this._buf.width=U,this._buf.height=Q,this._cx=this._buf.getContext("2d",{willReadFrequently:!0}),this._marca=new Int32Array(U*Q),this._pila=new Int32Array(U*Q),this.el=document.createElement("div"),this.el.style.cssText="position:absolute;left:6px;top:6px;z-index:99;font:700 11px/1.35 monospace;color:#fff;background:rgba(140,0,0,.86);padding:5px 7px;border-radius:6px;pointer-events:none;max-width:78vw;white-space:pre-wrap",this.el.textContent="diag: vigilando…",(a||document.body).appendChild(this.el)}update(){if(this._n++,this._n%Do!==0)return;const e=this._cx;try{e.clearRect(0,0,U,Q),e.drawImage(this.canvas,0,0,U,Q)}catch{return}let a;try{a=e.getImageData(0,0,U,Q).data}catch{return}const t=Math.round(Q*.09),o=Math.round(Q*.88),s=this._marca,i=this._pila;s.fill(0);let n=0,l=null,c=null;for(let u=t;u<o;u++)for(let f=0;f<U;f++){const m=u*U+f;if(s[m])continue;const b=m*4;if(a[b]>ge||a[b+1]>ge||a[b+2]>ge+8){s[m]=2;continue}let x=0;i[x++]=m,s[m]=1;let w=0,G=U,X=-1,z=Q,L=-1,_e=0,V=0,se=0;for(;x;){const ee=i[--x];w++;const ue=ee*4;_e+=a[ue],V+=a[ue+1],se+=a[ue+2];const K=ee%U,$=ee/U|0;K<G&&(G=K),K>X&&(X=K),$<z&&(z=$),$>L&&(L=$);const Fe=[K>0?ee-1:-1,K<U-1?ee+1:-1,$>t?ee-U:-1,$<o-1?ee+U:-1];for(let me=0;me<4;me++){const pe=Fe[me];if(pe<0||s[pe])continue;const Re=pe*4;a[Re]<=ge&&a[Re+1]<=ge&&a[Re+2]<=ge+8?(s[pe]=1,i[x++]=pe):s[pe]=2}}w>n&&(n=w,l=[G,z,X,L],c=[Math.round(_e/w),Math.round(V/w),Math.round(se/w)])}if(!l||n<Bo)return;const d=(l[2]-l[0]+1)*(l[3]-l[1]+1),h=n/d;if(h<Io)return;const g={fotograma:this._n,px:n,llenado:+h.toFixed(2),caja:l,color:c,...this.estado()};this.avisos.push(g),this.avisos.length>40&&this.avisos.shift(),this.el.textContent=`diag: ${this.avisos.length} avisos
ultimo: ${n}px llenado ${h.toFixed(2)}
caja ${l.join(",")} de ${U}x${Q}
color ${c.join(",")}
`+Object.entries(this.estado()).map(([u,f])=>`${u}=${Array.isArray(f)?f.join("x"):f}`).join(" ");try{console.warn("[diag] mancha oscura",g)}catch{}}dispose(){this.el.remove()}}const Po=Object.freeze(Object.defineProperty({__proto__:null,Diagnostico:No,diagCapasApagadas:Oa,diagJuegaSolo:Ra,diagPedido:Ta},Symbol.toStringTag,{value:"Module"})),ga=document.getElementById("game-canvas"),Se=document.getElementById("ui-root"),Pe=document.getElementById("boot"),De=document.getElementById("boot-error");function qe(r,e){console.error("[Bars & Balls]",r,e),De&&(De.style.display="block",De.textContent=r),Pe?.classList.remove("hidden")}function qo(){try{const r=document.createElement("canvas");return!!(r.getContext("webgl2")||r.getContext("webgl"))}catch{return!1}}async function Ho(){if(!qo()){qe("Este dispositivo no admite WebGL, necesario para ejecutar el juego.");return}let r;try{r=new So({canvas:ga,uiRoot:Se}),window.__game=r}catch(t){qe("No se ha podido inicializar el motor gráfico.",t);return}try{const t=await Ce(()=>import("./Ui-BFsvAb_6.js"),__vite__mapDeps([0,1]),import.meta.url),o=t.Ui||t.default,s=()=>{const l=new o({root:Se,bus:p});return r.attachUi(l),l};let i=s();const{I18N_EVENT:n}=await Ce(async()=>{const{I18N_EVENT:l}=await Promise.resolve().then(()=>to);return{I18N_EVENT:l}},void 0,import.meta.url);p.on(n.CHANGED,()=>{try{i.dispose(),i=s(),i.show("menu")}catch(l){console.warn("[Bars & Balls] No se pudo rehacer la interfaz.",l)}})}catch(t){console.warn("[Bars & Balls] Interfaz no disponible, usando respaldo.",t),jo(r)}try{r.haptics=new Oo(p)}catch(t){console.warn("[Bars & Balls] Vibración no disponible.",t)}try{const t=await Ce(()=>import("./AudioEngine-C6a0k_TV.js"),__vite__mapDeps([2,1]),import.meta.url),o=t.AudioEngine||t.default,s=new o(p);r.attachAudio(s);const i=()=>{s.unlock?.(),window.removeEventListener("pointerdown",i),window.removeEventListener("keydown",i)};window.addEventListener("pointerdown",i,{once:!1}),window.addEventListener("keydown",i,{once:!1})}catch(t){console.warn("[Bars & Balls] Audio no disponible.",t)}if(Ta()){const{Diagnostico:t}=await Ce(async()=>{const{Diagnostico:c}=await Promise.resolve().then(()=>Po);return{Diagnostico:c}},void 0,import.meta.url),o=r.renderer,s=new t(ga,Se,()=>({calidad:o.quality,dpr:+o.pixelRatio.toFixed(2),lienzo:[o.cssWidth,o.cssHeight],escena:[o.post.sceneRT.width,o.post.sceneRT.height],fondo:[o.post.bgRT.width,o.post.bgRT.height],estado:r.state})),i=r._frame.bind(r);r._frame=c=>{i(c),s.update()},globalThis.__diag=s;try{new URLSearchParams(location.search).get("dospasadas")==="1"&&(o.post._dosPasadas=!0)}catch{}const n=Oa(),l={fondo:o.background&&o.background.mesh,barras:o.bars&&o.bars.mesh,bolas:o.balls&&o.balls.mesh,guia:o.guide&&o.guide.mesh,particulas:o.particles&&o.particles.additiveMesh,particulas2:o.particles&&o.particles.normalMesh};for(const c of n)l[c]&&(l[c].visible=!1),c==="particulas"&&l.particulas2&&(l.particulas2.visible=!1);Ra()&&setTimeout(()=>{try{p.emit(R.START,{})}catch{}},900)}r.start();let e=!1;const a=()=>{e||(e=!0,Pe?.classList.add("hidden"),setTimeout(()=>Pe?.remove(),600))};requestAnimationFrame(()=>requestAnimationFrame(a)),setTimeout(a,2500)}function jo(r){const e=document.createElement("div");e.style.cssText=`position:absolute;inset:0;display:grid;place-items:center;
    pointer-events:none;font:700 16px ui-rounded,system-ui,sans-serif;color:#fff`;const a=document.createElement("button");a.textContent="JUGAR",a.style.cssText=`pointer-events:auto;padding:16px 40px;border:0;border-radius:999px;
    background:linear-gradient(180deg,#ff6b91,#ff3d6e);color:#fff;font:800 20px ui-rounded,
    system-ui,sans-serif;letter-spacing:.06em;box-shadow:0 8px 0 #b3123f,0 16px 30px #0008;
    cursor:pointer`,a.onclick=()=>p.emit(R.START,{}),e.appendChild(a),Se.appendChild(e),r.attachUi({show(t){a.style.display=t==="hud"?"none":"block",a.textContent=t==="gameover"?"REINTENTAR":"JUGAR"},update(){},dispose(){e.remove()}})}Ho().catch(r=>qe("Error inesperado al arrancar.",r));export{oo as A,C as B,Ie as C,E as D,v as E,y as K,Me as L,H as P,W as S,R as U,ca as a,F as b,zo as c,Zt as l,eo as s,I as t};
