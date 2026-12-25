(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();function Ch(s){return s!==null?{comment:s,variations:[]}:{variations:[]}}function Ph(s,e,t,n,i){const r={move:s,variations:i};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function Rh(...s){const[e,...t]=s;let n=e;for(const i of t)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return e}function Lh(s,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){const n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:s,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function Ih(s,e){function t(){this.constructor=s}t.prototype=e.prototype,s.prototype=new t}function ji(s,e,t,n){var i=Error.call(this,s);return Object.setPrototypeOf&&Object.setPrototypeOf(i,ji.prototype),i.expected=e,i.found=t,i.location=n,i.name="SyntaxError",i}Ih(ji,Error);function qr(s,e,t){return t=t||" ",s.length>e?s:(e-=s.length,t+=t.repeat(e),s+t.slice(0,e))}ji.prototype.format=function(s){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<s.length;n++)if(s[n].source===this.location.source){t=s[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=qr("",r.line.toString().length," "),c=t[i.line-1],h=i.line===a.line?a.column:c.length+1,u=h-i.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+qr("",i.column-1," ")+qr("",u,"^")}else e+=`
 at `+o}return e};ji.buildMessage=function(s,e){var t={literal:function(c){return'"'+i(c.text)+'"'},class:function(c){var h=c.parts.map(function(u){return Array.isArray(u)?r(u[0])+"-"+r(u[1]):r(u)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function i(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function o(c){return t[c.type](c)}function a(c){var h=c.map(o),u,d;if(h.sort(),h.length>0){for(u=1,d=1;u<h.length;u++)h[u-1]!==h[u]&&(h[d]=h[u],d++);h.length=d}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+i(c)+'"':"end of input"}return"Expected "+a(s)+" but "+l(e)+" found."};function Dh(s,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,i={pgn:zs},r=zs,o="[",a='"',l="]",c=".",h="O-O-O",u="O-O",d="0-0-0",f="0-0",g="$",v="{",m="}",p=";",M="(",x=")",_="1-0",L="0-1",T="1/2-1/2",C="*",I=/^[a-zA-Z]/,E=/^[^"]/,S=/^[0-9]/,P=/^[.]/,V=/^[a-zA-Z1-8\-=]/,F=/^[+#]/,q=/^[!?]/,K=/^[^}]/,$=/^[^\r\n]/,ie=/^[ \t\r\n]/,X=$t("tag pair"),fe=Mt("[",!1),pe=Mt('"',!1),Se=Mt("]",!1),Ve=$t("tag name"),Qe=Qt([["a","z"],["A","Z"]],!1,!1),Z=$t("tag value"),re=Qt(['"'],!0,!1),me=$t("move number"),ae=Qt([["0","9"]],!1,!1),ke=Mt(".",!1),ze=Qt(["."],!1,!1),Ge=$t("standard algebraic notation"),nt=Mt("O-O-O",!1),ee=Mt("O-O",!1),le=Mt("0-0-0",!1),A=Mt("0-0",!1),Le=Qt([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),se=Qt(["+","#"],!1,!1),we=$t("suffix annotation"),de=Qt(["!","?"],!1,!1),Be=$t("NAG"),be=Mt("$",!1),w=$t("brace comment"),y=Mt("{",!1),O=Qt(["}"],!0,!1),j=Mt("}",!1),te=$t("rest of line comment"),J=Mt(";",!1),Re=Qt(["\r",`
`],!0,!1),ge=$t("variation"),Ee=Mt("(",!1),Je=Mt(")",!1),oe=$t("game termination marker"),Te=Mt("1-0",!1),Oe=Mt("0-1",!1),We=Mt("1/2-1/2",!1),Ae=Mt("*",!1),et=$t("whitespace"),Ye=Qt([" ","	","\r",`
`],!1,!1),ct=function(D,N){return Lh(D,N)},U=function(D){return Object.fromEntries(D)},_e=function(D,N){return[D,N]},Y=function(D,N){return{root:D,marker:N}},Q=function(D,N){return Rh(Ch(D),...N.flat())},ye=function(D,N,W,ue,Pe){return Ph(D,N,W,ue,Pe)},xe=function(D){return D},Ke=function(D){return D.replace(/[\r\n]+/g," ")},gt=function(D){return D.trim()},It=function(D){return D},ot=function(D,N){return{result:D,comment:N}},z=e.peg$currPos|0,Gt=[{line:1,column:1}],Zt=z,ri=e.peg$maxFailExpected||[],he=e.peg$silentFails|0,wn;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=i[e.startRule]}function Mt(D,N){return{type:"literal",text:D,ignoreCase:N}}function Qt(D,N,W){return{type:"class",parts:D,inverted:N,ignoreCase:W}}function Ai(){return{type:"end"}}function $t(D){return{type:"other",description:D}}function oi(D){var N=Gt[D],W;if(N)return N;if(D>=Gt.length)W=Gt.length-1;else for(W=D;!Gt[--W];);for(N=Gt[W],N={line:N.line,column:N.column};W<D;)s.charCodeAt(W)===10?(N.line++,N.column=1):N.column++,W++;return Gt[D]=N,N}function ds(D,N,W){var ue=oi(D),Pe=oi(N),tt={source:n,start:{offset:D,line:ue.line,column:ue.column},end:{offset:N,line:Pe.line,column:Pe.column}};return tt}function Ue(D){z<Zt||(z>Zt&&(Zt=z,ri=[]),ri.push(D))}function Vr(D,N,W){return new ji(ji.buildMessage(D,N),D,N,W)}function zs(){var D,N,W;return D=z,N=Wr(),W=H(),D=ct(N,W),D}function Wr(){var D,N,W;for(D=z,N=[],W=b();W!==t;)N.push(W),W=b();return W=at(),D=U(N),D}function b(){var D,N,W,ue,Pe,tt,yt;return he++,D=z,at(),s.charCodeAt(z)===91?(N=o,z++):(N=t,he===0&&Ue(fe)),N!==t?(at(),W=k(),W!==t?(at(),s.charCodeAt(z)===34?(ue=a,z++):(ue=t,he===0&&Ue(pe)),ue!==t?(Pe=G(),s.charCodeAt(z)===34?(tt=a,z++):(tt=t,he===0&&Ue(pe)),tt!==t?(at(),s.charCodeAt(z)===93?(yt=l,z++):(yt=t,he===0&&Ue(Se)),yt!==t?D=_e(W,Pe):(z=D,D=t)):(z=D,D=t)):(z=D,D=t)):(z=D,D=t)):(z=D,D=t),he--,D===t&&he===0&&Ue(X),D}function k(){var D,N,W;if(he++,D=z,N=[],W=s.charAt(z),I.test(W)?z++:(W=t,he===0&&Ue(Qe)),W!==t)for(;W!==t;)N.push(W),W=s.charAt(z),I.test(W)?z++:(W=t,he===0&&Ue(Qe));else N=t;return N!==t?D=s.substring(D,z):D=N,he--,D===t&&(N=t,he===0&&Ue(Ve)),D}function G(){var D,N,W;for(he++,D=z,N=[],W=s.charAt(z),E.test(W)?z++:(W=t,he===0&&Ue(re));W!==t;)N.push(W),W=s.charAt(z),E.test(W)?z++:(W=t,he===0&&Ue(re));return D=s.substring(D,z),he--,N=t,he===0&&Ue(Z),D}function H(){var D,N,W;return D=z,N=B(),at(),W=ft(),W===t&&(W=null),at(),D=Y(N,W),D}function B(){var D,N,W,ue;for(D=z,N=Xe(),N===t&&(N=null),W=[],ue=ce();ue!==t;)W.push(ue),ue=ce();return D=Q(N,W),D}function ce(){var D,N,W,ue,Pe,tt,yt,_n;if(D=z,at(),Me(),at(),N=Ie(),N!==t){for(W=De(),W===t&&(W=null),ue=[],Pe=qe();Pe!==t;)ue.push(Pe),Pe=qe();for(Pe=at(),tt=Xe(),tt===t&&(tt=null),yt=[],_n=lt();_n!==t;)yt.push(_n),_n=lt();D=ye(N,W,ue,tt,yt)}else z=D,D=t;return D}function Me(){var D,N,W,ue,Pe,tt;for(he++,D=z,N=[],W=s.charAt(z),S.test(W)?z++:(W=t,he===0&&Ue(ae));W!==t;)N.push(W),W=s.charAt(z),S.test(W)?z++:(W=t,he===0&&Ue(ae));if(s.charCodeAt(z)===46?(W=c,z++):(W=t,he===0&&Ue(ke)),W!==t){for(ue=at(),Pe=[],tt=s.charAt(z),P.test(tt)?z++:(tt=t,he===0&&Ue(ze));tt!==t;)Pe.push(tt),tt=s.charAt(z),P.test(tt)?z++:(tt=t,he===0&&Ue(ze));N=[N,W,ue,Pe],D=N}else z=D,D=t;return he--,D===t&&(N=t,he===0&&Ue(me)),D}function Ie(){var D,N,W,ue,Pe,tt;if(he++,D=z,N=z,s.substr(z,5)===h?(W=h,z+=5):(W=t,he===0&&Ue(nt)),W===t&&(s.substr(z,3)===u?(W=u,z+=3):(W=t,he===0&&Ue(ee)),W===t&&(s.substr(z,5)===d?(W=d,z+=5):(W=t,he===0&&Ue(le)),W===t&&(s.substr(z,3)===f?(W=f,z+=3):(W=t,he===0&&Ue(A)),W===t))))if(W=z,ue=s.charAt(z),I.test(ue)?z++:(ue=t,he===0&&Ue(Qe)),ue!==t){if(Pe=[],tt=s.charAt(z),V.test(tt)?z++:(tt=t,he===0&&Ue(Le)),tt!==t)for(;tt!==t;)Pe.push(tt),tt=s.charAt(z),V.test(tt)?z++:(tt=t,he===0&&Ue(Le));else Pe=t;Pe!==t?(ue=[ue,Pe],W=ue):(z=W,W=t)}else z=W,W=t;return W!==t?(ue=s.charAt(z),F.test(ue)?z++:(ue=t,he===0&&Ue(se)),ue===t&&(ue=null),W=[W,ue],N=W):(z=N,N=t),N!==t?D=s.substring(D,z):D=N,he--,D===t&&(N=t,he===0&&Ue(Ge)),D}function De(){var D,N,W;for(he++,D=z,N=[],W=s.charAt(z),q.test(W)?z++:(W=t,he===0&&Ue(de));W!==t;)N.push(W),N.length>=2?W=t:(W=s.charAt(z),q.test(W)?z++:(W=t,he===0&&Ue(de)));return N.length<1?(z=D,D=t):D=N,he--,D===t&&(N=t,he===0&&Ue(we)),D}function qe(){var D,N,W,ue,Pe;if(he++,D=z,at(),s.charCodeAt(z)===36?(N=g,z++):(N=t,he===0&&Ue(be)),N!==t){if(W=z,ue=[],Pe=s.charAt(z),S.test(Pe)?z++:(Pe=t,he===0&&Ue(ae)),Pe!==t)for(;Pe!==t;)ue.push(Pe),Pe=s.charAt(z),S.test(Pe)?z++:(Pe=t,he===0&&Ue(ae));else ue=t;ue!==t?W=s.substring(W,z):W=ue,W!==t?D=xe(W):(z=D,D=t)}else z=D,D=t;return he--,D===t&&he===0&&Ue(Be),D}function Xe(){var D;return D=Ne(),D===t&&(D=it()),D}function Ne(){var D,N,W,ue,Pe;if(he++,D=z,s.charCodeAt(z)===123?(N=v,z++):(N=t,he===0&&Ue(y)),N!==t){for(W=z,ue=[],Pe=s.charAt(z),K.test(Pe)?z++:(Pe=t,he===0&&Ue(O));Pe!==t;)ue.push(Pe),Pe=s.charAt(z),K.test(Pe)?z++:(Pe=t,he===0&&Ue(O));W=s.substring(W,z),s.charCodeAt(z)===125?(ue=m,z++):(ue=t,he===0&&Ue(j)),ue!==t?D=Ke(W):(z=D,D=t)}else z=D,D=t;return he--,D===t&&(N=t,he===0&&Ue(w)),D}function it(){var D,N,W,ue,Pe;if(he++,D=z,s.charCodeAt(z)===59?(N=p,z++):(N=t,he===0&&Ue(J)),N!==t){for(W=z,ue=[],Pe=s.charAt(z),$.test(Pe)?z++:(Pe=t,he===0&&Ue(Re));Pe!==t;)ue.push(Pe),Pe=s.charAt(z),$.test(Pe)?z++:(Pe=t,he===0&&Ue(Re));W=s.substring(W,z),D=gt(W)}else z=D,D=t;return he--,D===t&&(N=t,he===0&&Ue(te)),D}function lt(){var D,N,W,ue;return he++,D=z,at(),s.charCodeAt(z)===40?(N=M,z++):(N=t,he===0&&Ue(Ee)),N!==t?(W=B(),W!==t?(at(),s.charCodeAt(z)===41?(ue=x,z++):(ue=t,he===0&&Ue(Je)),ue!==t?D=It(W):(z=D,D=t)):(z=D,D=t)):(z=D,D=t),he--,D===t&&he===0&&Ue(ge),D}function ft(){var D,N,W;return he++,D=z,s.substr(z,3)===_?(N=_,z+=3):(N=t,he===0&&Ue(Te)),N===t&&(s.substr(z,3)===L?(N=L,z+=3):(N=t,he===0&&Ue(Oe)),N===t&&(s.substr(z,7)===T?(N=T,z+=7):(N=t,he===0&&Ue(We)),N===t&&(s.charCodeAt(z)===42?(N=C,z++):(N=t,he===0&&Ue(Ae))))),N!==t?(at(),W=Xe(),W===t&&(W=null),D=ot(N,W)):(z=D,D=t),he--,D===t&&(N=t,he===0&&Ue(oe)),D}function at(){var D,N;for(he++,D=[],N=s.charAt(z),ie.test(N)?z++:(N=t,he===0&&Ue(Ye));N!==t;)D.push(N),N=s.charAt(z),ie.test(N)?z++:(N=t,he===0&&Ue(Ye));return he--,N=t,he===0&&Ue(et),D}if(wn=r(),e.peg$library)return{peg$result:wn,peg$currPos:z,peg$FAILED:t,peg$maxFailExpected:ri,peg$maxFailPos:Zt};if(wn!==t&&z===s.length)return wn;throw wn!==t&&z<s.length&&Ue(Ai()),Vr(ri,Zt<s.length?s.charAt(Zt):null,Zt<s.length?ds(Zt,Zt+1):ds(Zt,Zt))}/**
 * @license
 * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 */const _r=0xffffffffffffffffn;function $r(s,e){return(s<<e|s>>64n-e)&0xffffffffffffffffn}function sl(s,e){return s*e&_r}function Nh(s){return function(){let e=BigInt(s&_r),t=BigInt(s>>64n&_r);const n=sl($r(sl(e,5n),7n),9n);return t^=e,e=($r(e,24n)^t^t<<16n)&_r,t=$r(t,37n),s=t<<64n|e,n}}const kr=Nh(0xa187eb39cdcaed8f31c4b365b102e01en),Uh=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>kr()))),kh=Array.from({length:8},()=>kr()),Bh=Array.from({length:16},()=>kr()),Xr=kr(),qt="w",sn="b",wt="p",qo="n",xr="b",bs="r",Qn="q",Ct="k",Yr="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class Gs{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){const{color:n,piece:i,from:r,to:o,flags:a,captured:l,promotion:c}=t,h=Nt(r),u=Nt(o);this.color=n,this.piece=i,this.from=h,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(const d in $e)$e[d]&a&&(this.flags+=ai[d]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(ai.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(ai.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(ai.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(ai.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(ai.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(ai.BIG_PAWN)>-1}}const Ot=-1,ai={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},$e={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},$o={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Oh={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Fh={...$o,...Oh},He={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Kr={b:[16,32,17,15],w:[-16,-32,-17,-15]},rl={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},zh=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Gh=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],Hh={p:1,n:2,b:4,r:8,q:16,k:32},Vh="pnbrqkPNBRQK",ol=[qo,xr,bs,Qn],Wh=7,qh=6,$h=1,Xh=0,Hs={[Ct]:$e.KSIDE_CASTLE,[Qn]:$e.QSIDE_CASTLE},Wn={w:[{square:He.a1,flag:$e.QSIDE_CASTLE},{square:He.h1,flag:$e.KSIDE_CASTLE}],b:[{square:He.a8,flag:$e.QSIDE_CASTLE},{square:He.h8,flag:$e.KSIDE_CASTLE}]},Yh={b:$h,w:qh},Zr="--";function xi(s){return s>>4}function Rs(s){return s&15}function kc(s){return"0123456789".indexOf(s)!==-1}function Nt(s){const e=Rs(s),t=xi(s);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function ps(s){return s===qt?sn:qt}function Kh(s){const e=s.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<i.length;o++){let a=0,l=!1;for(let c=0;c<i[o].length;c++)if(kc(i[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(i[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(i[0]+i[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function Zh(s,e){const t=s.from,n=s.to,i=s.piece;let r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){const h=e[l].from,u=e[l].to,d=e[l].piece;i===d&&t!==h&&n===u&&(r++,xi(t)===xi(h)&&o++,Rs(t)===Rs(h)&&a++)}return r>0?o>0&&a>0?Nt(t):a>0?Nt(t).charAt(1):Nt(t).charAt(0):""}function qn(s,e,t,n,i,r=void 0,o=$e.NORMAL){const a=xi(n);if(i===wt&&(a===Wh||a===Xh))for(let l=0;l<ol.length;l++){const c=ol[l];s.push({color:e,from:t,to:n,piece:i,captured:r,promotion:c,flags:o|$e.PROMOTION})}else s.push({color:e,from:t,to:n,piece:i,captured:r,flags:o})}function al(s){let e=s.charAt(0);return e>="a"&&e<="h"?s.match(/[a-h]\d.*[a-h]\d/)?void 0:wt:(e=e.toLowerCase(),e==="o"?Ct:e)}function jr(s){return s.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class bt{_board=new Array(128);_turn=qt;_header={};_kings={w:Ot,b:Ot};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Yr,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Ot,b:Ot},this._turn=qt,this._castling={w:0,b:0},this._epSquare=Ot,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...Fh},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){const a=["-","-","0","1"];e=i.concat(a.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){const{ok:a,error:l}=Kh(e);if(!a)throw new Error(l)}const r=i[0];let o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){const l=r.charAt(a);if(l==="/")o+=8;else if(kc(l))o+=parseInt(l,10);else{const c=l<"a"?qt:sn;this._put({type:l.toLowerCase(),color:c},Nt(o)),o++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=$e.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=$e.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=$e.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=$e.QSIDE_CASTLE),this._epSquare=i[3]==="-"?Ot:He[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=He.a8;o<=He.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);const{color:a,type:l}=this._board[o];n+=a===qt?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==He.h1&&(n+="/"),t=0,o+=8)}let i="";this._castling[qt]&$e.KSIDE_CASTLE&&(i+="K"),this._castling[qt]&$e.QSIDE_CASTLE&&(i+="Q"),this._castling[sn]&$e.KSIDE_CASTLE&&(i+="k"),this._castling[sn]&$e.QSIDE_CASTLE&&(i+="q"),i=i||"-";let r="-";if(this._epSquare!==Ot)if(e)r=Nt(this._epSquare);else{const o=this._epSquare+(this._turn===qt?16:-16),a=[o+1,o-1];for(const l of a){if(l&136)continue;const c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===wt){this._makeMove({color:c,from:l,to:this._epSquare,piece:wt,captured:wt,flags:$e.EP_CAPTURE});const h=!this._isKingAttacked(c);if(this._undoMove(),h){r=Nt(this._epSquare);break}}}}return[n,this._turn,i,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;const{color:t,type:n}=this._board[e],i={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return Uh[i][r][e]}_epKey(){return this._epSquare===Ot?0n:kh[this._epSquare&7]}_castlingKey(){const e=this._castling.w>>5|this._castling.b>>3;return Bh[e]}_computeHash(){let e=0n;for(let t=He.a8;t<=He.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Xr),e}_updateSetup(e){this._history.length>0||(e!==Yr?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Yr)}get(e){return this._board[He[e]]}findPiece(e){const t=[];for(let n=He.a8;n<=He.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(Nt(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(Vh.indexOf(e.toLowerCase())===-1||!(n in He))return!1;const i=He[n];if(e==Ct&&!(this._kings[t]==Ot||this._kings[t]==i))return!1;const r=this._board[i];return r&&r.type===Ct&&(this._kings[r.color]=Ot),this._set(i,{type:e,color:t}),e===Ct&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){const t=this.get(e);return this._clear(He[e]),t&&t.type===Ct&&(this._kings[t.color]=Ot),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const e=this._board[He.e1]?.type===Ct&&this._board[He.e1]?.color===qt,t=this._board[He.e8]?.type===Ct&&this._board[He.e8]?.color===sn;(!e||this._board[He.a1]?.type!==bs||this._board[He.a1]?.color!==qt)&&(this._castling.w&=-65),(!e||this._board[He.h1]?.type!==bs||this._board[He.h1]?.color!==qt)&&(this._castling.w&=-33),(!t||this._board[He.a8]?.type!==bs||this._board[He.a8]?.color!==sn)&&(this._castling.b&=-65),(!t||this._board[He.h8]?.type!==bs||this._board[He.h8]?.color!==sn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Ot)return;const e=this._epSquare+(this._turn===qt?-16:16),t=this._epSquare+(this._turn===qt?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==ps(this._turn)||this._board[t]?.type!==wt){this._hash^=this._epKey(),this._epSquare=Ot;return}const i=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===wt;n.some(i)||(this._hash^=this._epKey(),this._epSquare=Ot)}_attacked(e,t,n){const i=[];for(let r=He.a8;r<=He.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;const o=this._board[r],a=r-t;if(a===0)continue;const l=a+119;if(zh[l]&Hh[o.type]){if(o.type===wt){if(a>0&&o.color===qt||a<=0&&o.color===sn)if(n)i.push(Nt(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){i.push(Nt(r));continue}else return!0;const c=Gh[l];let h=r+c,u=!1;for(;h!==t;){if(this._board[h]!=null){u=!0;break}h+=c}if(!u)if(n){i.push(Nt(r));continue}else return!0}}return n?i:!1}attackers(e,t){return t?this._attacked(t,He[e],!0):this._attacked(this._turn,He[e],!0)}_isKingAttacked(e){const t=this._kings[e];return t===-1?!1:this._attacked(ps(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,He[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const e={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let n=0,i=0;for(let r=He.a8;r<=He.h1;r++){if(i=(i+1)%2,r&136){r+=7;continue}const o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===xr&&t.push(i),n++)}if(n===2)return!0;if(n===3&&(e[xr]===1||e[qo]===1))return!0;if(n===e[xr]+2){let r=0;const o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){const i=this._moves({square:t,piece:n});return e?i.map(r=>new Gs(this,r)):i.map(r=>this._moveToSan(r,i))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){const i=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=ps(a);let c=He.a8,h=He.h1,u=!1;if(i)if(i in He)c=h=He[i],u=!0;else return[];for(let f=c;f<=h;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;const{type:g}=this._board[f];let v;if(g===wt){if(r&&r!==g)continue;v=f+Kr[a][0],this._board[v]||(qn(o,a,f,v,wt),v=f+Kr[a][1],Yh[a]===xi(f)&&!this._board[v]&&qn(o,a,f,v,wt,void 0,$e.BIG_PAWN));for(let m=2;m<4;m++)v=f+Kr[a][m],!(v&136)&&(this._board[v]?.color===l?qn(o,a,f,v,wt,this._board[v].type,$e.CAPTURE):v===this._epSquare&&qn(o,a,f,v,wt,wt,$e.EP_CAPTURE))}else{if(r&&r!==g)continue;for(let m=0,p=rl[g].length;m<p;m++){const M=rl[g][m];for(v=f;v+=M,!(v&136);){if(!this._board[v])qn(o,a,f,v,g);else{if(this._board[v].color===a)break;qn(o,a,f,v,g,this._board[v].type,$e.CAPTURE);break}if(g===qo||g===Ct)break}}}}if((r===void 0||r===Ct)&&(!u||h===this._kings[a])){if(this._castling[a]&$e.KSIDE_CASTLE){const f=this._kings[a],g=f+2;!this._board[f+1]&&!this._board[g]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f+1)&&!this._attacked(l,g)&&qn(o,a,this._kings[a],g,Ct,void 0,$e.KSIDE_CASTLE)}if(this._castling[a]&$e.QSIDE_CASTLE){const f=this._kings[a],g=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f-1)&&!this._attacked(l,g)&&qn(o,a,this._kings[a],g,Ct,void 0,$e.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;const d=[];for(let f=0,g=o.length;f<g;f++)this._makeMove(o[f]),this._isKingAttacked(a)||d.push(o[f]),this._undoMove();return d}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Zr,t);else if(typeof e=="object"){const r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===Nt(r[o].from)&&e.to===Nt(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&$e.NULL_MOVE)throw new Error("Null move not allowed when in check");const i=new Gs(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){const t=this._turn,n=ps(t);if(this._push(e),e.flags&$e.NULL_MOVE){t===sn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=Ot;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&$e.EP_CAPTURE&&(this._turn===sn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Ct){if(this._kings[t]=e.to,e.flags&$e.KSIDE_CASTLE){const i=e.to-1,r=e.to+1;this._movePiece(r,i)}else if(e.flags&$e.QSIDE_CASTLE){const i=e.to+1,r=e.to-2;this._movePiece(r,i)}this._castling[t]=0}if(this._castling[t]){for(let i=0,r=Wn[t].length;i<r;i++)if(e.from===Wn[t][i].square&&this._castling[t]&Wn[t][i].flag){this._castling[t]^=Wn[t][i].flag;break}}if(this._castling[n]){for(let i=0,r=Wn[n].length;i<r;i++)if(e.to===Wn[n][i].square&&this._castling[n]&Wn[n][i].flag){this._castling[n]^=Wn[n][i].flag;break}}if(this._hash^=this._castlingKey(),e.flags&$e.BIG_PAWN){let i;t===sn?i=e.to-16:i=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===wt&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===wt&&this._board[e.to+1]?.color===n?(this._epSquare=i,this._hash^=this._epKey()):this._epSquare=Ot}else this._epSquare=Ot;e.piece===wt?this._halfMoves=0:e.flags&($e.CAPTURE|$e.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===sn&&this._moveNumber++,this._turn=n,this._hash^=Xr}undo(){const e=this._hash,t=this._undoMove();if(t){const n=new Gs(this,t);return this._decPositionCount(e),n}return null}_undoMove(){const e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Xr;const n=this._turn,i=ps(n);if(t.flags&$e.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&$e.EP_CAPTURE){let r;n===sn?r=t.to-16:r=t.to+16,this._set(r,{type:wt,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&($e.KSIDE_CASTLE|$e.QSIDE_CASTLE)){let r,o;t.flags&$e.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){const n=[];let i=!1;for(const d in this._header)this._header[d]&&n.push(`[${d} "${this._header[d]}"]`+e),i=!0;i&&this._history.length&&n.push(e);const r=d=>{const f=this._comments[this.fen()];if(typeof f<"u"){const g=d.length>0?" ":"";d=`${d}${g}{${f}}`}return d},o=[];for(;this._history.length>0;)o.push(this._undoMove());const a=[];let l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);const d=o.pop();if(!d)break;if(!this._history.length&&d.color==="b"){const f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else d.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(d,this._moves({legal:!0})),this._makeMove(d)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");const c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(d,f){for(const g of f.split(" "))if(g){if(d+g.length>t){for(;c();)d--;n.push(e),d=0}n.push(g),d+=g.length,n.push(" "),d++}return c()&&d--,d};let u=0;for(let d=0;d<a.length;d++){if(u+a[d].length>t&&a[d].includes("{")){u=h(u,a[d]);continue}u+a[d].length>t&&d!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),u=0):d!==0&&(n.push(" "),u++),n.push(a[d]),u+=a[d].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??$o[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=$o[e]||null,!0):!1}getHeaders(){const e={};for(const[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));const i=Dh(e);this.reset();const r=i.headers;let o="";for(const c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=i.root;for(;a;){if(a.move){const c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}const l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&$e.KSIDE_CASTLE)n="O-O";else if(e.flags&$e.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&$e.NULL_MOVE)return Zr;if(e.piece!==wt){const i=Zh(e,t);n+=e.piece.toUpperCase()+i}e.flags&($e.CAPTURE|$e.EP_CAPTURE)&&(e.piece===wt&&(n+=Nt(e.from)[0]),n+="x"),n+=Nt(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=jr(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Zr)return{color:this._turn,from:0,to:0,piece:"k",flags:$e.NULL_MOVE};let i=al(n),r=this._moves({legal:!0,piece:i});for(let d=0,f=r.length;d<f;d++)if(n===jr(this._moveToSan(r[d],r)))return r[d];if(t)return null;let o,a,l,c,h,u=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(u=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(u=!0))),i=al(n),r=this._moves({legal:!0,piece:o||i}),!c)return null;for(let d=0,f=r.length;d<f;d++)if(l){if((!o||o.toLowerCase()==r[d].piece)&&He[l]==r[d].from&&He[c]==r[d].to&&(!h||h.toLowerCase()==r[d].promotion))return r[d];if(u){const g=Nt(r[d].from);if((!o||o.toLowerCase()==r[d].piece)&&He[c]==r[d].to&&(l==g[0]||l==g[1])&&(!h||h.toLowerCase()==r[d].promotion))return r[d]}}else if(n===jr(this._moveToSan(r[d],r)).replace("x",""))return r[d];return null}ascii(){let e=`   +------------------------+
`;for(let t=He.a8;t<=He.h1;t++){if(Rs(t)===0&&(e+=" "+"87654321"[xi(t)]+" |"),this._board[t]){const n=this._board[t].type,r=this._board[t].color===qt?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){const t=this._moves({legal:!1});let n=0;const i=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(i)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const e=[];let t=[];for(let n=He.a8;n<=He.h1;n++)this._board[n]==null?t.push(null):t.push({square:Nt(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in He){const t=He[e];return(xi(t)+Rs(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){const t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const i=t.pop();if(!i)break;e?n.push(new Gs(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){const t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){const e=[],t={},n=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){const i=e.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{const t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(const i of[Ct,Qn])t[i]!==void 0&&(t[i]?this._castling[e]|=Hs[i]:this._castling[e]&=~Hs[i]);this._updateCastlingRights();const n=this.getCastlingRights(e);return(t[Ct]===void 0||t[Ct]===n[Ct])&&(t[Qn]===void 0||t[Qn]===n[Qn])}getCastlingRights(e){return{[Ct]:(this._castling[e]&Hs[Ct])!==0,[Qn]:(this._castling[e]&Hs[Qn])!==0}}moveNumber(){return this._moveNumber}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fa="170",On={ROTATE:0,DOLLY:1,PAN:2},Wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jh=0,ll=1,Jh=2,Bc=1,Oc=2,Ln=3,ii=0,Yt=1,Dn=2,ei=0,Yi=1,Ar=2,cl=3,hl=4,Qh=5,mi=100,eu=101,tu=102,nu=103,iu=104,su=200,ru=201,ou=202,au=203,Xo=204,Yo=205,lu=206,cu=207,hu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,Ko=0,Zo=1,jo=2,Ji=3,Jo=4,Qo=5,ea=6,ta=7,Fc=0,vu=1,_u=2,ti=0,xu=1,Mu=2,yu=3,zc=4,Su=5,bu=6,Eu=7,Gc=300,Qi=301,es=302,na=303,ia=304,Br=306,Ls=1e3,vi=1001,sa=1002,vn=1003,wu=1004,Vs=1005,Sn=1006,Jr=1007,_i=1008,Gn=1009,Hc=1010,Vc=1011,Is=1012,za=1013,yi=1014,Un=1015,ks=1016,Ga=1017,Ha=1018,ts=1020,Wc=35902,qc=1021,$c=1022,gn=1023,Xc=1024,Yc=1025,Ki=1026,ns=1027,Kc=1028,Va=1029,Zc=1030,Wa=1031,qa=1033,Mr=33776,yr=33777,Sr=33778,br=33779,ra=35840,oa=35841,aa=35842,la=35843,ca=36196,ha=37492,ua=37496,da=37808,fa=37809,pa=37810,ma=37811,ga=37812,va=37813,_a=37814,xa=37815,Ma=37816,ya=37817,Sa=37818,ba=37819,Ea=37820,wa=37821,Er=36492,Ta=36494,Aa=36495,jc=36283,Ca=36284,Pa=36285,Ra=36286,Tu=3200,Au=3201,Jc=0,Cu=1,Nn="",Ut="srgb",os="srgb-linear",Or="linear",ht="srgb",Ci=7680,ul=519,Pu=512,Ru=513,Lu=514,Qc=515,Iu=516,Du=517,Nu=518,Uu=519,dl=35044,fl="300 es",kn=2e3,Cr=2001;class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wr=Math.PI/180,La=180/Math.PI;function as(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[s&255]+Ht[s>>8&255]+Ht[s>>16&255]+Ht[s>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function ku(s,e){return(s%e+e)%e}function Qr(s,e,t){return(1-t)*s+t*e}function ms(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function jt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Bu={DEG2RAD:wr};class ne{constructor(e=0,t=0){ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,t,n,i,r,o,a,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],M=i[1],x=i[4],_=i[7],L=i[2],T=i[5],C=i[8];return r[0]=o*v+a*M+l*L,r[3]=o*m+a*x+l*T,r[6]=o*p+a*_+l*C,r[1]=c*v+h*M+u*L,r[4]=c*m+h*x+u*T,r[7]=c*p+h*_+u*C,r[2]=d*v+f*M+g*L,r[5]=d*m+f*x+g*T,r[8]=d*p+f*_+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(eo.makeScale(e,t)),this}rotate(e){return this.premultiply(eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new Ze;function eh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ou(){const s=Pr("canvas");return s.style.display="block",s}const pl={};function Es(s){s in pl||(pl[s]=!0,console.warn(s))}function Fu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function zu(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gu(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const st={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ht&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ht&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Or:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Fn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ml=[.64,.33,.3,.6,.15,.06],gl=[.2126,.7152,.0722],vl=[.3127,.329],_l=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[os]:{primaries:ml,whitePoint:vl,transfer:Or,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:gl,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:ml,whitePoint:vl,transfer:ht,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:gl,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}});let Pi;class Hu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pi===void 0&&(Pi=Pr("canvas")),Pi.width=e.width,Pi.height=e.height;const n=Pi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vu=0;class th{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(to(i[o].image)):r.push(to(i[o]))}else r=to(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function to(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wu=0;class Kt extends Ti{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=vi,i=vi,r=Sn,o=_i,a=gn,l=Gn,c=Kt.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=as(),this.name="",this.source=new th(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Gc;Kt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,i=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,_=(f+1)/2,L=(p+1)/2,T=(h+d)/4,C=(u+v)/4,I=(g+m)/4;return x>_&&x>L?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=C/n):_>L?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=I/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=C/r,i=I/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qu extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new th(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Si extends qu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nh extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $u extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*v,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const L=Math.sqrt(x),T=Math.atan2(L,p*M);m=Math.sin(m*T)/L,a=Math.sin(a*T)/L}const _=a*M;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return no.copy(this).projectOnVector(e),this.sub(no)}reflect(e){return this.sub(no.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const no=new R,Ml=new bi;class Bs{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ws.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(e.matrixWorld),this.union(Ws)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),qs.subVectors(this.max,gs),Ri.subVectors(e.a,gs),Li.subVectors(e.b,gs),Ii.subVectors(e.c,gs),$n.subVectors(Li,Ri),Xn.subVectors(Ii,Li),li.subVectors(Ri,Ii);let t=[0,-$n.z,$n.y,0,-Xn.z,Xn.y,0,-li.z,li.y,$n.z,0,-$n.x,Xn.z,0,-Xn.x,li.z,0,-li.x,-$n.y,$n.x,0,-Xn.y,Xn.x,0,-li.y,li.x,0];return!io(t,Ri,Li,Ii,qs)||(t=[1,0,0,0,1,0,0,0,1],!io(t,Ri,Li,Ii,qs))?!1:($s.crossVectors($n,Xn),t=[$s.x,$s.y,$s.z],io(t,Ri,Li,Ii,qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Tn=[new R,new R,new R,new R,new R,new R,new R,new R],hn=new R,Ws=new Bs,Ri=new R,Li=new R,Ii=new R,$n=new R,Xn=new R,li=new R,gs=new R,qs=new R,$s=new R,ci=new R;function io(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ci.fromArray(s,r);const a=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),l=e.dot(ci),c=t.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Xu=new Bs,vs=new R,so=new R;class Fr{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Xu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);const t=vs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(so)),this.expandByPoint(vs.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const An=new R,ro=new R,Xs=new R,Yn=new R,oo=new R,Ys=new R,ao=new R;class zr{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ro.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(ro);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Xs),a=Yn.dot(this.direction),l=-Yn.dot(Xs),c=Yn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ro).addScaledVector(Xs,d),f}intersectSphere(e,t){An.subVectors(e.center,this.origin);const n=An.dot(this.direction),i=An.dot(An)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,i,r){oo.subVectors(t,e),Ys.subVectors(n,e),ao.crossVectors(oo,Ys);let o=this.direction.dot(ao),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,e);const l=a*this.direction.dot(Ys.crossVectors(Yn,Ys));if(l<0)return null;const c=a*this.direction.dot(oo.cross(Yn));if(c<0||l+c>o)return null;const h=-a*Yn.dot(ao);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,m){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),o=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yu,e,Ku)}lookAt(e,t,n){const i=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Kn.crossVectors(n,en),Kn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Kn.crossVectors(n,en)),Kn.normalize(),Ks.crossVectors(en,Kn),i[0]=Kn.x,i[4]=Ks.x,i[8]=en.x,i[1]=Kn.y,i[5]=Ks.y,i[9]=en.y,i[2]=Kn.z,i[6]=Ks.z,i[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],x=n[7],_=n[11],L=n[15],T=i[0],C=i[4],I=i[8],E=i[12],S=i[1],P=i[5],V=i[9],F=i[13],q=i[2],K=i[6],$=i[10],ie=i[14],X=i[3],fe=i[7],pe=i[11],Se=i[15];return r[0]=o*T+a*S+l*q+c*X,r[4]=o*C+a*P+l*K+c*fe,r[8]=o*I+a*V+l*$+c*pe,r[12]=o*E+a*F+l*ie+c*Se,r[1]=h*T+u*S+d*q+f*X,r[5]=h*C+u*P+d*K+f*fe,r[9]=h*I+u*V+d*$+f*pe,r[13]=h*E+u*F+d*ie+f*Se,r[2]=g*T+v*S+m*q+p*X,r[6]=g*C+v*P+m*K+p*fe,r[10]=g*I+v*V+m*$+p*pe,r[14]=g*E+v*F+m*ie+p*Se,r[3]=M*T+x*S+_*q+L*X,r[7]=M*C+x*P+_*K+L*fe,r[11]=M*I+x*V+_*$+L*pe,r[15]=M*E+x*F+_*ie+L*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,L=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,T=t*M+n*x+i*_+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=M*C,e[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*p-n*d*p)*C,e[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*p+n*l*p)*C,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*C,e[4]=x*C,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*C,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*C,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*C,e[8]=_*C,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*C,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*C,e[12]=L*C,e[13]=(h*v*i-g*u*i+g*n*d-t*v*d-h*n*m+t*u*m)*C,e[14]=(g*a*i-o*v*i-g*n*l+t*v*l+o*n*m-t*a*m)*C,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,M=l*c,x=l*h,_=l*u,L=n.x,T=n.y,C=n.z;return i[0]=(1-(v+p))*L,i[1]=(f+_)*L,i[2]=(g-x)*L,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(d+p))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(g+x)*C,i[9]=(m-M)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Di.set(i[0],i[1],i[2]).length();const o=Di.set(i[4],i[5],i[6]).length(),a=Di.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],un.copy(this);const c=1/r,h=1/o,u=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=kn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(a===kn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Cr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=kn){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h;let g,v;if(a===kn)g=(o+r)*u,v=-2*u;else if(a===Cr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Di=new R,un=new pt,Yu=new R(0,0,0),Ku=new R(1,1,1),Kn=new R,Ks=new R,en=new R,yl=new pt,Sl=new bi;class bn{constructor(e=0,t=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class $a{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zu=0;const bl=new R,Ni=new bi,Cn=new pt,Zs=new R,_s=new R,ju=new R,Ju=new bi,El=new R(1,0,0),wl=new R(0,1,0),Tl=new R(0,0,1),Al={type:"added"},Qu={type:"removed"},Ui={type:"childadded",child:null},lo={type:"childremoved",child:null};class kt extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new R,t=new bn,n=new bi,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ze}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(wl,e)}rotateZ(e){return this.rotateOnAxis(Tl,e)}translateOnAxis(e,t){return bl.copy(e).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(wl,e)}translateZ(e){return this.translateOnAxis(Tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zs.copy(e):Zs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(_s,Zs,this.up):Cn.lookAt(Zs,_s,this.up),this.quaternion.setFromRotationMatrix(Cn),i&&(Cn.extractRotation(i.matrixWorld),Ni.setFromRotationMatrix(Cn),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Al),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qu),lo.child=e,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Al),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Ju,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}kt.DEFAULT_UP=new R(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new R,Pn=new R,co=new R,Rn=new R,ki=new R,Bi=new R,Cl=new R,ho=new R,uo=new R,fo=new R,po=new dt,mo=new dt,go=new dt;class mn{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){dn.subVectors(i,t),Pn.subVectors(n,t),co.subVectors(e,t);const o=dn.dot(dn),a=dn.dot(Pn),l=dn.dot(co),c=Pn.dot(Pn),h=Pn.dot(co),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(o,Rn.y),l.addScaledVector(a,Rn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(e,t),mo.fromBufferAttribute(e,n),go.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(po,r.x),o.addScaledVector(mo,r.y),o.addScaledVector(go,r.z),o}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),Pn.subVectors(e,t),dn.cross(Pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),dn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;ki.subVectors(i,n),Bi.subVectors(r,n),ho.subVectors(e,n);const l=ki.dot(ho),c=Bi.dot(ho);if(l<=0&&c<=0)return t.copy(n);uo.subVectors(e,i);const h=ki.dot(uo),u=Bi.dot(uo);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ki,o);fo.subVectors(e,r);const f=ki.dot(fo),g=Bi.dot(fo);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Bi,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Cl.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Cl,a);const p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(ki,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},js={h:0,s:0,l:0};function vo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=ku(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vo(o,r,e+1/3),this.g=vo(o,r,e),this.b=vo(o,r,e-1/3)}return st.toWorkingColorSpace(this,i),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const n=ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return st.fromWorkingColorSpace(Vt.copy(this),e),Math.round(Pt(Vt.r*255,0,255))*65536+Math.round(Pt(Vt.g*255,0,255))*256+Math.round(Pt(Vt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Vt.copy(this),t);const n=Vt.r,i=Vt.g,r=Vt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Ut){st.fromWorkingColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,i=Vt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(js);const n=Qr(Zn.h,js.h,t),i=Qr(Zn.s,js.s,t),r=Qr(Zn.l,js.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Fe;Fe.NAMES=ih;let ed=0;class ls extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=as(),this.name="",this.blending=Yi,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=Yo,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tt extends ls{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new R,Js=new ne;class cn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ms(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dl&&(e.usage=this.usage),e}}class sh extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class rh extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let td=0;const ln=new pt,_o=new kt,Oi=new R,tn=new Bs,xs=new Bs,Dt=new R;class Bt extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eh(e)?rh:sh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(tn.min,xs.min),tn.expandByPoint(Dt),Dt.addVectors(tn.max,xs.max),tn.expandByPoint(Dt)):(tn.expandByPoint(xs.min),tn.expandByPoint(xs.max))}tn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Dt.fromBufferAttribute(a,c),l&&(Oi.fromBufferAttribute(e,c),Dt.add(Oi)),i=Math.max(i,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new R,l[I]=new R;const c=new R,h=new R,u=new R,d=new ne,f=new ne,g=new ne,v=new R,m=new R;function p(I,E,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(v),a[E].add(v),a[S].add(v),l[I].add(m),l[E].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,E=M.length;I<E;++I){const S=M[I],P=S.start,V=S.count;for(let F=P,q=P+V;F<q;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new R,_=new R,L=new R,T=new R;function C(I){L.fromBufferAttribute(i,I),T.copy(L);const E=a[I];x.copy(E),x.sub(L.multiplyScalar(L.dot(E))).normalize(),_.crossVectors(T,E);const P=_.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,P)}for(let I=0,E=M.length;I<E;++I){const S=M[I],P=S.start,V=S.count;for(let F=P,q=P+V;F<q;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new cn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pl=new pt,hi=new zr,Qs=new Fr,Rl=new R,er=new R,tr=new R,nr=new R,xo=new R,ir=new R,Ll=new R,sr=new R;class Ce extends kt{constructor(e=new Bt,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(xo.fromBufferAttribute(u,e),o?ir.addScaledVector(xo,h):ir.addScaledVector(xo.sub(t),h))}t.add(ir)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),hi.copy(e.ray).recast(e.near),!(Qs.containsPoint(hi.origin)===!1&&(hi.intersectSphere(Qs,Rl)===null||hi.origin.distanceToSquared(Rl)>(e.far-e.near)**2))&&(Pl.copy(r).invert(),hi.copy(e.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,L=x;_<L;_+=3){const T=a.getX(_),C=a.getX(_+1),I=a.getX(_+2);i=rr(this,p,e,n,c,h,u,T,C,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);i=rr(this,o,e,n,c,h,u,M,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,L=x;_<L;_+=3){const T=_,C=_+1,I=_+2;i=rr(this,p,e,n,c,h,u,T,C,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,x=m+1,_=m+2;i=rr(this,o,e,n,c,h,u,M,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function nd(s,e,t,n,i,r,o,a){let l;if(e.side===Yt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ii,a),l===null)return null;sr.copy(a),sr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(sr);return c<t.near||c>t.far?null:{distance:c,point:sr.clone(),object:s}}function rr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,er),s.getVertexPosition(l,tr),s.getVertexPosition(c,nr);const h=nd(s,e,t,n,er,tr,nr,Ll);if(h){const u=new R;mn.getBarycoord(Ll,er,tr,nr,u),i&&(h.uv=mn.getInterpolatedAttribute(i,a,l,c,u,new ne)),r&&(h.uv1=mn.getInterpolatedAttribute(r,a,l,c,u,new ne)),o&&(h.normal=mn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};mn.getNormal(er,tr,nr,d.normal),h.face=d,h.barycoord=u}return h}class Ft extends Bt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function g(v,m,p,M,x,_,L,T,C,I,E){const S=_/C,P=L/I,V=_/2,F=L/2,q=T/2,K=C+1,$=I+1;let ie=0,X=0;const fe=new R;for(let pe=0;pe<$;pe++){const Se=pe*P-F;for(let Ve=0;Ve<K;Ve++){const Qe=Ve*S-V;fe[v]=Qe*M,fe[m]=Se*x,fe[p]=q,c.push(fe.x,fe.y,fe.z),fe[v]=0,fe[m]=0,fe[p]=T>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(Ve/C),u.push(1-pe/I),ie+=1}}for(let pe=0;pe<I;pe++)for(let Se=0;Se<C;Se++){const Ve=d+Se+K*pe,Qe=d+Se+K*(pe+1),Z=d+(Se+1)+K*(pe+1),re=d+(Se+1)+K*pe;l.push(Ve,Qe,re),l.push(Qe,Z,re),X+=6}a.addGroup(f,X,E),f+=X,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function is(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(s){const e={};for(let t=0;t<s.length;t++){const n=is(s[t]);for(const i in n)e[i]=n[i]}return e}function id(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function oh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const sd={clone:is,merge:Xt};var rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends ls{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rd,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=id(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ah extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new R,Il=new ne,Dl=new ne;class on extends ah{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Il,Dl),t.subVectors(Dl,Il)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Fi=-90,zi=1;class ad extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(Fi,zi,e,t);i.layers=this.layers,this.add(i);const r=new on(Fi,zi,e,t);r.layers=this.layers,this.add(r);const o=new on(Fi,zi,e,t);o.layers=this.layers,this.add(o);const a=new on(Fi,zi,e,t);a.layers=this.layers,this.add(a);const l=new on(Fi,zi,e,t);l.layers=this.layers,this.add(l);const c=new on(Fi,zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class lh extends Kt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Qi,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ld extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new lh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ft(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:ei});r.uniforms.tEquirect.value=t;const o=new Ce(i,r),a=t.minFilter;return t.minFilter===_i&&(t.minFilter=Sn),new ad(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Mo=new R,cd=new R,hd=new Ze;class In{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Mo.subVectors(n,t).cross(cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Mo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||hd.getNormalMatrix(e),i=this.coplanarPoint(Mo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new Fr,or=new R;class Xa{constructor(e=new In,t=new In,n=new In,i=new In,r=new In,o=new In){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],M=i[13],x=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+M).normalize(),n[3].setComponents(l-o,d-h,m-g,_-M).normalize(),n[4].setComponents(l-a,d-u,m-v,_-x).normalize(),t===kn)n[5].setComponents(l+a,d+u,m+v,_+x).normalize();else if(t===Cr)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(or.x=i.normal.x>0?e.max.x:e.min.x,or.y=i.normal.y>0?e.max.y:e.min.y,or.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ch(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ud(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class rn extends Bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*d-o;for(let x=0;x<c;x++){const _=x*u-r;g.push(_,-M,0),v.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const x=M+c*p,_=M+c*(p+1),L=M+1+c*(p+1),T=M+1+c*p;f.push(x,_,T),f.push(_,L,T)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Td=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ud=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$d=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,rf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,uf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,df=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$f=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,op=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ap=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ap=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Lp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ip=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Np=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Up=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:dd,alphahash_pars_fragment:fd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:vd,aomap_fragment:_d,aomap_pars_fragment:xd,batching_pars_vertex:Md,batching_vertex:yd,begin_vertex:Sd,beginnormal_vertex:bd,bsdfs:Ed,iridescence_fragment:wd,bumpmap_pars_fragment:Td,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Rd,color_fragment:Ld,color_pars_fragment:Id,color_pars_vertex:Dd,color_vertex:Nd,common:Ud,cube_uv_reflection_fragment:kd,defaultnormal_vertex:Bd,displacementmap_pars_vertex:Od,displacementmap_vertex:Fd,emissivemap_fragment:zd,emissivemap_pars_fragment:Gd,colorspace_fragment:Hd,colorspace_pars_fragment:Vd,envmap_fragment:Wd,envmap_common_pars_fragment:qd,envmap_pars_fragment:$d,envmap_pars_vertex:Xd,envmap_physical_pars_fragment:rf,envmap_vertex:Yd,fog_vertex:Kd,fog_pars_vertex:Zd,fog_fragment:jd,fog_pars_fragment:Jd,gradientmap_pars_fragment:Qd,lightmap_pars_fragment:ef,lights_lambert_fragment:tf,lights_lambert_pars_fragment:nf,lights_pars_begin:sf,lights_toon_fragment:of,lights_toon_pars_fragment:af,lights_phong_fragment:lf,lights_phong_pars_fragment:cf,lights_physical_fragment:hf,lights_physical_pars_fragment:uf,lights_fragment_begin:df,lights_fragment_maps:ff,lights_fragment_end:pf,logdepthbuf_fragment:mf,logdepthbuf_pars_fragment:gf,logdepthbuf_pars_vertex:vf,logdepthbuf_vertex:_f,map_fragment:xf,map_pars_fragment:Mf,map_particle_fragment:yf,map_particle_pars_fragment:Sf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:Ef,morphinstance_vertex:wf,morphcolor_vertex:Tf,morphnormal_vertex:Af,morphtarget_pars_vertex:Cf,morphtarget_vertex:Pf,normal_fragment_begin:Rf,normal_fragment_maps:Lf,normal_pars_fragment:If,normal_pars_vertex:Df,normal_vertex:Nf,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:kf,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:Of,iridescence_pars_fragment:Ff,opaque_fragment:zf,packing:Gf,premultiplied_alpha_fragment:Hf,project_vertex:Vf,dithering_fragment:Wf,dithering_pars_fragment:qf,roughnessmap_fragment:$f,roughnessmap_pars_fragment:Xf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:Kf,shadowmap_vertex:Zf,shadowmask_pars_fragment:jf,skinbase_vertex:Jf,skinning_pars_vertex:Qf,skinning_vertex:ep,skinnormal_vertex:tp,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:op,transmission_pars_fragment:ap,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:hp,worldpos_vertex:up,background_vert:dp,background_frag:fp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:vp,depth_vert:_p,depth_frag:xp,distanceRGBA_vert:Mp,distanceRGBA_frag:yp,equirect_vert:Sp,equirect_frag:bp,linedashed_vert:Ep,linedashed_frag:wp,meshbasic_vert:Tp,meshbasic_frag:Ap,meshlambert_vert:Cp,meshlambert_frag:Pp,meshmatcap_vert:Rp,meshmatcap_frag:Lp,meshnormal_vert:Ip,meshnormal_frag:Dp,meshphong_vert:Np,meshphong_frag:Up,meshphysical_vert:kp,meshphysical_frag:Bp,meshtoon_vert:Op,meshtoon_frag:Fp,points_vert:zp,points_frag:Gp,shadow_vert:Hp,shadow_frag:Vp,sprite_vert:Wp,sprite_frag:qp},ve={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},yn={basic:{uniforms:Xt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Xt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Xt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Xt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Xt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Xt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Xt([ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Xt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Xt([ve.common,ve.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Xt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Xt([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Xt([ve.common,ve.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Xt([ve.lights,ve.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};yn.physical={uniforms:Xt([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ar={r:0,b:0,g:0},di=new bn,$p=new pt;function Xp(s,e,t,n,i,r,o){const a=new Fe(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1;const _=g(M);_===null?p(a,l):_&&_.isColor&&(p(_,1),x=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===Br)?(h===void 0&&(h=new Ce(new Ft(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:is(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),di.copy(x.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($p.makeRotationFromEuler(di)),h.material.toneMapped=st.getTransfer(_.colorSpace)!==ht,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ce(new rn(2,2),new si({name:"BackgroundMaterial",uniforms:is(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=st.getTransfer(_.colorSpace)!==ht,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(ar,oh(s)),n.buffers.color.setClear(ar.r,ar.g,ar.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m}}function Yp(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(S,P,V,F,q){let K=!1;const $=u(F,V,P);r!==$&&(r=$,c(r.object)),K=f(S,F,V,q),K&&g(S,F,V,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(S,P,V,F),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,P,V){const F=V.wireframe===!0;let q=n[S.id];q===void 0&&(q={},n[S.id]=q);let K=q[P.id];K===void 0&&(K={},q[P.id]=K);let $=K[F];return $===void 0&&($=d(l()),K[F]=$),$}function d(S){const P=[],V=[],F=[];for(let q=0;q<t;q++)P[q]=0,V[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:F,object:S,attributes:{},index:null}}function f(S,P,V,F){const q=r.attributes,K=P.attributes;let $=0;const ie=V.getAttributes();for(const X in ie)if(ie[X].location>=0){const pe=q[X];let Se=K[X];if(Se===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor)),pe===void 0||pe.attribute!==Se||Se&&pe.data!==Se.data)return!0;$++}return r.attributesNum!==$||r.index!==F}function g(S,P,V,F){const q={},K=P.attributes;let $=0;const ie=V.getAttributes();for(const X in ie)if(ie[X].location>=0){let pe=K[X];pe===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor));const Se={};Se.attribute=pe,pe&&pe.data&&(Se.data=pe.data),q[X]=Se,$++}r.attributes=q,r.attributesNum=$,r.index=F}function v(){const S=r.newAttributes;for(let P=0,V=S.length;P<V;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){const V=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;V[S]=1,F[S]===0&&(s.enableVertexAttribArray(S),F[S]=1),q[S]!==P&&(s.vertexAttribDivisor(S,P),q[S]=P)}function M(){const S=r.newAttributes,P=r.enabledAttributes;for(let V=0,F=P.length;V<F;V++)P[V]!==S[V]&&(s.disableVertexAttribArray(V),P[V]=0)}function x(S,P,V,F,q,K,$){$===!0?s.vertexAttribIPointer(S,P,V,q,K):s.vertexAttribPointer(S,P,V,F,q,K)}function _(S,P,V,F){v();const q=F.attributes,K=V.getAttributes(),$=P.defaultAttributeValues;for(const ie in K){const X=K[ie];if(X.location>=0){let fe=q[ie];if(fe===void 0&&(ie==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),ie==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),fe!==void 0){const pe=fe.normalized,Se=fe.itemSize,Ve=e.get(fe);if(Ve===void 0)continue;const Qe=Ve.buffer,Z=Ve.type,re=Ve.bytesPerElement,me=Z===s.INT||Z===s.UNSIGNED_INT||fe.gpuType===za;if(fe.isInterleavedBufferAttribute){const ae=fe.data,ke=ae.stride,ze=fe.offset;if(ae.isInstancedInterleavedBuffer){for(let Ge=0;Ge<X.locationSize;Ge++)p(X.location+Ge,ae.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ge=0;Ge<X.locationSize;Ge++)m(X.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,Qe);for(let Ge=0;Ge<X.locationSize;Ge++)x(X.location+Ge,Se/X.locationSize,Z,pe,ke*re,(ze+Se/X.locationSize*Ge)*re,me)}else{if(fe.isInstancedBufferAttribute){for(let ae=0;ae<X.locationSize;ae++)p(X.location+ae,fe.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ae=0;ae<X.locationSize;ae++)m(X.location+ae);s.bindBuffer(s.ARRAY_BUFFER,Qe);for(let ae=0;ae<X.locationSize;ae++)x(X.location+ae,Se/X.locationSize,Z,pe,Se*re,Se/X.locationSize*ae*re,me)}}else if($!==void 0){const pe=$[ie];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(X.location,pe);break;case 3:s.vertexAttrib3fv(X.location,pe);break;case 4:s.vertexAttrib4fv(X.location,pe);break;default:s.vertexAttrib1fv(X.location,pe)}}}}M()}function L(){I();for(const S in n){const P=n[S];for(const V in P){const F=P[V];for(const q in F)h(F[q].object),delete F[q];delete P[V]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const V in P){const F=P[V];for(const q in F)h(F[q].object),delete F[q];delete P[V]}delete n[S.id]}function C(S){for(const P in n){const V=n[P];if(V[S.id]===void 0)continue;const F=V[S.id];for(const q in F)h(F[q].object),delete F[q];delete V[S.id]}}function I(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Kp(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zp(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==gn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Gn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Un&&!I)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:L,maxSamples:T}}function jp(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new In,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,x=M*4;let _=p.clippingState||null;l.value=_,_=h(g,d,x,f);for(let L=0;L!==x;++L)_[L]=t[L];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Jp(s){let e=new WeakMap;function t(o,a){return a===na?o.mapping=Qi:a===ia&&(o.mapping=es),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===na||a===ia)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ld(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class hh extends ah{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qi=4,Nl=[.125,.215,.35,.446,.526,.582],gi=20,yo=new hh,Ul=new Fe;let So=null,bo=0,Eo=0,wo=!1;const pi=(1+Math.sqrt(5))/2,Gi=1/pi,kl=[new R(-pi,Gi,0),new R(pi,Gi,0),new R(-Gi,0,pi),new R(Gi,0,pi),new R(0,pi,-Gi),new R(0,pi,Gi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Ia{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){So=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(So,bo,Eo),this._renderer.xr.enabled=wo,e.scissorTest=!1,lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),So=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:ks,format:gn,colorSpace:os,depthBuffer:!1},i=Bl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(r)),this._blurMaterial=em(r,e,t)}return i}_compileMaterial(e){const t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,yo)}_sceneToCubeUV(e,t,n,i){const a=new on(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ul),h.toneMapping=ti,h.autoClear=!1;const f=new Tt({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new Ce(new Ft,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Ul),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;lr(i,M*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Qi||e.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ol());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;lr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,yo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kl[(i-r-1)%kl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ce(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):gi;m>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const p=[];let M=0;for(let C=0;C<gi;++C){const I=C/v,E=Math.exp(-I*I/2);p.push(E),C===0?M+=E:C<m&&(M+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const _=this._sizeLods[i],L=3*_*(i>x-qi?i-x+qi:0),T=4*(this._cubeSize-_);lr(t,L,T,3*_,2*_),l.setRenderTarget(t),l.render(u,yo)}}function Qp(s){const e=[],t=[],n=[];let i=s;const r=s-qi+1+Nl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-qi?l=Nl[o-s+qi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,I=T>2?0:-1,E=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(E,v*g*T),x.set(d,m*g*T);const S=[T,T,T,T,T,T];_.set(S,p*g*T)}const L=new Bt;L.setAttribute("position",new cn(M,v)),L.setAttribute("uv",new cn(x,m)),L.setAttribute("faceIndex",new cn(_,p)),e.push(L),i>qi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Bl(s,e,t){const n=new Si(s,e,t);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function em(s,e,t){const n=new Float32Array(gi),i=new R(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ol(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Fl(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ya(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tm(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===na||l===ia,h=l===Qi||l===es;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ia(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ia(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function nm(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Es("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function im(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,_=M.length;x<_;x+=3){const L=M[x+0],T=M[x+1],C=M[x+2];d.push(L,T,T,C,C,L)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const L=x+0,T=x+1,C=x+2;d.push(L,T,T,C,C,L)}}else return;const m=new(eh(d)?rh:sh)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function sm(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function om(s,e,t){const n=new WeakMap,i=new dt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let E=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,L=1;_>e.maxTextureSize&&(L=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*L*4*u),C=new nh(T,_,L,u);C.type=Un,C.needsUpdate=!0;const I=x*4;for(let S=0;S<u;S++){const P=m[S],V=p[S],F=M[S],q=_*L*4*S;for(let K=0;K<P.count;K++){const $=K*I;f===!0&&(i.fromBufferAttribute(P,K),T[q+$+0]=i.x,T[q+$+1]=i.y,T[q+$+2]=i.z,T[q+$+3]=0),g===!0&&(i.fromBufferAttribute(V,K),T[q+$+4]=i.x,T[q+$+5]=i.y,T[q+$+6]=i.z,T[q+$+7]=0),v===!0&&(i.fromBufferAttribute(F,K),T[q+$+8]=i.x,T[q+$+9]=i.y,T[q+$+10]=i.z,T[q+$+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new ne(_,L)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function am(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class uh extends Kt{constructor(e,t,n,i,r,o,a,l,c,h=Ki){if(h!==Ki&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=yi),n===void 0&&h===ns&&(n=ts),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const dh=new Kt,zl=new uh(1,1),fh=new nh,ph=new $u,mh=new lh,Gl=[],Hl=[],Vl=new Float32Array(16),Wl=new Float32Array(9),ql=new Float32Array(4);function cs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Gl[i];if(r===void 0&&(r=new Float32Array(i),Gl[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Rt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Lt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Gr(s,e){let t=Hl[e];t===void 0&&(t=new Int32Array(e),Hl[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function lm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function cm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2fv(this.addr,e),Lt(t,e)}}function hm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;s.uniform3fv(this.addr,e),Lt(t,e)}}function um(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4fv(this.addr,e),Lt(t,e)}}function dm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Rt(t,n))return;ql.set(n),s.uniformMatrix2fv(this.addr,!1,ql),Lt(t,n)}}function fm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Rt(t,n))return;Wl.set(n),s.uniformMatrix3fv(this.addr,!1,Wl),Lt(t,n)}}function pm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Rt(t,n))return;Vl.set(n),s.uniformMatrix4fv(this.addr,!1,Vl),Lt(t,n)}}function mm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function gm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2iv(this.addr,e),Lt(t,e)}}function vm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3iv(this.addr,e),Lt(t,e)}}function _m(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4iv(this.addr,e),Lt(t,e)}}function xm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Mm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2uiv(this.addr,e),Lt(t,e)}}function ym(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3uiv(this.addr,e),Lt(t,e)}}function Sm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4uiv(this.addr,e),Lt(t,e)}}function bm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(zl.compareFunction=Qc,r=zl):r=dh,t.setTexture2D(e||r,i)}function Em(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ph,i)}function wm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||mh,i)}function Tm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||fh,i)}function Am(s){switch(s){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return vm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return Mm;case 36295:return ym;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Tm}}function Cm(s,e){s.uniform1fv(this.addr,e)}function Pm(s,e){const t=cs(e,this.size,2);s.uniform2fv(this.addr,t)}function Rm(s,e){const t=cs(e,this.size,3);s.uniform3fv(this.addr,t)}function Lm(s,e){const t=cs(e,this.size,4);s.uniform4fv(this.addr,t)}function Im(s,e){const t=cs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Dm(s,e){const t=cs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Nm(s,e){const t=cs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Um(s,e){s.uniform1iv(this.addr,e)}function km(s,e){s.uniform2iv(this.addr,e)}function Bm(s,e){s.uniform3iv(this.addr,e)}function Om(s,e){s.uniform4iv(this.addr,e)}function Fm(s,e){s.uniform1uiv(this.addr,e)}function zm(s,e){s.uniform2uiv(this.addr,e)}function Gm(s,e){s.uniform3uiv(this.addr,e)}function Hm(s,e){s.uniform4uiv(this.addr,e)}function Vm(s,e,t){const n=this.cache,i=e.length,r=Gr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||dh,r[o])}function Wm(s,e,t){const n=this.cache,i=e.length,r=Gr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ph,r[o])}function qm(s,e,t){const n=this.cache,i=e.length,r=Gr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||mh,r[o])}function $m(s,e,t){const n=this.cache,i=e.length,r=Gr(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||fh,r[o])}function Xm(s){switch(s){case 5126:return Cm;case 35664:return Pm;case 35665:return Rm;case 35666:return Lm;case 35674:return Im;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return km;case 35668:case 35672:return Bm;case 35669:case 35673:return Om;case 5125:return Fm;case 36294:return zm;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return $m}}class Ym{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Am(t.type)}}class Km{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xm(t.type)}}class Zm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const To=/(\w+)(\])?(\[|\.)?/g;function $l(s,e){s.seq.push(e),s.map[e.id]=e}function jm(s,e,t){const n=s.name,i=n.length;for(To.lastIndex=0;;){const r=To.exec(n),o=To.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){$l(t,c===void 0?new Ym(a,s,e):new Km(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Zm(a),$l(t,u)),t=u}}}class Tr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);jm(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Xl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Jm=37297;let Qm=0;function eg(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Yl=new Ze;function tg(s){st._getMatrix(Yl,st.workingColorSpace,s);const e=`mat3( ${Yl.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case Or:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Kl(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+eg(s.getShaderSource(e),o)}else return i}function ng(s,e){const t=tg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ig(s,e){let t;switch(e){case xu:t="Linear";break;case Mu:t="Reinhard";break;case yu:t="Cineon";break;case zc:t="ACESFilmic";break;case bu:t="AgX";break;case Eu:t="Neutral";break;case Su:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cr=new R;function sg(){st.getLuminanceCoefficients(cr);const s=cr.x.toFixed(4),e=cr.y.toFixed(4),t=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function og(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ag(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ws(s){return s!==""}function Zl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Da(s){return s.replace(lg,hg)}const cg=new Map;function hg(s,e){let t=je[e];if(t===void 0){const n=cg.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Da(t)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(s){return s.replace(ug,dg)}function dg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ql(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Oc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ln&&(e="SHADOWMAP_TYPE_VSM"),e}function pg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case es:e="ENVMAP_TYPE_CUBE";break;case Br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case es:e="ENVMAP_MODE_REFRACTION";break}return e}function gg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Fc:e="ENVMAP_BLENDING_MULTIPLY";break;case vu:e="ENVMAP_BLENDING_MIX";break;case _u:e="ENVMAP_BLENDING_ADD";break}return e}function vg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _g(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=fg(t),c=pg(t),h=mg(t),u=gg(t),d=vg(t),f=rg(t),g=og(r),v=i.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[Ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?je.tonemapping_pars_fragment:"",t.toneMapping!==ti?ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,ng("linearToOutputTexel",t.outputColorSpace),sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),o=Da(o),o=Zl(o,t),o=jl(o,t),a=Da(a),a=Zl(a,t),a=jl(a,t),o=Jl(o),a=Jl(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,_=M+p+a,L=Xl(i,i.VERTEX_SHADER,x),T=Xl(i,i.FRAGMENT_SHADER,_);i.attachShader(v,L),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(P){if(s.debug.checkShaderErrors){const V=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(L).trim(),q=i.getShaderInfoLog(T).trim();let K=!0,$=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,L,T);else{const ie=Kl(i,L,"vertex"),X=Kl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+ie+`
`+X)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||q==="")&&($=!1);$&&(P.diagnostics={runnable:K,programLog:V,vertexShader:{log:F,prefix:m},fragmentShader:{log:q,prefix:p}})}i.deleteShader(L),i.deleteShader(T),I=new Tr(i,v),E=ag(i,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,Jm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=T,this}let xg=0;class Mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new yg(e),t.set(e,n)),n}}class yg{constructor(e){this.id=xg++,this.code=e,this.usedTimes=0}}function Sg(s,e,t,n,i,r,o){const a=new $a,l=new Mg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,P,V,F){const q=V.fog,K=F.geometry,$=E.isMeshStandardMaterial?V.environment:null,ie=(E.isMeshStandardMaterial?t:e).get(E.envMap||$),X=ie&&ie.mapping===Br?ie.image.height:null,fe=g[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const pe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Se=pe!==void 0?pe.length:0;let Ve=0;K.morphAttributes.position!==void 0&&(Ve=1),K.morphAttributes.normal!==void 0&&(Ve=2),K.morphAttributes.color!==void 0&&(Ve=3);let Qe,Z,re,me;if(fe){const ot=yn[fe];Qe=ot.vertexShader,Z=ot.fragmentShader}else Qe=E.vertexShader,Z=E.fragmentShader,l.update(E),re=l.getVertexShaderID(E),me=l.getFragmentShaderID(E);const ae=s.getRenderTarget(),ke=s.state.buffers.depth.getReversed(),ze=F.isInstancedMesh===!0,Ge=F.isBatchedMesh===!0,nt=!!E.map,ee=!!E.matcap,le=!!ie,A=!!E.aoMap,Le=!!E.lightMap,se=!!E.bumpMap,we=!!E.normalMap,de=!!E.displacementMap,Be=!!E.emissiveMap,be=!!E.metalnessMap,w=!!E.roughnessMap,y=E.anisotropy>0,O=E.clearcoat>0,j=E.dispersion>0,te=E.iridescence>0,J=E.sheen>0,Re=E.transmission>0,ge=y&&!!E.anisotropyMap,Ee=O&&!!E.clearcoatMap,Je=O&&!!E.clearcoatNormalMap,oe=O&&!!E.clearcoatRoughnessMap,Te=te&&!!E.iridescenceMap,Oe=te&&!!E.iridescenceThicknessMap,We=J&&!!E.sheenColorMap,Ae=J&&!!E.sheenRoughnessMap,et=!!E.specularMap,Ye=!!E.specularColorMap,ct=!!E.specularIntensityMap,U=Re&&!!E.transmissionMap,_e=Re&&!!E.thicknessMap,Y=!!E.gradientMap,Q=!!E.alphaMap,ye=E.alphaTest>0,xe=!!E.alphaHash,Ke=!!E.extensions;let gt=ti;E.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(gt=s.toneMapping);const It={shaderID:fe,shaderType:E.type,shaderName:E.name,vertexShader:Qe,fragmentShader:Z,defines:E.defines,customVertexShaderID:re,customFragmentShaderID:me,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ge,batchingColor:Ge&&F._colorsTexture!==null,instancing:ze,instancingColor:ze&&F.instanceColor!==null,instancingMorph:ze&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:os,alphaToCoverage:!!E.alphaToCoverage,map:nt,matcap:ee,envMap:le,envMapMode:le&&ie.mapping,envMapCubeUVHeight:X,aoMap:A,lightMap:Le,bumpMap:se,normalMap:we,displacementMap:d&&de,emissiveMap:Be,normalMapObjectSpace:we&&E.normalMapType===Cu,normalMapTangentSpace:we&&E.normalMapType===Jc,metalnessMap:be,roughnessMap:w,anisotropy:y,anisotropyMap:ge,clearcoat:O,clearcoatMap:Ee,clearcoatNormalMap:Je,clearcoatRoughnessMap:oe,dispersion:j,iridescence:te,iridescenceMap:Te,iridescenceThicknessMap:Oe,sheen:J,sheenColorMap:We,sheenRoughnessMap:Ae,specularMap:et,specularColorMap:Ye,specularIntensityMap:ct,transmission:Re,transmissionMap:U,thicknessMap:_e,gradientMap:Y,opaque:E.transparent===!1&&E.blending===Yi&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:ye,alphaHash:xe,combine:E.combine,mapUv:nt&&v(E.map.channel),aoMapUv:A&&v(E.aoMap.channel),lightMapUv:Le&&v(E.lightMap.channel),bumpMapUv:se&&v(E.bumpMap.channel),normalMapUv:we&&v(E.normalMap.channel),displacementMapUv:de&&v(E.displacementMap.channel),emissiveMapUv:Be&&v(E.emissiveMap.channel),metalnessMapUv:be&&v(E.metalnessMap.channel),roughnessMapUv:w&&v(E.roughnessMap.channel),anisotropyMapUv:ge&&v(E.anisotropyMap.channel),clearcoatMapUv:Ee&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Je&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:We&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(E.sheenRoughnessMap.channel),specularMapUv:et&&v(E.specularMap.channel),specularColorMapUv:Ye&&v(E.specularColorMap.channel),specularIntensityMapUv:ct&&v(E.specularIntensityMap.channel),transmissionMapUv:U&&v(E.transmissionMap.channel),thicknessMapUv:_e&&v(E.thicknessMap.channel),alphaMapUv:Q&&v(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(we||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!K.attributes.uv&&(nt||Q),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ke,skinning:F.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ve,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:nt&&E.map.isVideoTexture===!0&&st.getTransfer(E.map.colorSpace)===ht,decodeVideoTextureEmissive:Be&&E.emissiveMap.isVideoTexture===!0&&st.getTransfer(E.emissiveMap.colorSpace)===ht,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Dn,flipSided:E.side===Yt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ke&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&E.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)S.push(P),S.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(M(S,E),x(S,E),S.push(s.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function x(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){const S=g[E.type];let P;if(S){const V=yn[S];P=sd.clone(V.uniforms)}else P=E.uniforms;return P}function L(E,S){let P;for(let V=0,F=h.length;V<F;V++){const q=h[V];if(q.cacheKey===S){P=q,++P.usedTimes;break}}return P===void 0&&(P=new _g(s,S,E,r),h.push(P)),P}function T(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:L,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function bg(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Eg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ec(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function tc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,v,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Eg),n.length>1&&n.sort(d||ec),i.length>1&&i.sort(d||ec)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function wg(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new tc,s.set(n,[o])):i>=r.length?(o=new tc,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Tg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Fe};break;case"SpotLight":t={position:new R,direction:new R,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function Ag(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Cg=0;function Pg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Rg(s){const e=new Tg,t=Ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new pt,o=new pt;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,x=0,_=0,L=0,T=0,C=0;c.sort(Pg);for(let E=0,S=c.length;E<S;E++){const P=c[E],V=P.color,F=P.intensity,q=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*F,u+=V.g*F,d+=V.b*F;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],F);C++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ie=P.shadow,X=t.get(P);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=$,f++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(V).multiplyScalar(F),$.distance=q,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[v]=$;const ie=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,ie.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=ie.matrix,P.castShadow){const X=t.get(P);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=K,_++}v++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(V).multiplyScalar(F),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=$,m++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const ie=P.shadow,X=t.get(P);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,X.shadowCameraNear=ie.camera.near,X.shadowCameraFar=ie.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=$,g++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(F),$.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=$,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==x||I.numSpotShadows!==_||I.numSpotMaps!==L||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=x,I.numSpotShadows=_,I.numSpotMaps=L,I.numLightProbes=C,n.version=Cg++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function nc(s){const e=new Rg(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Lg(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new nc(s),e.set(i,[a])):r>=o.length?(a=new nc(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Ig extends ls{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Dg extends ls{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function kg(s,e,t){let n=new Xa;const i=new ne,r=new ne,o=new dt,a=new Ig({depthPacking:Au}),l=new Dg,c={},h=t.maxTextureSize,u={[ii]:Yt,[Yt]:ii,[Dn]:Dn},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Ng,fragmentShader:Ug}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Bt;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let p=this.type;this.render=function(T,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),V=s.state;V.setBlending(ei),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const F=p!==Ln&&this.type===Ln,q=p===Ln&&this.type!==Ln;for(let K=0,$=T.length;K<$;K++){const ie=T[K],X=ie.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const fe=X.getFrameExtents();if(i.multiply(fe),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/fe.x),i.x=r.x*fe.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/fe.y),i.y=r.y*fe.y,X.mapSize.y=r.y)),X.map===null||F===!0||q===!0){const Se=this.type!==Ln?{minFilter:vn,magFilter:vn}:{};X.map!==null&&X.map.dispose(),X.map=new Si(i.x,i.y,Se),X.map.texture.name=ie.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const pe=X.getViewportCount();for(let Se=0;Se<pe;Se++){const Ve=X.getViewport(Se);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),V.viewport(o),X.updateMatrices(ie,Se),n=X.getFrustum(),_(C,I,X.camera,ie,this.type)}X.isPointLightShadow!==!0&&this.type===Ln&&M(X,I),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(E,S,P)};function M(T,C){const I=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Si(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,I,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,I,f,v,null)}function x(T,C,I,E){let S=null;const P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=I.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const V=S.uuid,F=C.uuid;let q=c[V];q===void 0&&(q={},c[V]=q);let K=q[F];K===void 0&&(K=S.clone(),q[F]=K,C.addEventListener("dispose",L)),S=K}if(S.visible=C.visible,S.wireframe=C.wireframe,E===Ln?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const V=s.properties.get(S);V.light=I}return S}function _(T,C,I,E,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Ln)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const F=e.update(T),q=T.material;if(Array.isArray(q)){const K=F.groups;for(let $=0,ie=K.length;$<ie;$++){const X=K[$],fe=q[X.materialIndex];if(fe&&fe.visible){const pe=x(T,fe,E,S);T.onBeforeShadow(s,T,C,I,F,pe,X),s.renderBufferDirect(I,null,F,pe,T,X),T.onAfterShadow(s,T,C,I,F,pe,X)}}}else if(q.visible){const K=x(T,q,E,S);T.onBeforeShadow(s,T,C,I,F,K,null),s.renderBufferDirect(I,null,F,K,T,null),T.onAfterShadow(s,T,C,I,F,K,null)}}const V=T.children;for(let F=0,q=V.length;F<q;F++)_(V[F],C,I,E,S)}function L(T){T.target.removeEventListener("dispose",L);for(const I in c){const E=c[I],S=T.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Bg={[Ko]:Zo,[jo]:ea,[Jo]:ta,[Ji]:Qo,[Zo]:Ko,[ea]:jo,[ta]:Jo,[Qo]:Ji};function Og(s,e){function t(){let U=!1;const _e=new dt;let Y=null;const Q=new dt(0,0,0,0);return{setMask:function(ye){Y!==ye&&!U&&(s.colorMask(ye,ye,ye,ye),Y=ye)},setLocked:function(ye){U=ye},setClear:function(ye,xe,Ke,gt,It){It===!0&&(ye*=gt,xe*=gt,Ke*=gt),_e.set(ye,xe,Ke,gt),Q.equals(_e)===!1&&(s.clearColor(ye,xe,Ke,gt),Q.copy(_e))},reset:function(){U=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let U=!1,_e=!1,Y=null,Q=null,ye=null;return{setReversed:function(xe){if(_e!==xe){const Ke=e.get("EXT_clip_control");_e?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);const gt=ye;ye=null,this.setClear(gt)}_e=xe},getReversed:function(){return _e},setTest:function(xe){xe?ae(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(xe){Y!==xe&&!U&&(s.depthMask(xe),Y=xe)},setFunc:function(xe){if(_e&&(xe=Bg[xe]),Q!==xe){switch(xe){case Ko:s.depthFunc(s.NEVER);break;case Zo:s.depthFunc(s.ALWAYS);break;case jo:s.depthFunc(s.LESS);break;case Ji:s.depthFunc(s.LEQUAL);break;case Jo:s.depthFunc(s.EQUAL);break;case Qo:s.depthFunc(s.GEQUAL);break;case ea:s.depthFunc(s.GREATER);break;case ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=xe}},setLocked:function(xe){U=xe},setClear:function(xe){ye!==xe&&(_e&&(xe=1-xe),s.clearDepth(xe),ye=xe)},reset:function(){U=!1,Y=null,Q=null,ye=null,_e=!1}}}function i(){let U=!1,_e=null,Y=null,Q=null,ye=null,xe=null,Ke=null,gt=null,It=null;return{setTest:function(ot){U||(ot?ae(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(ot){_e!==ot&&!U&&(s.stencilMask(ot),_e=ot)},setFunc:function(ot,z,Gt){(Y!==ot||Q!==z||ye!==Gt)&&(s.stencilFunc(ot,z,Gt),Y=ot,Q=z,ye=Gt)},setOp:function(ot,z,Gt){(xe!==ot||Ke!==z||gt!==Gt)&&(s.stencilOp(ot,z,Gt),xe=ot,Ke=z,gt=Gt)},setLocked:function(ot){U=ot},setClear:function(ot){It!==ot&&(s.clearStencil(ot),It=ot)},reset:function(){U=!1,_e=null,Y=null,Q=null,ye=null,xe=null,Ke=null,gt=null,It=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,_=null,L=null,T=null,C=new Fe(0,0,0),I=0,E=!1,S=null,P=null,V=null,F=null,q=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ie=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),$=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),$=ie>=2);let fe=null,pe={};const Se=s.getParameter(s.SCISSOR_BOX),Ve=s.getParameter(s.VIEWPORT),Qe=new dt().fromArray(Se),Z=new dt().fromArray(Ve);function re(U,_e,Y,Q){const ye=new Uint8Array(4),xe=s.createTexture();s.bindTexture(U,xe),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<Y;Ke++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(_e+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return xe}const me={};me[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),me[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),me[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(s.DEPTH_TEST),o.setFunc(Ji),se(!1),we(ll),ae(s.CULL_FACE),A(ei);function ae(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function ke(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function ze(U,_e){return u[U]!==_e?(s.bindFramebuffer(U,_e),u[U]=_e,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=_e),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function Ge(U,_e){let Y=f,Q=!1;if(U){Y=d.get(_e),Y===void 0&&(Y=[],d.set(_e,Y));const ye=U.textures;if(Y.length!==ye.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Ke=ye.length;xe<Ke;xe++)Y[xe]=s.COLOR_ATTACHMENT0+xe;Y.length=ye.length,Q=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,Q=!0);Q&&s.drawBuffers(Y)}function nt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const ee={[mi]:s.FUNC_ADD,[eu]:s.FUNC_SUBTRACT,[tu]:s.FUNC_REVERSE_SUBTRACT};ee[nu]=s.MIN,ee[iu]=s.MAX;const le={[su]:s.ZERO,[ru]:s.ONE,[ou]:s.SRC_COLOR,[Xo]:s.SRC_ALPHA,[du]:s.SRC_ALPHA_SATURATE,[hu]:s.DST_COLOR,[lu]:s.DST_ALPHA,[au]:s.ONE_MINUS_SRC_COLOR,[Yo]:s.ONE_MINUS_SRC_ALPHA,[uu]:s.ONE_MINUS_DST_COLOR,[cu]:s.ONE_MINUS_DST_ALPHA,[fu]:s.CONSTANT_COLOR,[pu]:s.ONE_MINUS_CONSTANT_COLOR,[mu]:s.CONSTANT_ALPHA,[gu]:s.ONE_MINUS_CONSTANT_ALPHA};function A(U,_e,Y,Q,ye,xe,Ke,gt,It,ot){if(U===ei){v===!0&&(ke(s.BLEND),v=!1);return}if(v===!1&&(ae(s.BLEND),v=!0),U!==Qh){if(U!==m||ot!==E){if((p!==mi||_!==mi)&&(s.blendEquation(s.FUNC_ADD),p=mi,_=mi),ot)switch(U){case Yi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ar:s.blendFunc(s.ONE,s.ONE);break;case cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ar:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,x=null,L=null,T=null,C.set(0,0,0),I=0,m=U,E=ot}return}ye=ye||_e,xe=xe||Y,Ke=Ke||Q,(_e!==p||ye!==_)&&(s.blendEquationSeparate(ee[_e],ee[ye]),p=_e,_=ye),(Y!==M||Q!==x||xe!==L||Ke!==T)&&(s.blendFuncSeparate(le[Y],le[Q],le[xe],le[Ke]),M=Y,x=Q,L=xe,T=Ke),(gt.equals(C)===!1||It!==I)&&(s.blendColor(gt.r,gt.g,gt.b,It),C.copy(gt),I=It),m=U,E=!1}function Le(U,_e){U.side===Dn?ke(s.CULL_FACE):ae(s.CULL_FACE);let Y=U.side===Yt;_e&&(Y=!Y),se(Y),U.blending===Yi&&U.transparent===!1?A(ei):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Q=U.stencilWrite;a.setTest(Q),Q&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function se(U){S!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),S=U)}function we(U){U!==jh?(ae(s.CULL_FACE),U!==P&&(U===ll?s.cullFace(s.BACK):U===Jh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),P=U}function de(U){U!==V&&($&&s.lineWidth(U),V=U)}function Be(U,_e,Y){U?(ae(s.POLYGON_OFFSET_FILL),(F!==_e||q!==Y)&&(s.polygonOffset(_e,Y),F=_e,q=Y)):ke(s.POLYGON_OFFSET_FILL)}function be(U){U?ae(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function w(U){U===void 0&&(U=s.TEXTURE0+K-1),fe!==U&&(s.activeTexture(U),fe=U)}function y(U,_e,Y){Y===void 0&&(fe===null?Y=s.TEXTURE0+K-1:Y=fe);let Q=pe[Y];Q===void 0&&(Q={type:void 0,texture:void 0},pe[Y]=Q),(Q.type!==U||Q.texture!==_e)&&(fe!==Y&&(s.activeTexture(Y),fe=Y),s.bindTexture(U,_e||me[U]),Q.type=U,Q.texture=_e)}function O(){const U=pe[fe];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Je(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(U){Qe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Qe.copy(U))}function Ae(U){Z.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function et(U,_e){let Y=c.get(_e);Y===void 0&&(Y=new WeakMap,c.set(_e,Y));let Q=Y.get(U);Q===void 0&&(Q=s.getUniformBlockIndex(_e,U.name),Y.set(U,Q))}function Ye(U,_e){const Q=c.get(_e).get(U);l.get(_e)!==Q&&(s.uniformBlockBinding(_e,Q,U.__bindingPointIndex),l.set(_e,Q))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},fe=null,pe={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,_=null,L=null,T=null,C=new Fe(0,0,0),I=0,E=!1,S=null,P=null,V=null,F=null,q=null,Qe.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:ke,bindFramebuffer:ze,drawBuffers:Ge,useProgram:nt,setBlending:A,setMaterial:Le,setFlipSided:se,setCullFace:we,setLineWidth:de,setPolygonOffset:Be,setScissorTest:be,activeTexture:w,bindTexture:y,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:te,texImage2D:Te,texImage3D:Oe,updateUBOMapping:et,uniformBlockBinding:Ye,texStorage2D:Je,texStorage3D:oe,texSubImage2D:J,texSubImage3D:Re,compressedTexSubImage2D:ge,compressedTexSubImage3D:Ee,scissor:We,viewport:Ae,reset:ct}}function ic(s,e,t,n){const i=Fg(n);switch(t){case qc:return s*e;case Xc:return s*e;case Yc:return s*e*2;case Kc:return s*e/i.components*i.byteLength;case Va:return s*e/i.components*i.byteLength;case Zc:return s*e*2/i.components*i.byteLength;case Wa:return s*e*2/i.components*i.byteLength;case $c:return s*e*3/i.components*i.byteLength;case gn:return s*e*4/i.components*i.byteLength;case qa:return s*e*4/i.components*i.byteLength;case Mr:case yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sr:case br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oa:case la:return Math.max(s,16)*Math.max(e,8)/4;case ra:case aa:return Math.max(s,8)*Math.max(e,8)/2;case ca:case ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ma:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ga:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case va:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _a:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ya:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ba:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ea:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case wa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Er:case Ta:case Aa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case jc:case Ca:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Pa:case Ra:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fg(s){switch(s){case Gn:case Hc:return{byteLength:1,components:1};case Is:case Vc:case ks:return{byteLength:2,components:1};case Ga:case Ha:return{byteLength:2,components:4};case yi:case za:case Un:return{byteLength:4,components:1};case Wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function zg(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return f?new OffscreenCanvas(w,y):Pr("canvas")}function v(w,y,O){let j=1;const te=be(w);if((te.width>O||te.height>O)&&(j=O/Math.max(te.width,te.height)),j<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const J=Math.floor(j*te.width),Re=Math.floor(j*te.height);u===void 0&&(u=g(J,Re));const ge=y?g(J,Re):u;return ge.width=J,ge.height=Re,ge.getContext("2d").drawImage(w,0,0,J,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Re+")."),ge}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){s.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(w,y,O,j,te=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let J=y;if(y===s.RED&&(O===s.FLOAT&&(J=s.R32F),O===s.HALF_FLOAT&&(J=s.R16F),O===s.UNSIGNED_BYTE&&(J=s.R8)),y===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.R8UI),O===s.UNSIGNED_SHORT&&(J=s.R16UI),O===s.UNSIGNED_INT&&(J=s.R32UI),O===s.BYTE&&(J=s.R8I),O===s.SHORT&&(J=s.R16I),O===s.INT&&(J=s.R32I)),y===s.RG&&(O===s.FLOAT&&(J=s.RG32F),O===s.HALF_FLOAT&&(J=s.RG16F),O===s.UNSIGNED_BYTE&&(J=s.RG8)),y===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.RG8UI),O===s.UNSIGNED_SHORT&&(J=s.RG16UI),O===s.UNSIGNED_INT&&(J=s.RG32UI),O===s.BYTE&&(J=s.RG8I),O===s.SHORT&&(J=s.RG16I),O===s.INT&&(J=s.RG32I)),y===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.RGB8UI),O===s.UNSIGNED_SHORT&&(J=s.RGB16UI),O===s.UNSIGNED_INT&&(J=s.RGB32UI),O===s.BYTE&&(J=s.RGB8I),O===s.SHORT&&(J=s.RGB16I),O===s.INT&&(J=s.RGB32I)),y===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),O===s.UNSIGNED_INT&&(J=s.RGBA32UI),O===s.BYTE&&(J=s.RGBA8I),O===s.SHORT&&(J=s.RGBA16I),O===s.INT&&(J=s.RGBA32I)),y===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),y===s.RGBA){const Re=te?Or:st.getTransfer(j);O===s.FLOAT&&(J=s.RGBA32F),O===s.HALF_FLOAT&&(J=s.RGBA16F),O===s.UNSIGNED_BYTE&&(J=Re===ht?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(w,y){let O;return w?y===null||y===yi||y===ts?O=s.DEPTH24_STENCIL8:y===Un?O=s.DEPTH32F_STENCIL8:y===Is&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===yi||y===ts?O=s.DEPTH_COMPONENT24:y===Un?O=s.DEPTH_COMPONENT32F:y===Is&&(O=s.DEPTH_COMPONENT16),O}function L(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==vn&&w.minFilter!==Sn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function T(w){const y=w.target;y.removeEventListener("dispose",T),I(y),y.isVideoTexture&&h.delete(y)}function C(w){const y=w.target;y.removeEventListener("dispose",C),S(y)}function I(w){const y=n.get(w);if(y.__webglInit===void 0)return;const O=w.source,j=d.get(O);if(j){const te=j[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&E(w),Object.keys(j).length===0&&d.delete(O)}n.remove(w)}function E(w){const y=n.get(w);s.deleteTexture(y.__webglTexture);const O=w.source,j=d.get(O);delete j[y.__cacheKey],o.memory.textures--}function S(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let te=0;te<y.__webglFramebuffer[j].length;te++)s.deleteFramebuffer(y.__webglFramebuffer[j][te]);else s.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)s.deleteFramebuffer(y.__webglFramebuffer[j]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=w.textures;for(let j=0,te=O.length;j<te;j++){const J=n.get(O[j]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(O[j])}n.remove(w)}let P=0;function V(){P=0}function F(){const w=P;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),P+=1,w}function q(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function K(w,y){const O=n.get(w);if(w.isVideoTexture&&de(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){const j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,w,y);return}}t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+y)}function $(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){Z(O,w,y);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+y)}function ie(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){Z(O,w,y);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+y)}function X(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){re(O,w,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+y)}const fe={[Ls]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[sa]:s.MIRRORED_REPEAT},pe={[vn]:s.NEAREST,[wu]:s.NEAREST_MIPMAP_NEAREST,[Vs]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[Jr]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},Se={[Pu]:s.NEVER,[Uu]:s.ALWAYS,[Ru]:s.LESS,[Qc]:s.LEQUAL,[Lu]:s.EQUAL,[Nu]:s.GEQUAL,[Iu]:s.GREATER,[Du]:s.NOTEQUAL};function Ve(w,y){if(y.type===Un&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Sn||y.magFilter===Jr||y.magFilter===Vs||y.magFilter===_i||y.minFilter===Sn||y.minFilter===Jr||y.minFilter===Vs||y.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,fe[y.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,fe[y.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,fe[y.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,pe[y.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,pe[y.minFilter]),y.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,Se[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===vn||y.minFilter!==Vs&&y.minFilter!==_i||y.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Qe(w,y){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",T));const j=y.source;let te=d.get(j);te===void 0&&(te={},d.set(j,te));const J=q(y);if(J!==w.__cacheKey){te[J]===void 0&&(te[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),te[J].usedTimes++;const Re=te[w.__cacheKey];Re!==void 0&&(te[w.__cacheKey].usedTimes--,Re.usedTimes===0&&E(y)),w.__cacheKey=J,w.__webglTexture=te[J].texture}return O}function Z(w,y,O){let j=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=s.TEXTURE_3D);const te=Qe(w,y),J=y.source;t.bindTexture(j,w.__webglTexture,s.TEXTURE0+O);const Re=n.get(J);if(J.version!==Re.__version||te===!0){t.activeTexture(s.TEXTURE0+O);const ge=st.getPrimaries(st.workingColorSpace),Ee=y.colorSpace===Nn?null:st.getPrimaries(y.colorSpace),Je=y.colorSpace===Nn||ge===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let oe=v(y.image,!1,i.maxTextureSize);oe=Be(y,oe);const Te=r.convert(y.format,y.colorSpace),Oe=r.convert(y.type);let We=x(y.internalFormat,Te,Oe,y.colorSpace,y.isVideoTexture);Ve(j,y);let Ae;const et=y.mipmaps,Ye=y.isVideoTexture!==!0,ct=Re.__version===void 0||te===!0,U=J.dataReady,_e=L(y,oe);if(y.isDepthTexture)We=_(y.format===ns,y.type),ct&&(Ye?t.texStorage2D(s.TEXTURE_2D,1,We,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,We,oe.width,oe.height,0,Te,Oe,null));else if(y.isDataTexture)if(et.length>0){Ye&&ct&&t.texStorage2D(s.TEXTURE_2D,_e,We,et[0].width,et[0].height);for(let Y=0,Q=et.length;Y<Q;Y++)Ae=et[Y],Ye?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,Te,Oe,Ae.data):t.texImage2D(s.TEXTURE_2D,Y,We,Ae.width,Ae.height,0,Te,Oe,Ae.data);y.generateMipmaps=!1}else Ye?(ct&&t.texStorage2D(s.TEXTURE_2D,_e,We,oe.width,oe.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe.width,oe.height,Te,Oe,oe.data)):t.texImage2D(s.TEXTURE_2D,0,We,oe.width,oe.height,0,Te,Oe,oe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ye&&ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,We,et[0].width,et[0].height,oe.depth);for(let Y=0,Q=et.length;Y<Q;Y++)if(Ae=et[Y],y.format!==gn)if(Te!==null)if(Ye){if(U)if(y.layerUpdates.size>0){const ye=ic(Ae.width,Ae.height,y.format,y.type);for(const xe of y.layerUpdates){const Ke=Ae.data.subarray(xe*ye/Ae.data.BYTES_PER_ELEMENT,(xe+1)*ye/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,xe,Ae.width,Ae.height,1,Te,Ke)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Ae.width,Ae.height,oe.depth,Te,Ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,We,Ae.width,Ae.height,oe.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Ae.width,Ae.height,oe.depth,Te,Oe,Ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Y,We,Ae.width,Ae.height,oe.depth,0,Te,Oe,Ae.data)}else{Ye&&ct&&t.texStorage2D(s.TEXTURE_2D,_e,We,et[0].width,et[0].height);for(let Y=0,Q=et.length;Y<Q;Y++)Ae=et[Y],y.format!==gn?Te!==null?Ye?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(s.TEXTURE_2D,Y,We,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,Te,Oe,Ae.data):t.texImage2D(s.TEXTURE_2D,Y,We,Ae.width,Ae.height,0,Te,Oe,Ae.data)}else if(y.isDataArrayTexture)if(Ye){if(ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,We,oe.width,oe.height,oe.depth),U)if(y.layerUpdates.size>0){const Y=ic(oe.width,oe.height,y.format,y.type);for(const Q of y.layerUpdates){const ye=oe.data.subarray(Q*Y/oe.data.BYTES_PER_ELEMENT,(Q+1)*Y/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,Te,Oe,ye)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Te,Oe,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,We,oe.width,oe.height,oe.depth,0,Te,Oe,oe.data);else if(y.isData3DTexture)Ye?(ct&&t.texStorage3D(s.TEXTURE_3D,_e,We,oe.width,oe.height,oe.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Te,Oe,oe.data)):t.texImage3D(s.TEXTURE_3D,0,We,oe.width,oe.height,oe.depth,0,Te,Oe,oe.data);else if(y.isFramebufferTexture){if(ct)if(Ye)t.texStorage2D(s.TEXTURE_2D,_e,We,oe.width,oe.height);else{let Y=oe.width,Q=oe.height;for(let ye=0;ye<_e;ye++)t.texImage2D(s.TEXTURE_2D,ye,We,Y,Q,0,Te,Oe,null),Y>>=1,Q>>=1}}else if(et.length>0){if(Ye&&ct){const Y=be(et[0]);t.texStorage2D(s.TEXTURE_2D,_e,We,Y.width,Y.height)}for(let Y=0,Q=et.length;Y<Q;Y++)Ae=et[Y],Ye?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,Te,Oe,Ae):t.texImage2D(s.TEXTURE_2D,Y,We,Te,Oe,Ae);y.generateMipmaps=!1}else if(Ye){if(ct){const Y=be(oe);t.texStorage2D(s.TEXTURE_2D,_e,We,Y.width,Y.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Oe,oe)}else t.texImage2D(s.TEXTURE_2D,0,We,Te,Oe,oe);m(y)&&p(j),Re.__version=J.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function re(w,y,O){if(y.image.length!==6)return;const j=Qe(w,y),te=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+O);const J=n.get(te);if(te.version!==J.__version||j===!0){t.activeTexture(s.TEXTURE0+O);const Re=st.getPrimaries(st.workingColorSpace),ge=y.colorSpace===Nn?null:st.getPrimaries(y.colorSpace),Ee=y.colorSpace===Nn||Re===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Je=y.isCompressedTexture||y.image[0].isCompressedTexture,oe=y.image[0]&&y.image[0].isDataTexture,Te=[];for(let Q=0;Q<6;Q++)!Je&&!oe?Te[Q]=v(y.image[Q],!0,i.maxCubemapSize):Te[Q]=oe?y.image[Q].image:y.image[Q],Te[Q]=Be(y,Te[Q]);const Oe=Te[0],We=r.convert(y.format,y.colorSpace),Ae=r.convert(y.type),et=x(y.internalFormat,We,Ae,y.colorSpace),Ye=y.isVideoTexture!==!0,ct=J.__version===void 0||j===!0,U=te.dataReady;let _e=L(y,Oe);Ve(s.TEXTURE_CUBE_MAP,y);let Y;if(Je){Ye&&ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,et,Oe.width,Oe.height);for(let Q=0;Q<6;Q++){Y=Te[Q].mipmaps;for(let ye=0;ye<Y.length;ye++){const xe=Y[ye];y.format!==gn?We!==null?Ye?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,xe.width,xe.height,We,xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,et,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,xe.width,xe.height,We,Ae,xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,et,xe.width,xe.height,0,We,Ae,xe.data)}}}else{if(Y=y.mipmaps,Ye&&ct){Y.length>0&&_e++;const Q=be(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,et,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){Ye?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Te[Q].width,Te[Q].height,We,Ae,Te[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,et,Te[Q].width,Te[Q].height,0,We,Ae,Te[Q].data);for(let ye=0;ye<Y.length;ye++){const Ke=Y[ye].image[Q].image;Ye?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,Ke.width,Ke.height,We,Ae,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,et,Ke.width,Ke.height,0,We,Ae,Ke.data)}}else{Ye?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,We,Ae,Te[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,et,We,Ae,Te[Q]);for(let ye=0;ye<Y.length;ye++){const xe=Y[ye];Ye?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,We,Ae,xe.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,et,We,Ae,xe.image[Q])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),J.__version=te.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function me(w,y,O,j,te,J){const Re=r.convert(O.format,O.colorSpace),ge=r.convert(O.type),Ee=x(O.internalFormat,Re,ge,O.colorSpace),Je=n.get(y),oe=n.get(O);if(oe.__renderTarget=y,!Je.__hasExternalTextures){const Te=Math.max(1,y.width>>J),Oe=Math.max(1,y.height>>J);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,J,Ee,Te,Oe,y.depth,0,Re,ge,null):t.texImage2D(te,J,Ee,Te,Oe,0,Re,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),we(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,te,oe.__webglTexture,0,se(y)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,te,oe.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(w,y,O){if(s.bindRenderbuffer(s.RENDERBUFFER,w),y.depthBuffer){const j=y.depthTexture,te=j&&j.isDepthTexture?j.type:null,J=_(y.stencilBuffer,te),Re=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=se(y);we(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge,J,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,J,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,J,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,w)}else{const j=y.textures;for(let te=0;te<j.length;te++){const J=j[te],Re=r.convert(J.format,J.colorSpace),ge=r.convert(J.type),Ee=x(J.internalFormat,Re,ge,J.colorSpace),Je=se(y);O&&we(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Je,Ee,y.width,y.height):we(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Je,Ee,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const te=j.__webglTexture,J=se(y);if(y.depthTexture.format===Ki)we(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(y.depthTexture.format===ns)we(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ze(w){const y=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const j=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",te)};j.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=j}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");ke(y.__webglFramebuffer,w)}else if(O){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=s.createRenderbuffer(),ae(y.__webglDepthbuffer[j],w,!1);else{const te=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,J)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),ae(y.__webglDepthbuffer,w,!1);else{const j=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,te)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(w,y,O){const j=n.get(w);y!==void 0&&me(j.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&ze(w)}function nt(w){const y=w.texture,O=n.get(w),j=n.get(y);w.addEventListener("dispose",C);const te=w.textures,J=w.isWebGLCubeRenderTarget===!0,Re=te.length>1;if(Re||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=y.version,o.memory.textures++),J){O.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ge]=[];for(let Ee=0;Ee<y.mipmaps.length;Ee++)O.__webglFramebuffer[ge][Ee]=s.createFramebuffer()}else O.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ge=0;ge<y.mipmaps.length;ge++)O.__webglFramebuffer[ge]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Re)for(let ge=0,Ee=te.length;ge<Ee;ge++){const Je=n.get(te[ge]);Je.__webglTexture===void 0&&(Je.__webglTexture=s.createTexture(),o.memory.textures++)}if(w.samples>0&&we(w)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ge=0;ge<te.length;ge++){const Ee=te[ge];O.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ge]);const Je=r.convert(Ee.format,Ee.colorSpace),oe=r.convert(Ee.type),Te=x(Ee.internalFormat,Je,oe,Ee.colorSpace,w.isXRRenderTarget===!0),Oe=se(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,Te,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,O.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Ve(s.TEXTURE_CUBE_MAP,y);for(let ge=0;ge<6;ge++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ee=0;Ee<y.mipmaps.length;Ee++)me(O.__webglFramebuffer[ge][Ee],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee);else me(O.__webglFramebuffer[ge],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(y)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ge=0,Ee=te.length;ge<Ee;ge++){const Je=te[ge],oe=n.get(Je);t.bindTexture(s.TEXTURE_2D,oe.__webglTexture),Ve(s.TEXTURE_2D,Je),me(O.__webglFramebuffer,w,Je,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,0),m(Je)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ge=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),Ve(ge,y),y.mipmaps&&y.mipmaps.length>0)for(let Ee=0;Ee<y.mipmaps.length;Ee++)me(O.__webglFramebuffer[Ee],w,y,s.COLOR_ATTACHMENT0,ge,Ee);else me(O.__webglFramebuffer,w,y,s.COLOR_ATTACHMENT0,ge,0);m(y)&&p(ge),t.unbindTexture()}w.depthBuffer&&ze(w)}function ee(w){const y=w.textures;for(let O=0,j=y.length;O<j;O++){const te=y[O];if(m(te)){const J=M(w),Re=n.get(te).__webglTexture;t.bindTexture(J,Re),p(J),t.unbindTexture()}}}const le=[],A=[];function Le(w){if(w.samples>0){if(we(w)===!1){const y=w.textures,O=w.width,j=w.height;let te=s.COLOR_BUFFER_BIT;const J=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(w),ge=y.length>1;if(ge)for(let Ee=0;Ee<y.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<y.length;Ee++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);const Je=n.get(y[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Je,0)}s.blitFramebuffer(0,0,O,j,0,0,O,j,te,s.NEAREST),l===!0&&(le.length=0,A.length=0,le.push(s.COLOR_ATTACHMENT0+Ee),w.depthBuffer&&w.resolveDepthBuffer===!1&&(le.push(J),A.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Ee=0;Ee<y.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);const Je=n.get(y[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,Je,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function se(w){return Math.min(i.maxSamples,w.samples)}function we(w){const y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function de(w){const y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function Be(w,y){const O=w.colorSpace,j=w.format,te=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==os&&O!==Nn&&(st.getTransfer(O)===ht?(j!==gn||te!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function be(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=ie,this.setTextureCube=X,this.rebindTextures=Ge,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=me,this.useMultisampledRTT=we}function Gg(s,e){function t(n,i=Nn){let r;const o=st.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===Ga)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hc)return s.BYTE;if(n===Vc)return s.SHORT;if(n===Is)return s.UNSIGNED_SHORT;if(n===za)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===ks)return s.HALF_FLOAT;if(n===qc)return s.ALPHA;if(n===$c)return s.RGB;if(n===gn)return s.RGBA;if(n===Xc)return s.LUMINANCE;if(n===Yc)return s.LUMINANCE_ALPHA;if(n===Ki)return s.DEPTH_COMPONENT;if(n===ns)return s.DEPTH_STENCIL;if(n===Kc)return s.RED;if(n===Va)return s.RED_INTEGER;if(n===Zc)return s.RG;if(n===Wa)return s.RG_INTEGER;if(n===qa)return s.RGBA_INTEGER;if(n===Mr||n===yr||n===Sr||n===br)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===oa||n===aa||n===la)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===ha||n===ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===ha)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ua)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===_a||n===xa||n===Ma||n===ya||n===Sa||n===ba||n===Ea||n===wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===da)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_a)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ba)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ea)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Er||n===Ta||n===Aa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Er)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Ca||n===Pa||n===Ra)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Hg extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class St extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vg={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class $g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Kt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new si({vertexShader:Wg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xg extends Ti{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new $g,m=t.getContextAttributes();let p=null,M=null;const x=[],_=[],L=new ne;let T=null;const C=new on;C.viewport=new dt;const I=new on;I.viewport=new dt;const E=[C,I],S=new Hg;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=x[Z];return re===void 0&&(re=new Ao,x[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=x[Z];return re===void 0&&(re=new Ao,x[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=x[Z];return re===void 0&&(re=new Ao,x[Z]=re),re.getHandSpace()};function F(Z){const re=_.indexOf(Z.inputSource);if(re===-1)return;const me=x[re];me!==void 0&&(me.update(Z.inputSource,Z.frame,c||o),me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",K);for(let Z=0;Z<x.length;Z++){const re=_[Z];re!==null&&(_[Z]=null,x[Z].disconnect(re))}P=null,V=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,M=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",q),i.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),i.renderState.layers===void 0){const re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Si(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,me=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?ns:Ki,me=m.stencil?ts:yi);const ke={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ke),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Si(d.textureWidth,d.textureHeight,{format:gn,type:Gn,depthTexture:new uh(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Qe.setContext(i),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(Z){for(let re=0;re<Z.removed.length;re++){const me=Z.removed[re],ae=_.indexOf(me);ae>=0&&(_[ae]=null,x[ae].disconnect(me))}for(let re=0;re<Z.added.length;re++){const me=Z.added[re];let ae=_.indexOf(me);if(ae===-1){for(let ze=0;ze<x.length;ze++)if(ze>=_.length){_.push(me),ae=ze;break}else if(_[ze]===null){_[ze]=me,ae=ze;break}if(ae===-1)break}const ke=x[ae];ke&&ke.connect(me)}}const $=new R,ie=new R;function X(Z,re,me){$.setFromMatrixPosition(re.matrixWorld),ie.setFromMatrixPosition(me.matrixWorld);const ae=$.distanceTo(ie),ke=re.projectionMatrix.elements,ze=me.projectionMatrix.elements,Ge=ke[14]/(ke[10]-1),nt=ke[14]/(ke[10]+1),ee=(ke[9]+1)/ke[5],le=(ke[9]-1)/ke[5],A=(ke[8]-1)/ke[0],Le=(ze[8]+1)/ze[0],se=Ge*A,we=Ge*Le,de=ae/(-A+Le),Be=de*-A;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Be),Z.translateZ(de),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ke[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const be=Ge+de,w=nt+de,y=se-Be,O=we+(ae-Be),j=ee*nt/w*be,te=le*nt/w*be;Z.projectionMatrix.makePerspective(y,O,j,te,be,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function fe(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let re=Z.near,me=Z.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(me=v.depthFar)),S.near=I.near=C.near=re,S.far=I.far=C.far=me,(P!==S.near||V!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,V=S.far),C.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,S.layers.mask=C.layers.mask|I.layers.mask;const ae=Z.parent,ke=S.cameras;fe(S,ae);for(let ze=0;ze<ke.length;ze++)fe(ke[ze],ae);ke.length===2?X(S,C,I):S.projectionMatrix.copy(C.projectionMatrix),pe(Z,S,ae)};function pe(Z,re,me){me===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=La*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Se=null;function Ve(Z,re){if(h=re.getViewerPose(c||o),g=re,h!==null){const me=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ae=!1;me.length!==S.cameras.length&&(S.cameras.length=0,ae=!0);for(let ze=0;ze<me.length;ze++){const Ge=me[ze];let nt=null;if(f!==null)nt=f.getViewport(Ge);else{const le=u.getViewSubImage(d,Ge);nt=le.viewport,ze===0&&(e.setRenderTargetTextures(M,le.colorTexture,d.ignoreDepthValues?void 0:le.depthStencilTexture),e.setRenderTarget(M))}let ee=E[ze];ee===void 0&&(ee=new on,ee.layers.enable(ze),ee.viewport=new dt,E[ze]=ee),ee.matrix.fromArray(Ge.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ge.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(nt.x,nt.y,nt.width,nt.height),ze===0&&(S.matrix.copy(ee.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ae===!0&&S.cameras.push(ee)}const ke=i.enabledFeatures;if(ke&&ke.includes("depth-sensing")){const ze=u.getDepthInformation(me[0]);ze&&ze.isValid&&ze.texture&&v.init(e,ze,i.renderState)}}for(let me=0;me<x.length;me++){const ae=_[me],ke=x[me];ae!==null&&ke!==void 0&&ke.update(ae,re,c||o)}Se&&Se(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}const Qe=new ch;Qe.setAnimationLoop(Ve),this.setAnimationLoop=function(Z){Se=Z},this.dispose=function(){}}}const fi=new bn,Yg=new pt;function Kg(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,oh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),x=M.envMap,_=M.envMapRotation;x&&(m.envMap.value=x,fi.copy(_),fi.x*=-1,fi.y*=-1,fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(fi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zg(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const _=x.program;n.uniformBlockBinding(M,_)}function c(M,x){let _=i[M.id];_===void 0&&(g(M),_=h(M),i[M.id]=_,M.addEventListener("dispose",m));const L=x.program;n.updateUBOMapping(M,L);const T=e.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){const x=u();M.__bindingPointIndex=x;const _=s.createBuffer(),L=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,L,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=i[M.id],_=M.uniforms,L=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,C=_.length;T<C;T++){const I=Array.isArray(_[T])?_[T]:[_[T]];for(let E=0,S=I.length;E<S;E++){const P=I[E];if(f(P,T,E,L)===!0){const V=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let K=0;K<F.length;K++){const $=F[K],ie=v($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,V+q,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,q),q+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,x,_,L){const T=M.value,C=x+"_"+_;if(L[C]===void 0)return typeof T=="number"||typeof T=="boolean"?L[C]=T:L[C]=T.clone(),!0;{const I=L[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return L[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(M){const x=M.uniforms;let _=0;const L=16;for(let C=0,I=x.length;C<I;C++){const E=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,P=E.length;S<P;S++){const V=E[S],F=Array.isArray(V.value)?V.value:[V.value];for(let q=0,K=F.length;q<K;q++){const $=F[q],ie=v($),X=_%L,fe=X%ie.boundary,pe=X+fe;_+=fe,pe!==0&&L-pe<ie.storage&&(_+=L-pe),V.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=ie.storage}}}const T=_%L;return T>0&&(_+=L-T),M.__size=_,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class jg{constructor(e={}){const{canvas:t=Ou(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this.toneMapping=ti,this.toneMappingExposure=1;const _=this;let L=!1,T=0,C=0,I=null,E=-1,S=null;const P=new dt,V=new dt;let F=null;const q=new Fe(0);let K=0,$=t.width,ie=t.height,X=1,fe=null,pe=null;const Se=new dt(0,0,$,ie),Ve=new dt(0,0,$,ie);let Qe=!1;const Z=new Xa;let re=!1,me=!1;const ae=new pt,ke=new pt,ze=new R,Ge=new dt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function le(){return I===null?X:1}let A=n;function Le(b,k){return t.getContext(b,k)}try{const b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fa}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",xe,!1),A===null){const k="webgl2";if(A=Le(k,b),A===null)throw Le(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let se,we,de,Be,be,w,y,O,j,te,J,Re,ge,Ee,Je,oe,Te,Oe,We,Ae,et,Ye,ct,U;function _e(){se=new nm(A),se.init(),Ye=new Gg(A,se),we=new Zp(A,se,e,Ye),de=new Og(A,se),we.reverseDepthBuffer&&d&&de.buffers.depth.setReversed(!0),Be=new rm(A),be=new bg,w=new zg(A,se,de,be,we,Ye,Be),y=new Jp(_),O=new tm(_),j=new ud(A),ct=new Yp(A,j),te=new im(A,j,Be,ct),J=new am(A,te,j,Be),We=new om(A,we,w),oe=new jp(be),Re=new Sg(_,y,O,se,we,ct,oe),ge=new Kg(_,be),Ee=new wg,Je=new Lg(se),Oe=new Xp(_,y,O,de,J,f,l),Te=new kg(_,J,we),U=new Zg(A,Be,we,de),Ae=new Kp(A,se,Be),et=new sm(A,se,Be),Be.programs=Re.programs,_.capabilities=we,_.extensions=se,_.properties=be,_.renderLists=Ee,_.shadowMap=Te,_.state=de,_.info=Be}_e();const Y=new Xg(_,A);this.xr=Y,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const b=se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize($,ie,!1))},this.getSize=function(b){return b.set($,ie)},this.setSize=function(b,k,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,ie=k,t.width=Math.floor(b*X),t.height=Math.floor(k*X),G===!0&&(t.style.width=b+"px",t.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set($*X,ie*X).floor()},this.setDrawingBufferSize=function(b,k,G){$=b,ie=k,X=G,t.width=Math.floor(b*G),t.height=Math.floor(k*G),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,k,G,H){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,k,G,H),de.viewport(P.copy(Se).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(Ve)},this.setScissor=function(b,k,G,H){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,k,G,H),de.scissor(V.copy(Ve).multiplyScalar(X).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(b){de.setScissorTest(Qe=b)},this.setOpaqueSort=function(b){fe=b},this.setTransparentSort=function(b){pe=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(b=!0,k=!0,G=!0){let H=0;if(b){let B=!1;if(I!==null){const ce=I.texture.format;B=ce===qa||ce===Wa||ce===Va}if(B){const ce=I.texture.type,Me=ce===Gn||ce===yi||ce===Is||ce===ts||ce===Ga||ce===Ha,Ie=Oe.getClearColor(),De=Oe.getClearAlpha(),qe=Ie.r,Xe=Ie.g,Ne=Ie.b;Me?(g[0]=qe,g[1]=Xe,g[2]=Ne,g[3]=De,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=qe,v[1]=Xe,v[2]=Ne,v[3]=De,A.clearBufferiv(A.COLOR,0,v))}else H|=A.COLOR_BUFFER_BIT}k&&(H|=A.DEPTH_BUFFER_BIT),G&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ee.dispose(),Je.dispose(),be.dispose(),y.dispose(),O.dispose(),J.dispose(),ct.dispose(),U.dispose(),Re.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Zt),Y.removeEventListener("sessionend",ri),he.stop()};function Q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const b=Be.autoReset,k=Te.enabled,G=Te.autoUpdate,H=Te.needsUpdate,B=Te.type;_e(),Be.autoReset=b,Te.enabled=k,Te.autoUpdate=G,Te.needsUpdate=H,Te.type=B}function xe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ke(b){const k=b.target;k.removeEventListener("dispose",Ke),gt(k)}function gt(b){It(b),be.remove(b)}function It(b){const k=be.get(b).programs;k!==void 0&&(k.forEach(function(G){Re.releaseProgram(G)}),b.isShaderMaterial&&Re.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,G,H,B,ce){k===null&&(k=nt);const Me=B.isMesh&&B.matrixWorld.determinant()<0,Ie=Vr(b,k,G,H,B);de.setMaterial(H,Me);let De=G.index,qe=1;if(H.wireframe===!0){if(De=te.getWireframeAttribute(G),De===void 0)return;qe=2}const Xe=G.drawRange,Ne=G.attributes.position;let it=Xe.start*qe,lt=(Xe.start+Xe.count)*qe;ce!==null&&(it=Math.max(it,ce.start*qe),lt=Math.min(lt,(ce.start+ce.count)*qe)),De!==null?(it=Math.max(it,0),lt=Math.min(lt,De.count)):Ne!=null&&(it=Math.max(it,0),lt=Math.min(lt,Ne.count));const ft=lt-it;if(ft<0||ft===1/0)return;ct.setup(B,H,Ie,G,De);let at,D=Ae;if(De!==null&&(at=j.get(De),D=et,D.setIndex(at)),B.isMesh)H.wireframe===!0?(de.setLineWidth(H.wireframeLinewidth*le()),D.setMode(A.LINES)):D.setMode(A.TRIANGLES);else if(B.isLine){let N=H.linewidth;N===void 0&&(N=1),de.setLineWidth(N*le()),B.isLineSegments?D.setMode(A.LINES):B.isLineLoop?D.setMode(A.LINE_LOOP):D.setMode(A.LINE_STRIP)}else B.isPoints?D.setMode(A.POINTS):B.isSprite&&D.setMode(A.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)D.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))D.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const N=B._multiDrawStarts,W=B._multiDrawCounts,ue=B._multiDrawCount,Pe=De?j.get(De).bytesPerElement:1,tt=be.get(H).currentProgram.getUniforms();for(let yt=0;yt<ue;yt++)tt.setValue(A,"_gl_DrawID",yt),D.render(N[yt]/Pe,W[yt])}else if(B.isInstancedMesh)D.renderInstances(it,ft,B.count);else if(G.isInstancedBufferGeometry){const N=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,W=Math.min(G.instanceCount,N);D.renderInstances(it,ft,W)}else D.render(it,ft)};function ot(b,k,G){b.transparent===!0&&b.side===Dn&&b.forceSinglePass===!1?(b.side=Yt,b.needsUpdate=!0,oi(b,k,G),b.side=ii,b.needsUpdate=!0,oi(b,k,G),b.side=Dn):oi(b,k,G)}this.compile=function(b,k,G=null){G===null&&(G=b),p=Je.get(G),p.init(k),x.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==G&&b.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const H=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ce=B.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){const Ie=ce[Me];ot(Ie,G,B),H.add(Ie)}else ot(ce,G,B),H.add(ce)}),x.pop(),p=null,H},this.compileAsync=function(b,k,G=null){const H=this.compile(b,k,G);return new Promise(B=>{function ce(){if(H.forEach(function(Me){be.get(Me).currentProgram.isReady()&&H.delete(Me)}),H.size===0){B(b);return}setTimeout(ce,10)}se.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let z=null;function Gt(b){z&&z(b)}function Zt(){he.stop()}function ri(){he.start()}const he=new ch;he.setAnimationLoop(Gt),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(b){z=b,Y.setAnimationLoop(b),b===null?he.stop():he.start()},Y.addEventListener("sessionstart",Zt),Y.addEventListener("sessionend",ri),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,k,I),p=Je.get(b,x.length),p.init(k),x.push(p),ke.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(ke),me=this.localClippingEnabled,re=oe.init(this.clippingPlanes,me),m=Ee.get(b,M.length),m.init(),M.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ce=_.xr.getDepthSensingMesh();ce!==null&&wn(ce,k,-1/0,_.sortObjects)}wn(b,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(fe,pe),ee=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ee&&Oe.addToRenderList(m,b),this.info.render.frame++,re===!0&&oe.beginShadows();const G=p.state.shadowsArray;Te.render(G,b,k),re===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){const ce=k.cameras;if(B.length>0)for(let Me=0,Ie=ce.length;Me<Ie;Me++){const De=ce[Me];Qt(H,B,b,De)}ee&&Oe.render(b);for(let Me=0,Ie=ce.length;Me<Ie;Me++){const De=ce[Me];Mt(m,b,De,De.viewport)}}else B.length>0&&Qt(H,B,b,k),ee&&Oe.render(b),Mt(m,b,k);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(_,b,k),ct.resetDefaultState(),E=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],re===!0&&oe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function wn(b,k,G,H){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Z.intersectsSprite(b)){H&&Ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ke);const Me=J.update(b),Ie=b.material;Ie.visible&&m.push(b,Me,Ie,G,Ge.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Z.intersectsObject(b))){const Me=J.update(b),Ie=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ge.copy(b.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ge.copy(Me.boundingSphere.center)),Ge.applyMatrix4(b.matrixWorld).applyMatrix4(ke)),Array.isArray(Ie)){const De=Me.groups;for(let qe=0,Xe=De.length;qe<Xe;qe++){const Ne=De[qe],it=Ie[Ne.materialIndex];it&&it.visible&&m.push(b,Me,it,G,Ge.z,Ne)}}else Ie.visible&&m.push(b,Me,Ie,G,Ge.z,null)}}const ce=b.children;for(let Me=0,Ie=ce.length;Me<Ie;Me++)wn(ce[Me],k,G,H)}function Mt(b,k,G,H){const B=b.opaque,ce=b.transmissive,Me=b.transparent;p.setupLightsView(G),re===!0&&oe.setGlobalState(_.clippingPlanes,G),H&&de.viewport(P.copy(H)),B.length>0&&Ai(B,k,G),ce.length>0&&Ai(ce,k,G),Me.length>0&&Ai(Me,k,G),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Qt(b,k,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Si(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ks:Gn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ce=p.state.transmissionRenderTarget[H.id],Me=H.viewport||P;ce.setSize(Me.z,Me.w);const Ie=_.getRenderTarget();_.setRenderTarget(ce),_.getClearColor(q),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),ee&&Oe.render(G);const De=_.toneMapping;_.toneMapping=ti;const qe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),re===!0&&oe.setGlobalState(_.clippingPlanes,H),Ai(b,G,H),w.updateMultisampleRenderTarget(ce),w.updateRenderTargetMipmap(ce),se.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ne=0,it=k.length;Ne<it;Ne++){const lt=k[Ne],ft=lt.object,at=lt.geometry,D=lt.material,N=lt.group;if(D.side===Dn&&ft.layers.test(H.layers)){const W=D.side;D.side=Yt,D.needsUpdate=!0,$t(ft,G,H,at,D,N),D.side=W,D.needsUpdate=!0,Xe=!0}}Xe===!0&&(w.updateMultisampleRenderTarget(ce),w.updateRenderTargetMipmap(ce))}_.setRenderTarget(Ie),_.setClearColor(q,K),qe!==void 0&&(H.viewport=qe),_.toneMapping=De}function Ai(b,k,G){const H=k.isScene===!0?k.overrideMaterial:null;for(let B=0,ce=b.length;B<ce;B++){const Me=b[B],Ie=Me.object,De=Me.geometry,qe=H===null?Me.material:H,Xe=Me.group;Ie.layers.test(G.layers)&&$t(Ie,k,G,De,qe,Xe)}}function $t(b,k,G,H,B,ce){b.onBeforeRender(_,k,G,H,B,ce),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(_,k,G,H,b,ce),B.transparent===!0&&B.side===Dn&&B.forceSinglePass===!1?(B.side=Yt,B.needsUpdate=!0,_.renderBufferDirect(G,k,H,B,b,ce),B.side=ii,B.needsUpdate=!0,_.renderBufferDirect(G,k,H,B,b,ce),B.side=Dn):_.renderBufferDirect(G,k,H,B,b,ce),b.onAfterRender(_,k,G,H,B,ce)}function oi(b,k,G){k.isScene!==!0&&(k=nt);const H=be.get(b),B=p.state.lights,ce=p.state.shadowsArray,Me=B.state.version,Ie=Re.getParameters(b,B.state,ce,k,G),De=Re.getProgramCacheKey(Ie);let qe=H.programs;H.environment=b.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(b.isMeshStandardMaterial?O:y).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,qe===void 0&&(b.addEventListener("dispose",Ke),qe=new Map,H.programs=qe);let Xe=qe.get(De);if(Xe!==void 0){if(H.currentProgram===Xe&&H.lightsStateVersion===Me)return Ue(b,Ie),Xe}else Ie.uniforms=Re.getUniforms(b),b.onBeforeCompile(Ie,_),Xe=Re.acquireProgram(Ie,De),qe.set(De,Xe),H.uniforms=Ie.uniforms;const Ne=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ne.clippingPlanes=oe.uniform),Ue(b,Ie),H.needsLights=Wr(b),H.lightsStateVersion=Me,H.needsLights&&(Ne.ambientLightColor.value=B.state.ambient,Ne.lightProbe.value=B.state.probe,Ne.directionalLights.value=B.state.directional,Ne.directionalLightShadows.value=B.state.directionalShadow,Ne.spotLights.value=B.state.spot,Ne.spotLightShadows.value=B.state.spotShadow,Ne.rectAreaLights.value=B.state.rectArea,Ne.ltc_1.value=B.state.rectAreaLTC1,Ne.ltc_2.value=B.state.rectAreaLTC2,Ne.pointLights.value=B.state.point,Ne.pointLightShadows.value=B.state.pointShadow,Ne.hemisphereLights.value=B.state.hemi,Ne.directionalShadowMap.value=B.state.directionalShadowMap,Ne.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ne.spotShadowMap.value=B.state.spotShadowMap,Ne.spotLightMatrix.value=B.state.spotLightMatrix,Ne.spotLightMap.value=B.state.spotLightMap,Ne.pointShadowMap.value=B.state.pointShadowMap,Ne.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Xe,H.uniformsList=null,Xe}function ds(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=Tr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Ue(b,k){const G=be.get(b);G.outputColorSpace=k.outputColorSpace,G.batching=k.batching,G.batchingColor=k.batchingColor,G.instancing=k.instancing,G.instancingColor=k.instancingColor,G.instancingMorph=k.instancingMorph,G.skinning=k.skinning,G.morphTargets=k.morphTargets,G.morphNormals=k.morphNormals,G.morphColors=k.morphColors,G.morphTargetsCount=k.morphTargetsCount,G.numClippingPlanes=k.numClippingPlanes,G.numIntersection=k.numClipIntersection,G.vertexAlphas=k.vertexAlphas,G.vertexTangents=k.vertexTangents,G.toneMapping=k.toneMapping}function Vr(b,k,G,H,B){k.isScene!==!0&&(k=nt),w.resetTextureUnits();const ce=k.fog,Me=H.isMeshStandardMaterial?k.environment:null,Ie=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:os,De=(H.isMeshStandardMaterial?O:y).get(H.envMap||Me),qe=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xe=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ne=!!G.morphAttributes.position,it=!!G.morphAttributes.normal,lt=!!G.morphAttributes.color;let ft=ti;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ft=_.toneMapping);const at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,D=at!==void 0?at.length:0,N=be.get(H),W=p.state.lights;if(re===!0&&(me===!0||b!==S)){const an=b===S&&H.id===E;oe.setState(H,b,an)}let ue=!1;H.version===N.__version?(N.needsLights&&N.lightsStateVersion!==W.state.version||N.outputColorSpace!==Ie||B.isBatchedMesh&&N.batching===!1||!B.isBatchedMesh&&N.batching===!0||B.isBatchedMesh&&N.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&N.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&N.instancing===!1||!B.isInstancedMesh&&N.instancing===!0||B.isSkinnedMesh&&N.skinning===!1||!B.isSkinnedMesh&&N.skinning===!0||B.isInstancedMesh&&N.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&N.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&N.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&N.instancingMorph===!1&&B.morphTexture!==null||N.envMap!==De||H.fog===!0&&N.fog!==ce||N.numClippingPlanes!==void 0&&(N.numClippingPlanes!==oe.numPlanes||N.numIntersection!==oe.numIntersection)||N.vertexAlphas!==qe||N.vertexTangents!==Xe||N.morphTargets!==Ne||N.morphNormals!==it||N.morphColors!==lt||N.toneMapping!==ft||N.morphTargetsCount!==D)&&(ue=!0):(ue=!0,N.__version=H.version);let Pe=N.currentProgram;ue===!0&&(Pe=oi(H,k,B));let tt=!1,yt=!1,_n=!1;const mt=Pe.getUniforms(),xn=N.uniforms;if(de.useProgram(Pe.program)&&(tt=!0,yt=!0,_n=!0),H.id!==E&&(E=H.id,yt=!0),tt||S!==b){de.buffers.depth.getReversed()?(ae.copy(b.projectionMatrix),zu(ae),Gu(ae),mt.setValue(A,"projectionMatrix",ae)):mt.setValue(A,"projectionMatrix",b.projectionMatrix),mt.setValue(A,"viewMatrix",b.matrixWorldInverse);const Hn=mt.map.cameraPosition;Hn!==void 0&&Hn.setValue(A,ze.setFromMatrixPosition(b.matrixWorld)),we.logarithmicDepthBuffer&&mt.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&mt.setValue(A,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,yt=!0,_n=!0)}if(B.isSkinnedMesh){mt.setOptional(A,B,"bindMatrix"),mt.setOptional(A,B,"bindMatrixInverse");const an=B.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),mt.setValue(A,"boneTexture",an.boneTexture,w))}B.isBatchedMesh&&(mt.setOptional(A,B,"batchingTexture"),mt.setValue(A,"batchingTexture",B._matricesTexture,w),mt.setOptional(A,B,"batchingIdTexture"),mt.setValue(A,"batchingIdTexture",B._indirectTexture,w),mt.setOptional(A,B,"batchingColorTexture"),B._colorsTexture!==null&&mt.setValue(A,"batchingColorTexture",B._colorsTexture,w));const fs=G.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&We.update(B,G,Pe),(yt||N.receiveShadow!==B.receiveShadow)&&(N.receiveShadow=B.receiveShadow,mt.setValue(A,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(xn.envMap.value=De,xn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(xn.envMapIntensity.value=k.environmentIntensity),yt&&(mt.setValue(A,"toneMappingExposure",_.toneMappingExposure),N.needsLights&&zs(xn,_n),ce&&H.fog===!0&&ge.refreshFogUniforms(xn,ce),ge.refreshMaterialUniforms(xn,H,X,ie,p.state.transmissionRenderTarget[b.id]),Tr.upload(A,ds(N),xn,w)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Tr.upload(A,ds(N),xn,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&mt.setValue(A,"center",B.center),mt.setValue(A,"modelViewMatrix",B.modelViewMatrix),mt.setValue(A,"normalMatrix",B.normalMatrix),mt.setValue(A,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const an=H.uniformsGroups;for(let Hn=0,Vn=an.length;Hn<Vn;Hn++){const il=an[Hn];U.update(il,Pe),U.bind(il,Pe)}}return Pe}function zs(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Wr(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,k,G){be.get(b.texture).__webglTexture=k,be.get(b.depthTexture).__webglTexture=G;const H=be.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,k){const G=be.get(b);G.__webglFramebuffer=k,G.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,G=0){I=b,T=k,C=G;let H=!0,B=null,ce=!1,Me=!1;if(b){const De=be.get(b);if(De.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(A.FRAMEBUFFER,null),H=!1;else if(De.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(De.__hasExternalTextures)w.rebindTextures(b,be.get(b.texture).__webglTexture,be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ne=b.depthTexture;if(De.__boundDepthTexture!==Ne){if(Ne!==null&&be.has(Ne)&&(b.width!==Ne.image.width||b.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const qe=b.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Me=!0);const Xe=be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[k])?B=Xe[k][G]:B=Xe[k],ce=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?B=be.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?B=Xe[G]:B=Xe,P.copy(b.viewport),V.copy(b.scissor),F=b.scissorTest}else P.copy(Se).multiplyScalar(X).floor(),V.copy(Ve).multiplyScalar(X).floor(),F=Qe;if(de.bindFramebuffer(A.FRAMEBUFFER,B)&&H&&de.drawBuffers(b,B),de.viewport(P),de.scissor(V),de.setScissorTest(F),ce){const De=be.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+k,De.__webglTexture,G)}else if(Me){const De=be.get(b.texture),qe=k||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,De.__webglTexture,G||0,qe)}E=-1},this.readRenderTargetPixels=function(b,k,G,H,B,ce,Me){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(Ie=Ie[Me]),Ie){de.bindFramebuffer(A.FRAMEBUFFER,Ie);try{const De=b.texture,qe=De.format,Xe=De.type;if(!we.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-H&&G>=0&&G<=b.height-B&&A.readPixels(k,G,H,B,Ye.convert(qe),Ye.convert(Xe),ce)}finally{const De=I!==null?be.get(I).__webglFramebuffer:null;de.bindFramebuffer(A.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(b,k,G,H,B,ce,Me){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(Ie=Ie[Me]),Ie){const De=b.texture,qe=De.format,Xe=De.type;if(!we.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=b.width-H&&G>=0&&G<=b.height-B){de.bindFramebuffer(A.FRAMEBUFFER,Ie);const Ne=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ne),A.bufferData(A.PIXEL_PACK_BUFFER,ce.byteLength,A.STREAM_READ),A.readPixels(k,G,H,B,Ye.convert(qe),Ye.convert(Xe),0);const it=I!==null?be.get(I).__webglFramebuffer:null;de.bindFramebuffer(A.FRAMEBUFFER,it);const lt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Fu(A,lt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ne),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ce),A.deleteBuffer(Ne),A.deleteSync(lt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,k=null,G=0){b.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,b=arguments[1]);const H=Math.pow(2,-G),B=Math.floor(b.image.width*H),ce=Math.floor(b.image.height*H),Me=k!==null?k.x:0,Ie=k!==null?k.y:0;w.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,G,0,0,Me,Ie,B,ce),de.unbindTexture()},this.copyTextureToTexture=function(b,k,G=null,H=null,B=0){b.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],k=arguments[2],B=arguments[3]||0,G=null);let ce,Me,Ie,De,qe,Xe,Ne,it,lt;const ft=b.isCompressedTexture?b.mipmaps[B]:b.image;G!==null?(ce=G.max.x-G.min.x,Me=G.max.y-G.min.y,Ie=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,qe=G.min.y,Xe=G.isBox3?G.min.z:0):(ce=ft.width,Me=ft.height,Ie=ft.depth||1,De=0,qe=0,Xe=0),H!==null?(Ne=H.x,it=H.y,lt=H.z):(Ne=0,it=0,lt=0);const at=Ye.convert(k.format),D=Ye.convert(k.type);let N;k.isData3DTexture?(w.setTexture3D(k,0),N=A.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(w.setTexture2DArray(k,0),N=A.TEXTURE_2D_ARRAY):(w.setTexture2D(k,0),N=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,k.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,k.unpackAlignment);const W=A.getParameter(A.UNPACK_ROW_LENGTH),ue=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Pe=A.getParameter(A.UNPACK_SKIP_PIXELS),tt=A.getParameter(A.UNPACK_SKIP_ROWS),yt=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ft.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ft.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,De),A.pixelStorei(A.UNPACK_SKIP_ROWS,qe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Xe);const _n=b.isDataArrayTexture||b.isData3DTexture,mt=k.isDataArrayTexture||k.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const xn=be.get(b),fs=be.get(k),an=be.get(xn.__renderTarget),Hn=be.get(fs.__renderTarget);de.bindFramebuffer(A.READ_FRAMEBUFFER,an.__webglFramebuffer),de.bindFramebuffer(A.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Vn=0;Vn<Ie;Vn++)_n&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,be.get(b).__webglTexture,B,Xe+Vn),b.isDepthTexture?(mt&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,be.get(k).__webglTexture,B,lt+Vn),A.blitFramebuffer(De,qe,ce,Me,Ne,it,ce,Me,A.DEPTH_BUFFER_BIT,A.NEAREST)):mt?A.copyTexSubImage3D(N,B,Ne,it,lt+Vn,De,qe,ce,Me):A.copyTexSubImage2D(N,B,Ne,it,lt+Vn,De,qe,ce,Me);de.bindFramebuffer(A.READ_FRAMEBUFFER,null),de.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else mt?b.isDataTexture||b.isData3DTexture?A.texSubImage3D(N,B,Ne,it,lt,ce,Me,Ie,at,D,ft.data):k.isCompressedArrayTexture?A.compressedTexSubImage3D(N,B,Ne,it,lt,ce,Me,Ie,at,ft.data):A.texSubImage3D(N,B,Ne,it,lt,ce,Me,Ie,at,D,ft):b.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,B,Ne,it,ce,Me,at,D,ft.data):b.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,B,Ne,it,ft.width,ft.height,at,ft.data):A.texSubImage2D(A.TEXTURE_2D,B,Ne,it,ce,Me,at,D,ft);A.pixelStorei(A.UNPACK_ROW_LENGTH,W),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ue),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Pe),A.pixelStorei(A.UNPACK_SKIP_ROWS,tt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,yt),B===0&&k.generateMipmaps&&A.generateMipmap(N),de.unbindTexture()},this.copyTextureToTexture3D=function(b,k,G=null,H=null,B=0){return b.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,b=arguments[2],k=arguments[3],B=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,k,G,H,B)},this.initRenderTarget=function(b){be.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),de.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,de.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class Rr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new Rr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gh extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vh extends ls{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const sc=new pt,Na=new zr,hr=new Fr,ur=new R;class Jg extends kt{constructor(e=new Bt,t=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(i),hr.radius+=r,e.ray.intersectsSphere(hr)===!1)return;sc.copy(i).invert(),Na.copy(e.ray).applyMatrix4(sc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);ur.fromBufferAttribute(u,m),rc(ur,m,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)ur.fromBufferAttribute(u,g),rc(ur,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function rc(s,e,t,n,i,r,o){const a=Na.distanceSqToPoint(s);if(a<t){const l=new R;Na.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Os extends Kt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ne:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new R,i=[],r=[],o=[],a=new R,l=new pt;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Pt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Pt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ka extends En{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ne){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qg extends Ka{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Za(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const dr=new R,Co=new Za,Po=new Za,Ro=new Za;class e0 extends En{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(dr.subVectors(i[0],i[1]).add(i[0]),c=dr);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(dr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=dr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Co.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Po.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Ro.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Po.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ro.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Co.calc(l),Po.calc(l),Ro.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function oc(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function t0(s,e){const t=1-s;return t*t*e}function n0(s,e){return 2*(1-s)*s*e}function i0(s,e){return s*s*e}function Ts(s,e,t,n){return t0(s,e)+n0(s,t)+i0(s,n)}function s0(s,e){const t=1-s;return t*t*t*e}function r0(s,e){const t=1-s;return 3*t*t*s*e}function o0(s,e){return 3*(1-s)*s*s*e}function a0(s,e){return s*s*s*e}function As(s,e,t,n,i){return s0(s,e)+r0(s,t)+o0(s,n)+a0(s,i)}class _h extends En{constructor(e=new ne,t=new ne,n=new ne,i=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ne){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(As(e,i.x,r.x,o.x,a.x),As(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class l0 extends En{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(As(e,i.x,r.x,o.x,a.x),As(e,i.y,r.y,o.y,a.y),As(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xh extends En{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class c0 extends En{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mh extends En{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ts(e,i.x,r.x,o.x),Ts(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lr extends En{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ts(e,i.x,r.x,o.x),Ts(e,i.y,r.y,o.y),Ts(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ja extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(oc(a,l.x,c.x,h.x,u.x),oc(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ne().fromArray(i))}return this}}var Ir=Object.freeze({__proto__:null,ArcCurve:Qg,CatmullRomCurve3:e0,CubicBezierCurve:_h,CubicBezierCurve3:l0,EllipseCurve:Ka,LineCurve:xh,LineCurve3:c0,QuadraticBezierCurve:Mh,QuadraticBezierCurve3:Lr,SplineCurve:ja});class h0 extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ir[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ir[i.type]().fromJSON(i))}return this}}class Cs extends h0{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new xh(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Mh(this.currentPoint.clone(),new ne(e,t),new ne(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new _h(this.currentPoint.clone(),new ne(e,t),new ne(n,i),new ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ja(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Ka(e,t,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ja extends Bt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Pt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,d=new ne,f=new R,g=new R,v=new R;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=t;M++){const x=n+M*h*i,_=Math.sin(x),L=Math.cos(x);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*L,o.push(u.x,u.y,u.z),d.x=M/t,d.y=T/(e.length-1),a.push(d.x,d.y);const C=l[3*T+0]*_,I=l[3*T+1],E=l[3*T+0]*L;c.push(C,I,E)}}for(let M=0;M<t;M++)for(let x=0;x<e.length-1;x++){const _=x+M*e.length,L=_,T=_+e.length,C=_+e.length+1,I=_+1;r.push(L,T,I),r.push(C,I,T)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.points,e.segments,e.phiStart,e.phiLength)}}class Dr extends Bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new R,h=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fs extends Bt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function M(){const _=new R,L=new R;let T=0;const C=(t-e)/n;for(let I=0;I<=r;I++){const E=[],S=I/r,P=S*(t-e)+e;for(let V=0;V<=i;V++){const F=V/i,q=F*l+a,K=Math.sin(q),$=Math.cos(q);L.x=P*K,L.y=-S*n+m,L.z=P*$,u.push(L.x,L.y,L.z),_.set(K,C,$).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-S),E.push(g++)}v.push(E)}for(let I=0;I<i;I++)for(let E=0;E<r;E++){const S=v[E][I],P=v[E+1][I],V=v[E+1][I+1],F=v[E][I+1];(e>0||E!==0)&&(h.push(S,P,F),T+=3),(t>0||E!==r-1)&&(h.push(P,V,F),T+=3)}c.addGroup(p,T,0),p+=T}function x(_){const L=g,T=new ne,C=new R;let I=0;const E=_===!0?e:t,S=_===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const P=g;for(let V=0;V<=i;V++){const q=V/i*l+a,K=Math.cos(q),$=Math.sin(q);C.x=E*$,C.y=m*S,C.z=E*K,u.push(C.x,C.y,C.z),d.push(0,S,0),T.x=K*.5+.5,T.y=$*.5*S+.5,f.push(T.x,T.y),g++}for(let V=0;V<i;V++){const F=L+V,q=P+V;_===!0?h.push(q,q+1,F):h.push(q+1,q,F),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ss extends Fs{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ss(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zn extends Cs{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Cs().fromJSON(i))}return this}}const u0={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=yh(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=g0(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ds(r,o,t,a,l,f,0),o}};function yh(s,e,t,n,i){let r,o;if(i===A0(s,e,t,n)>0)for(r=e;r<t;r+=n)o=ac(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=ac(r,s[r],s[r+1],o);return o&&Hr(o,o.next)&&(Us(o),o=o.next),o}function Ei(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Hr(t,t.next)||_t(t.prev,t,t.next)===0)){if(Us(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ds(s,e,t,n,i,r,o){if(!s)return;!o&&r&&y0(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?f0(s,n,i,r):d0(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Us(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=p0(Ei(s),e,t),Ds(s,e,t,n,i,r,2)):o===2&&m0(s,e,t,n,i,r):Ds(Ei(s),e,t,n,i,r,1);break}}}function d0(s){const e=s.prev,t=s,n=s.next;if(_t(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&$i(i,a,r,l,o,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function f0(s,e,t,n){const i=s.prev,r=s,o=s.next;if(_t(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Ua(f,g,e,t,n),M=Ua(v,m,e,t,n);let x=s.prevZ,_=s.nextZ;for(;x&&x.z>=p&&_&&_.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&$i(a,h,l,u,c,d,x.x,x.y)&&_t(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&$i(a,h,l,u,c,d,_.x,_.y)&&_t(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&$i(a,h,l,u,c,d,x.x,x.y)&&_t(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&$i(a,h,l,u,c,d,_.x,_.y)&&_t(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function p0(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Hr(i,r)&&Sh(i,n,n.next,r)&&Ns(i,r)&&Ns(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Us(n),Us(n.next),n=s=r),n=n.next}while(n!==s);return Ei(n)}function m0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E0(o,a)){let l=bh(o,a);o=Ei(o,o.next),l=Ei(l,l.next),Ds(o,e,t,n,i,r,0),Ds(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function g0(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=yh(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(b0(c));for(i.sort(v0),r=0;r<i.length;r++)t=_0(i[r],t);return t}function v0(s,e){return s.x-e.x}function _0(s,e){const t=x0(s,e);if(!t)return e;const n=bh(t,s);return Ei(n,n.next),Ei(t,t.next)}function x0(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&$i(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ns(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&M0(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function M0(s,e){return _t(s.prev,s,e.prev)<0&&_t(e.next,s,s.next)<0}function y0(s,e,t,n){let i=s;do i.z===0&&(i.z=Ua(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,S0(i)}function S0(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function Ua(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function b0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function $i(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function E0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!w0(s,e)&&(Ns(s,e)&&Ns(e,s)&&T0(s,e)&&(_t(s.prev,s,e.prev)||_t(s,e.prev,e))||Hr(s,e)&&_t(s.prev,s,s.next)>0&&_t(e.prev,e,e.next)>0)}function _t(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Hr(s,e){return s.x===e.x&&s.y===e.y}function Sh(s,e,t,n){const i=pr(_t(s,e,t)),r=pr(_t(s,e,n)),o=pr(_t(t,n,s)),a=pr(_t(t,n,e));return!!(i!==r&&o!==a||i===0&&fr(s,t,e)||r===0&&fr(s,n,e)||o===0&&fr(t,s,n)||a===0&&fr(t,e,n))}function fr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function pr(s){return s>0?1:s<0?-1:0}function w0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Sh(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ns(s,e){return _t(s.prev,s,s.next)<0?_t(s,e,s.next)>=0&&_t(s,s.prev,e)>=0:_t(s,e,s.prev)<0||_t(s,s.next,e)<0}function T0(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function bh(s,e){const t=new ka(s.i,s.x,s.y),n=new ka(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ac(s,e,t,n){const i=new ka(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Us(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ka(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function A0(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ni{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ni.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];lc(e),cc(n,e);let o=e.length;t.forEach(lc);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,cc(n,t[l]);const a=u0.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function lc(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function cc(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class rs extends Bt{constructor(e=new zn([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new rt(i,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:C0;let x,_=!1,L,T,C,I;p&&(x=p.getSpacedPoints(h),_=!0,d=!1,L=p.computeFrenetFrames(h,!1),T=new R,C=new R,I=new R),d||(m=0,f=0,g=0,v=0);const E=a.extractPoints(c);let S=E.shape;const P=E.holes;if(!ni.isClockWise(S)){S=S.reverse();for(let ee=0,le=P.length;ee<le;ee++){const A=P[ee];ni.isClockWise(A)&&(P[ee]=A.reverse())}}const F=ni.triangulateShape(S,P),q=S;for(let ee=0,le=P.length;ee<le;ee++){const A=P[ee];S=S.concat(A)}function K(ee,le,A){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(le,A)}const $=S.length,ie=F.length;function X(ee,le,A){let Le,se,we;const de=ee.x-le.x,Be=ee.y-le.y,be=A.x-ee.x,w=A.y-ee.y,y=de*de+Be*Be,O=de*w-Be*be;if(Math.abs(O)>Number.EPSILON){const j=Math.sqrt(y),te=Math.sqrt(be*be+w*w),J=le.x-Be/j,Re=le.y+de/j,ge=A.x-w/te,Ee=A.y+be/te,Je=((ge-J)*w-(Ee-Re)*be)/(de*w-Be*be);Le=J+de*Je-ee.x,se=Re+Be*Je-ee.y;const oe=Le*Le+se*se;if(oe<=2)return new ne(Le,se);we=Math.sqrt(oe/2)}else{let j=!1;de>Number.EPSILON?be>Number.EPSILON&&(j=!0):de<-Number.EPSILON?be<-Number.EPSILON&&(j=!0):Math.sign(Be)===Math.sign(w)&&(j=!0),j?(Le=-Be,se=de,we=Math.sqrt(y)):(Le=de,se=Be,we=Math.sqrt(y/2))}return new ne(Le/we,se/we)}const fe=[];for(let ee=0,le=q.length,A=le-1,Le=ee+1;ee<le;ee++,A++,Le++)A===le&&(A=0),Le===le&&(Le=0),fe[ee]=X(q[ee],q[A],q[Le]);const pe=[];let Se,Ve=fe.concat();for(let ee=0,le=P.length;ee<le;ee++){const A=P[ee];Se=[];for(let Le=0,se=A.length,we=se-1,de=Le+1;Le<se;Le++,we++,de++)we===se&&(we=0),de===se&&(de=0),Se[Le]=X(A[Le],A[we],A[de]);pe.push(Se),Ve=Ve.concat(Se)}for(let ee=0;ee<m;ee++){const le=ee/m,A=f*Math.cos(le*Math.PI/2),Le=g*Math.sin(le*Math.PI/2)+v;for(let se=0,we=q.length;se<we;se++){const de=K(q[se],fe[se],Le);ae(de.x,de.y,-A)}for(let se=0,we=P.length;se<we;se++){const de=P[se];Se=pe[se];for(let Be=0,be=de.length;Be<be;Be++){const w=K(de[Be],Se[Be],Le);ae(w.x,w.y,-A)}}}const Qe=g+v;for(let ee=0;ee<$;ee++){const le=d?K(S[ee],Ve[ee],Qe):S[ee];_?(C.copy(L.normals[0]).multiplyScalar(le.x),T.copy(L.binormals[0]).multiplyScalar(le.y),I.copy(x[0]).add(C).add(T),ae(I.x,I.y,I.z)):ae(le.x,le.y,0)}for(let ee=1;ee<=h;ee++)for(let le=0;le<$;le++){const A=d?K(S[le],Ve[le],Qe):S[le];_?(C.copy(L.normals[ee]).multiplyScalar(A.x),T.copy(L.binormals[ee]).multiplyScalar(A.y),I.copy(x[ee]).add(C).add(T),ae(I.x,I.y,I.z)):ae(A.x,A.y,u/h*ee)}for(let ee=m-1;ee>=0;ee--){const le=ee/m,A=f*Math.cos(le*Math.PI/2),Le=g*Math.sin(le*Math.PI/2)+v;for(let se=0,we=q.length;se<we;se++){const de=K(q[se],fe[se],Le);ae(de.x,de.y,u+A)}for(let se=0,we=P.length;se<we;se++){const de=P[se];Se=pe[se];for(let Be=0,be=de.length;Be<be;Be++){const w=K(de[Be],Se[Be],Le);_?ae(w.x,w.y+x[h-1].y,x[h-1].x+A):ae(w.x,w.y,u+A)}}}Z(),re();function Z(){const ee=i.length/3;if(d){let le=0,A=$*le;for(let Le=0;Le<ie;Le++){const se=F[Le];ke(se[2]+A,se[1]+A,se[0]+A)}le=h+m*2,A=$*le;for(let Le=0;Le<ie;Le++){const se=F[Le];ke(se[0]+A,se[1]+A,se[2]+A)}}else{for(let le=0;le<ie;le++){const A=F[le];ke(A[2],A[1],A[0])}for(let le=0;le<ie;le++){const A=F[le];ke(A[0]+$*h,A[1]+$*h,A[2]+$*h)}}n.addGroup(ee,i.length/3-ee,0)}function re(){const ee=i.length/3;let le=0;me(q,le),le+=q.length;for(let A=0,Le=P.length;A<Le;A++){const se=P[A];me(se,le),le+=se.length}n.addGroup(ee,i.length/3-ee,1)}function me(ee,le){let A=ee.length;for(;--A>=0;){const Le=A;let se=A-1;se<0&&(se=ee.length-1);for(let we=0,de=h+m*2;we<de;we++){const Be=$*we,be=$*(we+1),w=le+Le+Be,y=le+se+Be,O=le+se+be,j=le+Le+be;ze(w,y,O,j)}}}function ae(ee,le,A){l.push(ee),l.push(le),l.push(A)}function ke(ee,le,A){Ge(ee),Ge(le),Ge(A);const Le=i.length/3,se=M.generateTopUV(n,i,Le-3,Le-2,Le-1);nt(se[0]),nt(se[1]),nt(se[2])}function ze(ee,le,A,Le){Ge(ee),Ge(le),Ge(Le),Ge(le),Ge(A),Ge(Le);const se=i.length/3,we=M.generateSideWallUV(n,i,se-6,se-3,se-2,se-1);nt(we[0]),nt(we[1]),nt(we[3]),nt(we[1]),nt(we[2]),nt(we[3])}function Ge(ee){i.push(l[ee*3+0]),i.push(l[ee*3+1]),i.push(l[ee*3+2])}function nt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return P0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ir[i.type]().fromJSON(i)),new rs(n,e.options)}}const C0={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ne(r,o),new ne(a,l),new ne(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ne(o,1-l),new ne(c,1-u),new ne(d,1-g),new ne(v,1-p)]:[new ne(a,1-l),new ne(h,1-u),new ne(f,1-g),new ne(m,1-p)]}};function P0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Xi extends Bt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new R,g=new ne;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const M=p+m,x=M,_=M+n+1,L=M+n+2,T=M+1;a.push(x,_,T),a.push(_,L,T)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ps extends Bt{constructor(e=new zn([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new rt(i,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(o,2));function c(h){const u=i.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;ni.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];ni.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=ni.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];i.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){const M=v[m],x=M[0]+u,_=M[1]+u,L=M[2]+u;n.push(x,_,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return R0(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new Ps(n,e.curveSegments)}}function R0(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Bn extends Bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let L=0;L<=t;L++){const T=L/t;u.x=-e*Math.cos(i+T*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+T*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+_,1-x),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const x=h[p][M+1],_=h[p][M],L=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&f.push(x,_,T),(p!==n-1||l<Math.PI)&&f.push(_,L,T)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qa extends Bt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,M=(i+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Nr extends Bt{constructor(e=new Lr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new ne;let h=new R;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function v(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),M(),p()}function m(x){h=e.getPointAt(x/t,h);const _=o.normals[x],L=o.binormals[x];for(let T=0;T<=i;T++){const C=T/i*Math.PI*2,I=Math.sin(C),E=-Math.cos(C);l.x=E*_.x+I*L.x,l.y=E*_.y+I*L.y,l.z=E*_.z+I*L.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let _=1;_<=i;_++){const L=(i+1)*(x-1)+(_-1),T=(i+1)*x+(_-1),C=(i+1)*x+_,I=(i+1)*(x-1)+_;g.push(L,T,I),g.push(T,C,I)}}function M(){for(let x=0;x<=t;x++)for(let _=0;_<=i;_++)c.x=x/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Nr(new Ir[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class xt extends ls{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wt extends xt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class el extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class L0 extends el{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Lo=new pt,hc=new R,uc=new R;class Eh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(hc),uc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uc),t.updateMatrixWorld(),Lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const dc=new pt,Ms=new R,Io=new R;class I0 extends Eh{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ms),Io.copy(n.position),Io.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Io),n.updateMatrixWorld(),i.makeTranslation(-Ms.x,-Ms.y,-Ms.z),dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc)}}class wh extends el{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new I0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class D0 extends Eh{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Do extends el{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new D0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const fc=new pt;class N0{constructor(e,t,n=0,i=1/0){this.ray=new zr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new $a,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fc),this}intersectObject(e,t=!0,n=[]){return Ba(e,this,n,t),n.sort(pc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ba(e[i],this,n,t);return n.sort(pc),n}}function pc(s,e){return s.distance-e.distance}function Ba(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Ba(r[o],e,t,!0)}}class mc{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class U0 extends Ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fa);const gc={type:"change"},tl={type:"start"},Th={type:"end"},mr=new zr,vc=new In,k0=Math.cos(70*Bu.DEG2RAD),At=new R,Jt=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},No=1e-6;class B0 extends U0{constructor(e,t=null){super(e,t),this.state=ut.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:On.ROTATE,MIDDLE:On.DOLLY,RIGHT:On.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new bi,this._lastTargetPosition=new R,this._quat=new bi().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mc,this._sphericalDelta=new mc,this._scale=1,this._panOffset=new R,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new R,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=F0.bind(this),this._onPointerDown=O0.bind(this),this._onPointerUp=z0.bind(this),this._onContextMenu=X0.bind(this),this._onMouseWheel=V0.bind(this),this._onKeyDown=W0.bind(this),this._onTouchStart=q0.bind(this),this._onTouchMove=$0.bind(this),this._onMouseDown=G0.bind(this),this._onMouseMove=H0.bind(this),this._interceptControlDown=Y0.bind(this),this._interceptControlUp=K0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gc),this.update(),this.state=ut.NONE}update(e=null){const t=this.object.position;At.copy(t).sub(this.target),At.applyQuaternion(this._quat),this._spherical.setFromVector3(At),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Jt:n>Math.PI&&(n-=Jt),i<-Math.PI?i+=Jt:i>Math.PI&&(i-=Jt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(At.setFromSpherical(this._spherical),At.applyQuaternion(this._quatInverse),t.copy(this.target).add(At),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=At.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=At.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(mr.origin.copy(this.object.position),mr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mr.direction))<k0?this.object.lookAt(this.target):(vc.setFromNormalAndCoplanarPoint(this.object.up,this.target),mr.intersectPlane(vc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>No||8*(1-this._lastQuaternion.dot(this.object.quaternion))>No||this._lastTargetPosition.distanceToSquared(this.target)>No?(this.dispatchEvent(gc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jt/60*this.autoRotateSpeed*e:Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){At.setFromMatrixColumn(t,0),At.multiplyScalar(-e),this._panOffset.add(At)}_panUp(e,t){this.screenSpacePanning===!0?At.setFromMatrixColumn(t,1):(At.setFromMatrixColumn(t,0),At.crossVectors(this.object.up,At)),At.multiplyScalar(e),this._panOffset.add(At)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;At.copy(i).sub(this.target);let r=At.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function O0(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function F0(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function z0(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Th),this.state=ut.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function G0(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case On.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ut.DOLLY;break;case On.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ut.ROTATE}break;case On.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(tl)}function H0(s){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function V0(s){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(s.preventDefault(),this.dispatchEvent(tl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Th))}function W0(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function q0(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Wi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ut.TOUCH_ROTATE;break;case Wi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case Wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ut.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(tl)}function $0(s){switch(this._trackPointer(s),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ut.NONE}}function X0(s){this.enabled!==!1&&s.preventDefault()}function Y0(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K0(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Z0 extends gh{constructor(){super();const e=new Ft;e.deleteAttribute("uv");const t=new xt({side:Yt}),n=new xt,i=new wh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Ce(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Ce(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Ce(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new Ce(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Ce(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Ce(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Ce(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new Ce(e,Hi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new Ce(e,Hi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Ce(e,Hi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Ce(e,Hi(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Ce(e,Hi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Ce(e,Hi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Hi(s){const e=new Tt;return e.color.setScalar(s),e}function nl(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}class Oa{perm;constructor(e){const t=nl(e);this.perm=new Uint8Array(512);const n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){const r=Math.floor(t()*(i+1)),o=n[i];n[i]=n[r],n[r]=o}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}fade(e){return e*e*e*(e*(e*6-15)+10)}lerp(e,t,n){return e+n*(t-e)}hash(e,t){return this.perm[this.perm[e&255]+(t&255)&255]/255}value(e,t){const n=Math.floor(e),i=Math.floor(t),r=e-n,o=t-i,a=this.fade(r),l=this.fade(o),c=this.hash(n,i),h=this.hash(n+1,i),u=this.hash(n,i+1),d=this.hash(n+1,i+1);return this.lerp(this.lerp(c,h,a),this.lerp(u,d,a),l)}fbm(e,t,n=4){let i=0,r=.5,o=1,a=0;for(let l=0;l<n;l++)i+=this.value(e*o,t*o)*r,a+=r,r*=.5,o*=2.03;return i/a}}function Mi(s,e,t=1,n=1){const i=new Os(s);return i.wrapS=Ls,i.wrapT=Ls,i.repeat.set(t,n),i.anisotropy=8,i.colorSpace=e?Ut:Nn,i.needsUpdate=!0,i}function nn(s){const e=s.size??512,t=s.ringScale??14,n=s.poreStrength??.14,i=s.baseRoughness??.34,r=new Oa(s.seed??42),o=new Oa((s.seed??42)+101),a=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");a.width=l.width=c.width=e,a.height=l.height=c.height=e;const h=a.getContext("2d"),u=l.getContext("2d"),d=c.getContext("2d"),f=h.createImageData(e,e),g=u.createImageData(e,e),v=d.createImageData(e,e),[m,p,M]=s.baseColor,[x,_,L]=s.grainColor,[T,C,I]=s.highlightColor;for(let E=0;E<e;E++){const S=E/e;for(let P=0;P<e;P++){const V=P/e,F=r.fbm(V*3.5,S*1.4,4)*2.2,q=r.fbm(V*24,S*3.5,3),K=Math.sin((V*t+F)*Math.PI*2)*.5+.5,$=Math.pow(K,1.65),ie=o.value(V*95,S*16),X=ie<.12?(.12-ie)/.12:0,fe=r.fbm(V*5.2+12,S*5.2+7,3),pe=Math.min(1,Math.max(0,$*.72+q*.28)),Se=Math.max(0,(fe-.52)*1.4);let Ve=m+(x-m)*pe+(T-m)*Se,Qe=p+(_-p)*pe+(C-p)*Se,Z=M+(L-M)*pe+(I-M)*Se;const re=1-X*n*1.3;Ve*=re,Qe*=re,Z*=re;const me=(E*e+P)*4;f.data[me]=Math.min(255,Math.max(0,Ve)),f.data[me+1]=Math.min(255,Math.max(0,Qe)),f.data[me+2]=Math.min(255,Math.max(0,Z)),f.data[me+3]=255;const ae=Math.min(255,Math.max(0,(.55+$*.18+q*.1-X*.45)*255));g.data[me]=g.data[me+1]=g.data[me+2]=ae,g.data[me+3]=255;const ke=Math.min(1,Math.max(.08,i+(1-$)*.08+X*.28-Se*.06)),ze=Math.round(ke*255);v.data[me]=v.data[me+1]=v.data[me+2]=ze,v.data[me+3]=255}}return h.putImageData(f,0,0),u.putImageData(g,0,0),d.putImageData(v,0,0),{map:Mi(a,!0),bumpMap:Mi(l,!1),roughnessMap:Mi(c,!1)}}function Uo(s){const e=s.size??512,t=s.baseRoughness??.28,n=new Oa(s.seed??99),i=nl((s.seed??99)+7),r=document.createElement("canvas"),o=document.createElement("canvas"),a=document.createElement("canvas");r.width=o.width=a.width=e,r.height=o.height=a.height=e;const l=r.getContext("2d"),c=o.getContext("2d"),h=a.getContext("2d"),u=l.createImageData(e,e),d=c.createImageData(e,e),f=h.createImageData(e,e),[g,v,m]=s.baseColor,[p,M,x]=s.accentColor;for(let _=0;_<e;_++){const L=_/e,T=(i()-.5)*.08;for(let C=0;C<e;C++){const I=C/e,E=n.fbm(I*6,L*6,4),S=n.value(I*4,L*110)*.14+T,P=Math.min(1,Math.max(0,E*.75+S)),V=g+(p-g)*P,F=v+(M-v)*P,q=m+(x-m)*P,K=(_*e+C)*4;u.data[K]=Math.min(255,Math.max(0,V)),u.data[K+1]=Math.min(255,Math.max(0,F)),u.data[K+2]=Math.min(255,Math.max(0,q)),u.data[K+3]=255;const $=Math.round(Math.min(255,Math.max(0,(.5+E*.25+S*.4)*255)));d.data[K]=d.data[K+1]=d.data[K+2]=$,d.data[K+3]=255;const ie=Math.round(Math.min(1,Math.max(.12,t+(1-E)*.18))*255);f.data[K]=f.data[K+1]=f.data[K+2]=ie,f.data[K+3]=255}}return l.putImageData(u,0,0),c.putImageData(d,0,0),h.putImageData(f,0,0),{map:Mi(r,!0),bumpMap:Mi(o,!1),roughnessMap:Mi(a,!1)}}function ys(s,e=202){const n=document.createElement("canvas");n.width=n.height=256;const i=n.getContext("2d"),r=nl(e);i.fillStyle=s,i.fillRect(0,0,256,256);for(let o=0;o<4500;o++){const a=r()*256,l=r()*256,c=2+r()*5,h=r()*Math.PI*2,u=r()>.5;i.strokeStyle=u?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.08)",i.lineWidth=.8,i.beginPath(),i.moveTo(a,l),i.lineTo(a+Math.cos(h)*c,l+Math.sin(h)*c),i.stroke()}return Mi(n,!0,3,3)}function j0(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,128*.08,128/2,128/2,128*.48);n.addColorStop(0,"rgba(0, 0, 0, 0.58)"),n.addColorStop(.55,"rgba(0, 0, 0, 0.28)"),n.addColorStop(.82,"rgba(0, 0, 0, 0.07)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new Os(e);return i.colorSpace=Ut,i.needsUpdate=!0,i}function J0(s,e){const n=document.createElement("canvas");n.width=n.height=128;const i=n.getContext("2d");i.clearRect(0,0,128,128),i.font='700 74px "Cormorant Garamond", Georgia, serif',i.textAlign="center",i.textBaseline="middle",i.lineWidth=6,i.strokeStyle="rgba(8, 6, 4, 0.72)",i.strokeText(s,128/2,128/2+2),i.fillStyle=e,i.fillText(s,128/2,128/2+2);const r=new Os(n);return r.colorSpace=Ut,r.anisotropy=8,r.needsUpdate=!0,r}function _c(s,e){const n=document.createElement("canvas");n.width=n.height=256;const i=n.getContext("2d"),r=i.createRadialGradient(256/2,256/2,6,256/2,256/2,256/2);r.addColorStop(0,s),r.addColorStop(.55,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,256,256);const o=new Os(n);return o.colorSpace=Ut,o}const xc=new Map;let ko=null;function Bo(){return ko||(ko=new Wt({color:7542304,roughness:.48,metalness:.06,clearcoat:.08,clearcoatRoughness:.35,vertexColors:!0})),ko}function Ur(s){const e=xc.get(s);if(e)return e;let t;if(s==="walnut"){const n=nn({baseColor:[214,204,188],grainColor:[190,178,160],highlightColor:[228,220,206],ringScale:10,poreStrength:.07,baseRoughness:.48,seed:11}),i=nn({baseColor:[96,60,36],grainColor:[64,38,22],highlightColor:[118,76,46],ringScale:13,poreStrength:.14,baseRoughness:.46,seed:29}),r=nn({baseColor:[64,37,22],grainColor:[38,20,12],highlightColor:[88,52,31],ringScale:16,poreStrength:.18,baseRoughness:.25,seed:43}),o=nn({baseColor:[42,28,21],grainColor:[24,15,11],highlightColor:[56,38,28],ringScale:20,poreStrength:.18,baseRoughness:.56,seed:67});o.map.repeat.set(3,3),o.bumpMap.repeat.set(3,3),o.roughnessMap.repeat.set(3,3);const a=nn({baseColor:[226,178,82],grainColor:[188,138,48],highlightColor:[242,200,108],ringScale:10,poreStrength:.1,baseRoughness:.46,seed:103}),l=nn({baseColor:[52,57,68],grainColor:[30,34,42],highlightColor:[82,90,106],ringScale:14,poreStrength:.11,baseRoughness:.46,seed:137}),c=ys("#1c4a35",202),h=ys("#1a4a33",209);t={id:"walnut",name:"Walnut & Boxwood",subtitle:"Walnut & Boxwood Staunton",audioMaterial:"wood",backgroundHex:1183501,fogHex:1183501,keyLightColor:16764040,keyLightIntensity:2.55,fillLightColor:16764832,rimLightColor:16757596,rimLightIntensity:1.45,coordColor:"#f0cc7a",lightSquareMat:new Wt({map:n.map,bumpMap:n.bumpMap,bumpScale:.004,roughnessMap:n.roughnessMap,roughness:.5,metalness:0,clearcoat:.18,clearcoatRoughness:.38}),darkSquareMat:new Wt({map:i.map,bumpMap:i.bumpMap,bumpScale:.005,roughnessMap:i.roughnessMap,roughness:.5,metalness:0,clearcoat:.18,clearcoatRoughness:.38}),frameMat:new Wt({map:r.map,bumpMap:r.bumpMap,bumpScale:.006,roughnessMap:r.roughnessMap,roughness:.28,metalness:.02,clearcoat:.65,clearcoatRoughness:.18}),inlayMat:new xt({color:14069858,roughness:.28,metalness:.88}),tableMat:new xt({map:o.map,bumpMap:o.bumpMap,bumpScale:.008,roughnessMap:o.roughnessMap,roughness:.68,metalness:.02}),trayFeltMat:new xt({map:c,roughness:.94,metalness:0}),pieceFeltMat:new xt({map:h,roughness:.96,metalness:0}),whitePieceMat:new Wt({map:a.map,bumpMap:a.bumpMap,bumpScale:.014,roughnessMap:a.roughnessMap,roughness:.46,metalness:.03,sheen:.2,sheenRoughness:.6,sheenColor:new Fe(16108406),clearcoat:0,vertexColors:!0}),blackPieceMat:new Wt({map:l.map,bumpMap:l.bumpMap,bumpScale:.014,roughnessMap:l.roughnessMap,roughness:.45,metalness:.14,sheen:.24,sheenRoughness:.55,sheenColor:new Fe(9214384),clearcoat:0,vertexColors:!0}),whiteAccentMat:new xt({color:2365456,roughness:.36,metalness:.4}),blackAccentMat:new xt({color:15123315,roughness:.32,metalness:.78}),bishopCapMat:Bo(),highlightAccent:15055460,lastMoveAccent:14263361}}else if(s==="emerald"){const n=nn({baseColor:[166,184,160],grainColor:[144,164,138],highlightColor:[184,200,178],ringScale:10,poreStrength:.07,baseRoughness:.56,seed:311}),i=nn({baseColor:[68,114,82],grainColor:[50,88,62],highlightColor:[86,134,98],ringScale:12,poreStrength:.1,baseRoughness:.56,seed:419}),r=nn({baseColor:[34,50,40],grainColor:[20,32,25],highlightColor:[48,68,54],ringScale:16,poreStrength:.16,baseRoughness:.36,seed:521}),o=nn({baseColor:[22,32,26],grainColor:[14,21,17],highlightColor:[32,44,36],ringScale:18,poreStrength:.14,baseRoughness:.66,seed:613});o.map.repeat.set(3,3),o.bumpMap.repeat.set(3,3),o.roughnessMap.repeat.set(3,3);const a=nn({baseColor:[226,178,82],grainColor:[188,138,48],highlightColor:[242,200,108],ringScale:10,poreStrength:.1,baseRoughness:.46,seed:709}),l=nn({baseColor:[46,52,62],grainColor:[26,30,38],highlightColor:[76,84,98],ringScale:14,poreStrength:.1,baseRoughness:.44,seed:809}),c=ys("#183827",240),h=ys("#143022",244);t={id:"emerald",name:"Emerald & Sage",subtitle:"Emerald & Sage Tournament",audioMaterial:"wood",backgroundHex:725518,fogHex:725518,keyLightColor:16766622,keyLightIntensity:2.55,fillLightColor:16770244,rimLightColor:16761720,rimLightIntensity:1.5,coordColor:"#f2d68a",lightSquareMat:new Wt({map:n.map,bumpMap:n.bumpMap,bumpScale:.004,roughnessMap:n.roughnessMap,roughness:.56,metalness:0,clearcoat:.12,clearcoatRoughness:.42}),darkSquareMat:new Wt({map:i.map,bumpMap:i.bumpMap,bumpScale:.005,roughnessMap:i.roughnessMap,roughness:.58,metalness:0,clearcoat:.14,clearcoatRoughness:.4}),frameMat:new Wt({map:r.map,bumpMap:r.bumpMap,bumpScale:.006,roughnessMap:r.roughnessMap,roughness:.38,metalness:.02,clearcoat:.32,clearcoatRoughness:.28}),inlayMat:new xt({color:14465132,roughness:.26,metalness:.9}),tableMat:new xt({map:o.map,bumpMap:o.bumpMap,bumpScale:.006,roughnessMap:o.roughnessMap,roughness:.68,metalness:.02}),trayFeltMat:new xt({map:c,roughness:.94,metalness:0}),pieceFeltMat:new xt({map:h,roughness:.96,metalness:0}),whitePieceMat:new Wt({map:a.map,bumpMap:a.bumpMap,bumpScale:.014,roughnessMap:a.roughnessMap,roughness:.46,metalness:.03,sheen:.2,sheenRoughness:.6,sheenColor:new Fe(16108406),clearcoat:0,vertexColors:!0}),blackPieceMat:new Wt({map:l.map,bumpMap:l.bumpMap,bumpScale:.012,roughnessMap:l.roughnessMap,roughness:.44,metalness:.14,sheen:.24,sheenRoughness:.55,sheenColor:new Fe(8951469),clearcoat:0,vertexColors:!0}),whiteAccentMat:new xt({color:1976354,roughness:.4,metalness:.36}),blackAccentMat:new xt({color:14991988,roughness:.36,metalness:.76}),bishopCapMat:Bo(),highlightAccent:15780980,lastMoveAccent:14268492}}else{const n=Uo({baseColor:[98,102,112],accentColor:[126,130,142],baseRoughness:.34,seed:901}),i=Uo({baseColor:[24,26,32],accentColor:[40,44,52],baseRoughness:.26,seed:947}),r=Uo({baseColor:[16,18,22],accentColor:[26,28,35],baseRoughness:.64,seed:991});r.map.repeat.set(3,3);const o=ys("#1a1e26",290),a=nn({baseColor:[226,178,82],grainColor:[188,138,48],highlightColor:[242,200,108],ringScale:10,poreStrength:.1,baseRoughness:.44,seed:953});t={id:"obsidian",name:"Obsidian & Brass",subtitle:"Midnight Slate & Satin Brass",audioMaterial:"metal",backgroundHex:592655,fogHex:592655,keyLightColor:16764812,keyLightIntensity:2.75,fillLightColor:16109472,rimLightColor:16757337,rimLightIntensity:1.75,coordColor:"#f7d88b",lightSquareMat:new Wt({map:n.map,bumpMap:n.bumpMap,bumpScale:.004,roughnessMap:n.roughnessMap,roughness:.45,metalness:.18,clearcoat:.16,clearcoatRoughness:.38}),darkSquareMat:new Wt({map:i.map,bumpMap:i.bumpMap,bumpScale:.004,roughnessMap:i.roughnessMap,roughness:.45,metalness:.2,clearcoat:.16,clearcoatRoughness:.38}),frameMat:new Wt({color:1579552,roughness:.28,metalness:.58,clearcoat:.5,clearcoatRoughness:.22}),inlayMat:new xt({color:15122024,roughness:.22,metalness:.94}),tableMat:new xt({map:r.map,bumpMap:r.bumpMap,bumpScale:.004,roughnessMap:r.roughnessMap,roughness:.68,metalness:.14}),trayFeltMat:new xt({map:o,roughness:.94,metalness:0}),pieceFeltMat:new xt({map:o,roughness:.96,metalness:0}),whitePieceMat:new Wt({map:a.map,bumpMap:a.bumpMap,bumpScale:.013,roughnessMap:a.roughnessMap,roughness:.44,metalness:.06,sheen:.2,sheenRoughness:.58,sheenColor:new Fe(16108406),clearcoat:0,vertexColors:!0}),blackPieceMat:new Wt({color:3818066,roughness:.42,metalness:.38,sheen:.25,sheenRoughness:.5,sheenColor:new Fe(9807037),clearcoat:0,vertexColors:!0}),whiteAccentMat:new xt({color:1974827,roughness:.38,metalness:.46}),blackAccentMat:new xt({color:15254638,roughness:.34,metalness:.8}),bishopCapMat:Bo(),highlightAccent:15911019,lastMoveAccent:14264398}}return xc.set(s,t),t}const Mc=new Map;function Oo(s,e){const t=`${Math.round(s*1e3)}_${Math.round(e*1e3)}`;let n=Mc.get(t);return n||(n=new Qa(s,e,16,56),n.rotateX(Math.PI/2),n.computeVertexNormals(),Mc.set(t,n)),n}function hs(s,e,t,n){const i=[{geometry:Oo(s*1.005,.016),position:[0,.045,0]},{geometry:Oo(t,.015),position:[0,e,0]}];return n&&i.push({geometry:Oo(n.r,n.tube??.012),position:[0,n.y,0]}),i}const yc=new Map;function zt(s,e){const t=s.attributes.position,n=s.attributes.normal,i=new Float32Array(t.count*3),r=e?.lathePts,o=r?r.length:0,a=e?.baseYOffset??0,l=e?.extraDarken;for(let c=0;c<t.count;c++){const h=t.getY(c)+a,u=n?n.getY(c):0;let d=Math.max(0,-u)*.5;if(r&&o>4){const v=c%o,m=r[v].x,p=r[Math.max(0,v-1)].x,M=r[Math.min(o-1,v+1)].x,x=r[Math.max(0,v-3)].x,_=r[Math.min(o-1,v+3)].x,L=Math.max(0,(p+M)*.5-m),T=Math.max(0,(x+_)*.5-m);d+=Math.min(.56,L*5+T*2.8)}h<.14&&(d+=(1-Math.max(0,h)/.14)*.2),l&&c<l.length&&(d+=l[c]);const f=Math.max(.28,Math.min(1,1-d)),g=c*3;i[g]=f,i[g+1]=f,i[g+2]=f}s.setAttribute("color",new cn(i,3))}function wi(s,e=56,t=!1){let n=s.map(([r,o])=>new ne(Math.max(5e-4,r),o));t&&n.length>3&&(n=new ja(n).getPoints(n.length*3),n.forEach(o=>{o.x<5e-4&&(o.x=5e-4)}));const i=new Ja(n,e);return i.computeVertexNormals(),zt(i,{lathePts:n}),{geo:i,pts:n}}function us(s){return[[.001,.024],[s*.96,.024],[s,.042],[s,.095],[s*.96,.125],[s*.86,.155],[s*.89,.178],[s*.85,.205],[s*.72,.255],[s*.65,.305]]}function Q0(){const e=[...us(.285),[.1596,.37],[.12539999999999998,.5],[.10544999999999999,.61],[.1482,.65],[.15675,.675],[.1311,.705],[.0969,.73],[.13679999999999998,.77],[.16244999999999998,.835],[.1596,.9],[.1311,.96],[.0798,1.005],[.001,1.022]];return{parts:[{geometry:wi(e,56).geo}],accentParts:hs(.285,.675,.285*.555),feltRadius:.285*.93,height:1.022}}function ev(){const e=[...us(.325),[.2015,.36],[.18200000000000002,.46],[.16575,.64],[.156,.82],[.17225000000000001,.87],[.1625,.905],[.22100000000000003,.955],[.2405,.99],[.2405,1.075],[.17550000000000002,1.075],[.169,.99],[.001,.99]],{geo:t,pts:n}=wi(e,60),i=t.attributes.position,r=new Float32Array(i.count);for(let f=0;f<i.count;f++){const g=i.getX(f),v=i.getY(f),m=i.getZ(f);if(v>.4&&v<.84){const p=Math.min(1,(v-.4)/.05)*Math.min(1,(.84-v)/.05),M=Math.atan2(m,g),x=Math.pow(Math.sin(M*6),2)*p,_=1-.044*x;i.setX(f,g*_),i.setZ(f,m*_),r[f]=x*.28}}t.computeVertexNormals(),zt(t,{lathePts:n,extraDarken:r});const o=[{geometry:t}],a=6,l=.325*.74,c=.325*.535,h=Math.PI/a*.5,u=new zn;u.absarc(0,0,l,-h,h,!1),u.absarc(0,0,c,h,-h,!0),u.closePath();const d=new rs(u,{depth:.145,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:3,curveSegments:12});d.rotateX(-Math.PI/2),d.computeVertexNormals(),zt(d,{baseYOffset:1.065});for(let f=0;f<a;f++){const g=f/a*Math.PI*2;o.push({geometry:d,position:[0,1.065,0],rotation:[0,g,0]})}return{parts:o,accentParts:hs(.325,.87,.325*.54,{y:.99,r:.325*.742,tube:.011}),feltRadius:.325*.93,height:1.22}}function tv(){const e=[...us(.33),[.165,.345],[.1452,.38],[.001,.385]],t=new zn;t.moveTo(.078,0),t.bezierCurveTo(.108,.14,.108,.26,.086,.36),t.bezierCurveTo(.08,.43,.12,.47,.175,.445),t.bezierCurveTo(.23,.42,.275,.39,.305,.405),t.bezierCurveTo(.34,.425,.355,.47,.335,.525),t.bezierCurveTo(.3,.59,.22,.675,.155,.745),t.bezierCurveTo(.115,.795,.065,.845,.015,.855),t.bezierCurveTo(-.075,.85,-.175,.76,-.215,.62),t.bezierCurveTo(-.24,.47,-.195,.27,-.128,.12),t.bezierCurveTo(-.102,.055,-.09,.02,-.082,0),t.closePath();const n=.115,i=new rs(t,{depth:n,bevelEnabled:!0,bevelThickness:.078,bevelSize:.048,bevelSegments:8,curveSegments:30});i.translate(0,0,-n/2),i.rotateY(Math.PI/2);const r=i.attributes.position,o=new Float32Array(r.count);for(let x=0;x<r.count;x++){const _=r.getX(x),L=r.getY(x),T=r.getZ(x),C=Math.max(0,-T/.38),I=Math.max(0,L/.86),E=1-C*.34-I*.16,S=1-Math.pow(Math.max(0,1-Math.max(0,L)/.36),1.45)*.38;r.setX(x,_*Math.max(.38,E*S));const P=Math.exp(-Math.pow((L-.45)/.075,2)-Math.pow((T+.11)/.085,2)),V=Math.exp(-Math.pow((L-.43)/.04,2)-Math.pow((T+.31)/.04,2));o[x]=P*.26+V*.28}i.scale(.93,1.16,1.1),i.computeVertexNormals(),zt(i,{baseYOffset:.335,extraDarken:o});const a=new zn;a.moveTo(-.088,.07),a.bezierCurveTo(-.165,.24,-.226,.48,-.198,.64),a.bezierCurveTo(-.16,.77,-.07,.84,0,.84),a.bezierCurveTo(-.06,.79,-.12,.7,-.15,.58),a.bezierCurveTo(-.162,.43,-.12,.24,-.062,.07),a.closePath();const l=new rs(a,{depth:.032,bevelEnabled:!0,bevelThickness:.018,bevelSize:.014,bevelSegments:5,curveSegments:24});l.translate(0,0,-.016),l.rotateY(Math.PI/2);const c=l.attributes.position,h=new Float32Array(c.count);for(let x=0;x<c.count;x++){const _=c.getY(x),L=Math.pow(Math.sin(_*28),2);c.setX(x,c.getX(x)*(1-L*.14)),h[x]=L*.32}l.scale(.93,1.16,1.1),l.computeVertexNormals(),zt(l,{baseYOffset:.335,extraDarken:h});const u=new ss(.052,.175,18);u.scale(.75,1,1.12),u.computeVertexNormals(),zt(u,{baseYOffset:1.425});const d=new Bn(.058,16,14);d.scale(.55,.85,1.15),d.computeVertexNormals(),zt(d,{baseYOffset:1.037});const f=new Bn(.02,12,10);f.computeVertexNormals();const g=new Float32Array(f.attributes.position.count).fill(.36);zt(f,{baseYOffset:1.095,extraDarken:g});const v=new Bn(.014,10,8);v.computeVertexNormals();const m=new Bn(.018,10,8);m.scale(.7,.9,1.25),m.computeVertexNormals();const p=new Float32Array(m.attributes.position.count).fill(.34);zt(m,{baseYOffset:.845,extraDarken:p});const M=hs(.33,.345,.33*.51);return M.push({geometry:v,position:[-.06,1.096,-.143]},{geometry:v,position:[.06,1.096,-.143]}),{parts:[{geometry:wi(e,56).geo},{geometry:i,position:[0,.335,.025]},{geometry:l,position:[0,.335,.047]},{geometry:u,position:[-.063,1.425,-.008],rotation:[-.26,.18,.2]},{geometry:u,position:[.063,1.425,-.008],rotation:[-.26,-.18,-.2]},{geometry:d,position:[-.048,1.037,-.118],rotation:[.25,.15,0]},{geometry:d,position:[.048,1.037,-.118],rotation:[.25,-.15,0]},{geometry:f,position:[-.056,1.095,-.14]},{geometry:f,position:[.056,1.095,-.14]},{geometry:m,position:[-.034,.845,-.325]},{geometry:m,position:[.034,.845,-.325]}],accentParts:M,feltRadius:.33*.93,height:1.52}}function nv(){const e=(a,l)=>{const c=a.attributes.position,h=new Float32Array(c.count);for(let u=0;u<c.count;u++){const d=c.getX(u),f=c.getY(u),g=c.getZ(u);if(f>1.03&&f<1.37&&d>-.04){const v=Math.abs(f-1.18-(d-.04)*.85);if(v<.06&&d>.008){const m=Math.cos(v/.06*(Math.PI/2));if(Math.sqrt(d*d+g*g)>.04){const M=Math.min(.75,m*.72*Math.min(1,d/.08));c.setX(u,d*(1-M)),c.setZ(u,g*(1-M*.48)),h[u]=M*.78}}}}a.computeVertexNormals(),zt(a,{lathePts:l,extraDarken:h})},t=[...us(.335),[.18760000000000002,.38],[.1474,.56],[.1206,.74],[.11390000000000002,.83],[.18090000000000003,.87],[.18760000000000002,.895],[.1407,.925],[.15410000000000001,.955],[.1206,.985],[.17420000000000002,1.04],[.20770000000000002,1.115],[.201,1.19],[.1675,1.265],[.11390000000000002,1.335],[.046900000000000004,1.385],[.0335,1.405],[.001,1.405]],n=[[.001,1.402],[.335*.1,1.402],[.335*.19,1.438],[.335*.19,1.478],[.335*.12,1.508],[.001,1.522]],{geo:i,pts:r}=wi(t,64);e(i,r);const o=wi(n,52).geo;return{parts:[{geometry:i,role:"body"},{geometry:o,role:"bishopCap"}],accentParts:hs(.335,.895,.335*.565),feltRadius:.335*.93,height:1.522}}function iv(){const e=[...us(.355),[.213,.39],[.1704,.58],[.13845,.8],[.12424999999999999,.97],[.19525,1.02],[.20589999999999997,1.05],[.15264999999999998,1.085],[.1704,1.115],[.1349,1.155],[.1704,1.24],[.21655,1.35],[.23785,1.435],[.22365,1.465],[.1633,1.465],[.14909999999999998,1.51],[.1065,1.555],[.0497,1.58],[.03905,1.598],[.06745,1.635],[.06745,1.675],[.03905,1.71],[.001,1.725]],{geo:t,pts:n}=wi(e,64),i=t.attributes.position,r=new Float32Array(i.count);for(let d=0;d<i.count;d++){const f=i.getX(d),g=i.getY(d),v=i.getZ(d);if(g>1.19&&g<1.44){const m=Math.min(1,(g-1.19)/.06)*Math.min(1,(1.44-g)/.05),p=Math.atan2(v,f),M=Math.pow(Math.sin(p*4),2)*m,x=1-.032*M;i.setX(d,f*x),i.setZ(d,v*x),r[d]=M*.24}}t.computeVertexNormals(),zt(t,{lathePts:n,extraDarken:r});const o=new Bn(.355*.4,28,18);o.scale(1,.42,1),o.computeVertexNormals(),zt(o,{baseYOffset:1.485});const a=[{geometry:t},{geometry:o,position:[0,1.485,0],role:"bishopCap"}],l=8,c=.355*.635,h=new ss(.05,.145,14);h.computeVertexNormals(),zt(h,{baseYOffset:1.505});const u=new Bn(.042,16,14);u.computeVertexNormals(),zt(u,{baseYOffset:1.58});for(let d=0;d<l;d++){const f=d/l*Math.PI*2,g=Math.cos(f)*c,v=Math.sin(f)*c;a.push({geometry:h,position:[g,1.505,v],rotation:[Math.sin(f)*.2,0,-Math.cos(f)*.2]}),a.push({geometry:u,position:[Math.cos(f)*(c+.018),1.58,Math.sin(f)*(c+.018)]})}return{parts:a,accentParts:hs(.355,1.05,.355*.585,{y:1.435,r:.355*.672,tube:.011}),feltRadius:.355*.93,height:1.74}}function sv(){const e=[...us(.375),[.23249999999999998,.41],[.1875,.64],[.15375,.88],[.13874999999999998,1.07],[.21749999999999997,1.125],[.22875,1.16],[.17250000000000001,1.195],[.195,1.23],[.15375,1.27],[.19125,1.36],[.24,1.49],[.25875,1.58],[.24375000000000002,1.635],[.18,1.675],[.09375,1.7],[.052500000000000005,1.715],[.0675,1.738],[.04875,1.76],[.001,1.765]],{geo:t,pts:n}=wi(e,64),i=t.attributes.position,r=new Float32Array(i.count);for(let v=0;v<i.count;v++){const m=i.getX(v),p=i.getY(v),M=i.getZ(v);if(p>1.3&&p<1.58){const x=Math.min(1,(p-1.3)/.06)*Math.min(1,(1.58-p)/.05),_=Math.atan2(M,m),L=Math.pow(Math.sin(_*4),2)*x,T=1-.028*L;i.setX(v,m*T),i.setZ(v,M*T),r[v]=L*.22}}t.computeVertexNormals(),zt(t,{lathePts:n,extraDarken:r});const o=new zn,a=.052,l=.175,c=.145,h=.155,u=.046;o.moveTo(-a*.85,0),o.lineTo(a*.85,0),o.lineTo(a*.72,h-u),o.lineTo(c,h-u*1.15),o.lineTo(c,h+u*1.15),o.lineTo(a*.72,h+u),o.lineTo(a*.95,h+l),o.lineTo(-a*.95,h+l),o.lineTo(-a*.72,h+u),o.lineTo(-c,h+u*1.15),o.lineTo(-c,h-u*1.15),o.lineTo(-a*.72,h-u),o.closePath();const d=.062,f=new rs(o,{depth:d,bevelEnabled:!0,bevelThickness:.014,bevelSize:.009,bevelSegments:3});f.translate(0,0,-d/2),f.computeVertexNormals(),zt(f,{baseYOffset:1.745});const g=new Bn(.375*.46,28,18);return g.scale(1,.44,1),g.computeVertexNormals(),zt(g,{baseYOffset:1.635}),{parts:[{geometry:t},{geometry:g,position:[0,1.635,0],role:"bishopCap"},{geometry:f,position:[0,1.745,0]}],accentParts:hs(.375,1.16,.375*.615,{y:1.58,r:.375*.692,tube:.012}),feltRadius:.375*.93,height:2.08}}function rv(s){let e=yc.get(s);if(e)return e;switch(s){case"p":e=Q0();break;case"r":e=ev();break;case"n":e=tv();break;case"b":e=nv();break;case"q":e=iv();break;case"k":e=sv();break}return yc.set(s,e),e}const Sc=new Map;function ov(s){const e=Math.round(s*1e3);let t=Sc.get(e);return t||(t=new Fs(s,s*.98,.026,36),t.translate(0,.013,0),Sc.set(e,t)),t}function Fo(s,e,t,n,i,r){const o=rv(s),a=new St;a.userData={pieceType:s,pieceColor:e};const l=new Ce(ov(o.feltRadius),n);l.name="felt",l.castShadow=!1,l.receiveShadow=!1,a.add(l);for(const h of o.parts){const u=h.role==="bishopCap",d=u?r??t:t,f=new Ce(h.geometry,d);f.name=u?"bishopCap":"body",f.castShadow=!1,f.receiveShadow=!1,h.position&&f.position.set(...h.position),h.rotation&&f.rotation.set(...h.rotation),h.scale&&f.scale.set(...h.scale),a.add(f)}const c=i??t;for(const h of o.accentParts){const u=new Ce(h.geometry,c);u.name="accent",u.castShadow=!1,u.receiveShadow=!1,h.position&&u.position.set(...h.position),a.add(u)}return e==="b"&&(a.rotation.y=Math.PI),a}const Ah=["a","b","c","d","e","f","g","h"];function av(s){return{file:s.charCodeAt(0)-97,rank:parseInt(s[1],10)-1}}function bc(s,e){return`${Ah[s]}${e+1}`}function vt(s){const{file:e,rank:t}=av(s);return new R(e-3.5,0,3.5-t)}function Ec(s){return s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2}function lv(s){return 1-Math.pow(1-s,5)}const zo={classic:{pos:new R(0,8.8,11.2),target:new R(0,.2,.2)},overhead:{pos:new R(0,14.2,2),target:new R(0,0,0)},dramatic:{pos:new R(6.8,3.8,8.8),target:new R(0,.5,0)},side:{pos:new R(12.2,6,.4),target:new R(0,.2,0)}},wc=-.22,Tc=.72;class cv{container;callbacks;renderer;scene;camera;controls;pmrem;envRT;keyLight;fillLight;rimLight;hemiLight;candleLight;dustPoints;dustPositions;dustPhases;atmosphereMood="golden";themeBundle;boardGroup=new St;lightSquareMeshes=[];darkSquareMeshes=[];squarePickMeshes=[];frameMeshes=[];inlayMeshes=[];trayFeltMeshes=[];tableMesh;coordGroup=new St;coordMaterials=[];piecesGroup=new St;capturedGroup=new St;shadowsGroup=new St;pieceMap=new Map;capturedMeshesWhite=[];capturedMeshesBlack=[];contactShadowTex;contactShadowGeo;overlayGroup=new St;hoverFrame;selectTile;selectRing;lastMoveFromTile;lastMoveToTile;premoveFromTile;premoveToTile;legalMarkersGroup=new St;checkGlowMesh;hintArrowGroup=new St;hintVisible=!1;userMarkGroup=new St;markedSquares=new Map;userArrows=[];hillGroup=new St;threatGroup=new St;flashGroup=new St;pulseGroup=new St;activeFlashes=[];activePulses=[];animations=[];rafId=0;lastTime=0;clockTime=0;disposed=!1;currentPreset="classic";isFlipped=!1;targetRightInsetPx=0;currentRightInsetPx=0;lightAngleDeg=-10;lightWarmth=.75;clockCanvas;clockCtx;clockTex;leftPlunger;rightPlunger;leftPlungerTargetY=.74;rightPlungerTargetY=.74;lastClockKey="";camAnim=null;raycaster=new N0;pointerNdc=new ne;dragPlane=new In(new R(0,1,0),-.45);annotationDrag=null;pointerDownInfo=null;dragging=null;hoveredSquare=null;checkSquare=null;selectedSquare=null;legalTargetSquares=new Set;quietDotGeo=new Dr(.14,28);captureRingGeo=new Xi(.35,.43,36);quietDotMat=new Tt({color:16045453,transparent:!0,opacity:.72,depthWrite:!1});captureRingMat=new Tt({color:15891794,transparent:!0,opacity:.88,depthWrite:!1});threatRingGeo=new Xi(.36,.46,32);threatTileGeo=new rn(.88,.88);threatRingMat=new Tt({color:15227482,transparent:!0,opacity:.78,depthWrite:!1});threatTileMat=new Tt({color:15772234,transparent:!0,opacity:.28,depthWrite:!1});coordPlaneGeo=null;resizeObserver;constructor(e,t){this.container=e,this.callbacks=t,this.themeBundle=Ur("walnut"),this.renderer=new jg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Oc,this.renderer.toneMapping=zc,this.renderer.toneMappingExposure=.98,this.renderer.outputColorSpace=Ut,e.appendChild(this.renderer.domElement),this.scene=new gh,this.scene.background=new Fe(this.themeBundle.backgroundHex),this.scene.fog=new Rr(this.themeBundle.fogHex,.036),this.pmrem=new Ia(this.renderer),this.pmrem.compileEquirectangularShader(),this.envRT=this.pmrem.fromScene(new Z0,.04),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.3;const n=(e.clientWidth||window.innerWidth)/Math.max(1,e.clientHeight||window.innerHeight);this.camera=new on(40,n,.1,80),this.camera.position.copy(zo.classic.pos),this.controls=new B0(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.maxPolarAngle=Math.PI*.465,this.controls.minPolarAngle=.08,this.controls.minDistance=5.5,this.controls.maxDistance=18.5,this.controls.enablePan=!1,this.controls.mouseButtons={LEFT:On.ROTATE,MIDDLE:On.DOLLY,RIGHT:On.ROTATE},this.controls.target.copy(zo.classic.target),this.controls.update(),this.controls.addEventListener("start",()=>{this.camAnim=null}),this.keyLight=new Do(this.themeBundle.keyLightColor,this.themeBundle.keyLightIntensity*1.14),this.keyLight.position.set(-14,5.8,2.2),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(2048,2048),this.keyLight.shadow.camera.left=-10.5,this.keyLight.shadow.camera.right=10.5,this.keyLight.shadow.camera.top=9.5,this.keyLight.shadow.camera.bottom=-9.5,this.keyLight.shadow.camera.near=2,this.keyLight.shadow.camera.far=34,this.keyLight.shadow.bias=-5e-4,this.keyLight.shadow.normalBias=.02,this.keyLight.shadow.radius=3,this.scene.add(this.keyLight),this.fillLight=new Do(this.themeBundle.fillLightColor,.55),this.fillLight.position.set(11,5.5,-2.5),this.scene.add(this.fillLight),this.rimLight=new Do(this.themeBundle.rimLightColor,this.themeBundle.rimLightIntensity*.85),this.rimLight.position.set(-9.5,4.5,-9.5),this.scene.add(this.rimLight),this.hemiLight=new L0(16766110,2364684,.3),this.scene.add(this.hemiLight),this.candleLight=new wh(16753738,0,22,1.4),this.candleLight.position.set(-5.2,2.8,3.6),this.scene.add(this.candleLight),this.buildDustMotes(),this.shadowsGroup.visible=!1,this.contactShadowTex=j0(),this.contactShadowGeo=new rn(.92,.92),this.contactShadowGeo.rotateX(-Math.PI/2),this.buildTableAndBoard(),this.buildCoordinates(),this.buildChessClock(),this.applyLightingTuning(),this.hoverFrame=this.createHoverFrame(),this.selectTile=this.createTileOverlay(this.themeBundle.highlightAccent,.28,.004),this.selectRing=this.createCornerRing(this.themeBundle.highlightAccent),this.lastMoveFromTile=this.createTileOverlay(this.themeBundle.lastMoveAccent,.18,.0025),this.lastMoveToTile=this.createTileOverlay(this.themeBundle.lastMoveAccent,.25,.0025),this.premoveFromTile=this.createTileOverlay(10186239,.34,.0045),this.premoveToTile=this.createTileOverlay(10186239,.38,.0045);const i=_c("rgba(230, 52, 52, 0.92)","rgba(180, 20, 20, 0.42)"),r=new rn(1.18,1.18);r.rotateX(-Math.PI/2);const o=new Tt({map:i,transparent:!0,opacity:.9,depthWrite:!1});this.checkGlowMesh=new Ce(r,o),this.checkGlowMesh.position.y=.005,this.checkGlowMesh.visible=!1,this.overlayGroup.add(this.hillGroup,this.lastMoveFromTile,this.lastMoveToTile,this.premoveFromTile,this.premoveToTile,this.threatGroup,this.flashGroup,this.checkGlowMesh,this.selectTile,this.selectRing,this.hoverFrame,this.legalMarkersGroup,this.userMarkGroup,this.pulseGroup,this.hintArrowGroup),this.buildHillOverlay(),this.scene.add(this.boardGroup,this.coordGroup,this.shadowsGroup,this.overlayGroup,this.piecesGroup,this.capturedGroup);const a=this.renderer.domElement;a.addEventListener("pointerdown",this.handlePointerDown,{capture:!0}),window.addEventListener("pointermove",this.handlePointerMove),window.addEventListener("pointerup",this.handlePointerUp),window.addEventListener("pointercancel",this.handlePointerUp),window.addEventListener("blur",this.handleWindowBlur),a.addEventListener("contextmenu",this.handleContextMenu),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.lastTime=performance.now(),this.animate(this.lastTime)}buildTableAndBoard(){const e=new Dr(48,72);e.rotateX(-Math.PI/2),this.tableMesh=new Ce(e,this.themeBundle.tableMat),this.tableMesh.position.y=-.34,this.tableMesh.receiveShadow=!0,this.scene.add(this.tableMesh);const t=new Ft(8.16,.24,8.16),n=new Ce(t,this.themeBundle.frameMat);n.position.y=-.22,n.receiveShadow=!0,n.castShadow=!0,this.boardGroup.add(n),this.frameMeshes.push(n);const i=new Ft(.996,.14,.996);for(let m=0;m<8;m++)for(let p=0;p<8;p++){const M=(p+m)%2===1,x=i.clone(),_=x.attributes.uv,L=p*13+m*37+7,T=L*.37%1*.6,C=L*.73%1*.6;for(let P=0;P<_.count;P++)_.setXY(P,_.getX(P)*.42+T,_.getY(P)*.42+C);_.needsUpdate=!0;const I=M?this.themeBundle.lightSquareMat:this.themeBundle.darkSquareMat,E=new Ce(x,I),S=bc(p,m);E.position.set(p-3.5,-.07,3.5-m),E.receiveShadow=!0,E.castShadow=!1,E.userData={square:S},this.boardGroup.add(E),this.squarePickMeshes.push(E),M?this.lightSquareMeshes.push(E):this.darkSquareMeshes.push(E)}i.dispose();const r=.04,o=.012,a=8.08,l=[[0,-4.02,a,r],[0,4.02,a,r],[-4.02,0,r,a],[4.02,0,r,a]];for(const[m,p,M,x]of l){const _=new Ft(M,o,x),L=new Ce(_,this.themeBundle.inlayMat);L.position.set(m,.001,p),L.receiveShadow=!0,this.boardGroup.add(L),this.inlayMeshes.push(L)}const c=.56,h=4.58,u=4.04+c/2,d=[[0,u,h*2,c],[0,-u,h*2,c],[-u,0,c,8.08],[u,0,c,8.08]];for(const[m,p,M,x]of d){const _=new Ft(M,.24,x),L=new Ce(_,this.themeBundle.frameMat);L.position.set(m,-.125,p),L.castShadow=!0,L.receiveShadow=!0,this.boardGroup.add(L),this.frameMeshes.push(L)}const f=new Ft(9.42,.11,9.42),g=new Ce(f,this.themeBundle.frameMat);g.position.y=-.285,g.castShadow=!0,g.receiveShadow=!0,this.boardGroup.add(g),this.frameMeshes.push(g);const v=[[0,-4.54,9.08,.03],[0,4.54,9.08,.03],[-4.54,0,.03,9.08],[4.54,0,.03,9.08]];for(const[m,p,M,x]of v){const _=new Ft(M,.01,x),L=new Ce(_,this.themeBundle.inlayMat);L.position.set(m,-.004,p),L.receiveShadow=!0,this.boardGroup.add(L),this.inlayMeshes.push(L)}this.buildCapturedTray(-5.55),this.buildCapturedTray(5.55)}buildCapturedTray(e){const t=new St;t.position.set(e,0,0);const n=1.62,i=7.4,r=.12,o=new Ft(n,r,i),a=new Ce(o,this.themeBundle.frameMat);a.position.y=-.34+r/2,a.castShadow=!0,a.receiveShadow=!0,t.add(a),this.frameMeshes.push(a);const l=new rn(n-.18,i-.18);l.rotateX(-Math.PI/2);const c=new Ce(l,this.themeBundle.trayFeltMat);c.position.y=wc+.002,c.receiveShadow=!0,t.add(c),this.trayFeltMeshes.push(c);const h=.14,u=.11,d=[[0,i/2-u/2,n,u],[0,-i/2+u/2,n,u],[-n/2+u/2,0,u,i-u*2],[n/2-u/2,0,u,i-u*2]];for(const[g,v,m,p]of d){const M=new Ft(m,h,p),x=new Ce(M,this.themeBundle.frameMat);x.position.set(g,-.22+h/2,v),x.castShadow=!0,x.receiveShadow=!0,t.add(x),this.frameMeshes.push(x)}const f=new Ft(n-.08,.012,.025);for(const g of[i/2-.06,-i/2+.06]){const v=new Ce(f,this.themeBundle.inlayMat);v.position.set(0,-.075,g),t.add(v),this.inlayMeshes.push(v)}this.boardGroup.add(t)}buildChessClock(){const e=new St;e.position.set(-3.35,-.34,-5.22),e.rotation.y=.14;const t=new Ft(2.04,.7,.62),n=new Ce(t,this.themeBundle.frameMat);n.position.y=.35,n.castShadow=!0,n.receiveShadow=!0,e.add(n),this.frameMeshes.push(n);const i=new Ft(1.88,.56,.04),r=new Ce(i,this.themeBundle.inlayMat);r.position.set(0,.36,.305),e.add(r),this.inlayMeshes.push(r),this.clockCanvas=document.createElement("canvas"),this.clockCanvas.width=512,this.clockCanvas.height=192,this.clockCtx=this.clockCanvas.getContext("2d"),this.clockTex=new Os(this.clockCanvas),this.clockTex.colorSpace=Ut,this.clockTex.anisotropy=8;const o=new rn(1.78,.48),a=new Tt({map:this.clockTex}),l=new Ce(o,a);l.position.set(0,.36,.328),e.add(l);const c=new Fs(.18,.2,.12,24);this.leftPlunger=new Ce(c,this.themeBundle.inlayMat),this.leftPlunger.position.set(-.52,.74,0),this.leftPlunger.castShadow=!0,e.add(this.leftPlunger),this.inlayMeshes.push(this.leftPlunger),this.rightPlunger=new Ce(c,this.themeBundle.inlayMat),this.rightPlunger.position.set(.52,.74,0),this.rightPlunger.castShadow=!0,e.add(this.rightPlunger),this.inlayMeshes.push(this.rightPlunger),this.scene.add(e),this.setClockState("10:00","10:00","w")}setClockState(e,t,n){if(!this.clockCtx)return;const i=`${e}|${t}|${n??"none"}`;if(i===this.lastClockKey)return;this.lastClockKey=i,this.leftPlungerTargetY=n==="w"?.7:.755,this.rightPlungerTargetY=n==="b"?.7:.755;const r=this.clockCtx;r.fillStyle="#14110e",r.fillRect(0,0,512,192);const o=(a,l,c,h)=>{r.fillStyle=h?"#261f16":"#181410",r.fillRect(a,12,236,168),r.strokeStyle=h?"#f0c869":"#3d3326",r.lineWidth=h?4:2,r.strokeRect(a,12,236,168),r.font="600 22px Inter, system-ui, sans-serif",r.fillStyle=h?"#f0c869":"#7b6e5b",r.textAlign="center",r.fillText(l,a+118,52),h&&(r.beginPath(),r.arc(a+206,44,8,0,Math.PI*2),r.fillStyle="#f5ca64",r.fill()),r.font='600 62px "JetBrains Mono", monospace',r.fillStyle=h?"#ffe4a3":"#9c8e78",r.fillText(c,a+118,134)};o(14,"WHITE",e,n==="w"),o(262,"BLACK",t,n==="b"),this.clockTex.needsUpdate=!0}applyLightingTuning(){const e=this.lightAngleDeg*Math.PI/180,t=14.2;this.keyLight.position.set(-Math.cos(e)*t,5.8,Math.sin(e)*t+.6),this.fillLight.position.set(Math.cos(e)*11.2,5.5,-Math.sin(e)*11.2),this.rimLight.position.set(-Math.cos(e+1.1)*13,4.5,Math.sin(e+1.1)*13);const n=this.atmosphereMood==="morning"?-.35:this.atmosphereMood==="candlelight"?.25:0,i=Math.max(0,Math.min(1,this.lightWarmth+n)),r=new Fe(16776178),o=new Fe(16764040),a=new Fe(16754253),l=i<=.75?r.clone().lerp(o,i/.75):o.clone().lerp(a,(i-.75)/.25);this.keyLight.color.copy(l);const c=this.atmosphereMood==="morning"?1.28:this.atmosphereMood==="candlelight"?.66:1.18;this.keyLight.intensity=this.themeBundle.keyLightIntensity*c;const h=this.atmosphereMood==="morning"?.8:this.atmosphereMood==="candlelight"?.3:.56;this.fillLight.intensity=h;const u=this.atmosphereMood==="morning"?1.18:this.atmosphereMood==="candlelight"?.92:1.12;this.rimLight.intensity=this.themeBundle.rimLightIntensity*u;const d=new Fe(16775405).lerp(new Fe(16760952),i);if(this.hemiLight.color.copy(d),this.hemiLight.intensity=this.atmosphereMood==="morning"?.38:this.atmosphereMood==="candlelight"?.2:.25,this.dustPoints){const f=this.dustPoints.material;this.atmosphereMood==="candlelight"?(f.opacity=.62,f.color.setHex(16765580)):this.atmosphereMood==="golden"?(f.opacity=.32,f.color.setHex(16770744)):(f.opacity=.14,f.color.setHex(16777215))}this.renderer.toneMappingExposure=this.atmosphereMood==="morning"?1.06:this.atmosphereMood==="candlelight"?.92:.98}buildDustMotes(){const t=new Float32Array(420),n=new Float32Array(140);for(let a=0;a<140;a++)t[a*3]=(Math.random()-.5)*14,t[a*3+1]=.3+Math.random()*5.6,t[a*3+2]=(Math.random()-.5)*14,n[a]=Math.random()*Math.PI*2;this.dustPositions=t,this.dustPhases=n;const i=new Bt;i.setAttribute("position",new cn(t,3));const r=_c("rgba(255, 240, 200, 0.95)","rgba(255, 205, 130, 0)"),o=new vh({map:r,size:.11,transparent:!0,opacity:.32,depthWrite:!1,blending:Ar,color:16770744});this.dustPoints=new Jg(i,o),this.scene.add(this.dustPoints)}buildHillOverlay(){const e=["d4","e4","d5","e5"];for(const t of e){const n=vt(t),i=new rn(.95,.95);i.rotateX(-Math.PI/2);const r=new Tt({color:16041299,transparent:!0,opacity:.22,depthWrite:!1}),o=new Ce(i,r);o.position.set(n.x,.0028,n.z),this.hillGroup.add(o);const a=this.createCornerRing(16240488);a.position.set(n.x,.0052,n.z),a.visible=!0,a.material.opacity=.72,this.hillGroup.add(a)}this.hillGroup.visible=!1}setAtmosphereMood(e){this.atmosphereMood=e,this.applyLightingTuning()}setHillHighlight(e){this.hillGroup.visible=e}setThreatSquares(e,t){this.threatGroup.clear();for(const n of e){const i=vt(n),r=new Ce(this.threatRingGeo,this.threatRingMat);r.rotation.x=-Math.PI/2,r.position.set(i.x,.0062,i.z),this.threatGroup.add(r)}for(const n of t){const i=vt(n),r=new Ce(this.threatTileGeo,this.threatTileMat);r.rotation.x=-Math.PI/2,r.position.set(i.x,.0056,i.z),this.threatGroup.add(r)}}flashSquare(e,t){const n=vt(e),i=new rn(.98,.98);i.rotateX(-Math.PI/2);const r=new Tt({color:t?5428356:15489883,transparent:!0,opacity:.8,depthWrite:!1}),o=new Ce(i,r);o.position.set(n.x,.011,n.z),this.flashGroup.add(o),this.activeFlashes.push({mesh:o,elapsed:0,duration:.55,baseOpacity:.8})}triggerCinematicPulse(e,t=16107874){const n=vt(e),i=new Xi(.24,.42,40);i.rotateX(-Math.PI/2);const r=new Tt({color:t,transparent:!0,opacity:.92,depthWrite:!1,blending:Ar}),o=new Ce(i,r);o.position.set(n.x,.018,n.z),this.pulseGroup.add(o),this.activePulses.push({mesh:o,elapsed:0,duration:.95})}captureSnapshotDataUrl(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")}setLightingTuning(e,t){this.lightAngleDeg=e,this.lightWarmth=Math.max(0,Math.min(1,t)),this.applyLightingTuning()}buildCoordinates(){for(const n of this.coordMaterials)n.map?.dispose(),n.dispose();this.coordMaterials=[],this.coordPlaneGeo&&this.coordPlaneGeo.dispose(),this.coordGroup.clear();const e=new rn(.36,.36);e.rotateX(-Math.PI/2),this.coordPlaneGeo=e;const t=(n,i,r,o=0)=>{const a=J0(n,this.themeBundle.coordColor),l=new Tt({map:a,transparent:!0,opacity:.9,depthWrite:!1});this.coordMaterials.push(l);const c=new Ce(e,l);c.position.set(i,.001,r),c.rotation.y=o,this.coordGroup.add(c)};for(let n=0;n<8;n++){const i=Ah[n].toUpperCase(),r=String(n+1);t(i,n-3.5,4.3,0),t(i,n-3.5,-4.3,Math.PI),t(r,-4.3,3.5-n,0),t(r,4.3,3.5-n,Math.PI)}}createTileOverlay(e,t,n){const i=new rn(.96,.96);i.rotateX(-Math.PI/2);const r=new Tt({color:e,transparent:!0,opacity:t,depthWrite:!1}),o=new Ce(i,r);return o.position.y=n,o.visible=!1,o}createHoverFrame(){const n=new zn;n.moveTo(-.49,-.49),n.lineTo(.49,-.49),n.lineTo(.49,.49),n.lineTo(-.49,.49),n.closePath();const i=new Cs;i.moveTo(-.44,-.44),i.lineTo(-.44,.44),i.lineTo(.44,.44),i.lineTo(.44,-.44),i.closePath(),n.holes.push(i);const r=new Ps(n);r.rotateX(-Math.PI/2);const o=new Tt({color:16770208,transparent:!0,opacity:.65,depthWrite:!1}),a=new Ce(r,o);return a.position.y=.006,a.visible=!1,a}createCornerRing(e){const i=new zn;i.moveTo(-.49,-.49),i.lineTo(.49,-.49),i.lineTo(.49,.49),i.lineTo(-.49,.49),i.closePath();const r=new Cs;r.moveTo(-.425,-.425),r.lineTo(-.425,.425),r.lineTo(.425,.425),r.lineTo(.425,-.425),r.closePath(),i.holes.push(r);const o=new Ps(i);o.rotateX(-Math.PI/2);const a=new Tt({color:e,transparent:!0,opacity:.92,depthWrite:!1}),l=new Ce(o,a);return l.position.y=.0065,l.visible=!1,l}getTraySlotPosition(e,t){const n=e==="w"?-5.55:5.55,i=t%16,r=Math.floor(t/16),o=i%2,a=Math.floor(i/2),l=(o===0?-.34:.34)+r*.12,c=-2.85+a*.81+r*.14;return new R(n+l,wc,c)}makeContactShadow(e){const t=new Tt({map:this.contactShadowTex,transparent:!0,opacity:.72,depthWrite:!1}),n=new Ce(this.contactShadowGeo,t);return n.position.set(e.x,.003,e.z),this.shadowsGroup.add(n),n}finishAllAnimations(){for(const e of this.animations)e.group.position.copy(e.endPos),e.group.scale.setScalar(e.endScale),e.group.rotation.x=0,e.group.rotation.z=0,e.shadow&&(e.shadow.position.set(e.endPos.x,.003,e.endPos.z),e.shadow.scale.setScalar(1),e.shadow.material.opacity=.72),e.onDone&&e.onDone();this.animations=[]}rebuildCapturedTrays(e,t){this.capturedGroup.clear(),this.capturedMeshesWhite=[],this.capturedMeshesBlack=[];const n=(i,r,o)=>{const a=r==="w"?this.themeBundle.whitePieceMat:this.themeBundle.blackPieceMat,l=r==="w"?this.themeBundle.whiteAccentMat:this.themeBundle.blackAccentMat;i.forEach((c,h)=>{const u=Fo(c,r,a,this.themeBundle.pieceFeltMat,l,this.themeBundle.bishopCapMat),d=this.getTraySlotPosition(r,h),f=((h*37+13)%100/100-.5)*.06,g=((h*53+29)%100/100-.5)*.06;u.position.set(d.x+f,d.y,d.z+g),u.rotation.y+=((h*73+(r==="w"?11:37))%100/100-.5)*.42,u.scale.setScalar(Tc),this.capturedGroup.add(u),o.push(u)})};n(e,"w",this.capturedMeshesWhite),n(t,"b",this.capturedMeshesBlack)}clearActivePieces(){for(const e of this.pieceMap.values())this.piecesGroup.remove(e.group),this.shadowsGroup.remove(e.shadow),e.shadow.material.dispose();this.pieceMap.clear()}syncPosition(e,t,n,i){(this.dragging||this.pointerDownInfo||this.annotationDrag)&&(this.dragging=null,this.pointerDownInfo=null,this.annotationDrag=null,this.controls.enabled=!0);const r=i?.animateMove;if(r&&this.pieceMap.has(r.from)){this.finishAllAnimations();const o=this.pieceMap.get(r.from);this.pieceMap.delete(r.from);const a=r.capturedSquare??r.to;if(r.captured&&this.pieceMap.has(a)){const M=this.pieceMap.get(a);this.pieceMap.delete(a),this.shadowsGroup.remove(M.shadow),M.shadow.material.dispose();const x=M.color==="w"?t:n,_=Math.max(0,x.length-1),L=this.getTraySlotPosition(M.color,_);this.piecesGroup.remove(M.group),this.capturedGroup.add(M.group),(M.color==="w"?this.capturedMeshesWhite:this.capturedMeshesBlack).push(M.group);const C=M.group.position.clone(),I=new ne(L.x-C.x,L.z-C.z);I.lengthSq()>1e-4&&I.normalize(),this.animations.push({group:M.group,shadow:null,startPos:C,endPos:L,startScale:1,endScale:Tc,arcHeight:1.55,duration:.48,elapsed:0,tiltDir:I})}else(this.capturedMeshesWhite.length!==t.length||this.capturedMeshesBlack.length!==n.length)&&this.rebuildCapturedTrays(t,n);let l=o.group,c=o.type;if(r.promotion){const M=r.color==="w"?this.themeBundle.whitePieceMat:this.themeBundle.blackPieceMat,x=r.color==="w"?this.themeBundle.whiteAccentMat:this.themeBundle.blackAccentMat,_=Fo(r.promotion,r.color,M,this.themeBundle.pieceFeltMat,x,this.themeBundle.bishopCapMat);_.position.copy(o.group.position),this.piecesGroup.remove(o.group),this.piecesGroup.add(_),l=_,c=r.promotion}const h=l.position.clone(),u=vt(r.to),d=new ne(u.x-h.x,u.z-h.z),f=d.length();f>1e-4&&d.divideScalar(f);const g=r.piece==="n",v=g?1.45:Math.min(.88,.24+f*.09),m=g?.42:Math.min(.4,.28+f*.025),p={group:l,shadow:o.shadow,color:o.color,type:c,square:r.to};if(this.pieceMap.set(r.to,p),this.animations.push({group:l,shadow:o.shadow,startPos:h,endPos:u,startScale:1,endScale:1,arcHeight:v,duration:m,elapsed:0,tiltDir:d}),r.isCastle){const M=r.color==="w"?"1":"8",x=(r.isCastle==="k"?"h":"a")+M,_=(r.isCastle==="k"?"f":"d")+M,L=this.pieceMap.get(x);if(L){this.pieceMap.delete(x),L.square=_,this.pieceMap.set(_,L);const T=L.group.position.clone(),C=vt(_),I=new ne(C.x-T.x,C.z-T.z).normalize();this.animations.push({group:L.group,shadow:L.shadow,startPos:T,endPos:C,startScale:1,endScale:1,arcHeight:.72,duration:.4,elapsed:0,tiltDir:I})}}r.captured;return}this.finishAllAnimations(),this.clearActivePieces();for(let o=0;o<8;o++)for(let a=0;a<8;a++){const l=e[o][a];if(!l)continue;const c=7-o,h=bc(a,c),u=vt(h),d=l.color==="w"?this.themeBundle.whitePieceMat:this.themeBundle.blackPieceMat,f=l.color==="w"?this.themeBundle.whiteAccentMat:this.themeBundle.blackAccentMat,g=Fo(l.type,l.color,d,this.themeBundle.pieceFeltMat,f,this.themeBundle.bishopCapMat);g.position.copy(u),this.piecesGroup.add(g);const v=this.makeContactShadow(u);this.pieceMap.set(h,{group:g,shadow:v,color:l.color,type:l.type,square:h})}this.rebuildCapturedTrays(t,n)}setTheme(e){const t=Ur(e);this.themeBundle=t,this.scene.background=new Fe(t.backgroundHex),this.scene.fog=new Rr(t.fogHex,.036),this.keyLight.color.setHex(t.keyLightColor),this.keyLight.intensity=t.keyLightIntensity*1.14,this.fillLight.color.setHex(t.fillLightColor),this.rimLight.color.setHex(t.rimLightColor),this.rimLight.intensity=t.rimLightIntensity*.85,this.applyLightingTuning(),this.tableMesh.material=t.tableMat,this.lightSquareMeshes.forEach(r=>r.material=t.lightSquareMat),this.darkSquareMeshes.forEach(r=>r.material=t.darkSquareMat),this.frameMeshes.forEach(r=>r.material=t.frameMat),this.inlayMeshes.forEach(r=>r.material=t.inlayMat),this.trayFeltMeshes.forEach(r=>r.material=t.trayFeltMat),this.selectTile.material.color.setHex(t.highlightAccent),this.selectRing.material.color.setHex(t.highlightAccent),this.lastMoveFromTile.material.color.setHex(t.lastMoveAccent),this.lastMoveToTile.material.color.setHex(t.lastMoveAccent);const n=(r,o)=>{const a=o==="w"?t.whitePieceMat:t.blackPieceMat,l=o==="w"?t.whiteAccentMat:t.blackAccentMat;r.traverse(c=>{c instanceof Ce&&(c.name==="felt"?c.material=t.pieceFeltMat:c.name==="accent"?c.material=l:c.name==="bishopCap"?c.material=t.bishopCapMat:c.material=a)})};for(const r of this.pieceMap.values())n(r.group,r.color);this.capturedMeshesWhite.forEach(r=>n(r,"w")),this.capturedMeshesBlack.forEach(r=>n(r,"b"));const i=this.coordGroup.visible;this.buildCoordinates(),this.coordGroup.visible=i}setCameraPreset(e,t=!1){this.currentPreset=e;const n=zo[e],i=n.pos.clone(),r=n.target.clone();if(this.isFlipped&&(i.x=-i.x,i.z=-i.z,r.x=-r.x,r.z=-r.z),t){this.camAnim=null,this.camera.position.copy(i),this.controls.target.copy(r),this.controls.update();return}this.camAnim={startPos:this.camera.position.clone(),endPos:i,startTarget:this.controls.target.clone(),endTarget:r,elapsed:0,duration:.65}}setFlipped(e,t=!1){if(this.isFlipped===e)return;this.isFlipped=e;const n=this.camAnim?this.camAnim.endPos:this.camera.position,i=this.camAnim?this.camAnim.endTarget:this.controls.target,r=n.clone();r.x=-r.x,r.z=-r.z;const o=i.clone();if(o.x=-o.x,o.z=-o.z,t){this.camAnim=null,this.camera.position.copy(r),this.controls.target.copy(o),this.controls.update();return}this.camAnim={startPos:this.camera.position.clone(),endPos:r,startTarget:this.controls.target.clone(),endTarget:o,elapsed:0,duration:.72}}setCoordinatesVisible(e){this.coordGroup.visible=e}setSelection(e,t){if(this.selectedSquare=e,this.legalTargetSquares.clear(),this.legalMarkersGroup.clear(),!e){this.selectTile.visible=!1,this.selectRing.visible=!1;return}for(const i of t)this.legalTargetSquares.add(i.to);const n=vt(e);this.selectTile.position.set(n.x,.004,n.z),this.selectRing.position.set(n.x,.0065,n.z),this.selectTile.visible=!0,this.selectRing.visible=!0;for(const i of t){const r=vt(i.to);if(i.isCapture){const o=new Ce(this.captureRingGeo,this.captureRingMat);o.rotation.x=-Math.PI/2,o.position.set(r.x,.007,r.z),this.legalMarkersGroup.add(o)}else{const o=new Ce(this.quietDotGeo,this.quietDotMat);o.rotation.x=-Math.PI/2,o.position.set(r.x,.007,r.z),this.legalMarkersGroup.add(o)}}}setLastMove(e,t){if(!e||!t){this.lastMoveFromTile.visible=!1,this.lastMoveToTile.visible=!1;return}const n=vt(e),i=vt(t);this.lastMoveFromTile.position.set(n.x,.0025,n.z),this.lastMoveToTile.position.set(i.x,.0025,i.z),this.lastMoveFromTile.visible=!0,this.lastMoveToTile.visible=!0}applyCameraViewOffset(){const e=this.container.clientWidth||window.innerWidth,t=Math.max(1,this.container.clientHeight||window.innerHeight);e<=720||this.currentRightInsetPx<.5?this.camera.clearViewOffset():this.camera.setViewOffset(e,t,this.currentRightInsetPx*.5,0,e,t),this.camera.updateProjectionMatrix()}setRightInsetPx(e,t=!1){this.targetRightInsetPx=Math.max(0,e),t&&(this.currentRightInsetPx=this.targetRightInsetPx,this.applyCameraViewOffset())}setPremove(e,t){if(!e||!t){this.premoveFromTile.visible=!1,this.premoveToTile.visible=!1;return}const n=vt(e),i=vt(t);this.premoveFromTile.position.set(n.x,.0045,n.z),this.premoveToTile.position.set(i.x,.0045,i.z),this.premoveFromTile.visible=!0,this.premoveToTile.visible=!0}toggleSquareMark(e,t=5424253){const n=this.markedSquares.get(e);if(n&&(this.userMarkGroup.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.markedSquares.delete(e),n.color===t))return;const i=vt(e),r=.48,o=.36,a=new zn;a.moveTo(-r,-r),a.lineTo(r,-r),a.lineTo(r,r),a.lineTo(-r,r),a.closePath();const l=new Cs;l.moveTo(-o,-o),l.lineTo(-o,o),l.lineTo(o,o),l.lineTo(o,-o),l.closePath(),a.holes.push(l);const c=new Ps(a);c.rotateX(-Math.PI/2);const h=new Tt({color:t,transparent:!0,opacity:.78,depthWrite:!1}),u=new Ce(c,h);u.position.set(i.x,.0085,i.z),this.userMarkGroup.add(u),this.markedSquares.set(e,{color:t,mesh:u})}toggleUserArrow(e,t,n=5424253){const i=this.userArrows.findIndex(p=>p.from===e&&p.to===t);if(i!==-1){const p=this.userArrows[i];if(this.userMarkGroup.remove(p.group),p.group.traverse(M=>{M instanceof Ce&&(M.geometry.dispose(),M.material.dispose())}),this.userArrows.splice(i,1),p.color===n)return}const r=vt(e),o=vt(t),a=r.clone().lerp(o,.5),l=r.distanceTo(o);a.y=Math.min(.95,.28+l*.08);const c=r.clone().setY(.16),h=o.clone().setY(.2),u=new St,d=new Lr(c,a,h),f=new Tt({color:n,transparent:!0,opacity:.82,depthWrite:!1}),g=new Ce(new Nr(d,24,.055,10,!1),f);u.add(g);const v=d.getTangent(.95).normalize(),m=new Ce(new ss(.15,.3,14),f.clone());m.position.copy(h),m.quaternion.setFromUnitVectors(new R(0,1,0),v),u.add(m),this.userMarkGroup.add(u),this.userArrows.push({from:e,to:t,color:n,group:u})}clearUserAnnotations(){if(!(this.markedSquares.size===0&&this.userArrows.length===0)){for(const e of this.markedSquares.values())this.userMarkGroup.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.markedSquares.clear();for(const e of this.userArrows)this.userMarkGroup.remove(e.group),e.group.traverse(t=>{t instanceof Ce&&(t.geometry.dispose(),t.material.dispose())});this.userArrows=[]}}setCheckSquare(e){if(this.checkSquare=e,!e){this.checkGlowMesh.visible=!1;return}const t=vt(e);this.checkGlowMesh.position.set(t.x,.005,t.z),this.checkGlowMesh.visible=!0}setHintMove(e,t){if(this.hintArrowGroup.traverse(M=>{M instanceof Ce&&(M.geometry.dispose(),Array.isArray(M.material)?M.material.forEach(x=>x.dispose()):M.material.dispose())}),this.hintArrowGroup.clear(),this.hintVisible=!!(e&&t),!e||!t)return;const n=vt(e),i=vt(t),r=n.clone().lerp(i,.5),o=n.distanceTo(i);r.y=Math.min(1.5,.65+o*.14);const a=n.clone().setY(.28),l=i.clone().setY(.32),c=new Lr(a,r,l),h=new Nr(c,28,.068,12,!1),u=new xt({color:16173406,emissive:14261030,emissiveIntensity:.65,roughness:.25,metalness:.6,transparent:!0,opacity:.88}),d=new Ce(h,u);this.hintArrowGroup.add(d);const f=c.getTangent(.95).normalize(),g=new ss(.175,.36,16),v=new Ce(g,u);v.position.copy(l),v.quaternion.setFromUnitVectors(new R(0,1,0),f),this.hintArrowGroup.add(v);const m=new Xi(.32,.42,32);m.rotateX(-Math.PI/2);const p=new Ce(m,new Tt({color:16173406,transparent:!0,opacity:.82,depthWrite:!1}));p.position.set(n.x,.012,n.z),this.hintArrowGroup.add(p)}getBoardSquareUnderPointer(e,t){const n=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(e-n.left)/n.width*2-1,this.pointerNdc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const i=this.raycaster.intersectObjects(this.squarePickMeshes,!1);if(i.length>0){const r=i[0].object.userData?.square;if(typeof r=="string")return r}return null}getPieceOrSquareUnderPointer(e,t){const n=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(e-n.left)/n.width*2-1,this.pointerNdc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const i=this.raycaster.intersectObjects(this.squarePickMeshes,!1),r=i.length>0&&typeof i[0].object.userData?.square=="string"?i[0].object.userData.square:null;if(this.selectedSquare&&r&&this.legalTargetSquares.has(r))return r;const o=this.raycaster.intersectObjects(this.piecesGroup.children,!0);if(o.length>0){let a=o[0].object;for(;a&&a.parent!==this.piecesGroup;)a=a.parent;if(a){for(const[l,c]of this.pieceMap.entries())if(c.group===a)return l}}return r}updateHoverVisual(e){const t=e!==this.hoveredSquare;if(this.hoveredSquare=e,t&&this.callbacks.onSquareHover?.(e),!e){this.hoverFrame.visible=!1,this.renderer.domElement.style.cursor="grab";return}const n=vt(e);this.hoverFrame.position.set(n.x,.006,n.z),this.hoverFrame.visible=!0,this.dragging?this.renderer.domElement.style.cursor="grabbing":this.callbacks.canInteractWithSquare(e)||this.selectedSquare?this.renderer.domElement.style.cursor="pointer":this.renderer.domElement.style.cursor="grab"}handleContextMenu=e=>{e.preventDefault()};handleWindowBlur=()=>{if(this.pointerDownInfo=null,this.annotationDrag=null,this.dragging){const e=this.dragging;this.dragging=null;const t=vt(e.square),n=e.entry.group.position.clone();this.animations.push({group:e.entry.group,shadow:e.entry.shadow,startPos:n,endPos:t,startScale:1,endScale:1,arcHeight:.25,duration:.22,elapsed:0,tiltDir:new ne(0,0)})}this.controls.enabled=!0,this.renderer.domElement.style.cursor="grab"};handlePointerDown=e=>{if(document.activeElement instanceof HTMLElement&&document.activeElement!==this.renderer.domElement&&document.activeElement!==document.body&&document.activeElement.blur(),e.button===2&&e.shiftKey){const i=this.getBoardSquareUnderPointer(e.clientX,e.clientY);if(i){e.stopImmediatePropagation(),this.controls.enabled=!1;const r=e.ctrlKey||e.metaKey?15227482:e.altKey?5679349:5424253;this.annotationDrag={from:i,color:r}}return}if(e.button===2&&!e.shiftKey){this.callbacks.onRightClick?.();return}if(e.button!==0)return;this.clearUserAnnotations();const t=this.getPieceOrSquareUnderPointer(e.clientX,e.clientY);if(!t)return;e.stopImmediatePropagation(),this.controls.enabled=!1;const n=this.callbacks.canInteractWithSquare(t)&&this.pieceMap.has(t);this.pointerDownInfo={square:t,startX:e.clientX,startY:e.clientY,pointerId:e.pointerId,canDrag:n}};handlePointerMove=e=>{const t=this.dragging?this.getBoardSquareUnderPointer(e.clientX,e.clientY):this.getPieceOrSquareUnderPointer(e.clientX,e.clientY);if(this.updateHoverVisual(t),!this.pointerDownInfo)return;const n=e.clientX-this.pointerDownInfo.startX,i=e.clientY-this.pointerDownInfo.startY,r=n*n+i*i;if(!this.dragging&&this.pointerDownInfo.canDrag&&r>20){const o=this.pieceMap.get(this.pointerDownInfo.square);if(o&&this.callbacks.onPickup(this.pointerDownInfo.square)){this.finishAllAnimations(),this.controls.enabled=!1,this.camAnim=null;const a=o.group.position.clone();this.dragging={square:this.pointerDownInfo.square,entry:o,targetPos:new R(a.x,.62,a.z),currentPos:a.clone(),prevX:a.x,prevZ:a.z,velX:0,velZ:0},this.renderer.domElement.style.cursor="grabbing"}else this.pointerDownInfo.canDrag=!1}if(this.dragging){const o=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(e.clientX-o.left)/o.width*2-1,this.pointerNdc.y=-((e.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const a=new R;if(this.raycaster.ray.intersectPlane(this.dragPlane,a)){const l=Math.max(-4.35,Math.min(4.35,a.x)),c=Math.max(-4.35,Math.min(4.35,a.z));this.dragging.targetPos.set(l,.62,c)}}};handlePointerUp=e=>{if(this.annotationDrag){const r=this.annotationDrag;this.annotationDrag=null,this.controls.enabled=!0;const o=this.getBoardSquareUnderPointer(e.clientX,e.clientY);o===r.from?this.toggleSquareMark(r.from,r.color):o&&this.toggleUserArrow(r.from,o,r.color);return}if(!this.pointerDownInfo)return;const t=this.pointerDownInfo;if(this.pointerDownInfo=null,this.controls.enabled=!0,this.dragging){const r=this.dragging;this.dragging=null,this.renderer.domElement.style.cursor="grab";const o=this.getBoardSquareUnderPointer(e.clientX,e.clientY);if(o&&o!==r.square&&this.callbacks.onDragMove(r.square,o))return;const a=vt(r.square),l=r.entry.group.position.clone();this.animations.push({group:r.entry.group,shadow:r.entry.shadow,startPos:l,endPos:a,startScale:1,endScale:1,arcHeight:.25,duration:.22,elapsed:0,tiltDir:new ne(0,0)});return}const n=e.clientX-t.startX,i=e.clientY-t.startY;if(n*n+i*i<=36){const r=this.getPieceOrSquareUnderPointer(e.clientX,e.clientY)??t.square;this.callbacks.onSquareClick(r)}else!t.canDrag&&this.pieceMap.has(t.square)&&this.callbacks.onBlockedGrab?.(t.square)};handleResize(){if(this.disposed)return;const e=this.container.clientWidth||window.innerWidth,t=Math.max(1,this.container.clientHeight||window.innerHeight);this.camera.aspect=e/t,this.applyCameraViewOffset(),this.renderer.setSize(e,t)}animate=e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.animate);const t=Math.min(.05,Math.max(.001,(e-this.lastTime)/1e3));this.lastTime=e,this.clockTime+=t;const n=this.targetRightInsetPx-this.currentRightInsetPx;if(Math.abs(n)>.25?(this.currentRightInsetPx+=n*(1-Math.exp(-10*t)),this.applyCameraViewOffset()):this.currentRightInsetPx!==this.targetRightInsetPx&&(this.currentRightInsetPx=this.targetRightInsetPx,this.applyCameraViewOffset()),this.camAnim){this.camAnim.elapsed+=t;const i=Math.min(1,this.camAnim.elapsed/this.camAnim.duration),r=Ec(i);this.camera.position.lerpVectors(this.camAnim.startPos,this.camAnim.endPos,r),this.controls.target.lerpVectors(this.camAnim.startTarget,this.camAnim.endTarget,r),i>=1&&(this.camAnim=null)}if(this.controls.update(),this.dragging){const i=this.dragging,r=1-Math.exp(-22*t);i.prevX=i.currentPos.x,i.prevZ=i.currentPos.z,i.currentPos.lerp(i.targetPos,r),i.entry.group.position.copy(i.currentPos),i.velX=(i.currentPos.x-i.prevX)/t,i.velZ=(i.currentPos.z-i.prevZ)/t;const o=Math.max(-.22,Math.min(.22,-i.velX*.028)),a=Math.max(-.22,Math.min(.22,i.velZ*.028));i.entry.group.rotation.z+=(o-i.entry.group.rotation.z)*.25,i.entry.group.rotation.x+=(a-i.entry.group.rotation.x)*.25,i.entry.shadow.position.set(i.currentPos.x,.003,i.currentPos.z);const l=Math.max(0,i.currentPos.y);i.entry.shadow.scale.setScalar(1+l*.35),i.entry.shadow.material.opacity=Math.max(.22,.72-l*.45)}if(this.animations.length>0)for(let i=this.animations.length-1;i>=0;i--){const r=this.animations[i];r.elapsed+=t;const o=Math.min(1,r.elapsed/r.duration),a=o<.85?Ec(o):lv(o);r.group.position.lerpVectors(r.startPos,r.endPos,a);let l=Math.sin(o*Math.PI)*r.arcHeight;o>.86&&r.shadow&&(l+=Math.sin((o-.86)/.14*Math.PI)*.022),r.group.position.y+=l;const c=r.startScale+(r.endScale-r.startScale)*a;r.group.scale.setScalar(c);const h=Math.sin(o*Math.PI)*.14;if(r.group.rotation.x=r.tiltDir.y*h,r.group.rotation.z=-r.tiltDir.x*h,r.shadow){r.shadow.position.set(r.group.position.x,.003,r.group.position.z);const u=Math.max(0,r.group.position.y);r.shadow.scale.setScalar(1+u*.32),r.shadow.material.opacity=Math.max(.18,.72-u*.38)}o>=1&&(r.group.position.copy(r.endPos),r.group.scale.setScalar(r.endScale),r.group.rotation.x=0,r.group.rotation.z=0,r.shadow&&(r.shadow.position.set(r.endPos.x,.003,r.endPos.z),r.shadow.scale.setScalar(1),r.shadow.material.opacity=.72),r.onDone&&r.onDone(),this.animations.splice(i,1))}if(this.checkSquare&&this.checkGlowMesh.visible){const i=.65+Math.sin(this.clockTime*4.5)*.28;this.checkGlowMesh.material.opacity=i}if(this.hintVisible&&(this.hintArrowGroup.position.y=Math.sin(this.clockTime*3.2)*.06),this.atmosphereMood==="candlelight"){const i=1+Math.sin(this.clockTime*7.3)*.09+Math.sin(this.clockTime*13.7)*.05+Math.cos(this.clockTime*3.1)*.04;this.candleLight.intensity=24*i,this.candleLight.position.x=-5.2+Math.sin(this.clockTime*2.4)*.08}else this.candleLight.intensity>.01&&(this.candleLight.intensity*=Math.exp(-8*t));if(this.dustPoints&&this.dustPositions){const i=this.dustPoints.geometry.getAttribute("position");for(let r=0;r<this.dustPhases.length;r++){const o=r*3,a=this.dustPhases[r];this.dustPositions[o+1]+=t*(.04+r%5*.012),this.dustPositions[o]+=Math.sin(this.clockTime*.45+a)*t*.05,this.dustPositions[o+2]+=Math.cos(this.clockTime*.38+a)*t*.04,this.dustPositions[o+1]>6.2&&(this.dustPositions[o+1]=.25)}i.needsUpdate=!0}for(let i=this.activeFlashes.length-1;i>=0;i--){const r=this.activeFlashes[i];r.elapsed+=t;const o=Math.min(1,r.elapsed/r.duration);r.mesh.material.opacity=r.baseOpacity*(1-o),o>=1&&(this.flashGroup.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),this.activeFlashes.splice(i,1))}for(let i=this.activePulses.length-1;i>=0;i--){const r=this.activePulses[i];r.elapsed+=t;const o=Math.min(1,r.elapsed/r.duration),a=1+o*4.8;r.mesh.scale.setScalar(a),r.mesh.material.opacity=.92*Math.pow(1-o,1.8),o>=1&&(this.pulseGroup.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),this.activePulses.splice(i,1))}if(this.leftPlunger&&this.rightPlunger){const i=1-Math.exp(-16*t);this.leftPlunger.position.y+=(this.leftPlungerTargetY-this.leftPlunger.position.y)*i,this.rightPlunger.position.y+=(this.rightPlungerTargetY-this.rightPlunger.position.y)*i}this.renderer.render(this.scene,this.camera)};dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.resizeObserver.disconnect();const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.handlePointerDown,{capture:!0}),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerUp),window.removeEventListener("blur",this.handleWindowBlur),e.removeEventListener("contextmenu",this.handleContextMenu),this.controls.dispose(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose(),e.parentElement===this.container&&this.container.removeChild(e)}}const hv={p:.78,n:.95,b:.95,r:1.05,q:1.15,k:1.24};class uv{ctx=null;noiseBuffer=null;enabled=!0;material="wood";ambienceMode="off";ambienceGain=null;ambienceNodes=[];ambienceInterval=null;tickSide=!1;unlockBound=!1;constructor(){if(typeof window<"u"&&!this.unlockBound){this.unlockBound=!0;const e=()=>{this.ctx&&this.ctx.state==="suspended"?this.ctx.resume().catch(()=>{}):!this.ctx&&this.enabled&&this.ambienceMode!=="off"&&this.startAmbienceNodes(this.ambienceMode)};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("keydown",e,{passive:!0})}}setEnabled(e){this.enabled=e,e?this.ambienceMode!=="off"&&this.startAmbienceNodes(this.ambienceMode):this.stopAmbienceNodes()}getAmbience(){return this.ambienceMode}setAmbience(e){this.ambienceMode=e,this.stopAmbienceNodes(),e!=="off"&&this.enabled&&this.startAmbienceNodes(e)}stopAmbienceNodes(){if(this.ambienceInterval!==null&&(window.clearInterval(this.ambienceInterval),this.ambienceInterval=null),this.ambienceGain&&this.ctx)try{const n=this.ctx.currentTime;this.ambienceGain.gain.cancelScheduledValues(n),this.ambienceGain.gain.setTargetAtTime(1e-4,n,.08)}catch{}const e=this.ambienceNodes,t=this.ambienceGain;this.ambienceNodes=[],this.ambienceGain=null,window.setTimeout(()=>{for(const n of e)try{n instanceof AudioScheduledSourceNode&&n.stop(),n.disconnect()}catch{}try{t?.disconnect()}catch{}},320)}startAmbienceNodes(e){const t=this.ensureContext();if(!t)return;const n=t.sampleRate*3,i=t.createBuffer(1,n,t.sampleRate),r=i.getChannelData(0);let o=0;for(let c=0;c<n;c++){const h=Math.random()*2-1;o=(o+.025*h)/1.025,r[c]=o*3.1}const a=t.createGain();a.gain.setValueAtTime(1e-4,t.currentTime),a.connect(t.destination),this.ambienceGain=a;const l=[];if(e==="rain"){const c=t.createBufferSource();c.buffer=i,c.loop=!0;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=1150,h.Q.value=.55;const u=t.createOscillator();u.type="sine",u.frequency.value=.14;const d=t.createGain();d.gain.value=260,u.connect(d),d.connect(h.frequency);const f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=2800,c.connect(h),h.connect(f),f.connect(a),c.start(),u.start(),l.push(c,h,u,d,f),a.gain.setTargetAtTime(.16,t.currentTime,.35)}else if(e==="fireplace"){const c=t.createBufferSource();c.buffer=i,c.loop=!0;const h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=340,c.connect(h),h.connect(a),c.start(),l.push(c,h),a.gain.setTargetAtTime(.2,t.currentTime,.35),this.ambienceInterval=window.setInterval(()=>{if(!this.ctx||!this.noiseBuffer||this.ambienceMode!=="fireplace"||!this.enabled||Math.random()>.62)return;const u=this.ctx.currentTime+Math.random()*.08,d=this.ctx.createBufferSource();d.buffer=this.noiseBuffer;const f=this.ctx.createBiquadFilter();f.type="bandpass",f.frequency.value=1800+Math.random()*2400,f.Q.value=4.2;const g=this.ctx.createGain(),v=.018+Math.random()*.04;g.gain.setValueAtTime(1e-4,u),g.gain.linearRampToValueAtTime(v,u+.002),g.gain.exponentialRampToValueAtTime(1e-4,u+.02+Math.random()*.025),d.connect(f),f.connect(g),g.connect(a),d.start(u),d.stop(u+.055)},260)}else if(e==="study"){const c=t.createBufferSource();c.buffer=i,c.loop=!0;const h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=210;const u=t.createGain();u.gain.value=.06,c.connect(h),h.connect(u),u.connect(a),c.start(),l.push(c,h,u),a.gain.setTargetAtTime(.32,t.currentTime,.35),this.ambienceInterval=window.setInterval(()=>{if(!this.ctx||!this.noiseBuffer||this.ambienceMode!=="study"||!this.enabled)return;this.tickSide=!this.tickSide;const d=this.ctx.currentTime,f=this.ctx.createBufferSource();f.buffer=this.noiseBuffer;const g=this.ctx.createBiquadFilter();g.type="bandpass",g.frequency.value=this.tickSide?2200:1750,g.Q.value=7.5;const v=this.ctx.createGain();v.gain.setValueAtTime(1e-4,d),v.gain.linearRampToValueAtTime(.026,d+.002),v.gain.exponentialRampToValueAtTime(1e-4,d+.024),f.connect(g),g.connect(v),v.connect(a),f.start(d),f.stop(d+.032)},1e3)}this.ambienceNodes=l}isEnabled(){return this.enabled}setMaterial(e){this.material=e}ensureContext(){if(!this.enabled)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}if(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.noiseBuffer&&this.ctx){const e=this.ctx.sampleRate*.5,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0);for(let i=0;i<e;i++)n[i]=Math.random()*2-1;this.noiseBuffer=t}return this.ctx}playPickup(){const e=this.ensureContext();if(!e||!this.noiseBuffer)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1600,t),i.Q.value=1.6;const r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.045,t+.015),r.gain.exponentialRampToValueAtTime(1e-4,t+.07),n.connect(i),i.connect(r),r.connect(e.destination),n.start(t),n.stop(t+.08)}playPlace(e="p",t=1,n=0){const i=this.ensureContext();if(!i||!this.noiseBuffer)return;const r=i.currentTime+n,o=hv[e]??1,a=.95+Math.random()*.1,l=i.createBufferSource();l.buffer=this.noiseBuffer;const c=i.createBiquadFilter();c.type="bandpass";const h=i.createOscillator(),u=i.createGain(),d=i.createGain();if(this.material==="wood"?(c.frequency.setValueAtTime(780/Math.sqrt(o)*a,r),c.Q.value=3.2,d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(.32*t,r+.004),d.gain.exponentialRampToValueAtTime(1e-4,r+.055),h.type="triangle",h.frequency.setValueAtTime(165/o*a,r),h.frequency.exponentialRampToValueAtTime(72/o*a,r+.085),u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(.28*t,r+.005),u.gain.exponentialRampToValueAtTime(1e-4,r+.095)):this.material==="marble"?(c.frequency.setValueAtTime(2250/Math.sqrt(o)*a,r),c.Q.value=6.5,d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(.36*t,r+.002),d.gain.exponentialRampToValueAtTime(1e-4,r+.048),h.type="sine",h.frequency.setValueAtTime(920/o*a,r),h.frequency.exponentialRampToValueAtTime(420/o*a,r+.045),u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(.18*t,r+.002),u.gain.exponentialRampToValueAtTime(1e-4,r+.055)):(c.frequency.setValueAtTime(1450/Math.sqrt(o)*a,r),c.Q.value=5,d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(.28*t,r+.003),d.gain.exponentialRampToValueAtTime(1e-4,r+.065),h.type="sine",h.frequency.setValueAtTime(540/o*a,r),h.frequency.exponentialRampToValueAtTime(240/o*a,r+.11),u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(.16*t,r+.004),u.gain.exponentialRampToValueAtTime(1e-4,r+.12)),l.connect(c),c.connect(d),d.connect(i.destination),l.start(r),l.stop(r+.12),h.connect(u),u.connect(i.destination),h.start(r),h.stop(r+.14),t>=.8){const f=i.createOscillator(),g=i.createGain();f.type="sine",f.frequency.setValueAtTime(240/o*a,r+.048),g.gain.setValueAtTime(1e-4,r+.048),g.gain.linearRampToValueAtTime(.05*t,r+.052),g.gain.exponentialRampToValueAtTime(1e-4,r+.085),f.connect(g),g.connect(i.destination),f.start(r+.048),f.stop(r+.09)}}playCapture(e="p"){this.playPlace(e,1.15,0),this.playPlace("p",.42,.24)}playCastle(){this.playPlace("k",1,0),this.playPlace("r",.9,.16)}playCheck(){const e=this.ensureContext();if(!e)return;const t=e.currentTime+.06;[587.33,880].forEach((i,r)=>{const o=e.createOscillator(),a=e.createGain();o.type="sine",o.frequency.setValueAtTime(i,t),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(r===0?.09:.055,t+.015),a.gain.exponentialRampToValueAtTime(1e-4,t+.55),o.connect(a),a.connect(e.destination),o.start(t),o.stop(t+.58)})}playPromote(){const e=this.ensureContext();if(!e)return;const t=e.currentTime;[523.25,659.25,783.99,1046.5].forEach((i,r)=>{const o=t+r*.055,a=e.createOscillator(),l=e.createGain();a.type="triangle",a.frequency.setValueAtTime(i,o),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(.075,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+.42),a.connect(l),l.connect(e.destination),a.start(o),a.stop(o+.45)})}playClockPress(){const e=this.ensureContext();if(!e||!this.noiseBuffer)return;const t=e.currentTime+.03,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(2400,t),i.Q.value=5.5;const r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.085,t+.002),r.gain.exponentialRampToValueAtTime(1e-4,t+.022),n.connect(i),i.connect(r),r.connect(e.destination),n.start(t),n.stop(t+.03);const o=e.createOscillator(),a=e.createGain();o.type="triangle",o.frequency.setValueAtTime(380,t),o.frequency.exponentialRampToValueAtTime(160,t+.038),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.055,t+.003),a.gain.exponentialRampToValueAtTime(1e-4,t+.042),o.connect(a),a.connect(e.destination),o.start(t),o.stop(t+.05)}playGameOver(e){const t=this.ensureContext();if(!t)return;const n=t.currentTime+.1;(e?[392,493.88,587.33]:[261.63,329.63,392,523.25]).forEach((r,o)=>{const a=n+o*.07,l=t.createOscillator(),c=t.createGain();l.type="sine",l.frequency.setValueAtTime(r,a),c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(.075,a+.04),c.gain.exponentialRampToValueAtTime(1e-4,a+1.25),l.connect(c),c.connect(t.destination),l.start(a),l.stop(a+1.3)})}}const dv=[{moves:"e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O",name:"Ruy Lopez · Closed"},{moves:"e4 e5 Nf3 Nc6 Bb5 a6",name:"Ruy Lopez · Morphy Defense"},{moves:"e4 e5 Nf3 Nc6 Bb5 Nf6",name:"Ruy Lopez · Berlin Defense"},{moves:"e4 e5 Nf3 Nc6 Bb5",name:"Ruy Lopez (Spanish Game)"},{moves:"e4 e5 Nf3 Nc6 Bc4 Bc5",name:"Giuoco Piano"},{moves:"e4 e5 Nf3 Nc6 Bc4 Nf6",name:"Two Knights Defense"},{moves:"e4 e5 Nf3 Nc6 Bc4",name:"Italian Game"},{moves:"e4 e5 Nf3 Nc6 d4",name:"Scotch Game"},{moves:"e4 e5 Nf3 Nc6 Nc3 Nf6",name:"Four Knights Game"},{moves:"e4 e5 Nf3 Nf6",name:"Petrov's Defense"},{moves:"e4 e5 Nf3 d6",name:"Philidor Defense"},{moves:"e4 e5 f4",name:"King's Gambit"},{moves:"e4 e5 Nc3",name:"Vienna Game"},{moves:"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6",name:"Sicilian Defense · Najdorf"},{moves:"e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6",name:"Sicilian Defense · Dragon"},{moves:"e4 c5 Nf3 Nc6 d4 cxd4 Nxd4",name:"Sicilian Defense · Open"},{moves:"e4 c5 Nc3",name:"Sicilian Defense · Closed"},{moves:"e4 c5 c3",name:"Sicilian Defense · Alapin"},{moves:"e4 c5",name:"Sicilian Defense"},{moves:"e4 e6 d4 d5 Nc3",name:"French Defense · Classical"},{moves:"e4 e6 d4 d5 Nd2",name:"French Defense · Tarrasch"},{moves:"e4 e6 d4 d5 e5",name:"French Defense · Advance"},{moves:"e4 e6",name:"French Defense"},{moves:"e4 c6 d4 d5 Nc3",name:"Caro-Kann Defense · Classical"},{moves:"e4 c6 d4 d5 e5",name:"Caro-Kann Defense · Advance"},{moves:"e4 c6",name:"Caro-Kann Defense"},{moves:"e4 d5",name:"Scandinavian Defense"},{moves:"e4 d6 d4 Nf6 Nc3 g6",name:"Pirc Defense"},{moves:"e4 Nf6",name:"Alekhine's Defense"},{moves:"e4 g6",name:"Modern Defense"},{moves:"d4 d5 c4 e6 Nc3 Nf6",name:"Queen's Gambit Declined"},{moves:"d4 d5 c4 c6",name:"Slav Defense"},{moves:"d4 d5 c4 dxc4",name:"Queen's Gambit Accepted"},{moves:"d4 d5 c4",name:"Queen's Gambit"},{moves:"d4 d5 Bf4",name:"London System"},{moves:"d4 Nf6 c4 g6 Nc3 Bg7",name:"King's Indian Defense"},{moves:"d4 Nf6 c4 g6 Nc3 d5",name:"Grünfeld Defense"},{moves:"d4 Nf6 c4 e6 Nc3 Bb4",name:"Nimzo-Indian Defense"},{moves:"d4 Nf6 c4 e6 Nf3 b6",name:"Queen's Indian Defense"},{moves:"d4 Nf6 c4 c5 d5",name:"Benoni Defense"},{moves:"d4 Nf6 Bf4",name:"London System"},{moves:"d4 f5",name:"Dutch Defense"},{moves:"c4 e5",name:"English Opening · Reversed Sicilian"},{moves:"c4 c5",name:"English Opening · Symmetrical"},{moves:"c4",name:"English Opening"},{moves:"Nf3 d5",name:"Réti Opening"},{moves:"Nf3",name:"Zukertort Opening"},{moves:"e4 e5",name:"King's Pawn Game"},{moves:"d4 d5",name:"Queen's Pawn Game"},{moves:"e4",name:"King's Pawn Opening"},{moves:"d4",name:"Queen's Pawn Opening"},{moves:"f4",name:"Bird's Opening"},{moves:"b3",name:"Nimzo-Larsen Attack"}];function Ss(s){if(s.length===0)return"Starting Position";const e=s.join(" ");for(const t of dv)if(e===t.moves||e.startsWith(t.moves+" "))return t.name;return"Custom Position"}const Ac=[{id:"opera-1858",title:"The Opera Game",players:"Paul Morphy vs Duke Karl & Count Isouard",year:"1858",description:"Morphy’s textbook lesson in rapid development, central control, and a dazzling Queen sacrifice.",moves:["e4","e5","Nf3","d6","d4","Bg4","dxe5","Bxf3","Qxf3","dxe5","Bc4","Nf6","Qb3","Qe7","Nc3","c6","Bg5","b5","Nxb5","cxb5","Bxb5+","Nbd7","O-O-O","Rd8","Rxd7","Rxd7","Rd1","Qe6","Bxd7+","Nxd7","Qb8+","Nxb8","Rd8#"]},{id:"immortal-1851",title:"The Immortal Game",players:"Adolf Anderssen vs Lionel Kieseritzky",year:"1851",description:"Two rooks, a bishop, and the queen sacrificed in a furious Romantic-era mating attack.",moves:["e4","e5","f4","exf4","Bc4","Qh4+","Kf1","b5","Bxb5","Nf6","Nf3","Qh6","d3","Nh5","Nh4","Qg5","Nf5","c6","g4","Nf6","Rg1","cxb5","h4","Qg6","h5","Qg5","Qf3","Ng8","Bxf4","Qf6","Nc3","Bc5","Nd5","Qxb2","Bd6","Bxg1","e5","Qxa1+","Ke2","Na6","Nxg7+","Kd8","Qf6+","Nxf6","Be7#"]},{id:"century-1956",title:"Game of the Century",players:"Donald Byrne vs Bobby Fischer (age 13)",year:"1956",description:"Thirteen-year-old Fischer’s breathtaking queen sacrifice ...Be6!! and ...Bxc4! windmill.",moves:["Nf3","Nf6","c4","g6","Nc3","Bg7","d4","O-O","Bf4","d5","Qb3","dxc4","Qxc4","c6","e4","Nbd7","Rd1","Nb6","Qc5","Bg4","Bg5","Na4","Qa3","Nxc3","bxc3","Nxe4","Bxe7","Qb6","Bc4","Nxc3","Bc5","Rfe8+","Kf1","Be6","Bxb6","Bxc4+","Kg1","Ne2+","Kf1","Nxd4+","Kg1","Ne2+","Kf1","Nc3+","Kg1","axb6","Qb4","Ra4","Qxb6","Nxd1","h3","Rxa2","Kh2","Nxf2","Re1","Rxe1","Qd8+","Bf8","Nxe1","Bd5","Nf3","Ne4","Qb8","b5","h4","h5","Ne5","Kg7","Kg1","Bc5+","Kf1","Ng3+","Ke1","Bb4+","Kd1","Bb3+","Kc1","Ne2+","Kb1","Nc3+","Kc1","Rc2#"]},{id:"kasparov-1999",title:"Kasparov's Immortal",players:"Garry Kasparov vs Veselin Topalov",year:"1999",description:"A thunderous rook sacrifice on d4 sparks a legendary king hunt across the entire board.",moves:["e4","d6","d4","Nf6","Nc3","g6","Be3","Bg7","Qd2","c6","f3","b5","Nge2","Nbd7","Bh6","Bxh6","Qxh6","Bb7","a3","e5","O-O-O","Qe7","Kb1","a6","Nc1","O-O-O","Nb3","exd4","Rxd4","c5","Rd1","Nb6","g3","Kb8","Na5","Ba8","Bh3","d5","Qf4+","Ka7","Rhe1","d4","Nd5","Nbxd5","exd5","Qd6","Rxd4","cxd4","Re7+","Kb6","Qxd4+","Kxa5","b4+","Ka4","Qc3","Qxd5","Ra7","Bb7","Rxb7","Qc4","Qxf6","Kxa3","Qxa6+","Kxb4","c3+","Kxc3","Qa1+","Kd2","Qb2+","Kd1","Bf1","Rd2","Rd7","Rxd7","Bxc4","bxc4","Qxh8"]}],Cc=[{id:"lucena",title:"Lucena Bridge",difficulty:"Intermediate",description:"The most important winning rook endgame in chess. Cut off the king and build a bridge.",fen:"1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1",goal:"Win with White (promote the b-pawn).",side:"w"},{id:"kqk",title:"Queen & King Mate",difficulty:"Beginner",description:"Box the lone black king toward the edge and deliver clean checkmate without stalemate.",fen:"8/8/8/4k3/8/8/3Q4/4K3 w - - 0 1",goal:"Checkmate Black as quickly as possible.",side:"w"},{id:"krk",title:"Rook & King Mate",difficulty:"Beginner",description:"Use the opposition and cutting-off technique to herd the king to the back rank.",fen:"8/8/8/3k4/8/8/4R3/4K3 w - - 0 1",goal:"Deliver checkmate with Rook and King.",side:"w"},{id:"opposition",title:"King & Pawn Opposition",difficulty:"Beginner",description:"Seize the key squares in front of the pawn and escort it to promotion.",fen:"4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",goal:"Promote the e-pawn and win.",side:"w"},{id:"philidor",title:"Philidor Defense Hold",difficulty:"Master",description:"Black to move — hold the draw against White’s extra pawn with third-rank defense.",fen:"4k3/8/8/4PK2/8/r7/8/7R b - - 0 1",goal:"Hold the draw as Black.",side:"b"}];function fv(){const s=Array(8).fill(null),e=[0,2,4,6],t=[1,3,5,7];s[e[Math.floor(Math.random()*4)]]="b",s[t[Math.floor(Math.random()*4)]]="b";const n=()=>s.map((a,l)=>a===null?l:-1).filter(a=>a>=0);let i=n();s[i[Math.floor(Math.random()*i.length)]]="q";for(let a=0;a<2;a++)i=n(),s[i[Math.floor(Math.random()*i.length)]]="n";i=n(),s[i[0]]="r",s[i[1]]="k",s[i[2]]="r";const r=s.join(""),o=r.toUpperCase();return`${r}/pppppppp/8/8/8/8/PPPPPPPP/${o} w - - 0 1`}function pv(s,e){if(s==="none")return"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";let t=["r","n","b","q","k","b","n","r"],n=["R","N","B","Q","K","B","N","R"],i=new Set(["K","Q","k","q"]);const r=(c,h)=>{const u=c==="w"?n:t,d=c==="w"?h.toUpperCase():h,f=u.indexOf(d);f!==-1&&(u[f]="1",h==="r"&&(c==="w"&&f===0&&i.delete("Q"),c==="w"&&f===7&&i.delete("K"),c==="b"&&f===0&&i.delete("q"),c==="b"&&f===7&&i.delete("k")))};s==="give-n"?r(e,"n"):s==="give-r"?r(e,"r"):s==="give-q"?r(e,"q"):s==="get-q"&&r(e==="w"?"b":"w","q");const a=c=>{let h="",u=0;for(const d of c)d==="1"?u++:(u&&(h+=u,u=0),h+=d);return u&&(h+=u),h},l=["K","Q","k","q"].filter(c=>i.has(c)).join("")||"-";return`${a(t)}/pppppppp/8/8/8/8/PPPPPPPP/${a(n)} w ${l} - 0 1`}function mv(s){const e={K:"King",Q:"Queen",R:"Rook",B:"Bishop",N:"Knight"};let t=s.trim().replace(/[!?]+$/g,""),n="";if(t.endsWith("#")?(n=", checkmate!",t=t.slice(0,-1)):t.endsWith("+")&&(n=", check",t=t.slice(0,-1)),t==="O-O-O"||t==="0-0-0")return`Castles queenside${n}`;if(t==="O-O"||t==="0-0")return`Castles kingside${n}`;let i="";const r=t.indexOf("=");if(r!==-1){const d=t[r+1];i=` promotes to ${e[d]??d}`,t=t.slice(0,r)}const o=t.includes("x");t=t.replace("x","");let a="Pawn";e[t[0]]&&(a=e[t[0]],t=t.slice(1));const l=t.slice(-2),c=t.slice(0,-2),h=c?` ${c}`:"";return`${a}${h}${o?" takes ":" to "}${l}${i}${n}`}const Go="grandmaster_atelier_lichess_token",Vi="grandmaster_atelier_lichess_game_id";class pn extends Error{status;constructor(e,t){super(e),this.name="LichessApiError",this.status=t}}const fn="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";function Jn(s){if(typeof s!="string")return fn;const e=s.trim();if(!e||e==="startpos")return fn;const t=e.split(/\s+/);return t.length===2?`${e} - - 0 1`:t.length===3?`${e} - 0 1`:t.length===4?`${e} 0 1`:t.length===5?`${e} 1`:e}function Pc(s){if(!s)return"Unknown";if(s.aiLevel)return`Stockfish Lv ${s.aiLevel}`;const e=s.title??s.user?.title,t=e?`${e} `:"",n=s.name??s.username??s.user?.name??s.id??s.user?.id??"Anonymous",i=s.rating?` (${s.rating})`:"";return`${t}${n}${i}`}function Ho(s){return s==="started"||s==="created"}function Mn(s){if(!s)return null;const e=(s.gameId||s.id||"").trim();if(e)return e.slice(0,8);const t=(s.fullId||"").trim();return t.length>=8?t.slice(0,8):null}function gv(s,e,t){const n=e?.id?.trim().toLowerCase()||"",i=e?.username?.trim().toLowerCase()||"",r=o=>!o||!n&&!i?!1:[o.id,o.user?.id,o.name,o.username,o.user?.name].filter(l=>!!(l&&l.trim())).map(l=>l.trim().toLowerCase()).some(l=>n&&l===n||i&&l===i);return r(s.black)?"b":r(s.white)||s.black?.aiLevel&&!s.white?.aiLevel?"w":s.white?.aiLevel&&!s.black?.aiLevel||t==="black"||t==="b"?"b":"w"}function Vo(s,e,t){if(e){const n=e===t,i=e==="w"?"White":"Black",r=e==="w"?"♔":"♚";let o="Game Over",a=`${i} wins`,l=s;s==="mate"?(o="Checkmate",a=n?`Checkmate · ${i} wins`:`Checkmate · ${i} wins`,l="Checkmate"):s==="resign"?(o="Resigned",a=n?"Opponent resigned":"You resigned",l="Resignation"):s==="outoftime"||s==="timeout"?(o="Time Expired",a=n?"Opponent ran out of time":"You ran out of time",l="Time"):s==="cheat"&&(o="Forfeit",a=`${i} wins (fair play)`,l="Forfeit");const c=n?"You Won!":o,h=n?`You Won! · ${l}`:`${i} Wins · ${l}`;return{title:c,subtitle:a,headerText:h,crown:r,isDraw:!1}}return s==="aborted"||s==="noStart"?{title:"Game Aborted",subtitle:s==="noStart"?"Opponent did not make a first move":"Match was aborted",headerText:"Lichess · Game Aborted",crown:"—",isDraw:!0}:s==="stalemate"?{title:"Draw",subtitle:"Stalemate — no legal moves remain",headerText:"Draw · Stalemate",crown:"½",isDraw:!0}:s==="draw"?{title:"Draw",subtitle:"Game ended in a draw",headerText:"Draw · Agreement",crown:"½",isDraw:!0}:{title:"Game Over",subtitle:`Game ended (${s})`,headerText:`Lichess · ${s}`,crown:"½",isDraw:!0}}class vv{baseUrl="https://lichess.org/api";token=null;constructor(){try{const e=window.localStorage.getItem(Go);e&&e.trim()&&(this.token=e.trim())}catch{}}getToken(){return this.token}setToken(e,t=!0){const n=e?.trim()||null;if(this.token=n,!!t)try{n?window.localStorage.setItem(Go,n):window.localStorage.removeItem(Go)}catch{}}authHeaders(e){const t=e??this.token;return t?{Authorization:`Bearer ${t}`}:{}}async readErrorMessage(e){try{const t=await e.text();if(!t)return`HTTP ${e.status}`;try{const n=JSON.parse(t);if(n.error)return n.error}catch{}return t.slice(0,140)}catch{return`HTTP ${e.status}`}}async streamNdjson(e,t){if(t.signal.aborted)return;const n=new AbortController;let i=!1;const r=()=>n.abort();t.signal.addEventListener("abort",r,{once:!0});const o=t.heartbeatTimeoutMs??24e3;let a=null;const l=()=>{a!==null&&(clearTimeout(a),a=null)},c=()=>{l(),!(o<=0)&&(a=setTimeout(()=>{i=!0,n.abort()},o))},h=u=>{let d;try{d=JSON.parse(u)}catch{return}try{t.onEvent(d)}catch(f){console.error("[Lichess stream onEvent error]",f)}};c();try{const u={Accept:"application/x-ndjson",...t.auth?this.authHeaders():{},...t.headers??{}},d=await fetch(e,{method:t.method??"GET",headers:u,body:t.body,cache:"no-store",signal:n.signal});if(c(),!d.ok)throw new pn(await this.readErrorMessage(d),d.status);if(!d.body){l(),t.onClose?.();return}const f=d.body.getReader(),g=new TextDecoder;let v="";for(;;){const{value:m,done:p}=await f.read();if(p)break;c(),t.onChunkActivity?.(),v+=g.decode(m,{stream:!0});const M=v.split(`
`);v=M.pop()??"";for(const x of M){const _=x.trim();_&&h(_)}}v.trim()&&h(v.trim()),l(),t.signal.aborted||t.onClose?.()}catch(u){if(l(),t.signal.aborted)return;if(i){t.onError?.(new Error("Lichess stream heartbeat timeout"));return}if(u instanceof DOMException&&u.name==="AbortError")return;t.onError?.(u instanceof Error?u:new Error(String(u)))}finally{l(),t.signal.removeEventListener("abort",r)}}async getAccount(e){const t=await fetch(`${this.baseUrl}/account`,{headers:this.authHeaders(e),cache:"no-store"});if(!t.ok)throw new pn(await this.readErrorMessage(t),t.status);return await t.json()}async getOngoingGames(){const e=await fetch(`${this.baseUrl}/account/playing`,{headers:this.authHeaders(),cache:"no-store"});if(!e.ok)throw new pn(await this.readErrorMessage(e),e.status);return((await e.json()).nowPlaying??[]).map(n=>({...n,gameId:Mn(n)??n.gameId}))}async challengeAi(e){const t=new URLSearchParams({level:String(e.level),"clock.limit":String(e.limitSec),"clock.increment":String(e.incrementSec),color:e.color}),n=await fetch(`${this.baseUrl}/challenge/ai`,{method:"POST",headers:{...this.authHeaders(),"Content-Type":"application/x-www-form-urlencoded"},body:t});if(!n.ok)throw new Error(await this.readErrorMessage(n));return await n.json()}async challengeUser(e,t){const n=new URLSearchParams({rated:String(t.rated),"clock.limit":String(t.limitSec),"clock.increment":String(t.incrementSec),color:t.color}),i=await fetch(`${this.baseUrl}/challenge/${encodeURIComponent(e.trim())}`,{method:"POST",headers:{...this.authHeaders(),"Content-Type":"application/x-www-form-urlencoded"},body:n});if(!i.ok)throw new Error(await this.readErrorMessage(i));return await i.json()}startSeek(e,t,n){const i=new URLSearchParams({rated:String(e.rated),time:String(e.timeMin),increment:String(e.incrementSec),variant:"standard",color:e.color});return this.streamNdjson(`${this.baseUrl}/board/seek`,{auth:!0,method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:i,signal:t,heartbeatTimeoutMs:0,onEvent:()=>{},onClose:n.onClose,onError:n.onError})}streamEvents(e,t,n,i){return this.streamNdjson(`${this.baseUrl}/stream/event`,{auth:!0,signal:t,onEvent:e,onError:n,onClose:i})}streamGame(e,t,n,i,r,o){return this.streamNdjson(`${this.baseUrl}/board/game/stream/${encodeURIComponent(e)}`,{auth:!0,signal:n,onChunkActivity:o,onEvent:t,onError:i,onClose:r})}async acceptChallenge(e){const t=await fetch(`${this.baseUrl}/challenge/${encodeURIComponent(e)}/accept`,{method:"POST",headers:this.authHeaders()});if(!t.ok)throw new Error(await this.readErrorMessage(t))}async declineChallenge(e){const t=await fetch(`${this.baseUrl}/challenge/${encodeURIComponent(e)}/decline`,{method:"POST",headers:this.authHeaders()});if(!t.ok)throw new Error(await this.readErrorMessage(t))}async sendChat(e,t){const n=new URLSearchParams({room:"player",text:t}),i=await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(e)}/chat`,{method:"POST",headers:{...this.authHeaders(),"Content-Type":"application/x-www-form-urlencoded"},body:n});if(!i.ok)throw new Error(await this.readErrorMessage(i))}async offerTakeback(e){const t=await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(e)}/takeback/yes`,{method:"POST",headers:this.authHeaders()});if(!t.ok)throw new Error(await this.readErrorMessage(t))}async getNextPuzzle(){const e=await fetch(`${this.baseUrl}/puzzle/next`,{headers:this.authHeaders()});if(!e.ok)throw new Error(await this.readErrorMessage(e));return await e.json()}async getMastersExplorer(e){const t=`https://explorer.lichess.ovh/masters?fen=${encodeURIComponent(e)}&topGames=0&moves=4`,n=await fetch(t);if(!n.ok)throw new Error(await this.readErrorMessage(n));return await n.json()}async makeMove(e,t){const n=await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(e)}/move/${encodeURIComponent(t)}`,{method:"POST",headers:this.authHeaders(),cache:"no-store"});if(!n.ok)throw new pn(await this.readErrorMessage(n),n.status)}async resignGame(e){const t=await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(e)}/resign`,{method:"POST",headers:this.authHeaders()});if(!t.ok)throw new Error(await this.readErrorMessage(t))}async abortGame(e){const t=await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(e)}/abort`,{method:"POST",headers:this.authHeaders()});if(!t.ok)throw new Error(await this.readErrorMessage(t))}async offerDraw(e){const t=await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(e)}/draw/yes`,{method:"POST",headers:this.authHeaders()});if(!t.ok)throw new Error(await this.readErrorMessage(t))}streamTvFeed(e,t,n,i="top",r){const o=i==="top"?"/tv/feed":`/tv/${encodeURIComponent(i)}/feed`;return this.streamNdjson(`${this.baseUrl}${o}`,{auth:!1,signal:t,onEvent:e,onError:n,onClose:r})}async getDailyPuzzle(){const e=await fetch(`${this.baseUrl}/puzzle/daily`);if(!e.ok)throw new Error(await this.readErrorMessage(e));return await e.json()}}const Rc={p:1,n:3,b:3,r:5,q:9,k:0},Lc={p:"♙",n:"♘",b:"♗",r:"♖",q:"♕",k:"♔"},Ic={p:"♟",n:"♞",b:"♝",r:"♜",q:"♛",k:"♚"},Wo={casual:"Casual",club:"Club",master:"Master",grandmaster:"Grandmaster"},Dc={p:8,n:2,b:2,r:2,q:1,k:1},Nc="grandmaster_atelier_prefs_v1",Uc=[{game:{id:"opera1858",clock:"Classical",players:[{name:"Paul Morphy",color:"white",rating:2600},{name:"Duke of Brunswick",color:"black",rating:1900}]},puzzle:{id:"opera-1858",rating:1350,fen:"4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 1 16",lastMove:"b6e6",solution:["b3b8","d7b8","d1d8"],themes:["backRankMate","sacrifice","mateIn2"],initialPly:30}},{game:{id:"smothered-classic",clock:"Rapid",players:[{name:"Club Master",color:"white",rating:2150},{name:"Tactician",color:"black",rating:2100}]},puzzle:{id:"smothered-1",rating:1580,fen:"6rk/5Npp/8/8/8/8/6PP/4Q2K w - - 0 1",lastMove:"g8h8",solution:["e1e5","g8e8","e5e8"],themes:["backRankMate","deflection"],initialPly:50}},{game:{id:"fork-tactic",clock:"Blitz",players:[{name:"Atelier Study",color:"white",rating:1850},{name:"Challenger",color:"black",rating:1820}]},puzzle:{id:"fork-1",rating:1220,fen:"r2q1rk1/ppp2ppp/2n5/3pN3/1b1P4/2N5/PPP2PPP/R1BQ1RK1 w - - 0 10",lastMove:"b4c3",solution:["e5c6","b7c6","d1d3"],themes:["fork","middlegame"],initialPly:18}}],gr={brilliant:"!!",best:"",good:"",inaccuracy:"?!",mistake:"?",blunder:"??"};function vr(s){const e=Math.max(0,Math.floor(s)),t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}class _v{chess=new bt;audio=new uv;scene;worker;lichess=new vv;mode="ai-white";difficulty="club";theme="walnut";currentCameraPreset="classic";isFlipped=!1;autoFlip2P=!1;timeControlSec=600;timeIncrementSec=0;baseFen=fn;viewPly=null;lichessPremove=null;lightAngleDeg=-10;lightWarmth=75;explorerEnabled=!0;explorerDebounce=null;lastExplorerFen="";currentReview=null;reviewLoading=!1;pendingChallenge=null;lastLichessOppName="";lastLichessAiLevel=null;fallbackPuzzleIdx=0;atmosphereMood="golden";ambienceMode="off";threatsEnabled=!1;cinematicEnabled=!0;confirmMoveEnabled=!1;voiceAnnounceEnabled=!1;zenMode=!1;pendingConfirmMove=null;hoveredSquare=null;activeVariant="standard";activeOdds="none";kothWinner=null;museumMode="none";activeMuseumTitle="";museumAutoPlayTimer=null;coordTrainerActive=!1;coordTrainerTarget="";coordTrainerScore=0;coordTrainerTime=30;coordTrainerTimer=null;coordTrainerBest=0;coordRestoreVisible=!0;voiceRecognition=null;voiceListening=!1;lichessAccount=null;lichessMode="none";lichessGameId=null;lichessMyColor="w";lichessColorHint=null;lichessStreamReady=!1;lichessHandshakeTimer=null;lichessWhiteName="White";lichessBlackName="Black";lichessGameStatus="started";lichessInitialFen=fn;lichessLastChunkAt=0;lichessWinner=null;lichessGameOverShown=!1;lichessAppliedMoves=[];lichessGameAbort=null;lichessEventAbort=null;lichessSeekAbort=null;lichessRestoreTimer=null;lichessEventReconnectTimer=null;lichessGameReconnectTimer=null;lichessEventRetries=0;lichessGameRetries=0;tvAbort=null;tvReconnectTimer=null;tvRetries=0;tvGameId=null;tvWhiteName="White";tvBlackName="Black";puzzleData=null;puzzleStep=0;puzzleSolved=!1;puzzleBusy=!1;clockWhite=600;clockBlack=600;clockTimer=null;flaggedWinner=null;selectedSquare=null;pendingPromotion=null;historyUci=[];currentReqId=0;aiThinking=!1;aiTimeoutId=null;hasMadeFirstMove=!1;lastScoreCp=0;lastMateIn;toastTimer=null;elThemeSubtitle=document.getElementById("theme-subtitle");elTurnDot=document.getElementById("turn-dot");elStatusText=document.getElementById("status-text");elAiSpinner=document.getElementById("ai-spinner");elEvalBarWrap=document.getElementById("eval-bar-wrap");elEvalBarWhite=document.getElementById("eval-bar-white");elEvalScore=document.getElementById("eval-score");elTopRow=document.getElementById("player-top");elBottomRow=document.getElementById("player-bottom");elTopBadge=document.getElementById("top-badge");elBottomBadge=document.getElementById("bottom-badge");elTopName=document.getElementById("top-name");elBottomName=document.getElementById("bottom-name");elTopCaptured=document.getElementById("top-captured");elBottomCaptured=document.getElementById("bottom-captured");elTopClock=document.getElementById("top-clock");elBottomClock=document.getElementById("bottom-clock");elOpeningBanner=document.getElementById("opening-banner");elMovesList=document.getElementById("moves-list");elSideDrawer=document.getElementById("side-drawer");elPromoModal=document.getElementById("promotion-modal");elPromoChoices=document.getElementById("promotion-choices");elGameOverModal=document.getElementById("gameover-modal");elGameOverCrown=document.getElementById("gameover-crown");elGameOverTitle=document.getElementById("gameover-title");elGameOverSubtitle=document.getElementById("gameover-subtitle");elGameOverStats=document.getElementById("gameover-stats");elToast=document.getElementById("toast");elControlsHint=document.getElementById("controls-hint");elRowDifficulty=document.getElementById("row-difficulty");elSoundOn=document.getElementById("icon-sound-on");elSoundOff=document.getElementById("icon-sound-off");elBtnSound=document.getElementById("btn-sound");elBtnUndo=document.getElementById("btn-undo");elBtnHint=document.getElementById("btn-hint");elReplayBanner=document.getElementById("replay-banner");elReplayBannerText=document.getElementById("replay-banner-text");elBtnReplayStart=document.getElementById("btn-replay-start");elBtnReplayPrev=document.getElementById("btn-replay-prev");elBtnReplayNext=document.getElementById("btn-replay-next");elBtnReplayLive=document.getElementById("btn-replay-live");elLichessDot=document.getElementById("lichess-dot");elLichessModal=document.getElementById("lichess-modal");elLichessLiveBar=document.getElementById("lichess-live-bar");elLichessLiveBadge=document.getElementById("lichess-live-badge");elLichessGameLink=document.getElementById("lichess-game-link");elBtnLichessDraw=document.getElementById("btn-lichess-draw");elBtnLichessResign=document.getElementById("btn-lichess-resign");elBtnLichessRetry=document.getElementById("btn-lichess-retry");elBtnLichessTakeback=document.getElementById("btn-lichess-takeback");elBtnLichessRematch=document.getElementById("btn-lichess-rematch");elBtnLichessChatToggle=document.getElementById("btn-lichess-chat-toggle");elBtnLichessNextPuzzle=document.getElementById("btn-lichess-next-puzzle");elLichessChatBox=document.getElementById("lichess-chat-box");elLichessChatLog=document.getElementById("lichess-chat-log");elInputLichessChat=document.getElementById("input-lichess-chat");elChallengeCard=document.getElementById("challenge-card");elChallengeTitle=document.getElementById("challenge-title");elChallengeMeta=document.getElementById("challenge-meta");elExplorerBox=document.getElementById("explorer-box");elExplorerTotal=document.getElementById("explorer-total");elExplorerMoves=document.getElementById("explorer-moves");elReviewSummary=document.getElementById("review-summary");elReviewAccWhite=document.getElementById("review-acc-white");elReviewAccBlack=document.getElementById("review-acc-black");elReviewChart=document.getElementById("review-chart");elBtnAnalyzeGame=document.getElementById("btn-analyze-game");elLichessAuthDisconn=document.getElementById("lichess-auth-disconnected");elLichessAuthConn=document.getElementById("lichess-auth-connected");elInputLichessToken=document.getElementById("input-lichess-token");elLichessAuthError=document.getElementById("lichess-auth-error");elLichessUsername=document.getElementById("lichess-username");elLichessRating=document.getElementById("lichess-rating");elLichessOngoingList=document.getElementById("lichess-ongoing-list");elBtnLichessSeek=document.getElementById("btn-lichess-seek");elInputLichessFriend=document.getElementById("input-lichess-friend");elStudioModal=document.getElementById("studio-modal");elMuseumBar=document.getElementById("museum-bar");elMuseumBadge=document.getElementById("museum-badge");elMuseumBarTitle=document.getElementById("museum-bar-title");elBtnMuseumAutoplay=document.getElementById("btn-museum-autoplay");elBtnMuseumPlayfrom=document.getElementById("btn-museum-playfrom");elZenExitBar=document.getElementById("zen-exit-bar");elCoordHud=document.getElementById("coord-hud");elCoordTarget=document.getElementById("coord-target");elCoordScore=document.getElementById("coord-score");elCoordTimer=document.getElementById("coord-timer");elCoordBestScore=document.getElementById("coord-best-score");elConfirmMoveBar=document.getElementById("confirm-move-bar");elConfirmMoveText=document.getElementById("confirm-move-text");elActiveVariantBadge=document.getElementById("active-variant-badge");elBtnVoiceInput=document.getElementById("btn-voice-input");elInputPgnFen=document.getElementById("input-pgn-fen");constructor(){const e=document.getElementById("canvas-container");this.scene=new cv(e,{onSquareClick:n=>this.handleSquareClick(n),onDragMove:(n,i)=>this.handleDragMove(n,i),onPickup:n=>this.canInteractWithSquare(n)?(this.audio.playPickup(),this.selectSquare(n),!0):!1,canInteractWithSquare:n=>this.canInteractWithSquare(n),onBlockedGrab:n=>this.explainBlockedGrab(n),onRightClick:()=>{this.lichessPremove&&(this.clearPremove(),this.showToast("Premove cancelled"))},onSquareHover:n=>{this.hoveredSquare=n,this.threatsEnabled&&this.updateThreatOverlay()}}),this.worker=new Worker(new URL(""+new URL("aiWorker-BoV20wRM.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=n=>this.handleWorkerMessage(n.data),this.loadPreferences(),this.bindUI(),this.bindKeyboard(),this.syncDrawerInset(!0),window.addEventListener("resize",()=>this.syncDrawerInset(!0));const t=()=>this.wakeLichessConnections();window.addEventListener("online",t),window.addEventListener("focus",t),document.addEventListener("visibilitychange",()=>{document.hidden||t()}),this.syncEverything(!1),this.startClockLoop(),this.restoreLichessSession()}loadPreferences(){try{const e=window.localStorage.getItem(Nc);if(!e)return;const t=JSON.parse(e);if(t.theme==="walnut"||t.theme==="emerald"||t.theme==="obsidian"){this.theme=t.theme,this.scene.setTheme(t.theme);const n=Ur(t.theme);this.audio.setMaterial(n.audioMaterial),this.elThemeSubtitle.textContent=n.subtitle,document.querySelectorAll(".swatch-btn").forEach(i=>{i.classList.toggle("active",i.dataset.theme===t.theme)})}(t.camera==="classic"||t.camera==="overhead"||t.camera==="dramatic"||t.camera==="side")&&(this.currentCameraPreset=t.camera,this.scene.setCameraPreset(t.camera,!0),document.querySelectorAll(".seg-btn").forEach(n=>{n.classList.toggle("active",n.dataset.cam===t.camera)})),typeof t.sound=="boolean"&&(this.audio.setEnabled(t.sound),this.elSoundOn.classList.toggle("hidden",!t.sound),this.elSoundOff.classList.toggle("hidden",t.sound),this.elBtnSound.setAttribute("aria-pressed",String(t.sound))),(t.mode==="ai-white"||t.mode==="ai-black"||t.mode==="pvp"||t.mode==="ai-vs-ai")&&(this.mode=t.mode,document.getElementById("select-mode").value=t.mode,t.mode==="ai-black"&&(this.isFlipped=!0,this.scene.setFlipped(!0,!0))),(t.difficulty==="casual"||t.difficulty==="club"||t.difficulty==="master"||t.difficulty==="grandmaster")&&(this.difficulty=t.difficulty,document.getElementById("select-difficulty").value=t.difficulty),typeof t.timeControlSec=="number"&&(this.timeControlSec=t.timeControlSec,this.timeIncrementSec=t.timeControlSec===900?10:0,this.clockWhite=t.timeControlSec,this.clockBlack=t.timeControlSec,document.getElementById("select-time").value=String(t.timeControlSec)),typeof t.autoFlip2P=="boolean"&&(this.autoFlip2P=t.autoFlip2P,document.getElementById("toggle-autoflip").checked=t.autoFlip2P),typeof t.coords=="boolean"&&(this.scene.setCoordinatesVisible(t.coords),document.getElementById("toggle-coords").checked=t.coords),typeof t.evalBar=="boolean"&&(this.elEvalBarWrap.classList.toggle("hidden",!t.evalBar),document.getElementById("toggle-eval").checked=t.evalBar),typeof t.explorer=="boolean"&&(this.explorerEnabled=t.explorer,document.getElementById("toggle-explorer").checked=t.explorer),typeof t.lightAngleDeg=="number"&&(this.lightAngleDeg=t.lightAngleDeg,document.getElementById("range-light-angle").value=String(t.lightAngleDeg)),typeof t.lightWarmth=="number"&&(this.lightWarmth=t.lightWarmth,document.getElementById("range-light-warmth").value=String(t.lightWarmth)),this.scene.setLightingTuning(this.lightAngleDeg,this.lightWarmth/100),typeof t.drawerCollapsed=="boolean"&&this.elSideDrawer.classList.toggle("collapsed",t.drawerCollapsed),(t.mood==="morning"||t.mood==="golden"||t.mood==="candlelight")&&(this.atmosphereMood=t.mood,this.scene.setAtmosphereMood(t.mood),document.querySelectorAll(".mood-btn").forEach(n=>{n.classList.toggle("active",n.dataset.mood===t.mood)})),(t.ambience==="off"||t.ambience==="rain"||t.ambience==="fireplace"||t.ambience==="study")&&(this.ambienceMode=t.ambience,this.audio.setAmbience(t.ambience),document.querySelectorAll(".ambience-btn").forEach(n=>{n.classList.toggle("active",n.dataset.ambience===t.ambience)})),typeof t.threats=="boolean"&&(this.threatsEnabled=t.threats,document.getElementById("toggle-threats").checked=t.threats),typeof t.cinematic=="boolean"&&(this.cinematicEnabled=t.cinematic,document.getElementById("toggle-cinematic").checked=t.cinematic),typeof t.confirmMove=="boolean"&&(this.confirmMoveEnabled=t.confirmMove,document.getElementById("toggle-confirm-move").checked=t.confirmMove),typeof t.voiceAnnounce=="boolean"&&(this.voiceAnnounceEnabled=t.voiceAnnounce,document.getElementById("toggle-voice-announce").checked=t.voiceAnnounce),typeof t.coordBest=="number"&&(this.coordTrainerBest=t.coordBest,this.elCoordBestScore.textContent=String(t.coordBest))}catch{}}savePreferences(){try{const e={theme:this.theme,camera:this.currentCameraPreset,sound:this.audio.isEnabled(),mode:this.mode,difficulty:this.difficulty,timeControlSec:this.timeControlSec,autoFlip2P:this.autoFlip2P,coords:this.coordTrainerActive?this.coordRestoreVisible:document.getElementById("toggle-coords").checked,evalBar:document.getElementById("toggle-eval").checked,explorer:this.explorerEnabled,lightAngleDeg:this.lightAngleDeg,lightWarmth:this.lightWarmth,drawerCollapsed:this.elSideDrawer.classList.contains("collapsed"),ambience:this.ambienceMode,mood:this.atmosphereMood,threats:this.threatsEnabled,cinematic:this.cinematicEnabled,confirmMove:this.confirmMoveEnabled,voiceAnnounce:this.voiceAnnounceEnabled,coordBest:this.coordTrainerBest};window.localStorage.setItem(Nc,JSON.stringify(e))}catch{}}syncDrawerInset(e=!1){const n=this.zenMode||this.elSideDrawer.classList.contains("collapsed")||window.innerWidth<=720?0:this.elSideDrawer.offsetWidth+16;this.scene.setRightInsetPx(n,e)}clearPremove(){this.lichessPremove=null,this.scene.setPremove(null,null)}getPremoveTargets(e){const t=this.chess.get(e);if(!t)return[];const n=e.charCodeAt(0)-97,i=parseInt(e[1],10)-1,r="abcdefgh",o=[],a=(l,c)=>{if(l<0||l>7||c<0||c>7)return;const h=`${r[l]}${c+1}`,u=this.chess.get(h);o.push({to:h,isCapture:!!(u&&u.color!==t.color)})};if(t.type==="p"){const l=t.color==="w"?1:-1,c=t.color==="w"?1:6;a(n,i+l),i===c&&a(n,i+l*2),a(n-1,i+l),a(n+1,i+l)}else if(t.type==="n")for(const[l,c]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])a(n+l,i+c);else if(t.type==="k"){for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)(l!==0||c!==0)&&a(n+l,i+c);n===4&&(i===0||i===7)&&(a(2,i),a(6,i))}else{const l=[];(t.type==="b"||t.type==="q")&&l.push([1,1],[1,-1],[-1,1],[-1,-1]),(t.type==="r"||t.type==="q")&&l.push([1,0],[-1,0],[0,1],[0,-1]);for(const[c,h]of l)for(let u=1;u<8;u++){const d=n+c*u,f=i+h*u;if(d<0||d>7||f<0||f>7)break;a(d,f)}}return o}isChessDraw(){if(!this.chess.isDraw())return!1;if(this.lichessMode==="none"&&this.activeVariant==="koth"&&this.chess.isInsufficientMaterial()){const e=parseInt(this.chess.fen().split(" ")[4]??"0",10);return this.chess.isStalemate()||this.chess.isThreefoldRepetition()||e>=100}return!0}isChessTerminal(){return this.chess.isCheckmate()||this.isChessDraw()}isAiTurn(){if(this.lichessMode!=="none"||this.isChessTerminal()||this.flaggedWinner||this.kothWinner)return!1;const e=this.chess.turn();return this.mode==="ai-white"?e==="b":this.mode==="ai-black"?e==="w":this.mode==="ai-vs-ai"}isLichessGameActive(){return Ho(this.lichessGameStatus)}getActiveLichessColor(){return this.lichessStreamReady?this.lichessMyColor:this.lichessColorHint??this.chess.turn()}explainBlockedGrab(e){const t=this.chess.get(e);if(t){if(this.viewPly!==null){this.showToast("Viewing history — click Live or press → to resume");return}if(this.lichessMode==="tv"){this.showToast("Spectating Lichess TV — click Exit in the drawer to play");return}if(this.lichessMode==="game"){if(!this.isLichessGameActive()){this.showToast(`Lichess match ended (${this.lichessGameStatus})`);return}const n=this.getActiveLichessColor();t.color!==n&&this.showToast(`You are playing ${n==="w"?"White":"Black"} in this Lichess match`)}}}canInteractWithSquare(e){if(this.coordTrainerActive)return!0;if(this.viewPly!==null||this.isChessTerminal()||this.flaggedWinner||this.kothWinner||this.pendingPromotion||this.lichessMode==="tv")return!1;if(this.lichessMode==="puzzle"){if(this.puzzleSolved||this.puzzleBusy)return!1;const n=this.chess.get(e);return!!(n&&n.color===this.chess.turn())}if(this.lichessMode==="game"){if(!this.isLichessGameActive())return!1;const n=this.chess.get(e);return!!(n&&n.color===this.getActiveLichessColor())}if(this.isAiTurn()||this.aiThinking)return!1;const t=this.chess.get(e);return!!(t&&t.color===this.chess.turn())}computeCapturedForChess(e){const t={q:0,r:1,b:2,n:3,p:4,k:5},n=e.history({verbose:!0});if(n.length>0||this.lichessMode!=="tv"){const d=[],f=[];for(const g of n)if(g.captured){const v=g.captured;g.color==="w"?f.push(v):d.push(v)}return d.sort((g,v)=>t[g]-t[v]),f.sort((g,v)=>t[g]-t[v]),{white:d,black:f}}const i=e.board(),r={p:0,n:0,b:0,r:0,q:0,k:0},o={p:0,n:0,b:0,r:0,q:0,k:0};for(let d=0;d<8;d++)for(let f=0;f<8;f++){const g=i[d][f];g&&(g.color==="w"?r[g.type]++:o[g.type]++)}const a=Math.max(0,r.q-1)+Math.max(0,r.r-2)+Math.max(0,r.b-2)+Math.max(0,r.n-2),l=Math.max(0,o.q-1)+Math.max(0,o.r-2)+Math.max(0,o.b-2)+Math.max(0,o.n-2),c=["q","r","b","n","p"],h=[],u=[];for(const d of c){let f=Math.max(0,Dc[d]-r[d]),g=Math.max(0,Dc[d]-o[d]);d==="p"&&(f=Math.max(0,f-a),g=Math.max(0,g-l));for(let v=0;v<f;v++)h.push(d);for(let v=0;v<g;v++)u.push(d)}return{white:h,black:u}}computeCaptured(){return this.computeCapturedForChess(this.chess)}findKingSquare(e,t=this.chess){const n=t.board(),i="abcdefgh";for(let r=0;r<8;r++)for(let o=0;o<8;o++){const a=n[r][o];if(a&&a.type==="k"&&a.color===e)return`${i[o]}${8-r}`}return null}selectSquare(e){if(this.selectedSquare=e,!e){this.scene.setSelection(null,[]);return}if(this.lichessMode==="game"&&this.chess.turn()!==this.getActiveLichessColor()){this.scene.setSelection(e,this.getPremoveTargets(e));return}const n=this.chess.moves({square:e,verbose:!0}).map(i=>({to:i.to,isCapture:!!i.captured}));this.scene.setSelection(e,n)}isPromotionMove(e,t){const n=this.chess.get(e);if(!n||n.type!=="p")return!1;const i=t[1];return n.color==="w"&&i==="8"||n.color==="b"&&i==="1"}handleSquareClick(e){if(this.coordTrainerActive){this.handleCoordTrainerClick(e);return}if(this.viewPly!==null){this.showToast("Viewing history — click Live or press → to resume");return}if(this.isChessTerminal()||this.flaggedWinner||this.kothWinner||this.pendingPromotion||this.lichessMode==="tv"||this.puzzleBusy||this.puzzleSolved||this.isAiTurn()||this.aiThinking)return;const t=this.lichessMode==="game"?this.getActiveLichessColor():this.chess.turn();if(this.selectedSquare){if(this.selectedSquare===e){this.selectSquare(null);return}const n=this.chess.get(e);if(n&&n.color===t&&this.canInteractWithSquare(e)){this.audio.playPickup(),this.selectSquare(e);return}this.tryExecuteHumanMove(this.selectedSquare,e);return}this.canInteractWithSquare(e)?(this.audio.playPickup(),this.selectSquare(e)):this.lichessMode==="game"&&this.explainBlockedGrab(e)}handleDragMove(e,t){return this.tryExecuteHumanMove(e,t)}tryExecuteHumanMove(e,t){if(this.lichessMode==="game"&&this.chess.turn()!==this.getActiveLichessColor()){if(!this.isLichessGameActive())return!1;if(!this.getPremoveTargets(e).some(a=>a.to===t))return this.selectSquare(null),!1;const o=this.isPromotionMove(e,t)?"q":void 0;return this.lichessPremove={from:e,to:t,promotion:o},this.scene.setPremove(e,t),this.selectSquare(null),this.showToast(`Premove queued: ${e} → ${t} (Right-click to cancel)`),!1}const i=this.chess.moves({square:e,verbose:!0}).find(r=>r.to===t);return i?this.isPromotionMove(e,t)?(this.openPromotionModal(e,t,this.chess.turn()),!1):(this.scene.clearUserAnnotations(),this.lichessMode==="puzzle"?this.submitPuzzleMove(e,t):this.lichessMode==="game"?this.submitLichessMove(e,t):this.confirmMoveEnabled&&!this.isAiTurn()?(this.promptConfirmMove(e,t,void 0,i.san),this.selectSquare(null),!1):(this.executeMove(e,t),!0)):(this.selectSquare(null),!1)}animateAppliedMove(e){let t;if(e.captured)if(e.flags.includes("e")){const r=e.color==="w"?parseInt(e.to[1],10)-1:parseInt(e.to[1],10)+1;t=`${e.to[0]}${r}`}else t=e.to;const n=e.flags.includes("k")?"k":e.flags.includes("q")?"q":void 0,i=this.computeCaptured();if(this.scene.syncPosition(this.chess.board(),i.white,i.black,{animateMove:{from:e.from,to:e.to,piece:e.piece,color:e.color,captured:e.captured,capturedSquare:t,isCastle:n,promotion:e.promotion}}),e.promotion?this.audio.playPromote():n?this.audio.playCastle():e.captured?this.audio.playCapture(e.piece):this.audio.playPlace(e.piece,1),this.lichessMode!=="tv"&&this.audio.playClockPress(),this.isChessTerminal()||this.kothWinner?this.audio.playGameOver(!this.chess.isCheckmate()&&!this.kothWinner):this.chess.inCheck()&&this.audio.playCheck(),this.cinematicEnabled)if(this.chess.isCheckmate()||this.kothWinner){const r=this.kothWinner?this.findKingSquare(this.kothWinner):this.findKingSquare(this.chess.turn());r&&this.scene.triggerCinematicPulse(r,16240488)}else e.promotion?this.scene.triggerCinematicPulse(e.to,5428356):e.captured==="q"&&this.scene.triggerCinematicPulse(e.to,15891794);this.voiceAnnounceEnabled&&this.lichessMode!=="tv"&&this.speakMove(e.san)}executeMove(e,t,n){if(this.lichessMode==="puzzle")return this.submitPuzzleMove(e,t,n),null;if(this.lichessMode==="game")return this.submitLichessMove(e,t,n),null;const i=this.chess.move({from:e,to:t,promotion:n});if(!i)return null;if(this.hasMadeFirstMove||(this.hasMadeFirstMove=!0,this.elControlsHint.classList.add("faded")),this.timeControlSec>0&&this.timeIncrementSec>0&&(i.color==="w"?this.clockWhite+=this.timeIncrementSec:this.clockBlack+=this.timeIncrementSec),this.historyUci.push(i.from+i.to+(i.promotion??"")),this.selectSquare(null),this.scene.setHintMove(null,null),this.activeVariant==="koth"){const r=["d4","e4","d5","e5"];i.piece==="k"&&r.includes(i.to)&&(this.kothWinner=i.color)}if(this.animateAppliedMove(i),this.mode==="pvp"&&this.autoFlip2P&&!this.isChessTerminal()&&!this.kothWinner){const r=this.chess.turn()==="b";r!==this.isFlipped&&(this.isFlipped=r,this.scene.setFlipped(r))}return this.updateOverlays(),this.updateUI(),this.isChessTerminal()||this.kothWinner?setTimeout(()=>this.showGameOverModal(),550):this.isAiTurn()?this.scheduleAiMove():this.requestQuickEval(),i}openPromotionModal(e,t,n){this.pendingPromotion={from:e,to:t,color:n};const i=n==="w"?Lc:Ic;this.elPromoChoices.querySelectorAll(".promo-btn").forEach(r=>{const o=r.dataset.piece,a=r.querySelector(".promo-glyph");a&&(a.textContent=i[o])}),this.elPromoModal.classList.remove("hidden")}cancelPendingRequests(){this.currentReqId++,this.aiThinking=!1,this.aiTimeoutId!==null&&(window.clearTimeout(this.aiTimeoutId),this.aiTimeoutId=null),this.elAiSpinner.classList.add("hidden")}scheduleAiMove(){this.cancelPendingRequests(),this.aiThinking=!0,this.updateStatusHeader(),this.elAiSpinner.classList.remove("hidden");const e=++this.currentReqId,t=this.mode==="ai-vs-ai"?520:320;this.aiTimeoutId=window.setTimeout(()=>{if(this.aiTimeoutId=null,e!==this.currentReqId||this.isChessTerminal()||this.flaggedWinner||this.kothWinner)return;const n={id:e,type:"move",fen:this.chess.fen(),difficulty:this.difficulty,variant:this.activeVariant,historyUci:[...this.historyUci]};this.worker.postMessage(n)},t)}requestQuickEval(){if(this.isChessTerminal()||this.flaggedWinner||this.kothWinner)return;const t={id:++this.currentReqId,type:"eval",fen:this.chess.fen(),difficulty:"casual",variant:this.activeVariant};this.worker.postMessage(t)}requestHint(){if(this.lichessMode==="tv")return;if(this.lichessMode==="puzzle"&&this.puzzleData&&!this.puzzleSolved){const n=this.puzzleData.puzzle.solution[this.puzzleStep];n&&(this.scene.setHintMove(n.slice(0,2),n.slice(2,4)),this.showToast(`Puzzle Hint: ${n.slice(0,2)} → ${n.slice(2,4)}`));return}if(this.isChessTerminal()||this.flaggedWinner||this.kothWinner||this.aiThinking||this.isAiTurn())return;this.showToast("Calculating best move…");const t={id:++this.currentReqId,type:"hint",fen:this.chess.fen(),difficulty:"master",variant:this.activeVariant,historyUci:[...this.historyUci]};this.worker.postMessage(t)}requestGameReview(){const e=this.chess.history({verbose:!0});if(e.length===0){this.showToast("Play at least one move to analyze");return}this.elGameOverModal.classList.add("hidden"),this.elSideDrawer.classList.remove("collapsed"),this.syncDrawerInset(!1);let t;try{t=new bt(this.baseFen)}catch{t=new bt}const n=[t.fen()],i=[];for(const a of e)t.move({from:a.from,to:a.to,promotion:a.promotion}),n.push(t.fen()),i.push(a.san);this.reviewLoading=!0,this.elBtnAnalyzeGame.textContent="Analyzing…",this.elBtnAnalyzeGame.disabled=!0,this.showToast(`Analyzing ${i.length} plies…`);const o={id:++this.currentReqId,type:"review",fen:this.chess.fen(),difficulty:"club",variant:this.activeVariant,fens:n,sans:i};this.worker.postMessage(o)}renderGameReview(e){this.currentReview=e,this.reviewLoading=!1,this.elBtnAnalyzeGame.textContent="Analyze",this.elBtnAnalyzeGame.disabled=!1,this.elReviewSummary.classList.remove("hidden"),this.elReviewAccWhite.textContent=String(e.whiteAccuracy),this.elReviewAccBlack.textContent=String(e.blackAccuracy);const t=260,n=44,i=e.items,r=i.map((l,c)=>{const h=i.length===1?t/2:c/(i.length-1)*t,u=Math.tanh(Math.max(-900,Math.min(900,l.scoreCp))/420),d=n/2-u*(n/2-3);return{x:h,y:d,ply:l.ply}}),o=r.map((l,c)=>`${c===0?"M":"L"}${l.x.toFixed(1)},${l.y.toFixed(1)}`).join(" "),a=`${o} L${r[r.length-1].x.toFixed(1)},${n/2} L${r[0].x.toFixed(1)},${n/2} Z`;this.elReviewChart.innerHTML=`
      <line x1="0" y1="${n/2}" x2="${t}" y2="${n/2}" stroke="rgba(229,193,122,0.28)" stroke-dasharray="3,3" stroke-width="1" />
      <path d="${a}" fill="rgba(245,236,218,0.16)" />
      <path d="${o}" fill="none" stroke="#f0cc74" stroke-width="1.8" stroke-linejoin="round" />
    `,this.updateMovesList(),this.showToast(`Review ready — W ${e.whiteAccuracy}% · B ${e.blackAccuracy}%`)}scheduleExplorerFetch(){if(this.explorerDebounce!==null&&window.clearTimeout(this.explorerDebounce),!this.explorerEnabled||this.lichessMode==="puzzle"||this.chess.history().length>16){this.elExplorerBox.classList.add("hidden");return}const e=this.chess.fen();e===this.lastExplorerFen&&!this.elExplorerBox.classList.contains("hidden")||(this.explorerDebounce=window.setTimeout(async()=>{try{const t=await this.lichess.getMastersExplorer(e);this.lastExplorerFen=e,this.renderMastersExplorer(t.moves,t.white+t.draws+t.black)}catch{this.elExplorerBox.classList.add("hidden")}},320))}renderMastersExplorer(e,t){if(!this.explorerEnabled||!e.length){this.elExplorerBox.classList.add("hidden");return}this.elExplorerBox.classList.remove("hidden"),this.elExplorerTotal.textContent=t>1e3?`${(t/1e3).toFixed(1)}k games`:`${t} games`,this.elExplorerMoves.innerHTML=e.map(n=>{const i=Math.max(1,n.white+n.draws+n.black),r=n.white/i*100,o=n.draws/i*100,a=n.black/i*100,l=i>=1e3?`${(i/1e3).toFixed(1)}k`:String(i);return`<div class="explorer-row" data-uci="${n.uci}" data-san="${n.san}">
          <span class="explorer-san">${n.san}</span>
          <span class="explorer-cnt">${l}</span>
          <div class="wdl-bar" title="W ${r.toFixed(0)}% / D ${o.toFixed(0)}% / B ${a.toFixed(0)}%">
            <span class="wdl-w" style="width:${r.toFixed(1)}%"></span>
            <span class="wdl-d" style="width:${o.toFixed(1)}%"></span>
            <span class="wdl-b" style="width:${a.toFixed(1)}%"></span>
          </div>
        </div>`}).join(""),this.elExplorerMoves.querySelectorAll(".explorer-row").forEach(n=>{const i=n.dataset.uci;n.addEventListener("mouseenter",()=>{i.length>=4&&this.scene.setHintMove(i.slice(0,2),i.slice(2,4))}),n.addEventListener("mouseleave",()=>this.scene.setHintMove(null,null)),n.addEventListener("click",()=>{this.viewPly!==null&&this.setViewPly(null),this.lichessMode==="none"&&!this.isAiTurn()&&!this.isChessTerminal()&&!this.kothWinner?this.executeMove(i.slice(0,2),i.slice(2,4),i[4]||void 0):(this.scene.clearUserAnnotations(),this.scene.toggleUserArrow(i.slice(0,2),i.slice(2,4),5424253))})})}handleWorkerMessage(e){if(e.id===this.currentReqId){if(e.type==="review"&&e.review){this.renderGameReview(e.review);return}if(this.lastScoreCp=e.scoreCp,this.lastMateIn=e.mateIn,this.updateEvalBar(),e.type==="move"){this.aiThinking=!1,this.elAiSpinner.classList.add("hidden"),e.bestMove&&!this.isChessTerminal()&&!this.flaggedWinner&&!this.kothWinner&&this.executeMove(e.bestMove.from,e.bestMove.to,e.bestMove.promotion);return}e.type==="hint"&&e.bestMove&&(this.scene.setHintMove(e.bestMove.from,e.bestMove.to),this.showToast(`Hint: ${e.bestMove.from} → ${e.bestMove.to}`))}}updateOverlays(){const e=this.chess.history({verbose:!0});if(e.length>0){const t=e[e.length-1];this.scene.setLastMove(t.from,t.to)}else this.scene.setLastMove(null,null);this.chess.inCheck()?this.scene.setCheckSquare(this.findKingSquare(this.chess.turn())):this.scene.setCheckSquare(null),this.scene.setHillHighlight(this.activeVariant==="koth"),this.updateThreatOverlay()}syncEverything(e=!0){const t=this.computeCaptured();this.scene.syncPosition(this.chess.board(),t.white,t.black),this.scene.setSelection(null,[]),this.scene.setHintMove(null,null),this.updateOverlays(),this.updateUI(),e&&this.isAiTurn()&&this.scheduleAiMove()}updateStatusHeader(){if(this.elTurnDot.className="turn-dot",this.kothWinner){const n=this.kothWinner==="w"?"White Wins (Hill!)":"Black Wins (Hill!)";this.elTurnDot.classList.add(this.kothWinner==="w"?"white":"black"),this.elStatusText.textContent=n;return}if(this.flaggedWinner){const n=this.flaggedWinner==="w"?"White Wins (Time)":"Black Wins (Time)";this.elTurnDot.classList.add(this.flaggedWinner==="w"?"white":"black"),this.elStatusText.textContent=n;return}if(this.chess.isCheckmate()){const n=this.chess.turn()==="w"?"Black":"White";this.elTurnDot.classList.add("check"),this.elStatusText.textContent=`Checkmate · ${n} Wins`;return}if(this.isChessDraw()){this.elTurnDot.classList.add("white"),this.chess.isStalemate()?this.elStatusText.textContent="Draw · Stalemate":this.chess.isThreefoldRepetition()?this.elStatusText.textContent="Draw · Repetition":this.chess.isInsufficientMaterial()?this.elStatusText.textContent="Draw · Insufficient Material":this.elStatusText.textContent="Draw · 50-Move Rule";return}if(this.lichessMode==="tv"){this.elTurnDot.classList.add(this.chess.turn()==="w"?"white":"black"),this.elStatusText.textContent=`Lichess TV · ${this.chess.turn()==="w"?"White":"Black"} to Move`;return}if(this.lichessMode==="puzzle"){this.puzzleSolved?(this.elTurnDot.classList.add("white"),this.elStatusText.textContent="Puzzle Solved!"):(this.elTurnDot.classList.add(this.chess.turn()==="w"?"white":"black"),this.elStatusText.textContent=`Puzzle · Find Best Move (${this.chess.turn()==="w"?"White":"Black"})`);return}if(this.lichessMode==="game"&&!this.isLichessGameActive()){const n=Vo(this.lichessGameStatus,this.lichessWinner,this.lichessMyColor);this.lichessGameStatus==="mate"?this.elTurnDot.classList.add("check"):this.lichessWinner?this.elTurnDot.classList.add(this.lichessWinner==="w"?"white":"black"):this.elTurnDot.classList.add("white"),this.elStatusText.textContent=n.headerText;return}const e=this.chess.turn(),t=this.chess.inCheck();if(t?this.elTurnDot.classList.add("check"):this.elTurnDot.classList.add(e==="w"?"white":"black"),this.aiThinking)this.elStatusText.textContent=`${e==="w"?"White":"Black"} Thinking…`;else if(t)this.elStatusText.textContent=`${e==="w"?"White":"Black"} in Check`;else if(this.lichessMode==="game"){const n=this.getActiveLichessColor();this.elStatusText.textContent=e===n?"Lichess · Your Turn":"Lichess · Opponent's Turn"}else this.elStatusText.textContent=`${e==="w"?"White":"Black"} to Move`}updateEvalBar(){if(this.lastMateIn!==void 0){const i=this.lastMateIn>0;this.elEvalBarWhite.style.width=i?"100%":"0%",this.elEvalScore.textContent=this.lastMateIn===0?"MATE":`M${Math.abs(this.lastMateIn)}`;return}const e=Math.max(-900,Math.min(900,this.lastScoreCp)),t=50+50*Math.tanh(e/420);this.elEvalBarWhite.style.width=`${t.toFixed(1)}%`;const n=(this.lastScoreCp/100).toFixed(1);this.elEvalScore.textContent=this.lastScoreCp>0?`+${n}`:n}updatePlayerCards(){const e=this.computeCaptured(),t=this.chess.board();let n=0,i=0;for(let f=0;f<8;f++)for(let g=0;g<8;g++){const v=t[f][g];v&&(v.color==="w"?n+=Rc[v.type]:i+=Rc[v.type])}const r=n-i,o=this.isFlipped?"w":"b",a=this.isFlipped?"b":"w",l=f=>{if(this.lichessMode==="game")return f==="w"?this.lichessWhiteName:this.lichessBlackName;if(this.lichessMode==="tv")return f==="w"?this.tvWhiteName:this.tvBlackName;if(this.lichessMode==="puzzle"&&this.puzzleData){const v=f==="w"?"white":"black",m=this.puzzleData.game.players.find(p=>p.color===v);if(m)return`${m.name}${m.rating?` (${m.rating})`:""}`}if(this.mode==="ai-vs-ai")return`Atelier Engine (${Wo[this.difficulty]})`;if(this.mode==="pvp")return f==="w"?"Player 1 (White)":"Player 2 (Black)";const g=this.mode==="ai-white"?"w":"b";return f===g?`You (${f==="w"?"White":"Black"})`:`Atelier Engine (${Wo[this.difficulty]})`},c=(f,g)=>{const v=g==="w"?e.black:e.white,m=g==="w"?Ic:Lc,p=g==="w"?r:-r,M=v.map(x=>`<span>${m[x]}</span>`).join("");f.innerHTML=p>0?`${M}<span class="mat-diff">+${p}</span>`:M};this.elTopBadge.className=`player-badge ${o==="w"?"white":"black"}`,this.elTopBadge.textContent=o==="w"?"♔":"♚",this.elTopName.textContent=l(o),c(this.elTopCaptured,o),this.elBottomBadge.className=`player-badge ${a==="w"?"white":"black"}`,this.elBottomBadge.textContent=a==="w"?"♔":"♚",this.elBottomName.textContent=l(a),c(this.elBottomCaptured,a);const h=this.chess.turn(),u=this.lichessMode!=="game"||this.isLichessGameActive(),d=!this.isChessTerminal()&&!this.flaggedWinner&&!this.kothWinner&&u;this.elTopRow.classList.toggle("active-turn",d&&h===o),this.elBottomRow.classList.toggle("active-turn",d&&h===a),this.updateClockDisplays()}updateClockDisplays(){const e=this.isFlipped?"w":"b",t=this.isFlipped?"b":"w",n=this.isChessTerminal()||!!this.flaggedWinner||!!this.kothWinner;if(this.timeControlSec===0){this.elTopClock.textContent="∞",this.elBottomClock.textContent="∞",this.elTopClock.classList.remove("low-time"),this.elBottomClock.classList.remove("low-time"),this.scene.setClockState("∞","∞",n?null:this.chess.turn());return}const i=vr(this.clockWhite),r=vr(this.clockBlack),o=e==="w"?this.clockWhite:this.clockBlack,a=t==="w"?this.clockWhite:this.clockBlack;this.elTopClock.textContent=vr(o),this.elBottomClock.textContent=vr(a),this.elTopClock.classList.toggle("low-time",o<30),this.elBottomClock.classList.toggle("low-time",a<30);const l=this.lichessMode!=="game"||this.isLichessGameActive(),c=!n&&l;this.scene.setClockState(i,r,c?this.chess.turn():null)}setViewPly(e){const t=this.chess.history({verbose:!0});if(e===null||e>=t.length){this.viewPly=null,this.syncEverything(!1);return}const n=Math.max(0,e);this.viewPly=n,this.selectSquare(null),this.scene.setHintMove(null,null);let i;try{i=new bt(this.baseFen)}catch{i=new bt}let r=null;for(let a=0;a<n;a++){const l=t[a];r=i.move({from:l.from,to:l.to,promotion:l.promotion})??r}const o=this.computeCapturedForChess(i);this.scene.syncPosition(i.board(),o.white,o.black),r?this.scene.setLastMove(r.from,r.to):this.scene.setLastMove(null,null),this.scene.setCheckSquare(i.inCheck()?this.findKingSquare(i.turn(),i):null),this.updateThreatOverlay(),this.updateMovesList()}updateMovesList(){const e=this.chess.history(),t=e.length;this.lichessMode==="puzzle"&&this.puzzleData?this.elOpeningBanner.textContent=`Themes: ${this.puzzleData.puzzle.themes.slice(0,3).join(" · ")}`:this.lichessMode==="tv"?this.elOpeningBanner.textContent=`Lichess TV Live · ${Ss(e)}`:this.activeVariant==="chess960"?this.elOpeningBanner.textContent=`Chess960 · ${t===0?"Starting Position":`${Math.ceil(t/2)} Moves`}`:this.activeVariant==="koth"?this.elOpeningBanner.textContent=`King of the Hill · ${Ss(e)}`:this.activeOdds!=="none"?this.elOpeningBanner.textContent=`Odds (${this.activeOdds}) · ${Ss(e)}`:this.elOpeningBanner.textContent=Ss(e);const n=this.viewPly!==null&&t>0,i=n?this.viewPly:t;if(this.elReplayBanner.classList.toggle("hidden",!n),n&&(this.elReplayBannerText.textContent=i===0?"Viewing Starting Position":`Viewing Move ${Math.ceil(i/2)} (${i}/${t})`),this.elBtnReplayStart.disabled=t===0||i===0,this.elBtnReplayPrev.disabled=t===0||i===0,this.elBtnReplayNext.disabled=t===0||!n,this.elBtnReplayLive.disabled=t===0||!n,this.elBtnReplayLive.classList.toggle("live-active",n),e.length===0){this.elMovesList.innerHTML='<div class="moves-empty">Make a move to begin the match. Drag or click any piece.</div>';return}let r="";for(let o=0;o<e.length;o+=2){const a=Math.floor(o/2)+1,l=o+1,c=o+2,h=e[o],u=e[o+1],d=n&&i===l?" viewing":!n&&o===e.length-1?" latest":"",f=n&&i===c?" viewing":!n&&o+1===e.length-1?" latest":"",g=this.currentReview?.items[o],v=this.currentReview?.items[o+1],m=g&&gr[g.classification]?`<span class="cls-badge ${g.classification}">${gr[g.classification]}</span>`:"",p=v&&gr[v.classification]?`<span class="cls-badge ${v.classification}">${gr[v.classification]}</span>`:"";r+=`<div class="move-pair-row">
        <span class="move-num">${a}.</span>
        <span class="move-san${d}" data-ply="${l}">${h}${m}</span>
        <span class="move-san${f}"${u?` data-ply="${c}"`:""}>${u?`${u}${p}`:""}</span>
      </div>`}this.elMovesList.innerHTML=r,this.elMovesList.querySelectorAll(".move-san[data-ply]").forEach(o=>{o.addEventListener("click",()=>{const a=parseInt(o.dataset.ply,10);Number.isNaN(a)||this.setViewPly(a>=t?null:a)})}),n||(this.elMovesList.scrollTop=this.elMovesList.scrollHeight)}updateUI(){this.updateStatusHeader(),this.updatePlayerCards(),this.updateMovesList(),this.updateEvalBar(),this.elBtnUndo.disabled=this.lichessMode!=="none"||this.chess.history().length===0,this.elBtnHint.disabled=this.lichessMode==="tv"||this.lichessMode==="game"||this.isChessTerminal()||!!this.flaggedWinner||!!this.kothWinner||this.isAiTurn(),this.elRowDifficulty.style.display=this.lichessMode!=="none"||this.mode==="pvp"?"none":"flex",this.updateLichessDotAndBar(),this.scheduleExplorerFetch()}startClockLoop(){this.clockTimer!==null&&window.clearInterval(this.clockTimer),this.clockTimer=window.setInterval(()=>{this.checkLichessStreamHealth(),!(this.lichessMode==="puzzle"||this.lichessMode==="none"&&this.timeControlSec===0||this.lichessMode==="none"&&this.chess.history().length===0||this.isChessTerminal()||this.flaggedWinner||this.kothWinner)&&(this.lichessMode==="game"&&(!this.isLichessGameActive()||this.lichessAppliedMoves.length<2)||(this.chess.turn()==="w"?(this.clockWhite=Math.max(0,this.clockWhite-1),this.clockWhite===0&&this.lichessMode==="none"&&this.handleTimeout("b")):(this.clockBlack=Math.max(0,this.clockBlack-1),this.clockBlack===0&&this.lichessMode==="none"&&this.handleTimeout("w")),this.updateClockDisplays()))},1e3)}handleTimeout(e){this.flaggedWinner=e,this.cancelPendingRequests(),this.audio.playGameOver(!1),this.updateUI(),this.showGameOverModal()}showGameOverModal(){let e="Game Over",t="",n="♔";if(this.lichessMode==="game"&&!this.isLichessGameActive()){const o=Vo(this.lichessGameStatus,this.lichessWinner,this.lichessMyColor);e=o.title,t=o.subtitle,n=o.crown}else if(this.kothWinner)e="King of the Hill!",t=`${this.kothWinner==="w"?"White":"Black"} reached the center throne`,n=this.kothWinner==="w"?"♔":"♚";else if(this.flaggedWinner)e="Time Expired",t=`${this.flaggedWinner==="w"?"White":"Black"} wins on the clock`,n=this.flaggedWinner==="w"?"♔":"♚";else if(this.chess.isCheckmate()){const o=this.chess.turn()==="w"?"Black":"White";e="Checkmate",t=`${o} claims victory`,n=o==="White"?"♔":"♚"}else e="Draw",n="½",this.chess.isStalemate()?t="Stalemate — no legal moves remain":this.chess.isThreefoldRepetition()?t="Threefold repetition":this.chess.isInsufficientMaterial()?t="Insufficient mating material":t="Fifty-move rule";const i=Math.ceil(this.chess.history().length/2),r=Ss(this.chess.history());this.elGameOverCrown.textContent=n,this.elGameOverTitle.textContent=e,this.elGameOverSubtitle.textContent=t,this.elGameOverStats.innerHTML=`
      <div class="stat-chip"><div class="val">${i}</div><div class="lbl">Moves</div></div>
      <div class="stat-chip"><div class="val">${this.elEvalScore.textContent}</div><div class="lbl">Eval</div></div>
      <div class="stat-chip"><div class="val">${r.split("·")[0].trim().slice(0,10)}</div><div class="lbl">Opening</div></div>
    `,document.getElementById("btn-rematch").textContent=this.lichessMode==="game"?"Rematch":"Play Again",this.elGameOverModal.classList.remove("hidden")}newGame(e){this.stopMuseumAutoPlay(),this.stopCoordTrainer(),this.clearPendingConfirmMove(),this.exitLichessMode(!1),this.cancelPendingRequests();const t=this.mode==="ai-black"?"b":"w";let n=e??fn;e||(this.activeVariant==="chess960"?n=fv():this.activeOdds!=="none"&&(n=pv(this.activeOdds,t))),this.chess=new bt(n),this.baseFen=n,this.currentReview=null,this.elReviewSummary.classList.add("hidden"),this.viewPly=null,this.clearPremove(),this.scene.clearUserAnnotations(),this.historyUci=[],this.flaggedWinner=null,this.kothWinner=null,this.lichessWinner=null,this.lichessGameOverShown=!1,this.pendingPromotion=null,this.selectedSquare=null,this.lastScoreCp=0,this.lastMateIn=void 0,this.clockWhite=this.timeControlSec,this.clockBlack=this.timeControlSec,this.elPromoModal.classList.add("hidden"),this.elGameOverModal.classList.add("hidden"),this.museumMode="none",this.updateMuseumBar(),this.updateVariantBadge();const i=this.mode==="ai-black";i!==this.isFlipped&&(this.isFlipped=i,this.scene.setFlipped(i)),this.syncEverything(!0);const r=this.activeVariant==="chess960"?"New Chess960 match started":this.activeVariant==="koth"?"New King of the Hill match started":this.activeOdds!=="none"?"New odds match started":"New match started";this.showToast(r)}undoMove(){if(this.chess.history().length===0)return;this.cancelPendingRequests(),this.viewPly=null,this.scene.clearUserAnnotations(),this.flaggedWinner=null,this.kothWinner=null,this.currentReview=null,this.elReviewSummary.classList.add("hidden"),this.pendingPromotion=null,this.elPromoModal.classList.add("hidden"),this.elGameOverModal.classList.add("hidden");const e=()=>{this.chess.undo(),this.historyUci.pop()};if(this.mode==="ai-white"||this.mode==="ai-black"){const t=this.mode==="ai-white"?"w":"b";e(),this.chess.turn()!==t&&this.chess.history().length>0&&e()}else e();this.syncEverything(!1),this.requestQuickEval(),this.showToast("Move undone")}setTheme(e){this.theme=e;const t=Ur(e);this.scene.setTheme(e),this.audio.setMaterial(t.audioMaterial),this.elThemeSubtitle.textContent=t.subtitle,document.querySelectorAll(".swatch-btn").forEach(n=>{n.classList.toggle("active",n.dataset.theme===e)}),this.savePreferences()}setCameraPreset(e){this.currentCameraPreset=e,this.scene.setCameraPreset(e),document.querySelectorAll(".seg-btn").forEach(t=>{t.classList.toggle("active",t.dataset.cam===e)}),this.savePreferences()}flipBoard(){this.isFlipped=!this.isFlipped,this.scene.setFlipped(this.isFlipped),this.updatePlayerCards()}toggleSound(){const e=!this.audio.isEnabled();this.audio.setEnabled(e),this.elSoundOn.classList.toggle("hidden",!e),this.elSoundOff.classList.toggle("hidden",e),this.elBtnSound.setAttribute("aria-pressed",String(e)),this.savePreferences(),this.showToast(e?"Audio enabled":"Audio muted")}showToast(e,t=2400){this.elToast.textContent=e,this.elToast.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.add("hidden")},t)}openStudioModal(e="atmosphere"){this.elStudioModal.classList.remove("hidden"),this.setStudioTab(e)}closeStudioModal(){this.elStudioModal.classList.add("hidden")}setStudioTab(e){document.querySelectorAll(".studio-tab").forEach(t=>{t.classList.toggle("active",t.dataset.studioTab===e)}),document.getElementById("studio-tab-atmosphere").classList.toggle("hidden",e!=="atmosphere"),document.getElementById("studio-tab-training").classList.toggle("hidden",e!=="training"),document.getElementById("studio-tab-variants").classList.toggle("hidden",e!=="variants")}toggleZenMode(e){this.zenMode=typeof e=="boolean"?e:!this.zenMode,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),document.body.classList.toggle("zen-mode",this.zenMode),this.elZenExitBar.classList.toggle("hidden",!this.zenMode),this.zenMode&&this.closeStudioModal(),this.syncDrawerInset(!1),this.showToast(this.zenMode?"Zen mode enabled (Press Z or Esc to exit)":"Zen mode exited")}captureSnapshot(){try{const e=this.scene.captureSnapshotDataUrl(),t=document.createElement("a");t.download=`grandmaster-atelier-${Date.now()}.png`,t.href=e,t.click(),this.showToast("Studio photo snapshot saved (PNG)")}catch{this.showToast("Snapshot capture failed")}}setAtmosphereMood(e){this.atmosphereMood=e,this.scene.setAtmosphereMood(e),document.querySelectorAll(".mood-btn").forEach(t=>{t.classList.toggle("active",t.dataset.mood===e)}),this.savePreferences(),this.showToast(`Mood: ${e==="morning"?"Morning":e==="golden"?"Golden Hour":"Candlelight"}`)}setAmbience(e){this.ambienceMode=e,this.audio.setAmbience(e),document.querySelectorAll(".ambience-btn").forEach(n=>{n.classList.toggle("active",n.dataset.ambience===e)}),this.savePreferences();const t=e==="off"?"Ambience off":e==="rain"?"Rain on windowpanes":e==="fireplace"?"Fireplace crackle":"Quiet study clock";this.showToast(t)}speakMove(e){if("speechSynthesis"in window)try{window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(mv(e));t.rate=1.02,t.pitch=1,t.volume=.85,window.speechSynthesis.speak(t)}catch{}}toggleVoiceInput(){const e=window.SpeechRecognition||window.webkitSpeechRecognition;if(!e){this.showToast("Voice input is not supported in this browser");return}if(this.voiceListening&&this.voiceRecognition){this.voiceRecognition.stop(),this.voiceListening=!1,this.elBtnVoiceInput.classList.remove("listening");return}const t=new e;t.lang="en-US",t.interimResults=!1,t.maxAlternatives=3,t.onresult=n=>{const i=[];for(let r=0;r<n.results[0].length;r++)i.push(n.results[0][r].transcript);this.handleSpokenMove(i)},t.onerror=()=>{this.showToast("Could not hear move — try again")},t.onend=()=>{this.voiceListening=!1,this.elBtnVoiceInput.classList.remove("listening")},this.voiceRecognition=t,this.voiceListening=!0,this.elBtnVoiceInput.classList.add("listening"),this.showToast('Listening… speak a move (e.g. "Knight F3" or "e4")');try{t.start()}catch{this.voiceListening=!1,this.elBtnVoiceInput.classList.remove("listening")}}handleSpokenMove(e){if(this.isChessTerminal()||this.flaggedWinner||this.kothWinner||this.viewPly!==null||this.isAiTurn()||this.lichessMode==="tv")return;const t=this.chess.moves({verbose:!0}),n=i=>i.toLowerCase().replace(/castle\s*queen\s*side|long\s*castle/g,"o-o-o").replace(/castle\s*king\s*side|short\s*castle|castles?/g,"o-o").replace(/\bknight\b|\bnight\b|\bhorse\b/g,"n").replace(/\bbishop\b/g,"b").replace(/\brook\b|\btower\b|\bcastle\b/g,"r").replace(/\bqueen\b/g,"q").replace(/\bking\b/g,"k").replace(/\bpawn\b/g,"").replace(/\btakes\b|\bcaptures\b|\bto\b|\bmove\b/g,"").replace(/\bfor\b|\bfour\b/g,"4").replace(/\btoo\b|\btwo\b/g,"2").replace(/\bone\b|\bwon\b/g,"1").replace(/\bthree\b|\btree\b/g,"3").replace(/\bfive\b/g,"5").replace(/\bsix\b/g,"6").replace(/\bseven\b/g,"7").replace(/\beight\b|\bate\b/g,"8").replace(/\s+/g,"").replace(/[^a-h1-8noqrk-]/g,"");for(const i of e){const r=n(i),o=t.find(a=>a.san.toLowerCase().replace(/[+#x=]/g,"")===r||(a.from+a.to).toLowerCase()===r);if(o){this.showToast(`Voice move: ${o.san}`),this.executeMove(o.from,o.to,o.promotion);return}}this.showToast(`Unrecognized move: "${e[0]}"`)}promptConfirmMove(e,t,n,i){this.pendingConfirmMove={from:e,to:t,promotion:n,label:i},this.elConfirmMoveText.textContent=`Confirm move: ${i} (${e} → ${t})?`,this.elConfirmMoveBar.classList.remove("hidden")}clearPendingConfirmMove(){this.pendingConfirmMove=null,this.elConfirmMoveBar.classList.add("hidden")}updateThreatOverlay(){if(!this.threatsEnabled||this.coordTrainerActive){this.scene.setThreatSquares([],[]);return}const e=this.getBoardChessForCurrentView(),t=e.board(),n="abcdefgh",i=[];for(let o=0;o<8;o++)for(let a=0;a<8;a++){const l=t[o][a];if(!l||l.type==="k")continue;const c=`${n[a]}${8-o}`,h=l.color==="w"?"b":"w";if(!e.isAttacked(c,h))continue;e.isAttacked(c,l.color)||i.push(c)}const r=[];if(this.hoveredSquare){const o=this.hoveredSquare,a=e.get(o);if(a)try{const c=new bt(e.fen()).fen().split(" ");c[1]=a.color,c[3]="-";const u=new bt(c.join(" ")).moves({square:o,verbose:!0});for(const d of u)r.push(d.to)}catch{}}this.scene.setThreatSquares(i,r)}getBoardChessForCurrentView(){if(this.viewPly===null)return this.chess;const e=this.chess.history({verbose:!0});let t;try{t=new bt(this.baseFen)}catch{t=new bt}for(let n=0;n<Math.min(this.viewPly,e.length);n++){const i=e[n];t.move({from:i.from,to:i.to,promotion:i.promotion})}return t}populateStudioLists(){const e=document.getElementById("museum-games-list");e.innerHTML=Ac.map(n=>`<button class="studio-item-card" data-museum-id="${n.id}">
        <div class="studio-item-title">${n.title}</div>
        <div class="studio-item-meta">${n.players} · ${n.year}</div>
        <div class="studio-item-sub">${n.description}</div>
      </button>`).join(""),e.querySelectorAll("[data-museum-id]").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.museumId,r=Ac.find(o=>o.id===i);r&&this.loadFamousGame(r)})});const t=document.getElementById("endgame-drills-list");t.innerHTML=Cc.map(n=>`<button class="studio-item-card" data-drill-id="${n.id}">
        <div class="studio-item-title">${n.title}</div>
        <div class="studio-item-meta">${n.difficulty} · ${n.side==="w"?"White to move":"Black to move"}</div>
        <div class="studio-item-sub">${n.description}</div>
      </button>`).join(""),t.querySelectorAll("[data-drill-id]").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.drillId,r=Cc.find(o=>o.id===i);r&&this.loadEndgameDrill(r)})})}updateMuseumBar(){if(this.museumMode==="none"){this.elMuseumBar.classList.add("hidden");return}this.elMuseumBar.classList.remove("hidden"),this.elMuseumBadge.textContent=this.museumMode==="game"?"MUSEUM":"DRILL",this.elMuseumBarTitle.textContent=this.activeMuseumTitle,this.elBtnMuseumAutoplay.classList.toggle("hidden",this.museumMode!=="game"),this.elBtnMuseumPlayfrom.classList.toggle("hidden",this.museumMode!=="game"),this.elBtnMuseumAutoplay.textContent=this.museumAutoPlayTimer!==null?"Pause":"Auto-Play"}loadFamousGame(e){this.stopMuseumAutoPlay(),this.stopCoordTrainer(),this.exitLichessMode(!1),this.cancelPendingRequests(),this.closeStudioModal(),this.elGameOverModal.classList.add("hidden");const t=new bt,n=[];for(const i of e.moves){const r=t.move(i);if(!r){this.showToast(`Failed loading move ${i} in ${e.title}`);return}n.push(r.from+r.to+(r.promotion??""))}this.activeVariant="standard",this.activeOdds="none",this.updateVariantBadge(),this.chess=t,this.baseFen=fn,this.historyUci=n,this.currentReview=null,this.elReviewSummary.classList.add("hidden"),this.kothWinner=null,this.flaggedWinner=null,this.museumMode="game",this.activeMuseumTitle=`${e.title} (${e.year})`,this.updateMuseumBar(),this.setViewPly(0),this.updateUI(),this.showToast(`Loaded ${e.title} — click Auto-Play or press → to step through`)}toggleMuseumAutoPlay(){if(this.museumAutoPlayTimer!==null){this.stopMuseumAutoPlay();return}this.chess.history().length!==0&&(this.viewPly===null&&this.setViewPly(0),this.museumAutoPlayTimer=window.setInterval(()=>{const t=this.chess.history().length,n=this.viewPly??t;if(n>=t){this.stopMuseumAutoPlay(),this.showToast("Reached end of game");return}const i=n+1,o=this.chess.history({verbose:!0})[i-1];this.viewPly=i>=t?null:i;const a=this.getBoardChessForCurrentView(),l=this.computeCapturedForChess(a);if(o){let c;if(o.captured)if(o.flags.includes("e")){const h=o.color==="w"?parseInt(o.to[1],10)-1:parseInt(o.to[1],10)+1;c=`${o.to[0]}${h}`}else c=o.to;this.scene.syncPosition(a.board(),l.white,l.black,{animateMove:{from:o.from,to:o.to,piece:o.piece,color:o.color,captured:o.captured,capturedSquare:c,isCastle:o.flags.includes("k")?"k":o.flags.includes("q")?"q":void 0,promotion:o.promotion}}),o.captured?this.audio.playCapture(o.piece):this.audio.playPlace(o.piece,.9),this.scene.setLastMove(o.from,o.to),this.scene.setCheckSquare(a.inCheck()?this.findKingSquare(a.turn(),a):null),this.voiceAnnounceEnabled&&this.speakMove(o.san)}this.updateMovesList(),this.updateThreatOverlay()},1250),this.updateMuseumBar())}stopMuseumAutoPlay(){this.museumAutoPlayTimer!==null&&(window.clearInterval(this.museumAutoPlayTimer),this.museumAutoPlayTimer=null),this.updateMuseumBar()}playFromMuseumPosition(){this.stopMuseumAutoPlay();const e=this.getBoardChessForCurrentView(),t=e.fen();this.museumMode="none",this.updateMuseumBar(),this.mode=e.turn()==="w"?"ai-white":"ai-black",document.getElementById("select-mode").value=this.mode,this.newGame(t),this.showToast("Playing from this historic position vs Engine")}loadEndgameDrill(e){this.stopMuseumAutoPlay(),this.stopCoordTrainer(),this.exitLichessMode(!1),this.closeStudioModal(),this.activeVariant="standard",this.activeOdds="none",this.mode=e.side==="w"?"ai-white":"ai-black",document.getElementById("select-mode").value=this.mode,this.newGame(e.fen),this.museumMode="drill",this.activeMuseumTitle=`${e.title} — ${e.goal}`,this.updateMuseumBar(),this.showToast(`Drill: ${e.title} (${e.goal})`)}importPgnOrFen(){const e=this.elInputPgnFen.value.trim();if(!e){this.showToast("Paste a FEN or PGN first");return}if(/^[pnbrqkPNBRQK1-8/]+(\s+[wb])/.test(e))try{const t=new bt(e);this.activeVariant==="chess960"&&(this.activeVariant="standard"),this.activeOdds="none",this.closeStudioModal(),this.newGame(t.fen()),this.showToast("FEN position loaded");return}catch{this.showToast("Invalid FEN string");return}try{const t=new bt;if(t.loadPgn(e),t.history().length===0){this.showToast("No valid moves found in PGN");return}this.stopMuseumAutoPlay(),this.exitLichessMode(!1),this.cancelPendingRequests(),this.closeStudioModal(),this.activeVariant="standard",this.activeOdds="none",this.updateVariantBadge(),this.chess=t,this.currentReview=null,this.elReviewSummary.classList.add("hidden");const n=t.history({verbose:!0}),i=t.getHeaders().FEN;this.baseFen=n[0]?.before?Jn(n[0].before):i?Jn(i):fn,this.historyUci=n.map(r=>r.from+r.to+(r.promotion??"")),this.viewPly=null,this.kothWinner=null,this.flaggedWinner=null,this.museumMode="game",this.activeMuseumTitle="Imported PGN Game",this.updateMuseumBar(),this.syncEverything(!1),this.showToast(`Loaded PGN (${t.history().length} plies)`)}catch{this.showToast("Could not parse PGN or FEN")}}startCoordTrainer(){this.stopMuseumAutoPlay(),this.closeStudioModal(),this.coordTrainerActive=!0,this.coordTrainerScore=0,this.coordTrainerTime=30;const e=document.getElementById("toggle-coords");this.coordRestoreVisible=e.checked,this.scene.setCoordinatesVisible(!1),this.elCoordHud.classList.remove("hidden"),this.elCoordScore.textContent="0",this.elCoordTimer.textContent="30s",this.pickNextCoordTarget(),this.coordTrainerTimer!==null&&window.clearInterval(this.coordTrainerTimer),this.coordTrainerTimer=window.setInterval(()=>{if(this.coordTrainerTime--,this.elCoordTimer.textContent=`${Math.max(0,this.coordTrainerTime)}s`,this.coordTrainerTime<=0){const t=this.coordTrainerScore;t>this.coordTrainerBest&&(this.coordTrainerBest=t,this.elCoordBestScore.textContent=String(t),this.savePreferences()),this.stopCoordTrainer(),this.audio.playPromote(),this.showToast(`Time's up! Score: ${t} (Best: ${this.coordTrainerBest})`)}},1e3)}stopCoordTrainer(){this.coordTrainerActive&&(this.coordTrainerActive=!1,this.coordTrainerTimer!==null&&(window.clearInterval(this.coordTrainerTimer),this.coordTrainerTimer=null),this.elCoordHud.classList.add("hidden"),this.scene.setCoordinatesVisible(this.coordRestoreVisible))}pickNextCoordTarget(){const e="abcdefgh";let t=this.coordTrainerTarget;for(;t===this.coordTrainerTarget;)t=`${e[Math.floor(Math.random()*8)]}${1+Math.floor(Math.random()*8)}`;this.coordTrainerTarget=t,this.elCoordTarget.textContent=t.toUpperCase()}handleCoordTrainerClick(e){const t=e===this.coordTrainerTarget;this.scene.flashSquare(e,t),t?(this.coordTrainerScore++,this.elCoordScore.textContent=String(this.coordTrainerScore),this.audio.playPromote(),this.pickNextCoordTarget()):(this.audio.playCheck(),this.showToast(`That was ${e.toUpperCase()} — find ${this.coordTrainerTarget.toUpperCase()}`))}updateVariantBadge(){const e=this.activeVariant==="chess960"?"Chess960":this.activeVariant==="koth"?"King of the Hill":this.activeOdds!=="none"?`Odds (${this.activeOdds})`:"Standard";this.elActiveVariantBadge.textContent=e,document.getElementById("btn-var-standard")?.classList.toggle("active",this.activeVariant==="standard"&&this.activeOdds==="none"),document.getElementById("btn-var-chess960")?.classList.toggle("active",this.activeVariant==="chess960"),document.getElementById("btn-var-koth")?.classList.toggle("active",this.activeVariant==="koth");const t=document.getElementById("select-odds");t&&(t.value=this.activeOdds),this.scene.setHillHighlight(this.activeVariant==="koth")}updateLichessDotAndBar(){if(this.elLichessDot.className="lichess-dot",this.lichessMode!=="none"?this.elLichessDot.classList.add("live"):this.lichessAccount&&this.elLichessDot.classList.add("connected"),this.lichessMode==="none"){this.elLichessLiveBar.classList.add("hidden");return}this.elLichessLiveBar.classList.remove("hidden");const e=this.lichessMode==="game"&&this.isLichessGameActive();if(this.elBtnLichessDraw.classList.toggle("hidden",!e||this.lichessAppliedMoves.length<2),this.elBtnLichessResign.classList.toggle("hidden",!e),this.elBtnLichessTakeback.classList.toggle("hidden",!e||this.lichessAppliedMoves.length===0),this.elBtnLichessRematch.classList.toggle("hidden",this.lichessMode!=="game"||this.isLichessGameActive()),this.elBtnLichessChatToggle.classList.toggle("hidden",this.lichessMode!=="game"),this.elBtnLichessRetry.classList.toggle("hidden",this.lichessMode!=="puzzle"),this.elBtnLichessNextPuzzle.classList.toggle("hidden",this.lichessMode!=="puzzle"),this.lichessMode!=="game"&&this.elLichessChatBox.classList.add("hidden"),this.lichessMode==="game"){const t=this.lichessGameReconnectTimer!==null&&this.isLichessGameActive();this.elLichessLiveBadge.textContent=t?"LICHESS · RECONNECTING…":this.isLichessGameActive()?"LICHESS LIVE":`LICHESS · ${this.lichessGameStatus.toUpperCase()}`,this.elLichessGameLink.href=this.lichessGameId?`https://lichess.org/${this.lichessGameId}`:"https://lichess.org",this.elBtnLichessResign.textContent=this.lichessAppliedMoves.length<2?"Abort":"Resign"}else if(this.lichessMode==="tv")this.elLichessLiveBadge.textContent="LICHESS TV · LIVE",this.elLichessGameLink.href=this.tvGameId?`https://lichess.org/${this.tvGameId}`:"https://lichess.org/tv";else if(this.lichessMode==="puzzle"){const t=this.puzzleData?.puzzle.rating??"";this.elLichessLiveBadge.textContent=`DAILY PUZZLE${t?` · ${t}`:""}`,this.elLichessGameLink.href=this.puzzleData?`https://lichess.org/training/${this.puzzleData.puzzle.id}`:"https://lichess.org/training/daily"}}openLichessModal(){this.elLichessModal.classList.remove("hidden"),this.lichessAccount&&this.refreshOngoingGames()}closeLichessModal(){this.elLichessModal.classList.add("hidden")}clearSavedActiveLichessGame(){try{window.localStorage.removeItem(Vi),window.sessionStorage.removeItem(Vi)}catch{}}getSavedActiveLichessGame(){try{return window.localStorage.getItem(Vi)||window.sessionStorage.getItem(Vi)}catch{return null}}saveActiveLichessGame(e){try{window.localStorage.setItem(Vi,e),window.sessionStorage.setItem(Vi,e)}catch{}}wakeLichessConnections(){if(!this.lichessAccount&&this.lichess.getToken()){this.restoreLichessSession(0);return}if(this.lichessAccount&&this.lichessEventReconnectTimer!==null&&this.startLichessEventStream(),this.lichessMode==="game"&&this.lichessGameId&&this.isLichessGameActive()){const e=this.lichessLastChunkAt>0&&Date.now()-this.lichessLastChunkAt>12e3;(this.lichessGameReconnectTimer!==null||e)&&this.joinLichessGame(this.lichessGameId,!0)}else this.lichessMode==="tv"&&this.tvReconnectTimer!==null&&this.startLichessTv(!0)}checkLichessStreamHealth(){!this.lichessAccount&&this.lichess.getToken()&&this.lichessRestoreTimer===null&&this.restoreLichessSession(1),this.lichessMode==="game"&&this.lichessGameId&&this.isLichessGameActive()&&this.lichessGameReconnectTimer===null&&this.lichessLastChunkAt>0&&Date.now()-this.lichessLastChunkAt>2e4&&this.joinLichessGame(this.lichessGameId,!0)}async restoreLichessSession(e=0){if(this.lichessRestoreTimer!==null&&(window.clearTimeout(this.lichessRestoreTimer),this.lichessRestoreTimer=null),!!this.lichess.getToken())try{const t=await this.lichess.getAccount();this.setLichessAccount(t)}catch(t){if(t instanceof pn&&t.status===401){this.lichess.setToken(null),this.setLichessAccount(null),this.showToast("Lichess token expired or invalid — please reconnect");return}e===0&&this.showToast("Lichess unreachable — retrying…");const i=t instanceof pn&&t.status===429?12e3:Math.min(15e3,2500*2**Math.min(3,e));this.lichessRestoreTimer=window.setTimeout(()=>{this.lichessRestoreTimer=null,this.restoreLichessSession(e+1)},i)}}setLichessAccount(e){if(this.lichessAccount=e,this.elLichessAuthDisconn.classList.toggle("hidden",!!e),this.elLichessAuthConn.classList.toggle("hidden",!e),this.elLichessAuthError.classList.add("hidden"),e){this.elLichessUsername.textContent=e.username;const t=e.perfs?.rapid?.rating??e.perfs?.blitz?.rating??e.perfs?.classical?.rating;this.elLichessRating.textContent=t?`(${t})`:"",this.startLichessEventStream(),this.refreshOngoingGames(!0)}else this.lichessRestoreTimer!==null&&(window.clearTimeout(this.lichessRestoreTimer),this.lichessRestoreTimer=null),this.lichessEventReconnectTimer!==null&&(window.clearTimeout(this.lichessEventReconnectTimer),this.lichessEventReconnectTimer=null),this.clearSavedActiveLichessGame(),this.lichessEventAbort?.abort(),this.lichessEventAbort=null,this.lichessSeekAbort?.abort(),this.lichessSeekAbort=null,this.elBtnLichessSeek.textContent="Seek Rapid Match";this.updateLichessDotAndBar(),this.scheduleExplorerFetch()}startLichessEventStream(){this.lichessEventReconnectTimer!==null&&(window.clearTimeout(this.lichessEventReconnectTimer),this.lichessEventReconnectTimer=null),this.lichessEventAbort?.abort();const e=new AbortController;this.lichessEventAbort=e;const t=n=>{if(e.signal.aborted||!this.lichessAccount)return;if(n instanceof pn&&n.status===401){this.lichess.setToken(null),this.setLichessAccount(null),this.showToast("Lichess token expired or invalid — please reconnect");return}this.lichessEventRetries++;const r=n instanceof pn&&n.status===429?1e4:!n&&this.lichessEventRetries===1?800:Math.min(2e4,1500*2**Math.min(4,this.lichessEventRetries-1));this.lichessEventReconnectTimer=window.setTimeout(()=>{this.lichessEventReconnectTimer=null,this.lichessAccount&&this.startLichessEventStream()},r)};this.lichess.streamEvents(n=>{if(this.lichessEventRetries=0,n.type==="gameStart"){const i=n.game,r=Mn(i);r&&(r!==this.lichessGameId?(this.lichessSeekAbort?.abort(),this.lichessSeekAbort=null,this.elBtnLichessSeek.textContent="Seek Rapid Match",this.closeLichessModal(),this.joinLichessGame(r,!1,{color:i?.color,fen:i?.fen})):(this.lichessGameReconnectTimer!==null||!this.lichessStreamReady)&&this.joinLichessGame(r,!0,{color:i?.color,fen:i?.fen}))}else if(n.type==="gameFinish"){const i=n.game,r=Mn(i);this.lichessMode==="game"&&r&&r===this.lichessGameId&&!this.lichessGameOverShown&&(i?.status?.name?this.lichessGameStatus=i.status.name:this.isLichessGameActive()&&(this.lichessGameStatus="finished"),i?.winner==="white"?this.lichessWinner="w":i?.winner==="black"&&(this.lichessWinner="b"),this.clearSavedActiveLichessGame(),this.clearPremove(),this.updateUI(),this.triggerLichessGameOver(!1)),this.refreshOngoingGames()}else if(n.type==="challenge"){const i=n.challenge;i?.id&&(this.pendingChallenge={id:i.id,challenger:`${i.challenger?.name??"Opponent"}${i.challenger?.rating?` (${i.challenger.rating})`:""}`,meta:`${i.timeControl?.show??"Standard"} · ${i.rated?"Rated":"Casual"}`},this.elChallengeTitle.textContent=`Challenge from ${this.pendingChallenge.challenger}`,this.elChallengeMeta.textContent=this.pendingChallenge.meta,this.elChallengeCard.classList.remove("hidden"),this.showToast(`Incoming challenge from ${i.challenger?.name??"opponent"}`))}},e.signal,n=>t(n),()=>t())}async refreshOngoingGames(e=!1){if(this.lichessAccount)try{const t=await this.lichess.getOngoingGames();if(this.renderOngoingGames(t),e&&this.lichessMode==="none"){const n=this.getSavedActiveLichessGame(),i=n?t.find(r=>Mn(r)===n):void 0;if(n&&i){this.closeLichessModal(),this.joinLichessGame(n,!0,{color:i.color,fen:i.fen}),this.showToast("Reconnected to live Lichess game");return}if(n&&!i&&this.clearSavedActiveLichessGame(),t.length===1){const r=t[0],o=Mn(r);o&&(this.closeLichessModal(),this.joinLichessGame(o,!1,{color:r.color,fen:r.fen}))}}}catch{this.elLichessOngoingList.innerHTML='<div class="moves-empty">Could not load active games.</div>'}}renderOngoingGames(e){if(e.length===0){this.elLichessOngoingList.innerHTML='<div class="moves-empty">No active games right now.</div>';return}this.elLichessOngoingList.innerHTML=e.map(t=>{const n=Mn(t)??t.gameId,i=t.opponent.ai?`Stockfish Lv ${t.opponent.ai}`:`${t.opponent.username}${t.opponent.rating?` (${t.opponent.rating})`:""}`,r=t.isMyTurn?"Your turn":"Waiting";return`<div class="ongoing-game-row">
          <div class="meta">
            <span class="opp">vs ${i}</span>
            <span class="sub">${t.perf} · ${t.color} · ${r}</span>
          </div>
          <button class="text-btn" data-join-game="${n}" data-join-color="${t.color}">Play</button>
        </div>`}).join(""),this.elLichessOngoingList.querySelectorAll("[data-join-game]").forEach(t=>{t.addEventListener("click",()=>{const n=t,i=n.dataset.joinGame,r=n.dataset.joinColor,o=e.find(a=>(Mn(a)??a.gameId)===i);i&&(this.closeLichessModal(),this.joinLichessGame(i,!1,{color:r,fen:o?.fen}))})})}stopLichessStreams(){this.lichessHandshakeTimer!==null&&(window.clearTimeout(this.lichessHandshakeTimer),this.lichessHandshakeTimer=null),this.lichessGameReconnectTimer!==null&&(window.clearTimeout(this.lichessGameReconnectTimer),this.lichessGameReconnectTimer=null),this.tvReconnectTimer!==null&&(window.clearTimeout(this.tvReconnectTimer),this.tvReconnectTimer=null),this.lichessGameAbort?.abort(),this.lichessGameAbort=null,this.tvAbort?.abort(),this.tvAbort=null}exitLichessMode(e=!0){this.stopLichessStreams(),this.lichessSeekAbort?.abort(),this.lichessSeekAbort=null,this.elBtnLichessSeek.textContent="Seek Rapid Match",this.clearSavedActiveLichessGame(),this.clearPremove(),this.viewPly=null,this.scene.clearUserAnnotations(),this.lichessMode="none",this.lichessGameId=null,this.lichessColorHint=null,this.lichessStreamReady=!1,this.lichessInitialFen=fn,this.lichessLastChunkAt=0,this.lichessWinner=null,this.lichessGameOverShown=!1,this.lichessAppliedMoves=[],this.tvGameId=null,this.puzzleData=null,this.puzzleStep=0,this.puzzleSolved=!1,this.puzzleBusy=!1;const t=document.getElementById("select-time");if(t){const n=parseInt(t.value,10);Number.isNaN(n)||(this.timeControlSec=n,this.timeIncrementSec=n===900?10:0)}e?this.newGame():(this.updateLichessDotAndBar(),this.scheduleExplorerFetch())}parseSelectedLichessTime(){const e=document.getElementById("sel-lichess-time").value,[t,n]=e.split("+").map(i=>parseInt(i,10));return{limitMin:t||10,limitSec:(t||10)*60,incrementSec:n||0}}async connectLichessToken(){const e=this.elInputLichessToken.value.trim();if(!e){this.elLichessAuthError.textContent="Please paste your Lichess Personal API token.",this.elLichessAuthError.classList.remove("hidden");return}this.elLichessAuthError.classList.add("hidden");try{const t=await this.lichess.getAccount(e);this.lichess.setToken(e,!0),this.elInputLichessToken.value="",this.setLichessAccount(t),this.showToast(`Connected as ${t.username}`)}catch(t){this.elLichessAuthError.textContent=t instanceof Error?t.message:"Invalid Lichess token",this.elLichessAuthError.classList.remove("hidden")}}joinLichessGame(e,t=!1,n){const i=Mn({gameId:e})??e;if(this.stopMuseumAutoPlay(),this.stopCoordTrainer(),this.clearPendingConfirmMove(),this.cancelPendingRequests(),this.stopLichessStreams(),this.lichessSeekAbort?.abort(),this.lichessSeekAbort=null,this.elBtnLichessSeek.textContent="Seek Rapid Match",n?.color==="white"||n?.color==="black"?(this.lichessColorHint=n.color==="black"?"b":"w",(!this.lichessStreamReady||!t)&&(this.lichessMyColor=this.lichessColorHint)):t||(this.lichessColorHint=null),t||(this.elGameOverModal.classList.add("hidden"),this.elPromoModal.classList.add("hidden"),this.currentReview=null,this.elReviewSummary.classList.add("hidden"),this.museumMode="none",this.updateMuseumBar(),this.activeVariant="standard",this.activeOdds="none",this.updateVariantBadge(),this.clearPremove(),this.viewPly=null,this.selectSquare(null),this.scene.clearUserAnnotations()),this.flaggedWinner=null,this.kothWinner=null,this.pendingPromotion=null,this.lichessMode="game",this.lichessGameId=i,!t){this.lichessGameStatus="created",this.lichessStreamReady=!1;const a=Jn(n?.fen??fn);this.lichessInitialFen=fn,this.baseFen=a;try{this.chess=new bt(a)}catch{this.chess=new bt,this.baseFen=fn}this.lichessAppliedMoves=[],this.historyUci=[],this.lichessGameRetries=0,this.lichessWinner=null,this.lichessGameOverShown=!1,this.lichessColorHint&&(this.lichessMyColor=this.lichessColorHint,this.isFlipped=this.lichessMyColor==="b",this.scene.setFlipped(this.isFlipped)),this.syncEverything(!1)}this.lichessLastChunkAt=Date.now(),this.timeControlSec=600,this.saveActiveLichessGame(i),this.updateLichessDotAndBar();const r=new AbortController;this.lichessGameAbort=r,t||this.showToast("Connecting to Lichess game…"),this.lichessHandshakeTimer=window.setTimeout(()=>{this.lichessHandshakeTimer=null,!r.signal.aborted&&this.lichessMode==="game"&&this.lichessGameId===i&&!this.lichessStreamReady&&this.joinLichessGame(i,!0)},4e3);const o=a=>{if(r.signal.aborted||this.lichessMode!=="game"||this.lichessGameId!==i||!this.isLichessGameActive())return;if(a instanceof pn){if(a.status===401){this.showToast("Lichess token expired or invalid — please reconnect",4500);return}if(a.status===400||a.status===403||a.status===404){this.showToast(`Lichess Board API: ${a.message}`,5200),this.exitLichessMode(!1),this.updateUI();return}}this.lichessGameRetries++;const c=a instanceof pn&&a.status===429?8e3:!a&&this.lichessGameRetries===1?600:Math.min(1e4,1200*2**Math.min(3,this.lichessGameRetries-1));this.lichessGameRetries===2&&this.showToast("Reconnecting to Lichess game…"),this.lichessGameReconnectTimer=window.setTimeout(()=>{this.lichessGameReconnectTimer=null,this.lichessMode==="game"&&this.lichessGameId===i&&this.isLichessGameActive()&&this.joinLichessGame(i,!0)},c),this.updateLichessDotAndBar()};this.lichess.streamGame(i,a=>{if(this.lichessHandshakeTimer!==null&&(window.clearTimeout(this.lichessHandshakeTimer),this.lichessHandshakeTimer=null),this.lichessLastChunkAt=Date.now(),this.lichessGameRetries=0,this.lichessStreamReady=!0,a.type==="gameFull"){const l=a;this.lichessInitialFen=Jn(l.initialFen),this.lichessWhiteName=Pc(l.white),this.lichessBlackName=Pc(l.black),this.lichessMyColor=gv(l,this.lichessAccount,this.lichessColorHint);const c=this.lichessMyColor==="b",h=c?l.white:l.black;this.lastLichessAiLevel=h.aiLevel??null,this.lastLichessOppName=h.name??h.username??h.id??"",(!t||this.lichessAppliedMoves.length===0)&&(this.isFlipped=c,this.scene.setFlipped(c)),t||(this.elLichessChatLog.innerHTML=""),this.applyLichessGameState(this.lichessInitialFen,l.state,t&&this.lichessAppliedMoves.length>0)}else if(a.type==="chatLine"){const l=a,c=document.createElement("div");c.innerHTML=`<strong>${l.username}:</strong> ${String(l.text??"").replace(/</g,"&lt;")}`,this.elLichessChatLog.appendChild(c),this.elLichessChatLog.scrollTop=this.elLichessChatLog.scrollHeight}else a.type==="opponentGone"?a.gone&&this.showToast("Opponent temporarily disconnected on Lichess…",3200):(a.type==="gameState"||"moves"in a&&typeof a.status=="string")&&this.applyLichessGameState(this.lichessInitialFen,a,!0)},r.signal,a=>o(a),()=>o(),()=>{this.lichessLastChunkAt=Date.now()})}triggerLichessGameOver(e=!1){if(this.lichessGameOverShown)return;this.lichessGameOverShown=!0;const t=Vo(this.lichessGameStatus,this.lichessWinner,this.lichessMyColor);if(e||this.audio.playGameOver(t.isDraw),this.cinematicEnabled&&this.lichessWinner){const n=this.findKingSquare(this.lichessWinner)??this.findKingSquare(this.chess.turn());n&&this.scene.triggerCinematicPulse(n,16240488)}this.showToast(`${t.title} — ${t.subtitle}`),window.setTimeout(()=>{this.lichessMode==="game"&&this.lichessGameOverShown&&this.showGameOverModal()},450)}async triggerLichessRematch(){const{limitSec:e,incrementSec:t}=this.parseSelectedLichessTime();try{if(this.lastLichessAiLevel){const n=await this.lichess.challengeAi({level:this.lastLichessAiLevel,limitSec:e,incrementSec:t,color:"random"});n.id&&this.joinLichessGame(n.id)}else this.lastLichessOppName?(await this.lichess.challengeUser(this.lastLichessOppName,{limitSec:e,incrementSec:t,rated:!1,color:"random"}),this.showToast(`Rematch sent to ${this.lastLichessOppName}!`)):this.showToast("No opponent to rematch — start a new seek in Lichess Hub")}catch(n){this.showToast(`Rematch failed: ${n instanceof Error?n.message:String(n)}`)}}applyLichessGameState(e,t,n=!1){if(!t||typeof t.status!="string")return;const i=t.moves?t.moves.trim().split(/\s+/).filter(Boolean):[];typeof t.wtime=="number"&&Number.isFinite(t.wtime)&&(this.clockWhite=Math.max(0,t.wtime/1e3)),typeof t.btime=="number"&&Number.isFinite(t.btime)&&(this.clockBlack=Math.max(0,t.btime/1e3)),this.lichessGameStatus=t.status,t.winner==="white"?this.lichessWinner="w":t.winner==="black"?this.lichessWinner="b":this.lichessWinner=null;let r=!1,o=!1;if(n&&i.length===this.lichessAppliedMoves.length+1&&i.slice(0,-1).every((l,c)=>l===this.lichessAppliedMoves[c])){const l=i[i.length-1];let c=null;try{c=this.chess.move({from:l.slice(0,2),to:l.slice(2,4),promotion:l[4]||void 0})}catch{c=null}if(c&&(o=!0,this.lichessAppliedMoves=i,this.historyUci=[...i],this.viewPly===null&&(this.animateAppliedMove(c),this.updateOverlays(),this.chess.isGameOver()&&(r=!0)),this.updateUI(),this.requestQuickEval(),this.lichessPremove&&this.isLichessGameActive()&&this.chess.turn()===this.lichessMyColor)){const h=this.lichessPremove;this.clearPremove(),this.chess.moves({square:h.from,verbose:!0}).some(d=>d.to===h.to)?window.setTimeout(()=>{this.viewPly=null,this.submitLichessMove(h.from,h.to,h.promotion)},80):this.showToast("Premove cancelled (not legal)")}}if(!o)if(!n||i.length!==this.lichessAppliedMoves.length||i.some((l,c)=>l!==this.lichessAppliedMoves[c])){this.baseFen=Jn(e),this.viewPly=null,this.chess=new bt(this.baseFen);const l=[];for(const c of i)try{this.chess.move({from:c.slice(0,2),to:c.slice(2,4),promotion:c[4]||void 0})&&l.push(c)}catch{break}this.lichessAppliedMoves=l,this.historyUci=[...l],this.syncEverything(!1),this.requestQuickEval()}else this.updateUI();this.chess.isCheckmate()&&!this.lichessWinner&&(this.lichessWinner=this.chess.turn()==="w"?"b":"w"),(!Ho(t.status)||this.chess.isGameOver())&&(Ho(t.status)&&(this.lichessGameStatus=this.chess.isCheckmate()?"mate":this.chess.isStalemate()?"stalemate":"draw"),this.clearSavedActiveLichessGame(),this.clearPremove(),this.updateUI(),this.triggerLichessGameOver(r))}submitLichessMove(e,t,n){if(!this.lichessGameId)return!1;const i=this.lichessGameId,r=e+t+(n??"");let o=null;try{o=this.chess.move({from:e,to:t,promotion:n})}catch{return!1}if(!o)return!1;this.selectSquare(null),this.scene.setHintMove(null,null),this.lichessAppliedMoves.push(r),this.historyUci.push(r),this.animateAppliedMove(o),this.updateOverlays(),this.updateUI(),this.chess.isGameOver()&&(this.lichessGameStatus=this.chess.isCheckmate()?"mate":this.chess.isStalemate()?"stalemate":"draw",this.lichessWinner=this.chess.isCheckmate()?this.lichessMyColor:null,this.updateUI(),this.triggerLichessGameOver(!0));const a=(l=0)=>{this.lichess.makeMove(i,r).catch(c=>{if(!(c instanceof pn&&c.status>=400&&c.status<500&&c.status!==429)&&l===0&&this.lichessMode==="game"&&this.lichessGameId===i){window.setTimeout(()=>a(1),650);return}this.lichessAppliedMoves[this.lichessAppliedMoves.length-1]===r?(this.chess.undo(),this.lichessAppliedMoves.pop(),this.historyUci.pop(),this.syncEverything(!1)):this.lichessMode==="game"&&this.lichessGameId===i&&this.joinLichessGame(i,!0),this.showToast(`Move rejected: ${c instanceof Error?c.message:String(c)}`)})};return a(0),!0}startLichessTv(e=!1){this.stopMuseumAutoPlay(),this.stopCoordTrainer(),this.clearPendingConfirmMove(),this.cancelPendingRequests(),this.stopLichessStreams(),e||(this.closeLichessModal(),this.elGameOverModal.classList.add("hidden"),this.elPromoModal.classList.add("hidden"),this.currentReview=null,this.elReviewSummary.classList.add("hidden"),this.museumMode="none",this.updateMuseumBar(),this.activeVariant="standard",this.activeOdds="none",this.updateVariantBadge(),this.flaggedWinner=null,this.kothWinner=null,this.tvRetries=0),this.lichessMode="tv",this.timeControlSec=600,this.updateUI();const t=new AbortController;this.tvAbort=t;const n=document.getElementById("sel-lichess-tv-channel")?.value||"top";e||this.showToast(`Connecting to Lichess TV (${n})…`);const i=()=>{if(t.signal.aborted||this.lichessMode!=="tv")return;this.tvRetries++;const r=Math.min(12e3,1200*2**Math.min(3,this.tvRetries-1));this.tvReconnectTimer=window.setTimeout(()=>{this.tvReconnectTimer=null,this.lichessMode==="tv"&&this.startLichessTv(!0)},r)};this.lichess.streamTvFeed(r=>{if(this.tvRetries=0,r.t==="featured"){const o=r.d;this.tvGameId=o.id;const a=o.players.find(c=>c.color==="white"),l=o.players.find(c=>c.color==="black");this.tvWhiteName=`${a?.user?.title?a.user.title+" ":""}${a?.user?.name??"White"}${a?.rating?` (${a.rating})`:""}`,this.tvBlackName=`${l?.user?.title?l.user.title+" ":""}${l?.user?.name??"Black"}${l?.rating?` (${l.rating})`:""}`,this.clockWhite=a?.seconds??60,this.clockBlack=l?.seconds??60,this.isFlipped=o.orientation==="black",this.scene.setFlipped(this.isFlipped);try{this.chess=new bt(Jn(o.fen))}catch{this.chess=new bt}this.baseFen=this.chess.fen(),this.viewPly=null,this.historyUci=[],this.syncEverything(!1),this.requestQuickEval()}else if(r.t==="fen"){const o=r.d;if(typeof o.wc=="number"&&(this.clockWhite=o.wc),typeof o.bc=="number"&&(this.clockBlack=o.bc),o.lm&&o.lm.length>=4){let a=null;try{a=this.chess.move({from:o.lm.slice(0,2),to:o.lm.slice(2,4),promotion:o.lm[4]||void 0})}catch{a=null}if(a){this.animateAppliedMove(a),this.updateOverlays(),this.updateUI(),this.requestQuickEval();return}}try{this.chess=new bt(Jn(o.fen)),this.syncEverything(!1)}catch{}}},t.signal,()=>i(),n,()=>i())}async loadNextPuzzle(){if(this.lichessAccount)try{const t=await this.lichess.getNextPuzzle();this.applyPuzzleData(t);return}catch{}const e=Uc[this.fallbackPuzzleIdx%Uc.length];this.fallbackPuzzleIdx++,this.applyPuzzleData(e)}applyPuzzleData(e,t=!1){this.stopMuseumAutoPlay(),this.stopCoordTrainer(),this.clearPendingConfirmMove(),this.puzzleData=e,this.puzzleStep=0,this.puzzleSolved=!1,this.puzzleBusy=!1,this.lichessMode="puzzle",this.timeControlSec=0,this.flaggedWinner=null,this.kothWinner=null,this.currentReview=null,this.elReviewSummary.classList.add("hidden"),this.museumMode="none",this.updateMuseumBar(),this.activeVariant="standard",this.activeOdds="none",this.updateVariantBadge(),this.chess=new bt(Jn(e.puzzle.fen)),this.baseFen=this.chess.fen(),this.viewPly=null,this.scene.clearUserAnnotations(),this.isFlipped=this.chess.turn()==="b",this.scene.setFlipped(this.isFlipped);const n=this.computeCaptured();this.scene.syncPosition(this.chess.board(),n.white,n.black),this.scene.setSelection(null,[]),this.scene.setHintMove(null,null);const i=e.puzzle.lastMove;i&&i.length>=4?this.scene.setLastMove(i.slice(0,2),i.slice(2,4)):this.scene.setLastMove(null,null),this.scene.setCheckSquare(this.chess.inCheck()?this.findKingSquare(this.chess.turn()):null),this.updateUI(),this.requestQuickEval(),this.showToast(`${t?"Daily Puzzle":"Puzzle"} (${e.puzzle.rating}) · ${this.chess.turn()==="w"?"White":"Black"} to move`)}async startLichessDailyPuzzle(){this.cancelPendingRequests(),this.stopLichessStreams(),this.closeLichessModal(),this.elGameOverModal.classList.add("hidden"),this.elPromoModal.classList.add("hidden"),this.showToast("Loading today’s Lichess puzzle…");try{const e=await this.lichess.getDailyPuzzle();this.applyPuzzleData(e,!0)}catch(e){this.showToast(`Puzzle error: ${e instanceof Error?e.message:String(e)}`)}}submitPuzzleMove(e,t,n){if(!this.puzzleData||this.puzzleSolved||this.puzzleBusy)return!1;const i=this.puzzleData.puzzle.solution[this.puzzleStep],r=e+t+(n??""),o=this.chess.move({from:e,to:t,promotion:n});if(!o)return!1;if(this.selectSquare(null),this.scene.setHintMove(null,null),this.animateAppliedMove(o),this.updateOverlays(),this.updateUI(),!(r===i||this.chess.isCheckmate()))return this.puzzleBusy=!0,this.showToast("Not the best move — try again!"),window.setTimeout(()=>{this.chess.undo(),this.puzzleBusy=!1,this.syncEverything(!1);const c=this.puzzleData?.puzzle.lastMove;this.puzzleStep===0&&c&&c.length>=4&&this.scene.setLastMove(c.slice(0,2),c.slice(2,4))},480),!0;if(this.puzzleStep++,this.puzzleStep>=this.puzzleData.puzzle.solution.length||this.chess.isCheckmate())return this.puzzleSolved=!0,this.audio.playGameOver(!1),this.updateUI(),this.showToast("Puzzle Solved! Brilliant!"),!0;this.puzzleBusy=!0;const l=this.puzzleData.puzzle.solution[this.puzzleStep];return window.setTimeout(()=>{if(this.lichessMode!=="puzzle"||!l)return;const c=this.chess.move({from:l.slice(0,2),to:l.slice(2,4),promotion:l[4]||void 0});this.puzzleStep++,this.puzzleBusy=!1,c&&(this.animateAppliedMove(c),this.updateOverlays()),this.updateUI(),this.showToast("Good move! Keep going…")},480),!0}bindUI(){document.getElementById("btn-new-game").addEventListener("click",()=>this.newGame()),document.getElementById("btn-rematch").addEventListener("click",()=>{this.lichessMode==="game"?(this.elGameOverModal.classList.add("hidden"),this.triggerLichessRematch()):this.newGame()}),document.getElementById("btn-inspect-board").addEventListener("click",()=>{this.elGameOverModal.classList.add("hidden")}),this.elBtnUndo.addEventListener("click",()=>this.undoMove()),this.elBtnHint.addEventListener("click",()=>this.requestHint()),document.getElementById("btn-flip").addEventListener("click",()=>this.flipBoard()),this.elBtnSound.addEventListener("click",()=>this.toggleSound()),document.getElementById("btn-toggle-drawer").addEventListener("click",()=>{this.elSideDrawer.classList.toggle("collapsed"),this.syncDrawerInset(!1),this.savePreferences()}),this.elBtnReplayStart.addEventListener("click",()=>this.setViewPly(0)),this.elBtnReplayPrev.addEventListener("click",()=>{const v=this.chess.history().length,m=this.viewPly??v;this.setViewPly(Math.max(0,m-1))}),this.elBtnReplayNext.addEventListener("click",()=>{const v=this.chess.history().length;this.viewPly!==null&&this.setViewPly(this.viewPly+1>=v?null:this.viewPly+1)}),this.elBtnReplayLive.addEventListener("click",()=>this.setViewPly(null)),document.getElementById("btn-replay-banner-live").addEventListener("click",()=>this.setViewPly(null)),document.querySelectorAll(".seg-btn").forEach(v=>{v.addEventListener("click",()=>{const m=v.dataset.cam;this.setCameraPreset(m)})}),document.querySelectorAll(".swatch-btn").forEach(v=>{v.addEventListener("click",()=>{const m=v.dataset.theme;this.setTheme(m)})}),this.elPromoChoices.querySelectorAll(".promo-btn").forEach(v=>{v.addEventListener("click",()=>{if(!this.pendingPromotion)return;const m=v.dataset.piece,{from:p,to:M}=this.pendingPromotion;if(this.pendingPromotion=null,this.elPromoModal.classList.add("hidden"),this.lichessMode==="none"&&this.confirmMoveEnabled&&!this.isAiTurn()){this.promptConfirmMove(p,M,m,`${p}→${M}=${m.toUpperCase()}`),this.selectSquare(null);return}this.executeMove(p,M,m)})}),document.getElementById("btn-copy-pgn").addEventListener("click",()=>{navigator.clipboard?.writeText(this.chess.pgn()).catch(()=>{}),this.showToast("PGN copied to clipboard")}),document.getElementById("btn-copy-fen").addEventListener("click",()=>{navigator.clipboard?.writeText(this.chess.fen()).catch(()=>{}),this.showToast("FEN copied to clipboard")});const e=document.getElementById("select-mode");e.addEventListener("change",()=>{e.blur(),this.mode=e.value,this.savePreferences(),this.newGame()});const t=document.getElementById("select-difficulty");t.addEventListener("change",()=>{t.blur(),this.difficulty=t.value,this.savePreferences(),this.updatePlayerCards(),this.showToast(`Engine set to ${Wo[this.difficulty]}`)});const n=document.getElementById("select-time");n.addEventListener("change",()=>{n.blur();const v=parseInt(n.value,10);this.timeControlSec=v,this.timeIncrementSec=v===900?10:0,this.savePreferences(),this.newGame()});const i=document.getElementById("toggle-autoflip");i.addEventListener("change",()=>{this.autoFlip2P=i.checked,this.savePreferences()});const r=document.getElementById("toggle-coords");r.addEventListener("change",()=>{this.scene.setCoordinatesVisible(r.checked),this.savePreferences()});const o=document.getElementById("toggle-eval");o.addEventListener("change",()=>{this.elEvalBarWrap.classList.toggle("hidden",!o.checked),this.savePreferences()});const a=document.getElementById("toggle-explorer");a.addEventListener("change",()=>{this.explorerEnabled=a.checked,this.savePreferences(),this.scheduleExplorerFetch()});const l=document.getElementById("toggle-threats");l.addEventListener("change",()=>{this.threatsEnabled=l.checked,this.savePreferences(),this.updateThreatOverlay(),this.showToast(this.threatsEnabled?"Threat Vision enabled":"Threat Vision disabled")}),this.populateStudioLists(),document.getElementById("btn-studio").addEventListener("click",()=>this.openStudioModal("atmosphere")),document.getElementById("btn-close-studio").addEventListener("click",()=>this.closeStudioModal()),document.querySelectorAll(".studio-tab").forEach(v=>{v.addEventListener("click",()=>{const m=v.dataset.studioTab;this.setStudioTab(m)})}),document.getElementById("btn-zen").addEventListener("click",()=>this.toggleZenMode()),document.getElementById("btn-zen-exit").addEventListener("click",()=>this.toggleZenMode(!1)),document.getElementById("btn-studio-zen").addEventListener("click",()=>this.toggleZenMode(!0)),document.getElementById("btn-snapshot").addEventListener("click",()=>this.captureSnapshot()),document.getElementById("btn-studio-snapshot").addEventListener("click",()=>this.captureSnapshot()),this.elBtnVoiceInput.addEventListener("click",()=>this.toggleVoiceInput()),document.getElementById("btn-studio-voice-input").addEventListener("click",()=>{this.closeStudioModal(),this.toggleVoiceInput()}),document.querySelectorAll(".mood-btn").forEach(v=>{v.addEventListener("click",()=>{this.setAtmosphereMood(v.dataset.mood)})}),document.querySelectorAll(".ambience-btn").forEach(v=>{v.addEventListener("click",()=>{this.setAmbience(v.dataset.ambience)})});const c=document.getElementById("toggle-cinematic");c.addEventListener("change",()=>{this.cinematicEnabled=c.checked,this.savePreferences()});const h=document.getElementById("toggle-confirm-move");h.addEventListener("change",()=>{this.confirmMoveEnabled=h.checked,this.savePreferences()});const u=document.getElementById("toggle-voice-announce");u.addEventListener("change",()=>{this.voiceAnnounceEnabled=u.checked,this.savePreferences()}),document.getElementById("btn-confirm-move").addEventListener("click",()=>{if(!this.pendingConfirmMove)return;const v=this.pendingConfirmMove;this.clearPendingConfirmMove(),this.executeMove(v.from,v.to,v.promotion)}),document.getElementById("btn-cancel-move").addEventListener("click",()=>{this.clearPendingConfirmMove(),this.showToast("Move cancelled")}),this.elBtnMuseumAutoplay.addEventListener("click",()=>this.toggleMuseumAutoPlay()),this.elBtnMuseumPlayfrom.addEventListener("click",()=>this.playFromMuseumPosition()),document.getElementById("btn-museum-exit").addEventListener("click",()=>{this.stopMuseumAutoPlay(),this.museumMode="none",this.newGame()}),document.getElementById("btn-start-coords-trainer").addEventListener("click",()=>this.startCoordTrainer()),document.getElementById("btn-coord-stop").addEventListener("click",()=>this.stopCoordTrainer()),document.getElementById("btn-import-position").addEventListener("click",()=>this.importPgnOrFen()),document.getElementById("btn-import-clear").addEventListener("click",()=>{this.elInputPgnFen.value=""}),document.getElementById("btn-var-standard").addEventListener("click",()=>{this.activeVariant="standard",this.activeOdds="none",this.closeStudioModal(),this.newGame()}),document.getElementById("btn-var-chess960").addEventListener("click",()=>{this.activeVariant="chess960",this.activeOdds="none",this.closeStudioModal(),this.newGame()}),document.getElementById("btn-var-koth").addEventListener("click",()=>{this.activeVariant="koth",this.activeOdds="none",this.closeStudioModal(),this.newGame()}),document.getElementById("btn-start-odds").addEventListener("click",()=>{const v=document.getElementById("select-odds").value;this.activeVariant="standard",this.activeOdds=v,this.closeStudioModal(),this.newGame()});const d=document.getElementById("range-light-angle");d.addEventListener("input",()=>{this.lightAngleDeg=parseInt(d.value,10),this.scene.setLightingTuning(this.lightAngleDeg,this.lightWarmth/100)}),d.addEventListener("change",()=>this.savePreferences());const f=document.getElementById("range-light-warmth");f.addEventListener("input",()=>{this.lightWarmth=parseInt(f.value,10),this.scene.setLightingTuning(this.lightAngleDeg,this.lightWarmth/100)}),f.addEventListener("change",()=>this.savePreferences()),this.elBtnAnalyzeGame.addEventListener("click",()=>this.requestGameReview()),document.getElementById("btn-gameover-review").addEventListener("click",()=>this.requestGameReview()),this.elReviewChart.addEventListener("click",v=>{if(!this.currentReview?.items.length)return;const m=this.elReviewChart.getBoundingClientRect(),p=Math.max(0,Math.min(1,(v.clientX-m.left)/m.width)),M=Math.round(p*(this.currentReview.items.length-1)),x=this.currentReview.items[M]?.ply;x&&this.setViewPly(x>=this.chess.history().length?null:x)}),document.getElementById("btn-challenge-accept").addEventListener("click",async()=>{if(!this.pendingChallenge)return;const v=Mn({id:this.pendingChallenge.id})??this.pendingChallenge.id;this.pendingChallenge=null,this.elChallengeCard.classList.add("hidden");try{await this.lichess.acceptChallenge(v),this.closeLichessModal(),this.lichessGameId!==v&&this.joinLichessGame(v),this.showToast("Challenge accepted!")}catch(m){this.showToast(`Accept failed: ${m instanceof Error?m.message:String(m)}`)}}),document.getElementById("btn-challenge-decline").addEventListener("click",async()=>{if(!this.pendingChallenge)return;const v=this.pendingChallenge.id;this.pendingChallenge=null,this.elChallengeCard.classList.add("hidden"),this.lichess.declineChallenge(v).catch(()=>{})}),this.elBtnLichessChatToggle.addEventListener("click",()=>{this.elLichessChatBox.classList.toggle("hidden")});const g=()=>{const v=this.elInputLichessChat.value.trim();!v||!this.lichessGameId||(this.elInputLichessChat.value="",this.lichess.sendChat(this.lichessGameId,v).catch(m=>this.showToast(String(m))))};document.getElementById("btn-lichess-chat-send").addEventListener("click",g),this.elInputLichessChat.addEventListener("keydown",v=>{v.key==="Enter"&&g()}),this.elBtnLichessTakeback.addEventListener("click",()=>{this.lichessGameId&&this.lichess.offerTakeback(this.lichessGameId).then(()=>this.showToast("Takeback requested")).catch(v=>this.showToast(String(v)))}),this.elBtnLichessRematch.addEventListener("click",()=>{this.triggerLichessRematch()}),this.elBtnLichessNextPuzzle.addEventListener("click",()=>this.loadNextPuzzle()),document.getElementById("btn-lichess").addEventListener("click",()=>this.openLichessModal()),document.getElementById("btn-close-lichess").addEventListener("click",()=>this.closeLichessModal()),document.getElementById("btn-lichess-tv").addEventListener("click",()=>this.startLichessTv()),document.getElementById("btn-lichess-puzzle").addEventListener("click",()=>this.startLichessDailyPuzzle()),document.getElementById("btn-lichess-connect").addEventListener("click",()=>this.connectLichessToken()),this.elInputLichessToken.addEventListener("keydown",v=>{v.key==="Enter"&&this.connectLichessToken()}),document.getElementById("btn-lichess-disconnect").addEventListener("click",()=>{this.lichess.setToken(null),this.setLichessAccount(null),this.showToast("Disconnected from Lichess")}),document.getElementById("btn-lichess-refresh-games").addEventListener("click",()=>this.refreshOngoingGames()),document.getElementById("btn-lichess-exit").addEventListener("click",()=>this.exitLichessMode(!0)),this.elBtnLichessRetry.addEventListener("click",()=>this.startLichessDailyPuzzle()),this.elBtnLichessDraw.addEventListener("click",()=>{this.lichessGameId&&this.lichess.offerDraw(this.lichessGameId).then(()=>this.showToast("Draw offer sent")).catch(v=>this.showToast(String(v)))}),this.elBtnLichessResign.addEventListener("click",()=>{if(!this.lichessGameId)return;(this.lichessAppliedMoves.length<2?this.lichess.abortGame(this.lichessGameId):this.lichess.resignGame(this.lichessGameId)).then(()=>this.showToast("Game ended")).catch(m=>this.showToast(String(m)))}),document.getElementById("btn-lichess-play-ai").addEventListener("click",async()=>{const v=parseInt(document.getElementById("sel-lichess-ai-level").value,10),m=document.getElementById("sel-lichess-color").value,{limitSec:p,incrementSec:M}=this.parseSelectedLichessTime();try{const x=await this.lichess.challengeAi({level:v,limitSec:p,incrementSec:M,color:m}),_=Mn(x);_&&(this.closeLichessModal(),this.joinLichessGame(_,!1,{color:m==="random"?void 0:m}))}catch(x){this.showToast(`AI challenge failed: ${x instanceof Error?x.message:String(x)}`)}}),this.elBtnLichessSeek.addEventListener("click",()=>{if(this.lichessSeekAbort){this.lichessSeekAbort.abort(),this.lichessSeekAbort=null,this.elBtnLichessSeek.textContent="Seek Rapid Match",this.showToast("Seek cancelled");return}const{limitMin:v,incrementSec:m}=this.parseSelectedLichessTime(),p=document.getElementById("chk-lichess-rated").checked,M=document.getElementById("sel-lichess-color").value,x=Math.max(10,v),_=new AbortController;this.lichessSeekAbort=_,this.elBtnLichessSeek.textContent="Cancel Seek…",this.showToast(`Seeking ${x}+${m} opponent on Lichess…`),this.lichess.startSeek({timeMin:x,incrementSec:m,rated:p,color:M},_.signal,{onClose:()=>{this.lichessSeekAbort=null,this.elBtnLichessSeek.textContent="Seek Rapid Match",window.setTimeout(()=>{!_.signal.aborted&&this.lichessMode!=="game"&&this.lichessAccount&&this.refreshOngoingGames(!0)},600)},onError:L=>{this.lichessSeekAbort=null,this.elBtnLichessSeek.textContent="Seek Rapid Match",this.showToast(`Seek error: ${L.message}`)}})}),document.getElementById("btn-lichess-challenge").addEventListener("click",async()=>{const v=this.elInputLichessFriend.value.trim();if(!v){this.showToast("Enter a Lichess username");return}const{limitSec:m,incrementSec:p}=this.parseSelectedLichessTime(),M=document.getElementById("chk-lichess-rated").checked,x=document.getElementById("sel-lichess-color").value;try{await this.lichess.challengeUser(v,{limitSec:m,incrementSec:p,rated:M,color:x}),this.showToast(`Challenge sent to ${v}!`)}catch(_){this.showToast(`Challenge failed: ${_ instanceof Error?_.message:String(_)}`)}})}bindKeyboard(){window.addEventListener("keydown",e=>{if(e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLElement&&e.target.isContentEditable||e.target instanceof HTMLInputElement&&!new Set(["checkbox","radio","range","button"]).has(e.target.type))return;if(e.target instanceof HTMLSelectElement){const n=e.key.toLowerCase();if(n!=="escape"&&n!=="z")return}const t=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&t==="z"){e.preventDefault(),this.undoMove();return}if(t==="tab"){e.preventDefault(),this.elSideDrawer.classList.toggle("collapsed"),this.syncDrawerInset(!1),this.savePreferences();return}if(t==="escape"){this.zenMode&&this.toggleZenMode(!1),this.clearPendingConfirmMove(),this.pendingPromotion=null,this.elPromoModal.classList.add("hidden"),this.stopCoordTrainer(),this.selectSquare(null),this.clearPremove(),this.scene.clearUserAnnotations(),this.elGameOverModal.classList.add("hidden"),this.closeLichessModal(),this.closeStudioModal();return}if(e.key==="ArrowLeft"){const n=this.chess.history().length;if(n>0){e.preventDefault();const i=this.viewPly??n;this.setViewPly(Math.max(0,i-1))}return}if(e.key==="ArrowRight"){if(this.viewPly!==null){e.preventDefault();const n=this.chess.history().length;this.setViewPly(this.viewPly+1>=n?null:this.viewPly+1)}return}if(e.key==="Home"){this.chess.history().length>0&&(e.preventDefault(),this.setViewPly(0));return}if(e.key==="End"){this.viewPly!==null&&(e.preventDefault(),this.setViewPly(null));return}if(t==="l"){this.elLichessModal.classList.contains("hidden")?this.openLichessModal():this.closeLichessModal();return}if(t==="s"){this.elStudioModal.classList.contains("hidden")?this.openStudioModal():this.closeStudioModal();return}if(t==="z"){this.toggleZenMode();return}t==="n"?this.newGame():t==="h"?this.requestHint():t==="f"?this.flipBoard():t==="m"?this.toggleSound():t==="1"?this.setCameraPreset("classic"):t==="2"?this.setCameraPreset("overhead"):t==="3"?this.setCameraPreset("dramatic"):t==="4"&&this.setCameraPreset("side")})}}new _v;const xv=!1;"serviceWorker"in navigator&&(xv?(navigator.serviceWorker.getRegistrations().then(s=>s.forEach(e=>e.unregister())).catch(()=>{}),"caches"in window&&window.caches.keys().then(s=>s.forEach(e=>window.caches.delete(e))).catch(()=>{})):window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})}));
