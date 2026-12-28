(()=>{'use strict';const scope=document.getElementById('desk-host').attachShadow({mode:'open'});scope.innerHTML="<style>*{box-sizing:border-box}body{margin:0;background:#f4f7fa;color:#183244;font:15px/1.65 \"Microsoft YaHei UI\",\"PingFang SC\",sans-serif;--teal:#007567;--navy:#092e43;--muted:#536d80}button,input,select,textarea{font:inherit;color:inherit}header{background:var(--navy);color:white}.head,main{width:min(1280px,94%);margin:auto}.head,.row,.brand,nav,.between,.tabs{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.head{padding:18px 0;justify-content:space-between}.brand{font-size:18px;letter-spacing:1px;font-weight:bold;line-height:1.45}.brand small{display:block;font-size:10px;color:#a7ccdb;letter-spacing:1.3px}.staff{background:#194256;color:#e4f4fe;padding:6px 13px;border-radius:22px;font-size:13px}nav{gap:5px}button,a.btn,select{border:1px solid #cedae2;background:white;border-radius:9px;padding:8px 14px;cursor:pointer;font-size:14px;font-weight:600;text-decoration:none;min-height:40px;max-width:100%}button:disabled{opacity:.5;cursor:wait}button:hover,a.btn:hover{border-color:#039e8e;color:#007367}button.pri,.tabs button.on,a.btn.pri{background:var(--teal);color:white;border-color:var(--teal)}nav button{background:transparent;color:#c8e0ed;border-color:transparent;padding:8px 11px}nav button.on,nav button:hover{background:#21506a;color:white;border-color:transparent}main{min-height:78vh;padding:28px 0 14px}h1,h2,h3,p{margin:0}h1{font-size:30px;letter-spacing:.03em}h2{font-size:20px;line-height:1.4;margin-bottom:8px}h3{font-size:16px;margin:0 0 5px}p{margin:6px 0}small,.muted,footer{color:var(--muted);font-size:13px}footer{text-align:center;padding:18px 12px 30px}.between{justify-content:space-between}.title{margin-bottom:20px}.kicker{font:700 12px/1.6 Consolas,monospace;color:var(--teal);letter-spacing:1.5px}.card,.notice,.hero{background:white;border-radius:16px;padding:22px 24px;margin:0 0 16px;border:1px solid #dee6ed}.hero{background:linear-gradient(115deg,#083752,#105568);color:white;border:none}.hero small,.hero .muted{color:#c3e4ec}.hero button{color:#0c3c4b}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.grid.four{grid-template-columns:repeat(4,minmax(0,1fr))}.grid.three{grid-template-columns:repeat(3,minmax(0,1fr))}.big{font:bold 34px/1.35 Arial,sans-serif;font-variant-numeric:tabular-nums;margin:5px 0}.stat .big{color:#123d5c}.stat:first-child{background:#103c56;color:#fff;border:0}.stat:first-child .big{color:#fff}.stat:first-child small{color:#ccdde9}.bar{border-radius:5px;background:#e8f0f6;height:9px;overflow:hidden;flex:1;min-width:32px}.bar b{display:block;background:#118b82;height:100%;border-radius:6px}.warm .bar b{background:#e79847}.brow{display:grid;grid-template-columns:100px 1fr 92px;gap:12px;align-items:center;padding:6px 0}.brow span:last-child{text-align:right;font-variant-numeric:tabular-nums}.notice{padding:13px 17px;border:0;border-left:4px solid #0d9587;background:#e2f4ee;color:#105b52;border-radius:5px 10px 10px 5px}.attention{background:#fff3df;border-color:#cf812e;color:#804714}.tag{display:inline-block;background:#def5ee;color:#086c5f;border-radius:6px;padding:3px 8px;font-size:12px;font-weight:600}.warn{background:#fff0de;color:#904d0d}.scroll{overflow:auto;max-height:560px}table{border-collapse:collapse;width:100%;font-size:14px;white-space:nowrap}td,th{padding:10px 12px;text-align:left;border-bottom:1px solid #e8edf2}th{background:#f1f6fa;position:sticky;top:0;color:#465d70}tr:hover td{background:#f4fbfa}td button{min-height:30px;padding:5px 10px;font-size:13px}label{display:block;font-size:14px;color:#365169;font-weight:600;margin:12px 0 4px}input,select,textarea{background:#fbfdff;border:1px solid #cddbe5;padding:9px 11px;border-radius:8px;max-width:100%}textarea,input{width:100%;resize:vertical;line-height:1.55}textarea{min-height:85px}select{min-width:128px}details{margin-top:12px}summary{cursor:pointer;color:#126362;font-weight:bold}hr{border:0;border-top:1px solid #e5edf3;margin:18px 0}.compact{margin-bottom:10px}.tools{margin:12px 0}.essay{font:18px/1.8 Georgia,serif;white-space:pre-wrap;overflow-wrap:anywhere;margin:14px 0;padding:15px;background:#f5f8fb;border-radius:10px}.essay mark{color:#006754;background:#c7f6e7}.essay del{color:#9b3428;background:#fce0db}.line{padding:10px 0;border-bottom:1px solid #e5edf1}.btnlink{padding:3px 6px;border:0;background:none;color:var(--teal);min-height:30px}.sticky{position:sticky;bottom:8px;background:#fff;padding:12px;border:1px solid #cfdce6;box-shadow:0 4px 15px #08345214;border-radius:12px}.roomcode{width:164px;max-width:100%}#toast{position:fixed;right:4%;bottom:24px;max-width:min(440px,92%);background:#092e43;color:white;border-radius:12px;padding:15px 20px;z-index:10;box-shadow:0 4px 16px #0002}.pad{padding-top:14px}.empty{padding:40px 0;text-align:center;color:#667e90}.wrap{overflow-wrap:anywhere;word-break:break-word}a{color:#076d68}.card .grid{gap:12px}.card .card{padding:14px}.hero .tag{color:#02394d}button:focus-visible,input:focus,textarea:focus,select:focus{outline:3px solid #49b9af}\n@media(max-width:940px){.grid.four{grid-template-columns:repeat(2,minmax(0,1fr))}.grid.three{grid-template-columns:1fr}.head{gap:8px}.staff{display:none}nav{width:100%;overflow-x:auto;flex-wrap:nowrap}nav button{white-space:nowrap;padding:6px 9px}.brand{font-size:16px}.grid{grid-template-columns:1fr;gap:0}main{padding:18px 0}.card,.hero{padding:16px;margin-bottom:12px}.big{font-size:27px}h1{font-size:24px}.brow{grid-template-columns:85px 1fr 82px;font-size:14px}.row{gap:7px}.grid.four{column-gap:9px}.sticky{position:static}}@media print{header,button,footer,.sticky,#toast{display:none}.scroll{overflow:visible;max-height:none}.card{break-inside:avoid}body{background:white}}\n.launch{background:#e4f4f1;border:1px solid #cbe7df;padding:24px 28px;border-radius:18px;display:grid;grid-template-columns:2fr 1fr;gap:18px}.lead h2{font-size:26px}.links{display:grid;gap:6px;padding-left:22px;border-left:1px solid #b1d7ce}a{color:#006353}.confirm input{width:auto}#app .links a{color:#084f50}.head{gap:12px}.head nav{display:flex;max-width:100%;overflow:auto;white-space:nowrap}.hero .tag{color:#0a524e}.wrap{overflow-wrap:anywhere}.essay{overflow-wrap:anywhere}@media(max-width:950px){.launch{display:block;padding:17px}.links{border:0;margin-top:12px;padding:0}.lead h2{font-size:21px}.row select{max-width:100%}.row>*{min-width:0}.head nav{width:100%}.sticky{position:static}}\n[hidden]{display:none!important}\n:host{display:block;isolation:isolate;color-scheme:light;font-size:15px}\n.desk{color:#172e34;background:#f4f7f6;font:15px/1.6 \"Microsoft YaHei UI\",\"PingFang SC\",Arial,sans-serif;--navy:#122f34;--teal:#006856;--muted:#526a6c;--edge:#dce7e4}\nh1,h2,h3,p{overflow-wrap:anywhere}\na{text-decoration:none;color:var(--teal)}\nbutton,a,select{touch-action:manipulation}\nbutton{cursor:pointer}\nbutton:disabled{opacity:.52;cursor:default}\nbutton:focus-visible,select:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #efa149;outline-offset:2px}\nbutton:hover:not(:disabled),a:hover{filter:brightness(.94)}\nbutton svg,.quick svg{vertical-align:middle;flex:none}\n.mast{background:white;border-bottom:1px solid var(--edge)}\n.band,.stage{width:min(1190px,93%);margin:auto}\n.band,.logo,.user,#topnav,#topnav button,.flow .phase,.quick a,.textBtn,.action,#who,#who label,.voice-btn,.foot,#subnav,.vscore{display:flex;align-items:center}\n.band{min-height:78px;justify-content:space-between;gap:16px}\n.logo,#topnav button,.user button,.foot button,.textBtn,.sync,#subnav button{background:none;border:0;box-shadow:none;padding:0;border-radius:0;color:inherit}\n.logo{text-align:left;gap:11px;font-size:20px;font-weight:800;line-height:1.32;white-space:nowrap}\n.logo small{display:block;font-size:11px;letter-spacing:1px;font-weight:500;color:var(--muted)}\n#topnav{align-self:stretch;gap:6px}\n#topnav button{padding:0 16px;gap:7px;color:#486064;height:100%;font-weight:600;border-bottom:3px solid transparent;border-top:3px solid transparent}\n#topnav button:hover,#topnav button.sel{color:var(--teal);border-bottom-color:var(--teal);background:#f6fbf9}\n.user{gap:10px;white-space:nowrap;font-size:14px}\n.user button{color:var(--muted);font-size:13px;border-left:1px solid var(--edge);padding-left:11px}\n.user img{border-radius:50%;object-fit:cover}\n#context{padding:20px 0;gap:10px}#who{gap:22px}\n#who label{color:var(--muted);font-size:14px;gap:9px;margin:0;white-space:nowrap}\n#who select{max-width:320px;font-size:15px;color:#17383c;font-weight:650;min-height:42px;padding:7px 32px 7px 12px}\nselect{background-color:#fff}\n#subnav{gap:18px;padding:4px 0 15px}\n#context[hidden]+#subnav{padding-top:20px}\n#subnav button{color:var(--muted);border-bottom:2px solid transparent;padding-bottom:6px}\n#subnav .current{border-color:var(--teal);color:var(--teal)}\n#app{width:100%;padding:0;margin:0}\n#app .title .kicker{display:none}\n#app .title{margin:0 0 16px}\n#app .title h1,#app>div>h1{font-size:23px;letter-spacing:0}\n#app h2{font-size:18px;line-height:1.45}#app h3{font-size:16px}\n#app .card,.quick,.flow{box-shadow:0 4px 12px #15373203;border-radius:18px;border:1px solid var(--edge);background:white}\n#app .card{padding:22px}\n#app .grid{gap:18px}\n#app .big{font-size:30px}\n#app .tag{background:#e2f1ea;color:#175e4d}\n#app .notice{background:#eef6f3;color:#2f5551}\n#app .notice.attention{background:#fff3d9;color:#744b10}\n#app .hero{background:#154c47;color:white;border-radius:16px}\n#app .hero p{color:#e1f1ee}\n#app input,#app select,#app textarea{border-color:#c6d7d3;border-radius:9px}\n#app textarea{line-height:1.65}\n#app .bar{background:#ecf1f0;border-radius:5px}\n#app .bar b{background:#21927b}\n#app .warm .bar b{background:#df853d}\n#app .brow{margin:17px 0}\n#app .pri,.action{background:#046653;border-color:#046653;color:white}\n#app .action{background:#ffda91;color:#173932;border:0;gap:8px}\n#app .glass{background:#ffffff0c;color:white;border:1px solid #ffffff80}\n#app .action,#app .glass{font-size:15px;padding:10px 19px;font-weight:700}\n#app .land{position:relative;isolation:isolate;border-radius:20px;overflow:hidden;background:linear-gradient(106deg,#103f3d 6%,#12695c 55%,#86bdb3);color:white;min-height:223px;display:flex;align-items:center}\n.art{position:absolute;z-index:-1;inset:0 0 0 auto;width:66%;height:100%;pointer-events:none;mask-image:linear-gradient(90deg,transparent,#000 34%)}\n.art svg{position:absolute;right:0;bottom:0;width:100%}\n.landtxt{padding:30px 38px;max-width:61%}\n.landtxt .route{color:#abe8d2;font-size:13px;font-weight:600;letter-spacing:2px}\n#app .land h1{font-size:clamp(27px,2.35vw,34px);line-height:1.3;letter-spacing:.015em;margin:7px 0}\n.landtxt p{font-size:15px;margin:0 0 20px;color:#e5f5ef}\n.flow,.quick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:17px 0;overflow:hidden}\n.flow .phase,.quick a{padding:21px 24px;border:none;gap:14px;justify-content:flex-start;text-align:left;color:#163639;background:white;border-radius:0}\n.flow .phase:hover,.quick a:hover{background:#edf7f3}\n.flow .phase:not(:last-child),.quick a:not(:last-child){border-right:1px solid var(--edge)}\n.phase i{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:#dcf3e9;color:#09715c;flex:none}\n.phase i svg{width:24px;height:24px}\n.phase:nth-child(2) i{background:#e3eef9;color:#235a8f}.phase:nth-child(3) i{background:#fff0db;color:#b36b19}.phase:nth-child(4) i{background:#e8ebfb;color:#5056a1}\n.phase span{flex:1}.phase>svg{color:#759590}\n.phase strong{display:block;font-size:17px}.phase small,.today small{font-size:13px;font-weight:400;color:#577075}\n.quick{grid-template-columns:repeat(6,minmax(0,1fr));margin-top:10px}\n.quick a{justify-content:center;gap:8px;padding:17px 10px;font-size:14px;font-weight:600}\n.quick svg{color:var(--teal)}\n#app .today h2,.today p{margin:0}\n.today h3{margin:13px 0 2px;font-weight:500}\n.today small{display:block;margin-top:4px}\n.today ul{list-style:none;padding:0;margin:10px 0 0;max-height:255px;overflow:auto}\n.today li,.resultRow{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 0;border-top:1px solid #e5ece9}\n.today li b{font:700 22px/1.2 Arial;color:var(--teal)}\n.resultRow span{color:var(--muted);font-size:14px}\n.taskLine{padding:12px 0;border-top:1px solid var(--edge)}\n.taskLine h3{margin:4px 0 8px}\n.tip,.aiReply:not(:empty){margin:14px 0!important;padding:12px 14px;border-radius:10px;background:#f1f7f3;color:#2c5145;font-size:14px;overflow-wrap:anywhere}\n.textBtn,.sync,#app .textBtn{font-size:14px;font-weight:600;color:var(--teal);gap:5px;padding:4px 0}\n.sync{border:1px solid #c9ddd6;border-radius:10px;padding:8px 14px;background:white}\n#app .brow span{font-size:14px}\n.foot{justify-content:center;gap:24px;font-size:13px;color:var(--muted);padding:22px 0 34px}\n.foot a,.foot button{color:var(--muted);font-size:inherit;font-weight:400}\n#app .sticky{z-index:12;border-radius:12px;bottom:6px;box-shadow:0 1px 20px #18353612}\n#app details>summary{cursor:pointer;font-weight:650}\n#app details[open]>summary{margin-bottom:15px}\n#app .frameSummary{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n#app .frameSummary>strong{flex:1}\n#app .roomcode{width:min(225px,88%);aspect-ratio:1}\n#displayQr{border:none;border-radius:20px;color:#102f34;width:min(76vh,94vw);padding:16px;text-align:center}\n#displayQr::backdrop{background:#122c36c4}#displayQr img{width:100%;display:block}\n#toast{z-index:1010}\n@media(max-width:1000px){#topnav button{padding:0 9px}#topnav button svg{display:none}.phase>svg{display:none}.flow .phase{padding:14px 10px;gap:9px}.quick{grid-template-columns:repeat(3,1fr)}.quick a:nth-child(-n+3){border-bottom:1px solid var(--edge)}}\n@media(max-width:760px){.band{flex-wrap:wrap;gap:8px;padding:12px 0 0}.logo{font-size:17px;gap:7px}.logo svg{width:36px}.logo small{font-size:10px}.user{font-size:13px;gap:7px}.user img{width:30px;height:30px}#topnav{width:100%;order:3;gap:0;justify-content:space-between}#topnav button{padding:9px 3px;white-space:nowrap;font-size:14px;letter-spacing:0}\n#context{padding:12px 0}#who{gap:6px;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)}#who label{display:block;font-size:12px;font-weight:400}#who select{display:block;width:100%;font-size:13px;padding:6px;min-height:38px;max-width:none}#contextExtra{display:none}#context{position:relative}#contextExtra:has(.sync){display:block;position:absolute;right:0;top:5px}#contextExtra .sync{font-size:12px;padding:0;border:0;background:none}\n#app .land{min-height:208px}.landtxt{padding:20px 17px 48px;max-width:95%}#app .land h1{font-size:24px}.landtxt p{font-size:13px;margin-bottom:15px}.art{width:71%;height:50%;mask-image:linear-gradient(90deg,transparent,#000 30%)}#app .action,#app .glass{padding:8px 12px;font-size:14px}\n.flow{grid-template-columns:1fr 1fr;margin:12px 0}.phase strong{font-size:15px}.phase i{width:34px;height:34px;border-radius:10px}.phase i svg{width:19px;height:19px}.phase small{font-size:12px}.flow .phase:nth-child(-n+2){border-bottom:1px solid var(--edge)}#app .card{padding:16px;margin-bottom:12px}#app .grid{grid-template-columns:minmax(0,1fr);gap:0}.quick a{flex-direction:column;text-align:center;padding:13px 4px;gap:5px;font-size:13px}#app .brow{grid-template-columns:83px 1fr 76px;gap:5px}#app .brow span{font-size:12px}#app .sticky button{padding:7px 9px;font-size:13px}#app .sticky small{font-size:12px}#app .title h1{font-size:21px}#app .scroll{max-width:100%}#app .between{flex-wrap:wrap}#app .title .row{width:100%}\n}\n@media(max-width:390px){.user img{display:none}#app .land h1{font-size:22px}#topnav button{font-size:13px}.user{font-size:12px}}\n#app[hidden]+.foot{display:none}\n#toast{pointer-events:none}\n#app .card .card{box-shadow:none}\n.card.wait{color:var(--muted)}\n@media(max-width:760px){\n .art{top:auto;right:0;bottom:0;height:94px;width:min(86%,345px);mask-image:linear-gradient(90deg,transparent,#000 48%)}\n .art svg{bottom:-23px}\n .landtxt{padding:20px 17px 76px;max-width:100%}\n #app .land{background:linear-gradient(140deg,#103f3d 13%,#12695c 64%,#83b7ac)}\n #who select{margin-top:5px}\n #app .sticky{position:static}\n #app .brow{grid-template-columns:78px minmax(0,1fr) 76px}\n .vscore span{font-size:12px;padding:5px 6px}\n}\n\n.voice{margin-top:14px;overflow-wrap:anywhere}.voice h2{margin:0;font-size:18px}.voice small{display:block;color:#537074;font-size:13px;line-height:1.65}.voice .between{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.voice textarea{margin:12px 0;display:block;width:100%;font-size:18px}.voice-btn,.vscore{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}.voice button{padding:9px 14px;width:auto;margin:0;border:1px solid #bddbd1;border-radius:12px;background:#edf9f4;color:#00604f;font-weight:600}.voice button.recording{color:white;background:#a63b25}.vscore span{background:#f0f5f8;padding:7px 10px;border-radius:8px;font-size:14px}.vscore b{font-size:20px;color:#134d48}.vmsg{font-size:14px;margin:10px 0;color:#235983}.vresult audio{max-width:100%}.ref,.q{font:500 20px/1.45 Georgia,serif}.voice .ref{color:#153b40}.oral small{display:block}#readStation:not(:empty){padding:5px 17px 18px;margin:12px auto;background:white;border-radius:15px;width:min(96%,660px);box-sizing:border-box}#readStation .voice{box-shadow:none;padding:8px}\n\n.voice .vown audio,.voice .vmodel audio{display:block;width:min(100%,370px);height:40px;margin:5px 0 12px}.voice .vresult:not(:empty){padding:12px 14px;background:#eff7f4;border-radius:12px;color:#194f47;margin:8px 0 12px}.voice .vresult p{margin:6px 0}.voice button[data-a=assess]:not(.recording){background:#11614d;color:white}@media(max-width:550px){.voice .voice-btn{gap:5px}.voice .voice-btn button{padding:10px 8px;font-size:14px;flex:1 0 auto}}.desk .coach{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;background:linear-gradient(105deg,#e5f4ed,#f7fcfa);padding:21px 25px;border-radius:18px;margin:16px 0;border:1px solid #cfe4d9}\n.desk .coachcopy{flex:1 1 330px;min-width:0}\n.desk .coach h3,.desk .coach p,.desk .nxEntry h3{margin:5px 0}\n.desk .coach.slim{padding:16px}\n.desk #nxLibrary{overflow-wrap:anywhere}\n.desk .nxProfile{margin-top:21px;align-items:center}\n.desk .nxPaired{border-top:1px solid #dce7e4;margin-top:20px;padding-top:14px}\n.desk .nxPaired h3{margin:0}\n.desk .nxPaired p{margin:5px 0 14px}\n.desk .nxSlopeList{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(212px,100%),1fr));gap:12px}\n.desk .nxSlope{background:#f6f9f8;padding:14px 16px;border-radius:12px;border:1px solid #dfebe6;min-width:0;font-variant-numeric:tabular-nums}\n.desk .nxSlope>div{display:flex;align-items:center;justify-content:space-between;gap:6px}\n.desk .nxSlopePlot{margin:6px auto;max-width:290px;color:#51686a;font-size:13px}\n.desk .nxSlopePlot span:last-child{text-align:right}\n.desk .nxSlopePlot b{display:block;font-size:19px;color:#1b353a}\n.desk .nxSlopePlot svg{width:100px;max-width:48%;height:auto;color:var(--mark)}\n.desk .nxSlope>strong{display:block;text-align:center;font-size:14px;color:var(--mark)}\n.desk .nxSlope .nxFew{display:block;text-align:center;margin-top:4px;font-size:12px;color:#75582f}\n.desk .nxDot{font-size:13px;color:#086450}\n.desk .nxAxis{display:grid;grid-template-columns:6em minmax(50px,1fr) 98px;align-items:center;gap:12px;margin:17px 0;font-size:14px}\n.desk .nxAxis span{text-align:right;font-size:13px;font-variant-numeric:tabular-nums;color:#405967}\n.desk .nxTrack{position:relative;height:11px;background:#ebf1ee;border-radius:18px}\n.desk .nxTrack div{height:100%;border-radius:18px;background:#12856f}\n.desk .nxTrack i{height:19px;position:absolute;top:-4px;width:3px;border-radius:2px;background:#b65a13;box-shadow:0 0 0 1px white}\n.desk .nxFocus{padding:24px;background:#f5f6ea;border-radius:16px}\n.desk .nxForm{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-top:15px}\n.desk .nxForm input,.desk .nxForm select{display:block;width:100%}\n.desk .nxForm label{min-width:0}\n.desk #nxSearch{max-width:160px}\n.desk #nxPerson{max-width:100%}\n.desk #nxOutcome .nxEntry{margin:0}\n.desk #nxOutcome{margin-bottom:18px}\n.desk .nxDrill{margin-bottom:18px}\n.desk #subnav{flex-wrap:wrap}\n.desk #nxVoice,.desk #nxLibrary,.desk #nxWhy{margin-top:10px}\n.desk #nxOutcome small{overflow-wrap:anywhere}\n.desk .stat:first-child{background:#0c554b!important;color:#fff!important}\n.desk .stat:first-child .big,.desk .stat:first-child small{color:#fff!important}\n.desk .nxExamples{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}\n@media(max-width:640px){.desk #nxOutcome .grid.four{grid-template-columns:1fr 1fr!important;gap:9px}.desk #nxOutcome .stat{padding:14px}.desk #nxOutcome .stat .big{font-size:23px}}\n@media(max-width:640px){.desk .coach{padding:15px}.desk .nxAxis{grid-template-columns:5em minmax(35px,1fr) 84px;gap:5px;font-size:13px}.desk .nxAxis span{font-size:12px}.desk .nxFocus{padding:15px}.desk #nxSearch{max-width:130px}.desk #subnav button{padding:9px 8px;font-size:13px}}\n#app .flow .phase{border-radius:0}\n#app .flow{border-radius:17px;overflow:hidden}\n#app .land .art svg{max-width:598px}\n.desk .tryDialog button{border:1px solid #c3d9d0;border-radius:11px}\n.desk .tryDialog .tryAnswer{display:block}\n#app .land{min-height:257px;background:linear-gradient(120deg,#d8ece1,#e5f3ea);border:1px solid #d1e4db;color:#0b393c;border-radius:23px}\n#app .land h1{color:#103a3c;font-family:\"Songti SC\",SimSun,serif;font-size:clamp(28px,2.65vw,39px);font-weight:800;line-height:1.38;letter-spacing:.02em;margin:10px 0 8px}\n#app .landtxt p{color:#355f5b}#app .land .route,.tryDialog .route,.title .route{color:#006b5d;font-weight:700;font-size:13px}\n#app .landtxt{padding:34px 40px;max-width:60%}#app .art{width:55%;height:100%;bottom:0;top:auto;mask-image:linear-gradient(90deg,transparent,#000 22%)}#app .art svg{width:100%;bottom:0}\n#app .land .action,#app .tryIt,.tryDialog .action{background:#006c60;color:white;border:1px solid #006c60}#app .land .glass{background:#fff;color:#095952;border:1px solid #bfdacf}\n#app .land button:hover,#app .tryIt:hover,.tryDialog .action:hover{background:#00524b;color:white}\n#app .phase{border-radius:17px;background:white;box-shadow:none}#app .phase:hover{border-color:#75b6a0;background:#f9fefb}\n.startRail{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;border:1px solid #d2e4db;border-radius:16px;background:#fff;margin:18px 0;padding:17px 22px}.startRail b{font-size:17px}.startRail small{display:block;margin-top:4px}.startRail.mini{border:0;border-radius:0;padding:0;background:none}.startRail.mini small{display:none}\n.tryDialog{background:#fff;color:#113b39;border:0;padding:28px;border-radius:22px;width:min(540px,92vw);max-height:86dvh;margin:auto;line-height:1.7;box-shadow:0 24px 100px #082a2747}\n.tryDialog::backdrop{background:#0a27289c;backdrop-filter:blur(3px)}.tryDialog #tryTitle{font-size:23px;line-height:1.4;margin:20px 0;outline:0}\n.tryDialog p{margin:12px 0 18px}.tryDialog button{padding:11px 17px;cursor:pointer}.tryDialog .tryAnswer{width:100%;justify-content:flex-start;margin:6px 0;font-size:17px;line-height:1.55;white-space:normal;text-align:left}.tryDialog .tryAnswer:hover{background:#e7f5ec}\n.tryQ,.tourList{padding:20px;background:#edf6f1;border-radius:14px}.tryDialog [lang=en]:not(button){font:600 22px/1.55 Georgia,serif}.tryDialog strong{color:#007467}.tourList{padding-left:37px}.tourList li::marker{color:#007463;font-weight:bold}.tourList p{margin:3px 0 12px;font-size:14px}\n#app .proofCard,#app .noProof{margin:18px auto}#app .moments{display:grid;gap:10px;grid-template-columns:repeat(5,minmax(0,1fr));margin:18px 0}.moment{background:#edf6f1;padding:16px;border-radius:12px}.moment strong,.moment small{display:block}.moment strong{margin:5px 0;color:#075b50}.moment small{font-variant-numeric:tabular-nums}\n@media(max-width:820px){#app .moments{grid-template-columns:repeat(2,1fr)}#app .landtxt{max-width:70%;padding:26px}#app .art{width:61%}#app .land{min-height:234px}.tryDialog{padding:20px}}\n@media(max-width:600px){#app .land{min-height:240px;border-radius:17px}#app .landtxt{padding:20px 17px 100px;max-width:100%}#app .land h1{font-size:24px}#app .art{width:min(82%,360px)}.startRail{padding:14px}.startRail .row{gap:6px;display:flex;flex-wrap:wrap}#app .startRail button{padding:9px 10px;font-size:13px}.moment{padding:12px}}\n@media(max-width:380px){#app .startRail button{padding:8px 6px;font-size:12px}.tryDialog{padding:16px}.tryDialog #tryTitle{font-size:20px}}#app .land{background:linear-gradient(110deg,#fbf9ef,#e8f5ef 50%);border-color:#d4e3d9;min-height:clamp(228px,21vw,278px)}\n#app .land .art{width:55%;mask-image:linear-gradient(90deg,transparent,#000 17%);overflow:hidden}\n#app .art .yqPainting{width:100%;height:100%;object-fit:cover;display:block;object-position:55% 48%}\n#app .landtxt{max-width:48%;padding:28px 12px 28px 38px}\n#app .land h1{text-wrap:balance;font-size:clamp(26px,2.55vw,36px)}\n#app .land .route{display:flex;align-items:center;gap:12px}\n#app .land .route:before{content:\"\";height:2px;width:25px;background:#e38548}\n@media(min-width:701px) and (max-width:980px){#app .land .art{width:51%}#app .landtxt{padding:22px 10px 22px 24px;max-width:51%}#app .landtxt p{font-size:14px}#app .land .action,#app .land .glass{font-size:14px;padding:8px 12px}}\n@media(max-width:700px){#app .land{display:flex;flex-direction:column-reverse;align-items:stretch;min-height:0}#app .landtxt{padding:18px 17px 9px;max-width:100%}#app .land .art{position:relative;inset:auto;height:auto;width:100%;mask-image:linear-gradient(transparent,#000 14%)}#app .art .yqPainting{height:auto;max-height:185px;object-position:center 46%}#app .land h1{font-size:23px;margin:5px 0}#app .landtxt p{margin-bottom:12px}}\n.yqLaunch{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:12px 0}\n.yqLaunch button,.yqHub button,.yqHub select{font:inherit;font-weight:600;line-height:1.45;padding:10px 16px;background:white;color:#10584e;border:1px solid #bbd8d1;border-radius:11px;cursor:pointer;max-width:100%;min-height:42px}\n.yqLaunch button:first-child,.yqHub button.on,.yqHub button:hover{color:white;background:#00685d;border-color:#00685d}\n.yqHub{margin:auto;width:min(1080px,96vw);max-width:96vw;max-height:93vh;max-height:93dvh;overflow:auto;border:none;border-radius:20px;padding:0;box-shadow:0 18px 80px #0b314948;color:#12384a;background:#f3f7f5;font:16px/1.65 \"Microsoft YaHei UI\",sans-serif;text-align:left;overscroll-behavior:contain}\n.yqHub::backdrop{background:#112f40ad}\n.yqHub *{box-sizing:border-box}\n.yqHub .hubNav{display:flex;align-items:center;flex-wrap:wrap;gap:8px;background:white;border-bottom:1px solid #dce8e2;padding:15px 22px;position:sticky;top:0;z-index:3}\n.yqHub .hubNav button:last-child{margin-left:auto}\n.yqHub .hubView{padding:22px 26px 28px}\n.yqHub .hubPair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}\n.yqHub .hubBlock{padding:20px 22px;border-radius:16px;background:white;border:1px solid #d9e7e4;margin:8px 0}\n.yqHub .hubMetric{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;background:#10384a;color:white;border-radius:16px;padding:18px 22px;margin:12px 0 18px}\n.yqHub .hubMetric b{display:block;font:600 32px/1.35 Georgia;color:#f8d386}\n.yqHub h2,.yqHub h3{margin:8px 0 14px;color:#103b43;line-height:1.32;font-weight:700;letter-spacing:0}\n.yqHub h2{font-size:26px}.yqHub h3{font-size:21px}\n.yqHub p{font:inherit;line-height:1.7;margin:10px 0;color:inherit}\n.yqHub b{color:inherit}.yqHub small,.hubText{color:#476568;line-height:1.6;font-size:14px}\n.yqHub .hubRow{display:flex;align-items:center;flex-wrap:wrap;gap:9px;margin:8px 0 14px}.yqHub .hubRow>*{min-width:0}\n.yqHub .hubRow span{margin-left:auto;font-variant-numeric:tabular-nums}\n.yqHub .hubRail{display:flex;border-radius:5px;height:9px;background:#edf3f1;margin:-7px 0 16px;overflow:hidden}\n.yqHub .hubRail i{display:block;background:#14796a;border-radius:5px}\n.yqHub .hubPair>div:nth-child(2) i{background:#cb7734}\n.yqHub .hubCue{border-left:4px solid #cb7734;background:#fff5e3;color:#754319;padding:12px 16px;margin:12px 0 14px;border-radius:0 10px 10px 0}\n.yqHub .hubPrompt{font:600 clamp(23px,3.2vw,38px)/1.5 Georgia;letter-spacing:.01em;margin:14px 0 22px;color:#123446}\n.yqHub .hubAns{font:600 22px/1.35 Georgia;width:100%;text-align:left;margin:6px 0}\n.yqHub .hubAns.right{background:#d8f3e7;color:#035e50}.yqHub .hubAns.wrong{background:#fff1e5;color:#8a4108}.yqHub button:disabled{opacity:1;cursor:default}\n.yqHub table{width:100%;text-align:left;border-collapse:collapse;font-size:15px}.yqHub td,.yqHub th{padding:8px 3px;border-bottom:1px solid #e6efea;white-space:normal}\n@media(max-width:700px){.yqHub .hubNav{padding:10px;gap:5px;position:static}.yqHub .hubPair{display:block}.yqHub .hubView,.yqHub .hubBlock{padding:14px}.yqHub .hubMetric{grid-template-columns:repeat(2,1fr);font-size:14px;padding:14px}.yqHub .hubMetric b{font-size:24px}.yqHub button,.yqHub select{font-size:14px;padding:8px 10px}.yqHub h2{font-size:21px}.yqHub .hubAns{font-size:18px}.yqHub table{font-size:13px}}\n</style><div class=\"desk\">\n<div class=\"mast\"><div class=\"band\">\n<button data-go=\"6\" class=\"logo\" aria-label=\"教师首页\"><svg viewBox=\"0 0 44 44\" width=\"41\" height=\"41\" aria-hidden=\"true\"><rect width=\"44\" height=\"44\" rx=\"13\" fill=\"#006353\"/><g stroke=\"white\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M12 28V15Q12 10 22 10T32 15V28ZM13 21H31M16 29L12 34M28 29L32 34M16 32H28M22 11V20\"/><path d=\"M17 24.5h1m8 0h1\" stroke=\"#ffc575\"/></g></svg><span>英启未来<small>智联课堂 · 公共英语</small></span></button>\n<div id=\"topnav\" aria-label=\"教师工作台\"></div><div class=\"user\"><img id=\"face\" width=\"35\" height=\"35\" alt=\"\" hidden><b id=\"displayName\"></b><button id=\"logout\">退出</button></div>\n</div></div>\n<div class=\"stage\">\n<div class=\"between\" id=\"context\"><div id=\"who\"></div><div id=\"contextExtra\"></div></div>\n<div id=\"subnav\"></div><main id=\"app\" aria-live=\"polite\"></main><div class=\"foot\"><button id=\"classic\">原版工作台</button><a href=\"/july-speaking-lab/yingqi/review.html\" target=\"_blank\" rel=\"noopener\">评审体验 ↗</a></div>\n</div>\n<div id=\"toast\" hidden role=\"status\"></div></div>\n";
const illustration="<img class=\"yqPainting\" src=\"/july-speaking-lab/assets/yq-classroom-v1.webp\" alt=\"\" width=\"1881\" height=\"836\" fetchpriority=\"high\">"
'use strict'
const $=s=>scope.querySelector(s),app=$('#app'),nav=null,fmt=n=>Number(n).toLocaleString('zh-CN')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const tabNames=['全课统计','双班诊断','本课方案','课堂复测','写作复核','成效与复用']
const lesson=n=>+n>0?'第'+n+'课':+n<0?'学情问卷':'独立词单'
const btn=(s,k,v='',cls='')=>'<button class="'+cls+'" data-do="'+k+'" data-v="'+esc(v)+'">'+s+'</button>'
const opts=(a,x)=>a.map(([k,n])=>'<option value="'+esc(k)+'" '+(String(k)===String(x)?'selected':'')+'>'+esc(n)+'</option>').join('')
const select=(id,a,x)=>'<select aria-label="'+id+'" id="'+id+'">'+opts(a,x)+'</select>'
const bar=(s,a,n,end,warm=false)=>'<div class="brow '+(warm?'warm':'')+'"><span>'+esc(s)+'</span><div class="bar"><b style="width:'+(n?100*a/n:0)+'%"></b></div><span>'+esc(end)+'</span></div>'
const pct=(a,n)=>n?(100*a/n).toFixed(1)+'%':'—'
const card=(s,n,t)=>'<div class="card stat">'+s+'<div class="big">'+fmt(n)+'</div><small>'+t+'</small></div>'
const title=(s,t,b='')=>'<div class="title between"><div><span class="kicker">ENGLISH　 /　0'+(tab+1)+'</span><h1>'+s+'</h1><p class="muted">'+t+'</p></div><div class="row">'+b+'</div></div>'
let db,tab=0,one='26-机车125班',two='26-城轨运营68班',l=8,filterL='all',filterC='all',staff='all',plan,review='flags',selected,room,filterWeak=-1,poll,noticeTimer,syncTimer,dirty=false
const backend='https://cloudbase-d3gxxe4l88c3d5907-1431364187.ap-shanghai.app.tcloudbase.com/learningArchiveApi'
function staffToken(){
 try{const k='july-speaking-lab.teacher-session.v1',v=JSON.parse(localStorage.getItem(k)||sessionStorage.getItem(k)||'null');return v?.teacherToken||sessionStorage.getItem('july-speaking-lab.teacher-token')||''}catch{return ''}
}
const download=(v,file)=>{const link=document.createElement('a');link.href=URL.createObjectURL(v);link.download=file;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)}
const quoteCsv=x=>'"'+String(x??'').replace(/^[=+@\-\t\r]/,"'$&").replaceAll('"','""')+'"'
function writeCsv(rows,file){download(new Blob(['\ufeff',rows.map(row=>row.map(quoteCsv).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),file)}
async function call(op,values={},filename=''){
 if(op==='qr'){
   const url=new URL('/july-speaking-lab/yingqi/join.html?r='+values.room,location.href).href
   const qr=await import('./qr.js')
   return {url,image:await qr.make(url)}
 }
 if(op==='export'){
   const maker=await import('./maic.js')
   return download(new Blob([await maker.maic({...plan,c:one})],{type:'application/zip'}),filename)
 }
 if(op==='csv')return writeCsv([['班级','课次','任务','分组','提交','末次均分','最近提交'],...db.bins.map(x=>[x.c,lesson(x.l),x.title,x.n,x.sub,x.mean,x.latest])],filename)
 const token=staffToken()
 if(!token)throw Error('请先在教师工作台登录，再点击“智联课堂”。')
 const aborter=new AbortController(),timeout=setTimeout(()=>aborter.abort(),55000)
 try{
 const r=await fetch(backend,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,action:'englishStudio',op,token,projectId:'lzrtc-public-english-2026'}),signal:aborter.signal})
 const data=await r.json()
 if(!r.ok||!data.ok||data.payload===undefined)throw Error(data.error||'数据暂未返回，请稍后重试。')
 return data.payload
 }catch(e){if(e instanceof TypeError||e.name==='AbortError')throw Error('网络暂时中断，当前填写内容仍在本页，请稍后再试。');throw e}
 finally{clearTimeout(timeout)}
}
function applyData(d){db=d;if(!allowedClasses().includes(one))one=allowedClasses()[0];if(!available(l).includes(two)||one===two)two=available(l).find(x=>x!==one)}
function openPanel(){
 return '<div class="card"><h2>本轮教学安排</h2><p>课堂记录与原课程总评分开。选择实课或同事试用前，请核对原稿和班级。纯演练单独标记。</p><div class="row tools">'+select('kind',[['演练','仅演练'],['实课','真实课堂'],['同事试用','同事换班试用']],'演练')+(l===8?select('transfer',[['safety','换题 · 铁路实训中心安全体验日'],['poster','原题 · 校园火车模型展']],'safety'):'')+'</div><label>本轮讲评理由<textarea id="decision" maxlength="400">'+esc(plan.line+'。'+plan.sections[0])+'</textarea></label><label class="confirm"><input type="checkbox" id="checked"> 已抽查本班原稿或答题情况，并确认教学重点</label><p class="muted">开启后可出示本轮二维码，8 小时内有效，建议下课后结束本轮。</p></div>'
}
let report
async function effects(){const at=sequence;
 const recent=currentRooms((await call('rooms',{room})).rooms)
 if(at!==sequence||tab!==5)return
 if(!recent.some(r=>r.id===room))room=recent[0]?.id
 app.innerHTML=title('课堂成效与同事试用','每轮单独查看，演练和同事试用不计入实课。',btn('刷新','effectRefresh'))+
 (room?'<div class="row tools">'+select('effectChoice',recent.map(r=>[r.id,r.mode+' · '+r.c+' · '+r.created]),room)+'</div><div id="reportBody">正在读取本轮记录…</div>':'<section class="card"><h2>还没有课堂记录</h2><p>先在本课方案中确认两道题，选择演练或实课后开启一轮复测。</p>'+btn('去备课','nav',2,'pri')+'</section>')
 if(!room)return
 const x=await call('effect',{room})
 if(at!==sequence||tab!==5||x.report.id!==room)return
 report=x;const r=x.report,e=r.effect
 const fraction=(v,n)=>n?v+' / '+n+' 　'+pct(v,n):'尚无配对'
 $('#reportBody').innerHTML=practiceStats(r.extension)+showMetrics(r)+'<div class="hero"><span class="tag">'+esc(r.mode)+'</span><h2>'+esc(r.c)+' · '+lesson(r.l)+'</h2><p>'+esc(r.decision)+'</p></div>'+
 '<div class="grid"><article class="card"><h2>同一浏览器的两次答题</h2><p>两次都提交 '+r.paired+' 组。初测 '+r.results[0].n+' 份，复测 '+r.results[1].n+' 份。</p>'+bar('初测正确',r.before,r.paired,fraction(r.before,r.paired))+bar('复测正确',r.after,r.paired,fraction(r.after,r.paired))+'<p>由错到对 '+r.up+' 组，由对到错 '+(r.before+r.up-r.after)+' 组。</p></article>'+
 '<article class="card"><h2>'+(!r.writing?'本轮未开启写作':r.task==='safety'?'铁路安全日 · 换题写作':'模型展 · 原题写作')+'</h2><p>独立首稿已评 '+e.first+' 份，可配对 '+e.both+' 组，未配对 '+e.held+' 组。待评 '+r.waiting+' 份。</p>'+bar('首稿达标',e.before,e.both,fraction(e.before,e.both))+bar('末稿达标',e.after,e.both,fraction(e.after,e.both))+'<p>提高 '+e.up+' 组，持平 '+e.same+' 组，下降 '+e.down+' 组。</p></article></div>'+
 '<section class="card"><h2>哪些同学还需要帮助？</h2><p>同题正文满分 5 分，以 4 分为本轮达标线。有教师复核的稿件取最新复核分。只配对独立首稿与正文有变化的末稿。提示后改稿仅反映修改表现。</p>'+(e.examples.length?table(['编号','首稿','末稿',''],e.examples.map(v=>[esc(v.code),v.left,v.right,btn('核对分项','view',v.id)])):'<p class="muted">本轮暂无持平或下降的可比作品。</p>')+'<div class="row tools">'+x.works.map(t=>btn(esc(t.index)+' · '+t.n+' 稿 · '+esc(t.tier),'view',t.id)).join('')+'</div>'+btn('导出匿名结果','effectCsv','','pri')+'</section>'+
 '<section class="card"><h2>留存试教观察</h2><p>请同事使用自己的教师账号选择本班或新题，完成后记录实际遇到的问题。每次保存单独留存。</p><label>课堂观察<textarea id="observation" maxlength="500"></textarea></label><label>遇到的问题<textarea id="problem" maxlength="300"></textarea></label><label>下次调整<textarea id="revise" maxlength="300"></textarea></label>'+btn('保存观察记录','observe','','pri')+(db.observations||[]).filter(v=>v.room===room).reverse().map(v=>'<div class="line"><small>'+esc(v.at)+' · '+esc(v.who)+'</small><p>'+esc(v.note)+'</p><p>问题　'+esc(v.issue)+'</p><p>调整　'+esc(v.next)+'</p></div>').join('')+'</section>'
}
function exportEffect(){
 const r=report.report,e=r.effect
 writeCsv([['记录类型','班级','课次','本轮开始','讲评依据','初测人数（浏览器）','复测人数（浏览器）','配对','配对初测正确','配对复测正确','错到对','写作主题','首稿已评','两稿配对','首稿达标','改稿达标','达标线（满分5）','提高','持平','下降','未配对'],[r.mode,r.c,lesson(r.l),r.created,r.decision,r.results[0].n,r.results[1].n,r.paired,r.before,r.after,r.up,!r.writing?'未开启':r.task==='safety'?'安全日':'模型展',e.first,e.both,e.before,e.after,4,e.up,e.same,e.down,e.held],[],['未提高匿名编号','首稿正文','末稿正文'],...e.examples.map(t=>[t.code,t.left,t.right]),[],['观察时间','教师','课堂观察','问题','调整'],...db.observations.filter(v=>v.room===room).map(v=>[v.at,v.who,v.note,v.issue,v.next])],r.mode+'_'+r.c+'_'+room.slice(0,6)+'_匿名结果.csv')
}

const toast=s=>{clearTimeout(noticeTimer);$('#toast').textContent=s;$('#toast').hidden=false;noticeTimer=setTimeout(()=>$('#toast').hidden=true,4800)}
const error=e=>toast(e.message||'暂时无法读取，请重新打开。')
const classes=()=>Object.keys(db.classes).sort((a,b)=>a.localeCompare(b,'zh',{numeric:true}))
const pairs=a=>a.map(c=>[c,c])
const lessons=()=>db.summary.lessons.map(x=>[x.l,lesson(x.l)])
const fmtStaff=c=>db.classes[c].teachers.map(t=>t[0].toUpperCase()+t.slice(1)).join(' / ')||'待分配'
const table=(headers,lines)=>'<div class="scroll"><table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+lines.map(r=>'<tr>'+r.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
async function refresh(){applyData(await call('home'))}
function home(){
 const s=db.summary
 app.innerHTML=title('全课教学记录','统计上限 2026 年 12 月 31 日　·　当前最后一笔纳入记录 '+s.latest,btn('同步云端记录','sync')+btn('导出全课明细','csv','','pri'))+
 '<div class="grid four">'+card('有记录班级',s.classes,s.participating.length+' 位教师有对应班级')+card('参与学生分组',s.n,'同班同名归组，待核验标识保留')+card('已纳入记录',s.sub,'含问卷 '+s.modules['问卷'].sub+' 份，复练保留')+card('海报写作提交',s.writing.sub,s.writing.n+' 组 · 可逐稿复核')+'</div>'+
 '<div class="notice" id="syncInfo">'+esc(s.sync||db.sync)+'　已读取 '+fmt(s.raw)+' 条。'+(s.pending!=null?'身份待核的 '+fmt(s.pending)+' 条仅供教学分析。'+(s.matched!=null?'其中 '+fmt(s.matched)+' 条与班级名册唯一同名。':''):'仅显示账号负责的班级。')+''+(db.syncing?'正在同步…':'')+'</div>'+
 '<div class="grid"><section class="card"><div class="between"><h2>各课提交分布</h2><small>按提交次数</small></div>'+s.lessons.map(x=>bar(lesson(x.l),x.sub,Math.max(...s.lessons.map(y=>y.sub)),fmt(x.sub))).join('')+'</section>'+
 '<section class="card"><h2>写作教学对照</h2><p class="muted">第8课　·　同一份英文海报，两个班怎么教？</p>'+featured().map(c=>{let t=db.classes[c];return '<div class="line"><strong>'+c+'</strong>'+[1,0].map(i=>bar(t.fields[i].name,t.fields[i].lost,t.fields[i].n,t.fields[i].lost+' / '+t.fields[i].n,i===1)).join('')+'</div>'}).join('')+'<p class="muted">横条表示首稿分项未得满分的组数。请结合原句判断原因。</p><div class="row pad">'+btn('对照两班 →','compare','','pri')+btn('复核 '+s.paired+' 组分差','flags')+'</div></section></div>'+
 '<div class="card"><div class="between"><h2>班级与任务明细</h2><small>分数按各任务末次记录汇总。无分数显示 —</small></div><div id="filters" class="row tools"></div><div id="rows"></div></div>'+
 '<details class="card"><summary>核对统计范围与暂未纳入的记录</summary><p>'+s.first+' 至 '+s.latest+'。按平台课次归类，历史第二课沿用平台映射。独立词单 '+s.unmapped+' 次已计入总量，尚无唯一课次。没有提交的课次不计零分。'+(s.old!=null?'早期英语记录 '+s.old+' 条。':'')+'</p>'+
 Object.entries(s.excluded).map(([k,n])=>'<p>'+k+'　'+n+' 条</p>').join('')+'<p>班级及姓名匹配不等于学籍核验。疑似同名学号冲突的记录单列，未删除原数据。语法与写作分别统计，未变更正式成绩。</p></details>'
 rows()
 if(db.syncing)watchSync()
}
function rows(){
 const cl=classes().filter(c=>staff==='all'||db.classes[c].teachers.includes(staff))
 $('#filters').innerHTML=select('staff',[['all','全部教师'],...db.summary.teachers.map(x=>[x,x[0].toUpperCase()+x.slice(1)])],staff)+select('filterC',[['all','全部班级'],...pairs(cl)],filterC)+select('filterL',[['all','全部课次'],...lessons()],filterL)
 const bins=db.bins.filter(x=>cl.includes(x.c)&&(filterL==='all'||x.l==filterL)&&(filterC==='all'||x.c===filterC)).sort((a,b)=>a.l-b.l||a.c.localeCompare(b.c,'zh',{numeric:true}))
 $('#rows').innerHTML='<p class="muted">'+new Set(bins.map(r=>r.c)).size+' 个班 · '+fmt(bins.reduce((n,x)=>n+x.sub,0))+' 条记录</p>'+table(['课次','班级','教师','任务','分组','次数','末次均分','最近提交',''],bins.map(x=>[lesson(x.l),esc(x.c),esc(fmtStaff(x.c)),esc(x.title),x.n,x.sub,x.mean??'—',x.latest,x.l>0?btn('备课','prep',x.c+'|'+x.l):'—']))
}
function watchSync(){clearInterval(syncTimer);syncTimer=setInterval(async()=>{try{const r=await call('syncStatus');if(!r.syncing){clearInterval(syncTimer);await refresh();if(tab===0)home();toast(r.sync)}}catch(e){clearInterval(syncTimer);error(e)}},6000)}
const available=n=>classes().filter(c=>db.bins.some(x=>x.c===c&&x.l==n))
function priority(t){
 const high=t.difficulties.filter(x=>x.l==l&&x.n>=3&&x.lost>0).slice(0,3)
 if(!high.length)return ''
 return '<h2>优先讲评</h2><small>首答错误率较高的题目，每题至少 3 组作答</small>'+high.map(x=>'<div class="line"><small>'+esc(x.task)+'</small><p class="wrap">'+esc(x.prompt)+'</p>'+bar('首答有误',x.lost,x.n,x.lost+' / '+x.n+' · '+pct(x.lost,x.n),true)+'</div>').join('')+'<hr>'
}
function compare(){
 const cl=available(l);if(!cl.includes(one))one=cl[0];if(!cl.includes(two)||two===one)two=cl.find(x=>x!==one)
 app.innerHTML=title('同一课，两个班怎么教？','选择课次，查看同一任务在不同班级的表现。','')+
 '<div class="grid">'+[one,two].map((c,i)=>{
 if(!c)return '<section class="card">该课仅有一个班级提交。</section>'
 const t=db.classes[c],bins=db.bins.filter(x=>x.c===c&&x.l==l)
 return '<section class="card">'+select('class'+i,pairs(cl),c)+'　<span class="tag">'+esc(fmtStaff(c))+'</span>'+classOption(c)+'<hr>'+
 (l===8&&t.ids.length?'<h2>海报首稿 · '+t.ids.length+' 组</h2><p class="muted">各分项未得满分的组数 / 首稿组数</p>'+t.fields.map((f,j)=>'<div class="between">'+btn(esc(f.name),'weak',c+'|'+j,'btnlink')+'<div style="flex:1;min-width:90px" class="bar"><b style="width:'+pct(f.lost,f.n)+'"></b></div><span>'+f.lost+' / '+f.n+'　'+pct(f.lost,f.n)+'</span></div>').join('')+'<div class="notice pad">'+(t.fields[1].lost/t.ids.length>=.25?'先抽查被动句。区分漏写 be、分词错误和句数不足。':'先检查信息是否完整，再请访客找出仍需追问的内容。')+'</div><small>点击分项查看待核原稿。25% 为本次备课建议阈值，可在下一步更换重点。</small><hr>':'')+
 (l===8&&t.ids.length?'<div class="row tools"><label>本班授课时间<input type="datetime-local" min="2026-12-01T00:00" max="2026-12-31T23:59" id="at'+esc(c)+'" value="'+esc(db.schedule[c])+'"></label>'+btn('保存时间','time',c)+'</div>':'')+priority(t)+bins.map(b=>'<div class="line"><strong>'+esc(b.title)+'</strong><p>'+b.n+' 组 · '+b.sub+' 次 · 末次均分 '+(b.mean??'—')+'</p></div>').join('')+'<div class="row pad">'+btn('为本班备课 →','prep',c+'|'+l,'pri')+'</div></section>'
 }).join('')+'</div>'
}
const phases=['教学目标','课前诊断','重点讲解','小组任务','离堂检测','课后巩固']
function edit(){
 const p=plan;dirty=false
 app.innerHTML=title('本课方案','核对方案与题目，保存后开启课堂。','')+
 '<div class="hero"><div class="between"><h2>'+esc(p.title)+'</h2><span class="tag">'+esc(p.source)+'</span></div><p>'+esc(p.line)+'</p></div>'+
 (p.stale?'<div class="notice attention">学情数据已更新，请核对后重新确认。</div>':'')+
 '<div class="row tools">'+select('topic',l===8?[['passive','被动句运用'],['content','海报信息完整'],['time','时间表达'],['general','按任务主题']]:[['general','按任务主题']],p.topic)+btn('使用教学模板','preset')+btn('DeepSeek 生成本班方案与新题','ai','','pri')+'<small>仅向模型发送课题和汇总，不发送姓名和原文。</small></div>'+
 '<details class="card planPane"><summary>教学设计 · 查看或修改六个环节</summary><div class="grid">'+phases.map((s,i)=>'<div class="card compact"><h3>0'+(i+1)+'　'+s+'</h3><textarea id="s'+i+'" aria-label="'+s+'" maxlength="500" rows="3">'+esc(p.sections[i])+'</textarea></div>').join('')+'</div></details><details class="card planPane" open><summary>初测与复测 · 核对两道题</summary>'+
 '<div class="grid">'+[0,1].map(i=>{const q=p.questions[i]||{choices:['','','','']};return '<div class="card"><h3>'+(i?'换题复测':'课堂初测')+'</h3><label>英文题干</label><textarea id="q'+i+'" maxlength="450">'+esc(q.stem)+'</textarea>'+q.choices.map((v,j)=>'<label>'+('ABCD'[j])+'</label><input id="v'+i+j+'" value="'+esc(v)+'" maxlength="450">').join('')+'<div class="row pad">正确答案 '+select('key'+i,[['','请选择'],...[...'ABCD'].map((v,j)=>[j,v])],q.key??'')+'</div><label>讲评依据</label><textarea id="why'+i+'" maxlength="450">'+esc(q.reason)+'</textarea></div>'}).join('')+'</div>'+
 '</details>'+addPlan(p)+voiceBox(p.voice??'')+'<details id="arrange" class="card" '+(p.approved&&!p.stale?'open':'')+'><summary>课堂设置 · 演练或实课</summary>'+openPanel()+'<label class="confirm"><input id="shareVoice" type="checkbox" '+(p.voice?'checked':'')+'>讲评时开放本句跟读，使用腾讯云语音额度</label></details><div class="sticky row">'+btn('确认并保存','save','','pri')+btn('导出 OpenMAIC 课堂包','export')+btn('开启课堂 →','open')+'<small id="status">学生入口需教师单独开启。</small></div><p class="muted">导出的 .maic.zip 可在原 OpenMAIC 教师端选择「导入课堂」。含已确认的教学内容和测验，未导出学生资料。</p>'
 nxModePlan()
}
function payload(){
 const questions=[0,1].map(i=>({stem:$('#q'+i).value.trim(),choices:[0,1,2,3].map(j=>$('#v'+i+j).value.trim()),key:$('#key'+i).value===''?null:+$('#key'+i).value,reason:$('#why'+i).value.trim()}))
 return {practice:!!$('#nxPractice')?.checked,share:plan.share,ref:plan.ref,why:$('#nxWhy')?.value,voice:$('#example').value.trim(),sections:phases.map((s,i)=>$('#s'+i).value.trim()),c:one,l,topic:$('#topic').value,basedOn:plan.line,questions:questions.every(q=>!q.stem&&!q.choices.some(Boolean)&&!q.reason&&q.key===null)?[]:questions}
}


let liveTask
async function rooms(){
 const scoped=currentRooms();if(!scoped.some(x=>x.id===room))room=scoped[0]?.id
 app.innerHTML=title('课堂讲评与复测','每轮分为初测、讲评、换题复测。匿名参与，不写入正式成绩。',btn('选择教案','nav',2,'pri'))+
 (room?'<div class="row tools">'+select('room',scoped.map(x=>[x.id,x.mode+' · '+x.c+' · '+lesson(x.l)+' · '+x.created]),room)+btn('刷新','reload')+'</div><div id="roomview"></div>':'<div class="card empty">先在「本课方案」确认两道题，然后点击「开启课堂」。</div>')
 if(!room)return
 const at=sequence;const list=(await call('rooms',{room})).rooms;if(sequence!==at)return;db.rooms=list
 const publish=async()=>{
  const r=db.rooms.find(x=>x.id===room);if(!r)return
  const qr=r.step<3?await call('qr',{room}):null
  if(at!==sequence||tab!==3||r.id!==room)return
  $('#roomview').innerHTML='<section class="card"><div class="between"><div><span class="tag">'+esc(r.mode)+' · '+['正在初测','讲评阶段','换题复测','本轮已结束'][r.step]+'</span><h2>'+esc(r.c)+' · '+lesson(r.l)+'</h2></div><div class="row">'+(r.step<3?btn(['结束初测，展示讲评','开始复测','结束本轮'][r.step],'step',r.step,'pri'):'')+'</div></div>'+
   (qr?'<div class="row"><img class="roomcode" src="'+qr.image+'" alt="本轮课堂二维码"><div style="flex:1;min-width:170px"><a class="btn" href="'+esc(qr.url)+'" target="_blank" rel="noopener">打开学生页 ↗</a> '+go('fullQr','放大投屏')+'<dialog id="displayQr"><b>'+esc(r.c)+' · '+lesson(r.l)+'</b><img alt="学生扫码" src="'+qr.image+'">'+go('closeQr','退出投屏')+'</dialog><p>请本班学生扫码，在同一浏览器完成两次作答。本轮 8 小时内有效。</p></div></div>':'')+'<small>每5秒刷新。同一浏览器在本轮只计一次初测和一次复测。请勿把匿名浏览器数当作学生名册人数。</small></section>'+
   '<div class="grid">'+r.questions.map((q,i)=>'<section class="card"><div class="kicker">'+(i?'02　复测':'01　初测')+'</div><h3>'+esc(q.stem)+'</h3><div id="stats'+i+'"></div></section>').join('')+'</div><div id="pair"></div>'
  if(r.l===8&&r.step>=2)$('#pair').insertAdjacentHTML('afterend','<section class="card"><h2>'+(r.task==='safety'?'铁路实训中心安全体验日':'火车模型展')+' · 匿名改稿</h2>'+(r.writing?'<div id="queue"></div><div class="row">'+btn('点评本批待评稿','markQueue',r.id,'pri')+btn('查看作品与复核','nav',5)+'</div><p id="markStatus" class="muted">点评会将学生提交的匿名英文练习交给 DeepSeek。学生在同一页面查看反馈和修改。请等改稿完成再结束本轮。</p>':r.step===2?'<p>答完复测即可写作。沿用本轮二维码，每人最多三稿。只提交虚构的练习内容，不填个人信息。</p>'+btn('开启本轮匿名写作','enableWriting',r.id,'pri'):'本轮未安排改稿。')+'</section>')
  if(r.comment)$('#pair').insertAdjacentHTML('beforebegin','<section class="card"><h2>本轮讲评</h2><p>'+esc(r.comment)+'</p></section>')
  if(r.step===1)$('#pair').insertAdjacentHTML('beforebegin','<section class="card" id="explain"><h2>根据初测结果调整讲评</h2><p class="muted">至少3份初测回答后，可根据选项分布生成新的讲评与同考点复测题。确认采用前保留原题。</p>'+btn('生成讲评与复测题','explain',r.id,'pri')+'<div id="proposal"></div></section>')
  update(r)
 }
 function update(r){
  if(!$('#pair'))return
  if($('#queue'))$('#queue').textContent='待评 '+r.waiting+' 份 · 已有点评 '+r.graded+' 组'
  r.questions.forEach((q,i)=>{
    const z=r.results[i],visible=i===0?r.step>=1:r.step===3
    $('#stats'+i).innerHTML='<p class="muted">'+z.n+' 份回答　答对 '+z.correct+' 份　'+pct(z.correct,z.n)+'</p>'+q.choices.map((v,k)=>'<p>'+('ABCD'[k])+'. '+esc(v)+'</p>'+bar(visible&&k===q.key?'参考答案':'选择分布',z.counts[k],z.n,z.counts[k]+' 份',visible&&k!==q.key)).join('')+(visible?'<div class="notice">'+esc(q.reason)+'</div>':'')
  })
  $('#pair').innerHTML=intervention(r)+practiceStats(r.extension)+showMetrics(r)+'<div class="card"><h2>同一批参与者的变化</h2>'+(r.paired?'<p>两次均作答 '+r.paired+' 组。初测正确 '+r.before+' 组，复测正确 '+r.after+' 组，答错后改对 '+r.up+' 组。</p>':'<p>两次都已作答后显示配对结果。</p>')+'</div>'
 }
 await publish();if(at!==sequence)return
 clearInterval(poll);if(tab===3)poll=setInterval(async()=>{try{let d=await call('rooms',{room}),x=d.rooms.find(x=>x.id===room);if(at!==sequence||tab!==3||!x)return;if(x.step!==db.rooms.find(y=>y.id===room)?.step||db.ip!==d.ip){Object.assign(db,d);await publish()}else update(x)}catch{toast('暂时未能刷新，保留上次结果。')}},5000)
}
function outstanding(q){
 const done=new Set([...(db.done||[]).filter(([id])=>id===q.id).map(([,draft])=>draft),...db.reviews.filter(r=>r.id===q.id).map(r=>r.draft)])
 return q.alerts.filter(([,j],i)=>!done.has(q.targets?.[i]||q.drafts?.[j]?.id))
}
function reviewStatus(q){
 if(!q.alerts.length)return ''
 const n=outstanding(q).length
 return n?'待核 '+n+' / '+q.alerts.length:'分差已复核'
}
function reviewProgress(items,focus){
 const count=items.reduce((n,q)=>n+q.alerts.length,0)
 if(!count)return ''
 const missing=items.reduce((n,q)=>n+outstanding(q).length,0)
 const next=items.find(q=>outstanding(q).length)
 return '<section class="card" data-progress><div class="between"><strong>'+esc(focus)+' · 同文分差复核</strong><span>已核 '+(count-missing)+' / '+count+' 次　待核 '+missing+' 次</span>'+
 (next?btn('下一份待复核 →','view',next.id,'pri'):'<b>已全部复核</b>')+'</div><progress aria-label="分差复核进度" value="'+(count-missing)+'" max="'+count+'" style="display:block;width:100%;accent-color:#007563;height:13px;margin:10px 0"></progress><small>按右侧分差稿计次。同一稿多次留意见只计一次，其他稿件的意见不计入。</small></section>'
}
function queueForView(){
 const scoped=classes().includes(review)
 return db.pairs.filter(q=>!scoped||q.c===review)
}
function dataStatus(){
 const s=db.summary
 return '<div class="between" style="margin:14px 0;gap:8px"><small role="status" id="syncNote">'+esc(db.sync)+'　·　最近提交 '+esc(s.latest)+'</small><small>'+fmt(s.sub)+' 条记录　·　'+(s.unmapped?'待归课 '+fmt(s.unmapped)+' 条':'跟读已归课')+'</small></div>'
}
let reloading
function syncDesk(){
 if(!reloading)reloading=call('sync').then(d=>{applyData(d);return d}).finally(()=>{reloading=null})
 return reloading
}

function writing(){
 let cl=classes().filter(c=>db.classes[c].ids.length)
 let all=cl.flatMap(c=>db.classes[c].ids)
 const flags=db.pairs,queue=flags.filter(q=>outstanding(q).length)
 let list=review==='pendingFlags'?queue:review==='flags'?flags:review==='five'?flags.filter(e=>db.notes[e.id]):review==='edited'?all.filter(r=>r.changed):review==='all'?all:all.filter(e=>e.c===review&&(filterWeak===-1||e.weak.includes(filterWeak)))
 const seen=new Set(db.reviews.map(r=>r.id))
 app.innerHTML=title('写作轨迹与教师复核','信息栏 5 分，正文 5 分。教师复核只另存意见，原始分数与综合成绩不变。',btn('匿名试写与评分','trial','','pri'))+
 '<div class="grid four">'+card('写作分组',all.length,'共 '+db.summary.writing.sub+' 份提交')+card('多次提交',all.filter(x=>x.count>1).length,'每组保留全部版本')+card('同文分差',flags.length,'共 '+db.summary.anomalies+' 次评分不同')+card('分差复核完成',flags.length-queue.length,'共 '+flags.length+' 组 · 仅本人意见')+'</div>'+
 reviewProgress(queueForView(),classes().includes(review)?review:'所辖班级')+'<div class="notice attention">同一课堂身份、同一题目及评分版本、五栏和正文完全相同，系统给出的正文分数却不同。此类分差单独标记，不能作为进步证据。</div>'+
 '<div class="card"><div class="row tools">'+select('review',[['pendingFlags','待复核的同文分差（'+queue.length+'）'],['flags','全部同文分差'],['five','最初核查的 5 组'],['edited','正文发生变化'],['all','全部作品'],...pairs(cl)],review)+'<span>'+list.length+' 组</span>'+(filterWeak>=0?btn('清除分项筛选 ×','clearWeak'):'')+'</div>'+
 table(['班级','作品','版本数','首稿正文 / 5','末次正文 / 5','标记',''],list.map(e=>[e.c,e.index,e.count,e.first,e.last,[reviewStatus(e),e.mixed?'跨身份待核':'',!e.alerts.length&&seen.has(e.id)?'已有意见':''].filter(Boolean).join(' · ')||'—',btn('逐稿对照','view',e.id)]))+'</div>'
 if(Object.keys(db.trials).length)app.innerHTML+='<section class="card"><h2>匿名试写</h2><div class="row">'+Object.values(db.trials).map(t=>btn(esc(t.index)+' · '+t.drafts.length+' 稿','view',t.id)).join('')+'</div></section>'
}
function diff(a,b){
 const tokens=s=>s.match(/[a-zA-Z]+(?:['’][a-zA-Z]+)*|\s+|[^\sa-zA-Z]/g)||[]
 const x=tokens(a),y=tokens(b)
 if(x.length*y.length>1300000)return [esc(a),esc(b)]
 const table=Array.from({length:x.length+1},()=>new Uint16Array(y.length+1))
 for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--)table[i][j]=x[i]===y[j]?table[i+1][j+1]+1:Math.max(table[i+1][j],table[i][j+1])
 let left='',right='',i=0,j=0
 while(i<x.length||j<y.length){
  if(i<x.length&&j<y.length&&x[i]===y[j]){left+=esc(x[i++]);right+=esc(y[j++])}
  else if(i<x.length&&(j===y.length||table[i+1][j]>=table[i][j+1]))left+='<del>'+esc(x[i++])+'</del>'
  else right+='<mark>'+esc(y[j++])+'</mark>'
 }
 return [left,right]
}
const names=['内容完整','将来时被动','语言表达','篇章组织']
function drafts(e,i=e.alerts[0]?.[0]??0,j=e.alerts[0]?.[1]??e.drafts.length-1){
 selected=e;const a=e.drafts[i],b=e.drafts[j],text=diff(a.essay,b.essay)
 const options=e.drafts.map((d,k)=>[k,'第 '+(k+1)+' 稿 · '+d.at])
 app.innerHTML=title(esc(e.c)+'　'+esc(e.index),'红色标注原稿中删改的内容，绿色标注新稿中增加的内容。',(tab===10?go(10,'回到教学成效'):tab===5?btn('返回本轮','nav',5):btn('返回列表','back'))+(e.c==='试写区'&&e.id.startsWith('try-')?btn('继续修改','trial',e.id,'pri'):''))+
 (e.alerts.length?reviewProgress(queueForView(),classes().includes(review)?review:'所辖班级'):'')+(e.mixed?'<div class="notice attention">该组跨不同课堂身份，需核实名册后再判断是否为同一学生。</div>':'')+
 (db.notes[e.id]?'<div class="notice">初步复核　'+esc(db.notes[e.id])+'</div>':'')+
 (e.alerts.length?'<div class="row tools">定位分差 '+e.alerts.map(([x,y])=>btn((outstanding(e).some(p=>p[1]===y)?'待核 · ':'已核 · ')+'第'+(x+1)+'稿 ↔ 第'+(y+1)+'稿','pair',x+','+y)).join('')+'</div>':'')+
 '<div class="grid">'+[a,b].map((d,k)=>'<section class="card">'+select('ver'+k,options,k?j:i)+'<p>'+esc(d.tier||'')+'　信息 '+d.blank+'/5　正文 '+d.points+'/5　合计 '+d.total+'/10</p><div class="essay">'+text[k]+'</div><details><summary>核对五项填答</summary>'+d.feedback.map(f=>'<p>'+esc(f[0])+'　'+esc(f[1])+'　'+(f[2]?'✓':'待核')+'</p>').join('')+'</details><h3 class="pad">AI 原点评</h3><p>'+esc(d.overall)+'</p>'+d.rubric.map(([v,m,s],idx)=>'<div class="line"><b>'+names[idx]+'　'+v+' / '+m+'</b><p class="muted">'+esc(s)+'</p></div>').join('')+d.tips.map(t=>'<p>'+esc(t[0])+' → '+esc(t[1])+'<br><small>'+esc(t[2])+'</small></p>').join('')+'<p>'+esc(d.next)+'</p>'+(d.reason?'<div class="notice">修改理由　'+esc(d.reason)+'</div>':'')+'</section>').join('')+'</div>'+
 '<section class="card"><p class="notice">复核依据为原稿、五栏信息和正文四项评分。请核对证据后逐项给分，说明具体理由。复核意见单独保存。</p><h2>复核右侧第 '+(j+1)+' 稿</h2><div class="grid four">'+b.rubric.map(([v,m],k)=>'<label>'+names[k]+' / '+m+'<input type="number" id="score'+k+'" min="0" step="0.5" max="'+m+'" value="'+v+'"></label>').join('')+'</div><label>复核依据<textarea id="reason" maxlength="400" placeholder="引用原句，简要说明保留或调整分数的原因。"></textarea></label>'+((e.finals||[]).some(t=>t.draft===b.id)?'<div class="notice">教师已确认正文 '+e.finals.find(t=>t.draft===b.id).points+' / 5　·　'+esc(e.finals.find(t=>t.draft===b.id).reason)+'</div>':btn('另存复核意见','reviewSave',b.id)+btn('最终确认正文分','reviewFinal',b.id,'pri'))+db.reviews.filter(r=>r.id===e.id).map(r=>'<div class="line">第 '+(1+e.drafts.findIndex(d=>d.id===r.draft))+' 稿 · '+r.time+'　原 '+r.old+' 分 → '+(r.confirmed?'教师确认 ':'复核 ')+r.points+' 分　'+esc(r.reason)+'</div>').join('')+'</section>'
}
function trial(id){
 const t=id&&db.trials[id],d=t?t.drafts.at(-1):null
 app.innerHTML=title('匿名试写 · Campus Open Day','试写数据单独保存，不进入线上成绩库。仅使用模拟英文稿。',btn('返回列表','back'))+
 '<section class="card"><h2>火车模型展 · Train Model Exhibition</h2><p>学生会邀请中外学生下周五 15:00–17:00 到实训中心参加火车模型展，联系 Li Ming 报名。写 4—5 句，至少两句使用 will be + 过去分词。</p><div class="grid three"><label>匿名编号<input id="tryid" value="'+esc(t?.index||'draft-'+Date.now().toString(36))+'" readonly></label>'+['DATE','TIME','PLACE','ORGANIZER','SIGN-UP'].map((n,i)=>'<label>'+n+'<input id="blank'+i+'" maxlength="140" value="'+esc(d?.feedback[i][1])+'"></label>').join('')+'</div><label>海报正文<textarea id="essay" rows="6" maxlength="3000">'+esc(d?.essay)+'</textarea></label><label>修改说明<textarea id="change" placeholder="首次写作可不填。改稿请说明采纳了哪些意见。"></textarea></label><p class="muted">提交后使用已购 DeepSeek 批改匿名英文。请勿录入姓名、学号等个人资料。相同内容复用此前评分。</p>'+btn('提交匿名稿并点评','grade','','pri')+'</section>'
}
function leave(){return !dirty||confirm('当前修改还未保存，确定放弃这些修改吗？')}
scope.addEventListener('input',ev=>{if(tab===2&&!ev.target.closest("#arrange")&&ev.target.closest('main')&&!['class0','lesson'].includes(ev.target.id)){dirty=true;if($('#status'))$('#status').textContent='已修改，请重新确认。'}})
scope.addEventListener('change',async e=>{
 const s=e.target.id,v=e.target.value
 try{
 if(s==='staff'){staff=v;filterC='all';rows()}
 if(s==='filterL'){filterL=v;rows()}
 if(s==='filterC'){filterC=v;rows()}
 if(['lesson','class0','class1'].includes(s)){
 if(!leave()){e.target.value=s==='lesson'?l:s==='class0'?one:two;return}
 dirty=false
 if(s==='lesson'){l=+v;if(!available(l).includes(one))one=available(l)[0]}
 if(s==='class0')one=v
 if(s==='class1'){if(v===one){e.target.value=two;return toast('请选择不同的两个班。')}two=v}
 await show()}
 if(s==='room'){room=v;await show(3)}
 if(s==='effectChoice'){room=v;await show(5)}
 if(s==='review'){review=v;if(classes().includes(v)){one=v;setHeader()}filterWeak=-1;writing()}
 if(s==='ver0'||s==='ver1')drafts(selected,+$('#ver0').value,+$('#ver1').value)
 }catch(e){error(e)}
})
scope.addEventListener('click',async ev=>{
 const b=ev.target.closest('button[data-do]');if(!b)return
 const {do:k,v}=b.dataset;b.disabled=true
 try{
 if(k==='nav'){if(!leave())return;dirty=false;await show(+v)}
 if(k==='compare'){const cs=featured();if(!cs.length)return toast('当前账号暂无第八课海报。');l=8;[one,two]=cs;await show(1)}
 if(k==='flags'){l=8;review='flags';filterWeak=-1;await show(4)}
 if(k==='prep'){const [c,n]=v.split('|');one=c;l=+n;await show(2)}
 if(k==='weak'){const [c,n]=v.split('|');one=c;review=c;filterWeak=+n;await show(4)}
 if(k==='clearWeak'){filterWeak=-1;writing()}
 if(k==='csv')await call('csv',{},'公共英语_全课班级明细.csv')
 if(k==='sync'){$('#syncInfo').textContent='正在从腾讯云核对最新记录，请稍候…';try{await syncDesk();if(tab===0)home()}catch(e){if($('#syncInfo'))$('#syncInfo').textContent='本次没有完成同步，保留此前统计。';throw e}}
 if(k==='preset'||k==='ai'){
  if(!leave())return
  const c=one,n=l
  $('#status').textContent=k==='ai'?'DeepSeek 正在生成本班教学活动与检测题…':'读取模板…'
  try{const p=await call(k==='ai'?'generate':'preset',{c,l:n,topic:$('#topic').value});if(tab===2&&c===one&&n===l){const restore=keepSetup();plan={...p,voice:$('#example')?.value??plan.voice};edit();dirty=true;restore();if($('#decision'))$('#decision').value=plan.line+'。'+plan.sections[0];toast('请核对并保存方案。')}}finally{if($('#status'))$('#status').textContent='请核对后确认。'}
 }
 if(k==='save'){const back=keepSetup(),tick=sequence;const out=await call('savePlan',payload());if(sequence===tick){plan=out;edit();back();$('#arrange').open=true;$('#arrange').scrollIntoView({block:'center'});toast('已保存。核对下方课堂设置，再开启课堂。')}}
 if(k==='export'||k==='open'){
  if(dirty||!plan.approved||plan.stale)return toast('请先确认并保存本版教案。')
  if(k==='export')await call('export',{c:one,l},one+'_第'+l+'课.maic.zip')
  else{if(!$('#arrange').open){$('#arrange').open=true;$('#arrange').scrollIntoView({block:'center'});return toast('核对本轮课堂设置，再点开启课堂。')}const at=sequence,newRoom=(await call('open',{c:one,l,task:$('#transfer')?.value,mode:$('#kind').value,decision:$('#decision').value,checked:$('#checked').checked,shareVoice:$('#shareVoice').checked})).id;if(at!==sequence)return toast('课堂已开启，可在对应班级的上课页查看。');room=newRoom;await show(3)}
 }
 if(k==='reload')await show(3)
 if(k==='effectRefresh'){await refresh();await show(5)}
 if(k==='effectCsv')exportEffect()
 if(k==='observe'){await call('observe',{room,note:$('#observation').value,issue:$('#problem').value,next:$('#revise').value});await refresh();await show(5);toast('已另存教学观察。')}
 if(k==='explain'){
  b.textContent='正在生成…'
  try{
   const d=await call('explain',{room:v})
   if(tab!==3||room!==v||!$('#proposal'))return
   liveTask={...d,room:v}
   const q=d.question
   $('#proposal').innerHTML=offered(d,v)
  }finally{b.textContent='生成讲评与复测题'}
 }
 if(k==='adopt'&&liveTask?.room===room){await call('adopt',{...liveTask,comment:$('#nxComment').value,why:$('#nxCommentWhy').value});liveTask=null;await show(3);toast('已替换本轮复测题。')}
 if(k==='enableWriting'){await call('enableWriting',{room:v});await show(3)}
 if(k==='markQueue'){
   const r=(await call('rooms',{room})).rooms.find(x=>x.id===v)
   if(!r?.waiting)return toast('暂无待评稿。')
   if(!confirm('使用 DeepSeek 点评本批 '+r.waiting+' 份匿名练习，会消耗本项目模型额度。'))return
   for(let i=0;i<r.waiting;i++){
     if(!$('#markStatus')||room!==v)break
     $('#markStatus').textContent='正在点评第 '+(i+1)+' / '+r.waiting+' 份…'
     const z=await call('checkNext',{room:v})
     if(!z.remaining)break
   }
   if(tab===3&&room===v)await show(3)
   toast('已完成本批处理，请核对剩余份数。')
 }
 if(k==='time'){db.schedule=await call('time',{c:v,l:8,at:scope.getElementById('at'+v).value});toast('试教时间已在线上保存。')}
 if(k==='step'){const at=sequence;if(+v===2&&!confirm('结束后学生将无法再提交本轮，确定结束吗？'))return;await call('step',{room,from:+v});if(at===sequence)await show(3)}
 if(k==='lan'){
  if(v==='on'&&!confirm('仅向同一局域网开放匿名答题页。结束后请关闭入口。'))return
  await call('lan',{ip:v==='on'?$('#ip').value:''});await show(3)}
 if(k==='view'){const at=++sequence;const d=await call('draft',{id:v});if(at!==sequence)return;drafts(d,...(outstanding(d)[0]||[]));window.scrollTo(0,0)}
 if(k==='pair'){const [x,y]=v.split(',').map(Number);drafts(selected,x,y)}
 if(k==='reviewSave'||k==='reviewFinal'){
  const confirmed=k==='reviewFinal'
  if(confirmed&&!window.confirm('确认后本稿的教师正文分将锁定。原始分和正式成绩不会被覆盖。确定继续？'))return
  const at=sequence,x=+$('#ver0').value,y=+$('#ver1').value
  const note=await call('saveReview',{confirmed,id:selected.id,draft:v,reason:$('#reason').value,values:names.map((_,i)=>$('#score'+i).valueAsNumber)})
  db.reviews.push(note);if(at!==sequence)return;if(confirmed)(selected.finals||=[]).push(note);drafts(selected,x,y);if(selected.alerts.length)window.scrollTo(0,0);toast(confirmed?'已确认教师正文分，原始成绩保留。':'已另存复核意见，未改原始成绩。')
 }
 if(k==='back'){const at=++sequence;await refresh();if(at===sequence)writing()}
 if(k==='trial')trial(v)
 if(k==='grade'){
  b.textContent='点评中…'
  try{const d=await call('grade',{trial:$('#tryid').value,essay:$('#essay').value,answers:[0,1,2,3,4].map(i=>$('#blank'+i).value),reason:$('#change').value})
    db.trials[d.trial.id]=d.trial;drafts(d.trial);window.scrollTo(0,0);toast(d.reuse?'答卷相同，已复用原评分。':'匿名试写已评分。')
  }finally{b.textContent='提交匿名稿并点评'}
 }
 }catch(e){error(e)}finally{b.disabled=false}
})
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})

function voiceBox(line,student=false){
 if(student&&!line)return ''
 return '<section class="card voice" data-voice><div class="between"><div><h2>'+(student?'听一听，再跟读':'口语示范')+'</h2><small>'+(student?'自愿练习，不计入成绩。':'一句英文，最多 23 个词。可输入或用英语口述。')+'</small></div>'+(student?'':'<button type="button" data-a="asr">口述例句</button>')+'</div>'+
 (student?'<p class="ref" lang="en">'+esc(line)+'</p>':'<textarea aria-label="英文示范句" rows="2" id="example" maxlength="130" lang="en">'+esc(line)+'</textarea>')+
 '<div class="voice-btn"><button type="button" data-a="play">▶ 听范读</button><button type="button" data-a="slow">慢速听</button><button type="button" data-a="assess">● '+(student?'开始跟读':'试读这句')+'</button></div>'+
 '<div class="vmsg" role="status"></div><div class="vmodel"></div><div class="vresult"></div><div class="vown"></div><small>录音最多 10 秒，发送至腾讯云识别或评测。仅当前页面可回听，平台不保存录音。'+(student?'老师可查看全班练习统计。':'请勿录入个人信息。预设范读不消耗语音额度。')+'</small></section>'
}
function bindVoice(scope,request){
 let clip,lastAudio,job,generation=0,cache=new Map(),utterance
 const stop=()=>{
  generation++
  if(clip){const old=clip;clip=null;old.finish(false)}
  lastAudio?.pause();lastAudio=null
  if(utterance){window.speechSynthesis?.cancel();utterance=null}
 }
 function show(box,s){box.querySelector('.vmsg').textContent=s}
 function replay(box,pcm){
   const head=new ArrayBuffer(44),w=new DataView(head),len=atob(pcm).length
   const chars=(at,s)=>[...s].forEach((c,i)=>w.setUint8(at+i,c.charCodeAt(0)))
   chars(0,'RIFF');w.setUint32(4,36+len,true);chars(8,'WAVEfmt ')
   w.setUint32(16,16,true);w.setUint16(20,1,true);w.setUint16(22,1,true)
   w.setUint32(24,16000,true);w.setUint32(28,32000,true)
   w.setUint16(32,2,true);w.setUint16(34,16,true);chars(36,'data');w.setUint32(40,len,true)
   const a=new Audio('data:audio/wav;base64,'+btoa(String.fromCharCode(...new Uint8Array(head))+atob(pcm)))
   a.controls=true;a.preload='metadata';a.setAttribute('aria-label','回听本次跟读')
   a.onplay=()=>{if(lastAudio!==a){stop();lastAudio=a}}
   const caption=document.createElement('small');caption.textContent='回听本次跟读'
   box.querySelector('.vown').replaceChildren(caption,a)
 }
 const setBusy=(box,busy,only)=>box.querySelectorAll('button[data-a]').forEach(b=>b.disabled=busy&&b!==only)
 function pack(blocks,len,rate){
  const raw=new Float32Array(len);let at=0
  for(const b of blocks){raw.set(b,at);at+=b.length}
  const step=rate/16000,n=Math.min(160000,Math.floor(len/step)),out=new DataView(new ArrayBuffer(n*2))
  for(let i=0;i<n;i++){
   const l=Math.floor(step*i),r=Math.max(l+1,Math.floor(step*(i+1)))
   let v=0;for(let j=l;j<r;j++)v+=raw[j]||0
   out.setInt16(i*2,Math.max(-32767,Math.min(32767,Math.round(v*32767/(r-l)))),true)
  }
  let s='';const bytes=new Uint8Array(out.buffer)
  for(let i=0;i<bytes.length;i+=12000)s+=String.fromCharCode(...bytes.subarray(i,i+12000))
  return btoa(s)
 }
 async function capture(box,b,id){
  if(!navigator.mediaDevices?.getUserMedia)throw Error('请用系统浏览器打开，允许麦克风后再试。')
  let stream,source,meter,out,timer,blocks=[],len=0,ctx
  const release=()=>{clearInterval(timer);if(meter)meter.onaudioprocess=null
    for(const item of [source,meter,out])try{item?.disconnect()}catch{}
    stream?.getTracks().forEach(t=>t.stop());ctx?.close().catch(()=>{})
  }
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   await ctx.resume();stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true},video:false})
   if(id!==generation||!box.isConnected){release();return}
   source=ctx.createMediaStreamSource(stream);meter=ctx.createScriptProcessor(2048,1,1);out=ctx.createGain();out.gain.value=0
   source.connect(meter);meter.connect(out);out.connect(ctx.destination)
   const started=Date.now()
   return await new Promise((resolve,reject)=>{
     let done=false
     const finish=keep=>{
       if(done)return;done=true;clip=null
       const hz=ctx.sampleRate;release()
       if(!keep)return resolve()
       if(len<hz*.55)return reject(Error('录音太短，请重新读一句。'))
       try{resolve(pack(blocks,len,hz))}catch(e){reject(e)}
     }
     meter.onaudioprocess=e=>{const part=e.inputBuffer.getChannelData(0).slice();blocks.push(part);len+=part.length;if(len>=ctx.sampleRate*10)finish(true)}
     clip={finish,box};setBusy(box,true,b);b.textContent='■ 说完了';b.classList.add('recording')
     show(box,'正在聆听，请读英文。')
     timer=setInterval(()=>{if(!box.isConnected||document.hidden)return finish(false)
      const d=Math.ceil(10-(Date.now()-started)/1000)
      if(d<=0)finish(true);else show(box,'正在录音 · 剩余 '+d+' 秒')},250)
   })
  }catch(e){release();throw e}
 }
 scope.addEventListener('click',async event=>{
  const b=event.target.closest('button[data-a]');if(!b)return
  const box=b.closest('[data-voice]')
  if(clip?.box===box){clip.finish(true);return}
  if(job===box)return
  stop();job=box
  const slow=b.dataset.a==='slow'
  const id=generation,op=slow?'play':b.dataset.a,label=b.textContent,input=box.querySelector('#example'),line=(input?.value??box.querySelector('.ref').textContent).trim()
  const target=box.querySelector('.vresult'),modelBox=box.querySelector('.vmodel')
  let recorded
  modelBox.replaceChildren()
  if(op!=='play'){target.replaceChildren();box.querySelector('.vown').replaceChildren()}
  setBusy(box,true)
  try{
   if(op!=='asr'&&!line)throw Error('请先输入英文。')
   if(op==='play'){
    show(box,'正在准备英文范读…')
    let model=cache.get(line)
    if(!model){model=await request({audioOp:op,line});if(model.audio)cache.set(line,model)}
    const data=model.audio
    if(!data)throw Error('没有收到范读，请重试。')
    if(id!==generation||!box.isConnected)return
    const player=new Audio('data:audio/mpeg;base64,'+data);lastAudio=player
    player.defaultPlaybackRate=player.playbackRate=slow ? 0.8 : 1
    player.onplay=()=>{if(lastAudio!==player){stop();lastAudio=player}}
    player.onended=()=>{if(id===generation)show(box,'范读结束，可以跟读了。')}
    try{await player.play();show(box,(model.builtin?'正在播放 · 课程范读':'正在播放 · 腾讯云英文范读')+(slow?' · 0.8 倍速':''))}catch{if(id!==generation)return;modelBox.append(player);player.controls=true;show(box,'请点击播放器开始。')}
    return
   }
   show(box,'请允许使用麦克风…')
   const pcm=await capture(box,b,id)
   if(!pcm||id!==generation||!box.isConnected){show(box,'已停止录音。');return}
   if(op==='assess')recorded=pcm
   setBusy(box,true);b.textContent='处理中…';b.classList.remove('recording')
   show(box,op==='asr'?'正在转成英文…':'正在核对跟读…')
   const r=await request({audioOp:op,line,pcm})
   if(id!==generation||!box.isConnected)return
   if(op==='asr'){
    const t=document.createElement('p');t.textContent=r.text
    const use=document.createElement('button');use.type='button';use.textContent='用这句替换'
    use.onclick=()=>{input.value=r.text.slice(0,130);input.dispatchEvent(new Event('input',{bubbles:true}));target.replaceChildren();show(box,'已填入，请核对后保存。')}
    target.append(t,use);show(box,'识别结果请核对。')
   }else if(r.mode==='asr'){
    const heard=document.createElement('p'),hint=document.createElement('p')
    heard.textContent='听到的句子　'+r.text
    hint.textContent=r.words?.length?'再听一遍，核对这些词　'+r.words.join(' · '):'示范句中的词都识别到了。试试不看文字再读一次。'
    const label=document.createElement('strong');label.textContent='跟读文本核对 · 对上 '+r.matched+' / '+r.total+' 个词'
    target.append(label,heard,hint)
    show(box,'识别可能有误，不作发音评分。')
   }else{
    const scores=[['准确度',r.accuracy],['流利度',r.fluency],['完整度',r.complete]]
    if(!scores.every(([,v])=>Number.isFinite(v)))throw Error('没有取得完整结果。')
    target.innerHTML='<div class="vscore">'+scores.map(([n,v])=>'<span>'+n+' <b>'+v+'</b></span>').join('')+'</div>'
    show(box,r.complete<80?'先放慢语速，读完句尾。':r.accuracy<78?'再听一遍，留意重音和词尾。':r.fluency<75?'试着按意群连读，减少逐词停顿。':'读得很完整，试着脱离文字再说一遍。')
   }
  }catch(e){if(id!==generation||!box.isConnected)return
   show(box,e.name==='NotAllowedError'?'未获得麦克风权限。可继续听范读。':e.name==='NotFoundError'?'未检测到麦克风。':e.message||'语音连接暂不可用。')
   if(op==='play'&&window.speechSynthesis&&window.SpeechSynthesisUtterance&&line&&/^[a-zA-Z ,.!?\x27’\-]+$/.test(line)&&line.split(/\s+/).length<=23){
    const a=document.createElement('button');a.type='button';a.textContent='再听设备朗读'
    a.onclick=()=>{stop();const u=new SpeechSynthesisUtterance(line);utterance=u;u.lang='en-US';const voices=window.speechSynthesis.getVoices?.().filter(v=>/^en[-_]/i.test(v.lang))||[];const preferred=voices.find(v=>/natural|neural|premium|enhanced/i.test(v.name))||voices.find(v=>v.lang==='en-US')||voices[0];if(preferred){u.voice=preferred;u.lang=preferred.lang}u.rate=slow?.71:.88;u.onstart=()=>show(box,'云端范读暂不可用 · 正在用设备朗读');u.onend=()=>{if(utterance===u)show(box,'设备朗读结束，可以跟读了。')};u.onerror=()=>{if(utterance===u)show(box,'此设备无法朗读英语，可直接跟读。')};window.speechSynthesis.speak(u)};modelBox.append(a);show(box,'已切换到设备朗读，若未听到声音请点下方按钮。');a.click()
   }
  }finally{
   b.textContent=label;b.classList.remove('recording');setBusy(box,false);if(job===box)job=null
   if(recorded&&id===generation&&box.isConnected)replay(box,recorded)
  }
 })
 scope.addEventListener('input',e=>{
  if(e.target.id!=='example')return
  stop()
  const box=e.target.closest('[data-voice]')
  box.querySelectorAll('.vmodel,.vown,.vresult,.vmsg').forEach(el=>el.replaceChildren())
 })
 window.addEventListener('pagehide',()=>{stop();scope.querySelectorAll('.vown').forEach(el=>el.replaceChildren())})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 return stop
}

const rootNode=document.getElementById('root')
const dataKey=()=> 'english.lesson.selection.'+db.staff.code
const path='/july-speaking-lab/',classroom=path+'workbench/'
const navBar=$('#topnav')
const allowedDays=()=>db.summary.lessons.map(u=>+u.l).filter(x=>x>0)
const schoolDays=()=>[...new Set([...allowedDays(),...(catalog?.units||[]).flatMap(u=>u.lessons.map(x=>(u.number-1)*3+x))])].sort((a,b)=>a-b)
const allowedClasses=()=>[...new Set([...((db.assigned||[]).filter(x=>x&&!x.includes('测试'))),...classes()])]
const currentRows=()=>db.bins.filter(x=>x.c===one&&+x.l===+l)
const currentRooms=(list=db.rooms)=>list.filter(x=>x.c===one&&+x.l===+l)
const classroomKey=()=>one+'|'+l
const storage={read:k=>{try{return JSON.parse(sessionStorage.getItem(k)||'null')}catch{}},write:(k,x)=>{try{sessionStorage.setItem(k,JSON.stringify(x))}catch{}}}
const unitAt=v=>({unit:Math.ceil(v/3),lesson:((v-1)%3)+1})
const courseLink=()=>classroom+'?unit='+unitAt(l).unit+'&lesson='+unitAt(l).lesson+'&mode=course'
let catalog,lastView=6,sequence=0,selectedLesson,flashTimer,speechStop=()=>{}
const namesByLesson={1:'校园生活与自我介绍',2:'英语结构与校园表达',3:'词汇与阅读理解',6:'时间管理与阅读',7:'和 Alex 练口语',8:'被动语态与海报写作',9:'课外活动与成长',10:'春运志愿者 · 车站听力'}
const escLesson=()=>esc(namesByLesson[l]||currentRows()[0]?.title||'公共英语')
const moreIcon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>'
const icons={
 dashboard:'M3 11l9-8 9 8M5 9v12h5v-6h4v6h5V9',
 page:'M4 5c3-2 6-2 8 0 2-2 5-2 8 0v14c-3-2-6-2-8 0-2-2-5-2-8 0zM12 5v14',
 play:'M3 4h18v13H3zM12 17v4M7 21h10M10 8l5 3-5 3z',
 review:'M14 4H5v16h14v-9M9 14l1-4 8-8 3 3-8 8z',
 chart:'M4 3v17h17M8 15v-4m5 4V5m5 10V8',
 voice:'M8 5a4 4 0 018 0v6a4 4 0 01-8 0zM4 10a8 8 0 0016 0M12 18v4M8 22h8',
 people:'M12 7a4 4 0 11-8 0 4 4 0 018 0zM2 20v-2a6 5 0 0112 0v2M16 4a4 4 0 010 7m1 3c4 0 5 4 5 6',
 book:'M6 3h14v18H6a3 3 0 010-6h14M3 18V6a3 3 0 013-3M8 7h7',
 grade:'M8 4H4v17h16V4h-4M8 2h8v5H8zM8 13l3 3 5-5',
 sound:'M3 15v-4a9 9 0 0118 0v5M3 13h4v7H5a2 2 0 01-2-2zM21 13h-4v7h2a2 2 0 002-2z',
 arrow:'M4 12h15m-6-6 6 6-6 6'}
const glyph=n=>'<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[n]+'"/></svg>'
const go=(v,s,cls='')=>'<button type="button" class="'+cls+'" data-go="'+v+'">'+s+'</button>'
const jump=(link,title,icon)=>'<a href="'+esc(link)+'">'+glyph(icon)+'<span>'+title+'</span></a>'
const isGood=()=>currentRows().length>0
const featured=()=>[...new Set([one,two,...classes()])].filter(c=>db.classes[c]?.ids?.length).slice(0,2)
const teachCtx=()=>({c:one,l})
const frozen=new URLSearchParams(location.search)
function remember(){
 if(one&&l>0)storage.write(dataKey(),{c:one,l})
}
async function rawApi(action,q={}){
 const ctrl=new AbortController(),tm=setTimeout(()=>ctrl.abort(),52000)
 try{
  const res=await fetch(backend,{method:'POST',headers:{'content-type':'application/json'},signal:ctrl.signal,body:JSON.stringify({action,projectId:'lzrtc-public-english-2026',token:staffToken(),...q})})
  const r=await res.json()
  if(!res.ok||!r.ok)throw Error(r.error||'读取失败，请重试。')
  return r
 }finally{clearTimeout(tm)}
}
function selectStart(){
 const cur=storage.read(dataKey()),fav=allowedClasses(),days=schoolDays()
 const deep=frozen.has('unit')&&frozen.has('lesson')?(Number(frozen.get('unit'))-1)*3+Number(frozen.get('lesson')):null
 const target=catalog?.current?(catalog.current.unit-1)*3+catalog.current.lesson:0
 l=[deep,cur?.l,target,8,...days].find(x=>days.includes(x))||8
 one=[cur?.c,...fav.filter(c=>available(l).includes(c)),...fav].find(c=>fav.includes(c))
 if(!one)throw Error('当前账号还没有负责的班级。')
 if(frozen.get('mode')==='course'||(deep&&!frozen.has('view')))lastView=8
 else if(frozen.get('view')==='review')lastView=7
 else if(frozen.get('view')==='analysis')lastView=0
 else if(frozen.get('view')==='prep')lastView=2
 else if(frozen.get('view')==='teach')lastView=3
 else if(frozen.get('view')==='impact')lastView=5
 else if(frozen.get('view')==='profile')lastView=9
 else if(frozen.get('view')==='center')lastView=10
 else if(frozen.get('view')==='proof')lastView=11
}
function setHeader(){
 const active=({1:2,4:7,5:0,9:0,10:0,11:0})[tab]??tab
 navBar.innerHTML=[[6,'首页','dashboard'],[2,'备课','page'],[3,'上课','play'],[7,'反馈','review'],[0,'学情','chart'],[8,'课程管理','book']].map(([n,t,i])=>go(n,glyph(i)+t,n===active?'sel':'')).join('')
 $('#displayName').textContent=db.staff.name.charAt(0).toUpperCase()+db.staff.name.slice(1)+' 老师'
 const avatar=rootNode.querySelector('main header img')
 if(avatar?.src&&$('#face').getAttribute('src')!==avatar.src){$('#face').src=avatar.src;$('#face').hidden=false}
 $('#who').innerHTML='<label>班级 '+select('ourClass',pairs(allowedClasses()),one)+'</label><label>课次 '+select('ourCourse',schoolDays().map(n=>[n,lesson(n)+(namesByLesson[n]?' · '+namesByLesson[n]:'')]),l)+'</label>'
 const context=$('#context');context.hidden=tab===0||tab===8
 const link=$('#contextExtra')
 link.innerHTML=tab===6?go('update','同步学情','sync'):go('6','返回本课','sync')
 let sub=active===2?[[2,'本课方案'],[1,'对照两班']]:active===0?[[0,'全课统计'],[9,'能力画像'],[10,'教学成效'],[11,'课堂验证'],[5,'单轮详情']]:active===7?[[7,'本课反馈'],...(l===8?[[4,'写作复核']]:[])]:[]
 $('#subnav').innerHTML=sub.map(([n,t])=>go(n,t,n===tab?'current':'')).join('')
 $('#subnav').hidden=!sub.length
 $('#app').hidden=tab===8
 document.body.classList.toggle('desk-course',tab===8)
 if(tab!==8)document.title='智联课堂 · '+(['全课统计','双班诊断','备课','上课','写作复核','课堂成效','教师工作台','本课反馈','课程管理','能力画像','教学成效','课堂验证'][tab]||'公共英语')
 remember()
}
function quick(){
 const find=(t,f)=>[...rootNode.querySelectorAll('a')].find(x=>x.textContent.trim()===t)?.href||path+f
 return '<div class="quick">'+jump(find('每课任务与成绩','archive/teacher/?tab=scores'),'每课任务与成绩','grade')+jump(find('班级档案','archive/teacher/'),'班级档案','people')+jump(find('管理单元','words/teacher/'),'单词跟读','book')+jump(find('口语与录音','teacher/'),'口语与录音','sound')+jump(find('教师总览','archive/teacher/?tab=overview'),'教师总览','chart')+jump(find('学生学习入口',''),'学生入口','page')+'</div>'
}
function trend(){
 const rows=currentRows(),t=db.classes[one]
 const weak=t?.difficulties.filter(x=>x.l===l&&x.n>=3&&x.lost>0).slice(0,3)||[]
 if(+l===8&&t?.ids.length){
   const isVerb=t.fields[1].lost/t.ids.length>=.25,f=t.fields
   return '<h3>首稿中，哪些地方容易丢分？</h3>'+[1,0,5].map(i=>bar(f[i].name,f[i].lost,f[i].n,f[i].lost+' / '+f[i].n,i===1)).join('')+'<p class="tip">'+(isVerb?'先找出动作的承受者，再用 will be held 改写活动安排。':'先请学生扮演访客，核对海报的时间、地点和报名方式。')+'</p>'+go(4,'抽查本班首稿 '+moreIcon,'textBtn')
 }
 if(weak.length)return '<h3>先看这道题</h3><p lang="en" class="q">'+esc(weak[0].prompt)+'</p>'+bar('首次答错',weak[0].lost,weak[0].n,weak[0].lost+' / '+weak[0].n,true)+go(1,'看两班同课表现 '+moreIcon,'textBtn')
 return '<h3>'+(rows.length?'从本课任务出发':'这节课还没有提交')+'</h3><p>'+(rows.length?'先做一次初测，再根据实际答案组织讲评。':'可以先发布任务，或直接准备一组课堂练习。')+'</p>'+go(8,'管理本课任务 '+moreIcon,'textBtn')
}
function dashboard(){
 const data=currentRows(),items=currentRooms(),live=items.find(x=>x.step<3),last=items.find(x=>x.step===3)
 const n=data.reduce((s,x)=>s+x.sub,0),has=l===8&&db.classes[one]?.ids.length
 const list=data.slice(0,4).map(x=>'<li><div><strong>'+esc(x.title)+'</strong><small>'+x.n+' 组 · '+fmt(x.sub)+' 次提交</small></div><b>'+(x.mean==null?'—':Number(x.mean).toFixed(1))+'</b></li>').join('')
 const status=live?'继续'+esc(live.mode)+' · '+['初测','讲评','复测'][live.step]:last?'查看上一轮成效':'准备本课'
 app.innerHTML='<section class="land"><div class="art" aria-hidden="true">'+illustration+'</div><div class="landtxt"><div class="route">UNIT '+String(unitAt(l).unit).padStart(2,'0')+'　 /　 '+lesson(l)+'</div><h1>'+escLesson()+'</h1><p>'+esc(one)+'　·　'+(n?fmt(n)+' 次提交':'暂无提交')+(has?'　·　'+has+' 组首稿':'')+'</p><div class="row">'+go(live?3:last?5:2,status+moreIcon,'action')+go(8,'布置任务','glass')+'</div></div></section>'+
 '<div class="flow">'+[[1,'课前备课','分析学情','page',2],[2,'课堂互动',live?'继续本轮':'扫码与复测','play',3],[3,'课后反馈',has?'讲评与改稿':'成绩与讲评','review',7],[4,'教学成效','比较两次作答','chart',10]].map(([i,h,t,icon,v])=>go(v,'<i>'+glyph(icon)+'</i><span><strong>'+h+'</strong><small>'+t+'</small></span>'+moreIcon,'phase')).join('')+'</div>'+
 outcomeLaunch+dataStatus()+onboard()+assistantStrip()+'<div class="grid"><article class="card today"><div class="between"><h2>本课任务</h2>'+go(7,'实时反馈 '+moreIcon,'textBtn')+'</div>'+(list?'<small>末次成绩均分 · 百分制</small><ul>'+list+'</ul>':'<p class="muted">发布任务后，学生仍从原来的学习入口进入。已有提交可点「同步学情」。</p>')+
 (items.length?'<div class="recent">'+go(5,'本课 '+items.length+' 轮课堂记录 '+moreIcon,'textBtn')+'</div>':'')+'</article><article class="card today"><div class="between"><h2>讲评重点</h2><small>'+(has?'首稿分项未满分':'本班学情')+'</small></div>'+trend()+'</article></div>'+
 '<div class="between"><h2>常用入口</h2><small>同班同名归组 · 仅供教学分析</small></div>'+quick()
}
function formNotice(txt){return '<section class="card empty"><h2>'+esc(txt)+'</h2><p>可先发布任务，或同步后查看最新情况。</p>'+go(8,'布置任务')+' '+go('update','同步学情','pri')+'</section>'}
function statsLine(a){
 const parts=a.parts?.length?a.parts:[a]
 return parts.map(t=>'<div class="resultRow"><strong>'+esc(t.title||'任务成绩')+'</strong><span>'+t.graded+' 人获评</span><b>'+(t.average==null?'—':esc(t.nativeAverage??t.average)+' / '+(t.maxScore||100))+'</b></div>').join('')+
 (a.dimensions||[]).slice(0,4).map(d=>bar(d.label,d.percent,100,d.percent+'%')).join('')
}
async function feedback(){
 const key=classroomKey()
 app.innerHTML='<div class="between"><h1>本课反馈</h1>'+go(7,'刷新成绩')+'</div><div class="grid"><section class="card"><div class="between"><h2>正式任务</h2><a class="textBtn" href="'+path+'archive/teacher/?tab=scores">个人成绩 ↗</a></div><div id="liveFeed" role="status">读取本班正式任务…</div>'+(l===8?go(4,'复核本班海报','pri'):'')+'</section><section class="card"><h2>随堂练习</h2><p>按同一浏览器配对，单独展示，不计入平时分。</p>'+
 (currentRooms().length?currentRooms().slice(0,5).map(t=>'<div class="line between"><div><strong>'+esc(t.mode)+' · '+['初测','讲评','复测','已结束'][t.step]+'</strong><br><small>'+esc(t.created)+'</small></div>'+go('effect:'+t.id,'看成效 '+moreIcon,'textBtn')+'</div>').join(''):go(3,'进入课堂'))+'</section></div>'+quick()
 const area=$('#liveFeed')
 try{
  const data=await rawApi('teacherLessonTasks',{className:one,...unitAt(l)})
  if(!area.isConnected||key!==classroomKey())return
  const reports=data.reports||[]
  area.innerHTML=reports.map((a,i)=>{
    const item=catalog?.tasks.find(t=>t.id===a.id)
    const label=a.taskTitle||item?.title||currentRows()[i]?.title||'任务 '+(i+1)
    return '<article class="taskLine"><h3>'+esc(label)+'</h3>'+(a.connected?'<small>已提交 '+a.submitted+' 人 · '+a.attempts+' 次作答</small>'+statsLine(a):'<p>请在课程管理中核对任务关联。</p>')+
    (a.connected&&a.graded>=3?go('analysis:'+a.id,'DeepSeek 生成讲评','textBtn')+'<div class="aiReply" role="status"></div>':'<small>至少 3 人获评后可生成讲评。</small>')+'</article>'
  }).join('')||'<p>该课暂无已关联任务。</p>'+go(8,'查看课程管理')
  if(data.identityConflicts)area.insertAdjacentHTML('beforeend','<p class="tip">'+Number(data.identityConflicts)+' 条身份待核对，已排除。</p>')
 }catch(e){area.innerHTML='<p>实时数据暂未加载，保留原始记录。</p><small>'+esc(e.message)+'</small><div class="row">'+go(7,'重试')+go(8,'看原任务')+'</div>'}
}

const act=(key,label,v='',cls='')=>'<button type="button" data-nx="'+key+'" data-value="'+esc(v)+'" class="'+cls+'">'+label+'</button>'
const tierNames=['基础','巩固','提升']
const topicNames={passive:'将来时被动',time:'时间换算',content:'海报信息',general:'本课任务'}
const extraFocus=(p)=>p.topic==='general'?({1:'校园对话',2:'语法',3:'阅读理解',6:'词汇运用',7:'邀请与回应',8:'将来时被动',9:'社团阅读',10:'车站应答'})[l]:topicNames[p.topic]
function signalFor(c){
 const t=db.classes[c],field=t?.fields,high=t?.difficulties?.find(x=>x.l===l&&x.n>=3&&x.lost>0)
 if(l===8&&t?.ids.length>=3){
   const i=field[1].lost/field[1].n>=.25?1:field[5].lost>field[0].lost?5:0,f=field[i]
   if(f.lost)return {topic:i===1?'passive':i===5?'time':'content',label:f.name+' · '+f.lost+' / '+f.n+' 份首稿未满分',advice:i===1?'先让学生找动作承受者，再检查 will 后是否有 be 和过去分词。':i===5?'让访客把英文时间写回 24 小时制，核对起止时间。':'让同桌扮演访客，圈出看完海报还需要追问的信息。'}
 }
 if(high)return {topic:'general',label:high.task+' · '+high.lost+' / '+high.n+' 组首次答错',advice:'先请同学说说选项依据，再换一个场景复测。',q:high.prompt}
 return {topic:'general',label:'暂未发现可稳定判断的共性错题',advice:'先发一道初测，收集选项分布后再决定讲解重点。'}
}
function assistantStrip(){
 const s=signalFor(one)
 const compareLink=available(l).includes(one)&&available(l).length>1?go(1,'对照两班'):''
 const evidence=s.q?'<details><summary>查看这道题</summary><p lang="en">'+esc(s.q)+'</p></details>':''
 return '<section class="coach"><div class="coachcopy"><span class="kicker">本班教学建议</span><h3>'+esc(s.label)+'</h3><p>'+esc(s.advice)+'</p>'+evidence+'</div><div class="row">'+act('prepare','DeepSeek 备课',one,'pri')+compareLink+go(9,'能力画像')+go(10,'教学成效')+'</div></section>'
}
function classOption(c){
 const rooms=db.rooms.filter(r=>r.mode==='实课'&&r.c===c&&r.l===l),live=rooms.find(x=>x.step<3)
 const s=signalFor(c)
 return '<aside class="coach slim"><div class="coachcopy"><strong>'+esc(s.label)+'</strong><p>'+esc(s.advice)+'</p><small>'+(live?'实课进行中':rooms.length?'已开 '+rooms.length+' 轮实课 · 成效中心核对作答':'尚未开启实课')+'</small></div><div class="row">'+act('prepare','为本班生成方案',c,'pri')+act('real',live?'回到课堂':'准备实课',c)+'</div></aside>'
}
function addPlan(p){
 const direction=extraFocus(p)
 return (p.ref?'<aside class="coach slim"><div class="coachcopy"><b>DeepSeek 草案 · 待确认</b><p>可直接保存或改好后保存，系统会区分两种选择。</p><input id="nxWhy" maxlength="120" placeholder="调整理由（选填）" aria-label="调整理由"></div>'+act('declinePlan','保留原方案')+'</aside>':'')+
 (p.sharedBy?'<p class="notice">已借用 '+esc(p.sharedBy)+' 老师的题组。请先核对本班学情，修改六个环节后保存。</p>':'')+
 '<details class="card planPane"><summary>同事题组与语音检测</summary><div class="grid"><div><h3>同课复用</h3><p>共享两道题及解析，同事用自己的账号和班级开课。</p><div class="row">'+act('library','查看同课题组')+(p.approved&&!p.stale?act('share','共享已保存的两题'):'')+'</div><div id="nxLibrary"></div></div><div><h3>腾讯云语音服务</h3><p>用固定英文样音检测三个接口，各调用一次，消耗相应额度。</p>'+act('audio','检测接通情况')+'<div role="status" id="nxVoice"></div></div></div></details>'+
 (direction?'<div class="card nxDrill"><label class="confirm"><input id="nxPractice" type="checkbox" '+(p.practice!==false?'checked':'')+'>复测后开放独立新题和分层练习 · '+esc(direction)+'</label><small>独立题答完再看解析。系统推荐基础、巩固或提升，学生可以换档。'+(l===8?'请等独立题收齐后再开启写作。':'')+'</small></div>':'')
}
function intervention(r){
 const z=r.results[0],i=z.counts.map((n,i)=>[n,i]).filter(v=>v[1]!==r.questions[0].key).sort((a,b)=>b[0]-a[0])[0]
 const rate=z.n?z.correct/z.n:0
 const label=z.n<3?'再等几份回答':rate<.6?'放慢一点，先讲关键线索':rate<.85?'两人交换理由，再换题验证':'可以换情境，独立迁移'
 const tip=z.n<3?'收齐至少 3 份再判断。':i[0]?'先让学生解释为什么有 '+i[0]+' 组选择 '+('ABCD'[i[1]])+'，再对照题干。':'目前全部答对，可请学生解释选择依据。'
 return r.step<=1?'<div class="coach"><div class="coachcopy"><span class="kicker">课堂建议 · 按初测实时更新</span><h3>'+label+'</h3><p>'+z.correct+' / '+z.n+' 组答对　'+tip+'</p><small>参考线 60% 和 85% · 由教师决定下一步</small></div></div>':''
}
function practiceStats(x){
 if(!x)return ''
 const show=(n,v)=>n?v+' / '+n+'　'+pct(v,n):'未提交'
 return '<section class="card"><h2>独立新题与分层练习</h2><p>独立作答 '+x.tested+' 组，其中 '+x.n+' 组完成三次检测。</p><div class="grid"><div><h3>同组答对率</h3>'+['初测','复测','独立新题'].map((k,i)=>bar(k,[x.a,x.b,x.fresh][i],x.n,show(x.n,[x.a,x.b,x.fresh][i]))).join('')+'</div><div><h3>分层首答 · 可多选</h3>'+x.levels.map(([n,v],i)=>bar(tierNames[i],v,n,show(n,v))).join('')+'</div></div><small>每档取首次作答，练习不计入原成绩。不同档次参与者可能重叠。</small></section>'
}
const axes=['词汇应用','听力理解','口语交际','阅读理解','语法应用','应用文写作']
const guidance=['把陌生词放进一句站内广播，换一个近义词复述。','先听车次、站台和时间，再听一段新对话核对。','先跟读邀请句，再换角色独立回应。','圈出转折词，找出答案对应的原句。','先找主语和时间标志，再用新情境核对动词形式。','让同伴按海报查找六项信息，补写遗漏的内容。']
const skillLessons=[6,10,7,9,8,8]
function weakest(list){return list.map((x,i)=>({...x,i})).filter(x=>Number.isFinite(x.mean)&&(x.n==null||x.n>=3)).sort((a,b)=>a.mean-b.mean)[0]?.i}
function pairedSkills(people){
 const avg=values=>values.reduce((s,v)=>s+v,0)/values.length
 return axes.flatMap((name,i)=>{
   const groups=people.map(p=>p.skills[i].tasks.filter(q=>q.n>1&&!q.pending&&!q.flag&&Number.isFinite(q.first)&&Number.isFinite(q.last)))
     .filter(xs=>xs.length)
   if(!groups.length)return []
   const mean=key=>Math.round(avg(groups.map(xs=>avg(xs.map(q=>q[key]))))*10)/10
   return [{name,n:groups.length,tasks:groups.reduce((n,x)=>n+x.length,0),first:mean('first'),last:mean('last')}]
 })
}
function pairedChart(people,individual){
 const paired=pairedSkills(people)
 const caption=individual?'同一任务至少提交两次才比较，按各项任务等权计算。':'只比较同一组在同一任务的多次提交。先按组求均分，再对各组取平均。'
 const heading='<h3>同一任务的成绩变化</h3>'
 if(!paired.length)return '<section class="nxPaired">'+heading+'<p class="muted">暂无可比记录。仅比较身份已核且无同文分差的重复任务。</p></section>'
 return '<section class="nxPaired">'+heading+'<p class="muted">'+caption+' 折线仅连接首末两次均分，纵轴为 0–100 分。</p><div class="nxSlopeList">'+paired.map(({name,n,tasks,first,last})=>{
  const diff=Math.round((last-first)*10)/10
  const label=diff===0?'持平':(diff>0?'提高 ':'下降 ')+Math.abs(diff)+' 分'
  const y=v=>Math.round((58-v*.5)*100)/100
  const color=diff<0?'#ad5116':diff>0?'#007563':'#56697a'
  return '<article class="nxSlope" style="--mark:'+color+'"><div><b>'+name+'</b><small>'+(individual?tasks+' 项任务':n+' 组')+'</small></div><div class="nxSlopePlot"><span>首次<b>'+first+'</b></span>'+
   '<svg viewBox="0 0 100 66" aria-hidden="true"><path d="M6 8H94M6 33H94M6 58H94" stroke="#cfddd9" stroke-dasharray="3 3"/><line x1="6" y1="'+y(first)+'" x2="94" y2="'+y(last)+'" stroke="currentColor" stroke-width="2.8"/><circle cx="6" cy="'+y(first)+'" r="4" fill="white" stroke="currentColor" stroke-width="2"/><circle cx="94" cy="'+y(last)+'" r="4.5" fill="currentColor"/></svg>'+
   '<span>末次<b>'+last+'</b></span></div><strong>'+label+'</strong>'+(!individual&&n<3?'<small class="nxFew">样本较少，仅供个别辅导</small>':'')+'</article>'
 }).join('')+'</div></section>'
}
function practiceFocus(p,data,low){
 if(low==null)return '<aside class="nxFocus"><small>班级复练建议</small><h2>先收集更多作答</h2><p>各项有效记录均不足 3 组，暂不判断班级弱项。</p>'+go(2,'准备本课')+'</aside>'
 const counts=data.means[low]
 const sample=p?p.skills.filter(x=>Number.isFinite(x.mean)).length:data.means.filter(x=>x.n>=3).length
 const note=p?(sample===1?'当前仅此项有记录。':'已练项目中均分较低。')+'班级参考均分 '+counts.mean+'（'+counts.n+' 组）。':
  (sample===1?'仅此项有至少 3 组记录，尚不能比较各项强弱。':'按至少有 3 组记录的维度比较，本项均分较低，涉及 '+counts.n+' 组。')
 return '<aside class="nxFocus"><small>'+(p?'个人复练建议':sample===1?'本班练习建议':'本班优先关注')+'</small><h2>'+axes[low]+'</h2><p>'+guidance[low]+'</p><p>'+note+'</p>'+act('target','准备第 '+skillLessons[low]+' 课练习',skillLessons[low],'pri')+'</aside>'
}
async function portraits(t){
 const data=await call('profile',teachCtx());if(t!==sequence)return
 const people=data.people
 app.innerHTML=title('英语能力画像','本班全部课次 · 同班同名归组 · 最近提交 '+esc(data.latest),go(10,'教学成效'))+
 (people.length?'<div class="card"><div class="between"><h2>'+esc(one)+' · '+people.length+' 组</h2><div class="row"><input type="search" placeholder="查找姓名" id="nxSearch" aria-label="查找姓名">'+select('nxPerson',[[-1,'全班概览'],...people.map((p,i)=>[i,p.name])],-1)+'</div></div><div id="nxAxes"></div></div>':'<section class="card"><h2>暂时没有可用成绩</h2><p>本班还没有符合统计条件的任务成绩。</p></section>')+
 '<p class="muted">每个任务取末次百分制成绩，先按分组求均值，再计算班级均值。听力仅含听对话选答。口语含单词跟读。待核记录仅用于教学分析，不写入正式成绩。同班同名学号冲突不归组，待核任务和同文分差不作进步比较，缺项不补零。</p>'
 if(!people.length)return
 function paint(){
  const p=people[+$('#nxPerson').value],list=p?.skills||data.means,low=weakest(list)
  const pending=p?p.pending:people.reduce((n,v)=>n+(v.pending||0),0)
   $('#nxAxes').innerHTML=(pending?'<p class="notice">同班同名自动归组 · 含 '+pending+' 条待核身份记录，仅供教学分析。</p>':'')+'<div class="grid nxProfile"><div><div class="row"><span class="nxDot">● '+(p?'个人':'全班')+'均分</span>'+(p?'<small>│ 班级均分</small>':'')+'</div>'+
  list.map((x,j)=>'<div class="nxAxis"><strong>'+axes[j]+'</strong><div class="nxTrack">'+(x.mean==null?'':'<div style="width:'+x.mean+'%"></div>')+(p&&data.means[j].mean!=null?'<i style="left:'+data.means[j].mean+'%" title="班级 '+data.means[j].mean+'"></i>':'')+'</div><span>'+(x.mean==null?'暂无记录':x.mean+' · '+(p?x.tasks.length+' 项':x.n+' 组'))+'</span></div>').join('')+'</div>'+
  practiceFocus(p,data,low)+'</div>'+pairedChart(p?[p]:people,!!p)+
  (p?'<h3>任务明细</h3>'+list.flatMap((x,k)=>x.tasks.map(v=>'<div class="between line"><span>'+axes[k]+'　'+(v.l>0?'第 '+v.l+' 课 · ':'')+esc(v.title)+'</span><strong>'+(v.pending||v.flag?'末次 '+v.last+(v.pending?' · 身份待核':'')+(v.flag?' · 同文分差':''):v.n>1?v.first+' → '+v.last+'　'+(v.last>v.first?'提高 '+Math.round((v.last-v.first)*10)/10+' 分':v.last===v.first?'持平':'下降 '+Math.round((v.first-v.last)*10)/10+' 分'):'仅一次 · '+v.last)+'</strong></div>')).join(''):'<p>选取一位学生，可查看同一任务首次与末次表现。</p>')
 }
 $('#nxSearch').oninput=e=>{
  const list=people.map((p,i)=>[i,p.name]).filter(x=>x[1].includes(e.target.value.trim()))
  $('#nxPerson').innerHTML=opts([[-1,list.length?'全班概览':'没有找到 · 全班概览'],...list],list.length===1?list[0][0]:-1)
  paint()
 }
 $('#nxPerson').onchange=paint;paint()
}
function timesBlock(data){
 const tasks=['备课','批改','学情分析']
 return '<section class="card"><h2>教学用时</h2><p class="muted">教师自报，按同等工作量比较。没有实测的项目留空。</p>'+
 (data.times.length?tasks.map(k=>{const entries=data.times.filter(v=>v.kind===k);if(!entries.length)return ''
 const sum=f=>entries.reduce((s,x)=>s+x[f],0),diff=sum('before')-sum('after')
 return '<div class="between line"><b>'+k+' · '+entries.length+' 次对照</b><span>'+sum('before')+' → '+sum('after')+' 分钟　'+(diff===0?'持平':(diff>0?'减少 ':'增加 ')+Math.abs(diff)+' 分钟')+'</span></div>'}).join(''):'')+
 '<details><summary>记录 '+esc(one)+' 第 '+l+' 课用时</summary><div class="nxForm"><label>任务'+select('nxType',pairs(tasks),tasks[0])+'</label><label>工作量（课次或份数）<input id="nxUnits" type="number" min="1" max="999" value="1"></label><label>常规方式（分钟）<input id="nxBefore" type="number" min="1" max="1440"></label><label>平台辅助（分钟）<input id="nxAfter" type="number" min="1" max="1440"></label></div><label class="confirm"><input id="nxMeasured" type="checkbox">已核实两次工作量相同，均为实际用时</label>'+act('time','记录此次对照','','pri')+'</details></section>'
}
let nxSingle=false,nxMode='实课'
async function center(t){
 const d=await call('center',{...teachCtx(),single:nxSingle});if(t!==sequence)return
 const choices=['实课','同事试用','演练']
 app.innerHTML=title('教学成效中心','第 '+l+' 课 · 按当前教师账号统计'+(d.limited?' · 仅最近 80 轮':'')+'。各类课堂分开查看。',go(10,'刷新'))+
 '<div class="row tools">'+select('nxScope',[[0,'本课我开的所有班级'],[1,'仅 '+one]],+nxSingle)+choices.map(m=>act('mode',m+'　'+d.items.filter(x=>x.mode===m).length,m,nxMode===m?'pri':'')).join('')+'</div><div id="nxOutcome"></div>'+
 outcomeLaunch+(l===8?archiveComparison():'')+
 '<details class="card"><summary>备课决策 · '+d.decisions.length+' 条</summary>'+decisionList(d.decisions)+'</details>'+('<details class="card"><summary>可选记录 · 备课与批改用时</summary>'+timesBlock(d)+'</details>')
 $('#nxScope').onchange=e=>{nxSingle=!!+e.target.value;render(10)}
 const rows=d.items.filter(r=>r.mode===nxMode)
 const done=rows.filter(x=>x.stage===3&&x.paired>0),count=new Set(done.map(x=>x.c)).size
 const measure=(f)=>done.reduce((s,x)=>s+f(x),0)
 const n=measure(r=>r.paired),joint=measure(r=>r.extension?.n||0)
 const detail=rows.map(r=>{
   const e=r.writing,x=r.extension,win=r.stage===3
   return '<article class="card nxEntry"><div class="between"><div><small>'+esc(r.started)+' · '+(win?'已结束':'进行中')+(r.borrowed?' · 复用同事题组':'')+(r.observed?' · 已留观察':'')+'</small><h3>'+esc(r.c)+'</h3></div>'+act('outcome','看本轮与原稿',r.id)+'</div><p>初测 '+r.attempts+' 组，配对 '+r.paired+' 组。'+(r.paired?'正确率 '+pct(r.before,r.paired)+' → '+pct(r.after,r.paired)+'。':'')+(x?.n?'三次均答 '+x.n+' 组，独立新题正确 '+x.fresh+' 组。':'')+'</p>'+
   (e.first?'<p>'+(r.task==='safety'?'安全日 · 换题':'模型展 · 原题')+'　'+(x?.writing?'独立首稿达标 '+x.passed+' / '+x.writing+'。':'')+'改稿配对 '+e.both+' 组，达标 '+e.before+' → '+e.after+' 组。教师已复核 '+r.reviewed+' 组。</p>':'')+
   (r.decisions.length?'<details><summary>本轮讲评决策</summary>'+decisionList(r.decisions)+'</details>':'')+'</article>'
 }).join('')
 $('#nxOutcome').innerHTML='<div class="grid four">'+card('有配对的班级',count,'已结束的'+nxMode)+card('已完成配对',n,'同轮、同浏览器')+card('答错后改对',measure(r=>r.up),'仅统计配对组')+card('独立新题',joint,'三次均作答的组次')+'</div>'+
 (n?'<div class="grid"><section class="card"><h2>初测与复测</h2>'+['before','after'].map((k,i)=>bar(i?'复测':'初测',measure(r=>r[k]),n,pct(measure(r=>r[k]),n))).join('')+'<small>同一轮配对，跨轮累计组次。</small></section><section class="card"><h2>三次均作答 · '+joint+' 组次</h2>'+['a','b','fresh'].map((k,i)=>bar(['初测','复测','独立新题'][i],measure(r=>r.extension?.[k]||0),joint,pct(measure(r=>r.extension?.[k]||0),joint))).join('')+'</section></div>':'<section class="card"><h3>还没有已结束且可配对的'+nxMode+'</h3><p>完成两次作答并结束本轮后，才会汇入上方统计。</p>'+go(2,'准备本课')+' '+go(1,'对照两班')+'</section>')+
 (nxMode==='同事试用'?'<p class="notice">本账号借用其他教师题组并完成配对的试用共 '+done.filter(x=>x.borrowed).length+' 轮，已填写观察 '+done.filter(x=>x.borrowed&&x.observed).length+' 轮。</p>':'')+
 (rows.length?'<h2>分班查看 · '+nxMode+'</h2><div class="grid">'+detail+'</div>':'')
}
function decisionList(rows){
 return rows.length?[...rows].reverse().map(v=>'<div class="line"><small>'+esc(v.time)+'　'+esc(v.c)+'</small>　<b>'+esc(v.choice)+'</b> '+esc(v.why)+'</div>').join(''):'<p>暂无已确认的选择。</p>'
}
function archiveComparison(){
 const all=Object.entries(db.classes).filter(([c])=>!nxSingle||c===one).flatMap(([,t])=>t.ids)
 const comparable=all.filter(x=>x.changed&&!x.mixed&&!x.alerts.length)
 const count=comparable.length,first=comparable.filter(x=>x.first>=4).length,last=comparable.filter(x=>x.last>=4).length
 const risky=all.filter(x=>x.alerts.length)
 const examples=[comparable.find(x=>x.last>x.first),comparable.find(x=>x.last===x.first),comparable.find(x=>x.last<x.first)].filter(Boolean)
 return '<section class="card"><h2>原课程 · 第八课海报写作</h2><p>可比 '+count+' 组，共 '+all.length+' 组。只比较同一课堂身份、正文有修改且无同文分差的首末稿。原始正文分达到 4 / 5 为达标。</p>'+
 (count?bar('首稿达标',first,count,first+' / '+count+' · '+pct(first,count))+bar('末稿达标',last,count,last+' / '+count+' · '+pct(last,count))+'<div class="nxExamples">'+examples.map(x=>act('archivePair',(x.last>x.first?'提高':x.last<x.first?'下降':'持平')+' · '+esc(x.index)+'　'+x.first+' → '+x.last,x.id)).join('')+'</div>':'')+
 '<small>原课程记录独立展示，不能据此判断本次课堂干预的效果。'+risky.length+' 组出现同文分差。</small> '+go(4,'进入教师复核','textBtn')+'</section>'
}

let nxLevelStart
function nxModePlan(){
 if(!nxLevelStart||nxLevelStart.key!==classroomKey())return
 $('#kind').value=nxLevelStart.mode
 nxLevelStart=null
}
scope.addEventListener('click',async e=>{
 const b=e.target.closest('[data-nx]');if(!b||b.disabled)return
 const key=b.dataset.nx,v=b.dataset.value,at=sequence,scopeNow=teachCtx()
 const run=(op,more={})=>call(op,{...scopeNow,...more})
 b.disabled=true
 try{
  if(key==='prepare'||key==='real'||key==='target'){
    if(!leave())return
    dirty=false
    if(key==='target'){l=+v}
    else one=v
    if(key==='real'){
     const current=currentRooms().find(x=>x.mode==='实课'&&x.step<3)
     if(current){room=current.id;return await render(3)}
     nxLevelStart={key:classroomKey(),mode:'实课'}
    }
    const tick=sequence+1
    await render(2)
    if(sequence!==tick||!$('#topic'))return
    if(key==='prepare'){
      $('#topic').value=signalFor(one).topic
      scope.querySelector('[data-do="ai"]').click()
    }else if(key==='real'){toast('已选实课。请核对方案并保存，再开启课堂。')}
    return
  }
  if(key==='share'){
   if(dirty||!plan.approved||plan.stale)return toast('请先保存当前方案。')
   if(!confirm('确认两道题及解析中没有学生信息，并共享给本平台其他教师？不共享班级、成绩或原稿。'))return
   await run('shareLesson',{checked:true})
   if(at===sequence)toast('同课教师可以借用这两题了。')
  }
  if(key==='library'){
   const d=await run('library')
   if(at!==sequence)return
   $('#nxLibrary').innerHTML=d.items.length?d.items.map(x=>'<div class="line"><small>'+esc(x.teacher)+' · '+esc(x.time)+'</small><p lang="en">'+esc(x.stem)+'</p>'+(x.teacher===db.staff.code?'<span class="tag">本人共享</span>':act('borrow','借用两题并试教',x.id))+'</div>').join(''):'<p>本课还没有共享的题组。</p>'
  }
  if(key==='borrow'){
   if(!leave())return
   const q=await run('borrow',{id:v})
   const p=await run('preset',{topic:q.topic});if(at!==sequence)return
   plan={...p,voice:plan.voice,questions:q.questions,topic:q.topic,sharedBy:q.teacher,share:q.id,source:'同课借用 · 待确认'}
   nxLevelStart={key:classroomKey(),mode:'同事试用'}
   edit();dirty=true;toast('已载入同事题组，课堂设置已选同事试用。')
  }
  if(key==='audio'){
   const el=$('#nxVoice');el.textContent='检测中，约需 10 秒…'
   try{
    const d=await run('voiceCheck')
    el.innerHTML=[['asr','语音识别'],['soe','口语评测'],['tts','动态范读']].map(([k,s])=>'<div class="between line"><b>'+s+'</b><span>'+esc(d[k])+'</span></div>').join('')+
    '<small>动态范读受限时自动切换为设备朗读。评测受限时只核对识别词，不生成发音分。</small>'+((d.soe+d.tts).includes('授权')?'<p>请管理员检查英语平台云函数的语音合成、智聆新版评测权限，授权后重新检测。</p>':'')
   }catch(err){el.textContent='检测未完成，请稍后重试。';throw err}
  }
  if(key==='declinePlan'){
   await run('keepOriginal',{ref:plan.ref,why:$('#nxWhy')?.value})
   if(at===sequence){dirty=false;await render(2)}
  }
  if(key==='declineLive'&&liveTask?.room===room){
   await run('decline',{room,id:liveTask.id,why:$('#nxCommentWhy')?.value})
   if(at===sequence){$('#proposal').innerHTML='<p>已保留原题。</p>';liveTask=null}
  }
  if(key==='archivePair'){
   const d=await run('draft',{id:v})
   if(at!==sequence)return
   drafts(d,0,d.drafts.length-1)
   window.scrollTo(0,0)
  }
  if(key==='outcome'){
   const entry=db.rooms.find(r=>r.id===v)
   if(!entry){db.rooms=(await call('rooms',{room:v})).rooms;if(at!==sequence)return}
   const r=db.rooms.find(r=>r.id===v)
   if(!r)return toast('此轮记录已更新，请刷新。')
   one=r.c;l=r.l;room=r.id;await render(5)
  }
  if(key==='mode'){nxMode=v;await render(10)}
  if(key==='time'){
   await run('workTime',{kind:$('#nxType').value,before:+$('#nxBefore').value,after:+$('#nxAfter').value,units:+$('#nxUnits').value,checked:$('#nxMeasured').checked})
   if(at===sequence){await render(10);toast('用时已记录。')}
  }
 }catch(err){error(err)}finally{b.disabled=false}
})
function offered(d,v){
 const q=d.question
 return '<label>讲评内容 · 可修改<textarea id="nxComment" rows="3" maxlength="400">'+esc(d.comment)+'</textarea></label>'+
 '<h3>'+esc(q.stem)+'</h3>'+q.choices.map((x,i)=>'<p>'+('ABCD'[i])+'. '+esc(x)+'</p>').join('')+'<p>参考答案 '+('ABCD'[q.key])+' · '+esc(q.reason)+'</p><input id="nxCommentWhy" placeholder="本次选择的理由（选填）" maxlength="120" aria-label="讲评理由"><div class="row pad">'+btn('已核对，替换本轮复测题','adopt',v,'pri')+act('declineLive','保留原题')+'</div>'
}

function guideCourse(){
 const header=rootNode.querySelector('main header')
 if(!header)return
 const original=header.querySelector('button')
 $('#logout').onclick=()=>{if(leave()){dirty=false;original?.click()}}
}
function syncCourse(){
 if(tab!==8)return
 const sel=rootNode.querySelector('section.tt-controls select')
 if(sel&&!sel.dataset.linked&&[...sel.options].some(o=>o.value===one)){
   sel.dataset.linked='yes'
   if(sel.value!==one){
     sel.value=one;sel.dispatchEvent(new Event('change',{bubbles:true}))
   }
 }
 const label=rootNode.querySelector('.course-lessons [aria-pressed="true"], .course-lessons .active, .course-lessons .selected')
 if(tab===8&&label){
   const match=label.textContent.match(/第\s*(\d+)\s*课/)
   if(match&&schoolDays().includes(+match[1])){l=+match[1];remember()}
 }
}
function keepSetup(){
 const info={mode:$('#kind')?.value,task:$('#transfer')?.value,decision:$('#decision')?.value,checked:$('#checked')?.checked,share:$('#shareVoice')?.checked}
 return ()=>{
 for(const [id,value] of Object.entries({kind:info.mode,transfer:info.task,decision:info.decision})){if($('#'+id)&&value)$('#'+id).value=value}
 if($('#checked'))$('#checked').checked=info.checked
 if($('#shareVoice'))$('#shareVoice').checked=info.share
 }
}
async function render(n=tab){
 clearInterval(poll);speechStop()
 const t=++sequence
 if(!db)await refresh()
 tab=Number(n)
 if([1,2,3,4,5,6,7].includes(tab)&&!allowedClasses().includes(one))one=allowedClasses()[0]
 if(tab===4&&l!==8)l=8
 if(tab===4&&(!review||!['edited','flags','pendingFlags','five','all'].includes(review)&&review!==one))review=one
 setHeader()
 window.scrollTo(0,0)
 if(tab===8)return syncCourse()
 if(tab===6)return dashboard()
 if(tab===7)return feedback()
 if(tab===0)return home()
 if(tab===1){
  if(!isGood()){app.innerHTML=formNotice('这个班暂时没有本课诊断数据');return}
  return compare()
 }
 app.innerHTML='<div class="card wait" role="status">正在加载'+['','','教学方案','课堂记录','写作记录','教学成效','','','','能力画像','教学成效','课堂验证'][tab]+'…</div>'
 try{
 if(tab===9)return await portraits(t)
 if(tab===11)return await evidence(t)
 if(tab===10)return await center(t)
 if(tab===2){
  const p=await call('plan',teachCtx())
  if(t!==sequence)return
  plan=p;edit()
 }
 if(tab===3){
   const list=(await call('rooms')).rooms
   if(t!==sequence)return
   db.rooms=list
   if(!currentRooms().some(x=>x.id===room))room=currentRooms()[0]?.id
   await rooms()
 }
 if(tab===4){
   if(!db.classes[one]?.ids.length&&review===one){app.innerHTML=formNotice('本班还没有第八课海报');return}
   writing()
 }
 if(tab===5)await effects()
 }catch(e){if(t===sequence)app.innerHTML='<div class="card"><h2>暂时无法载入</h2><p>'+esc(e.message)+'</p>'+go(tab,'重新加载')+' '+go(6,'返回首页')+'</div>'}
}
async function show(i=tab){return render(i)}
async function changeView(n){
 if(!leave())return
 dirty=false
 if(tab===8)syncCourse()
 if(n===8){
   remember()
   if(frozen.get('mode')!=='course'||+frozen.get('unit')!==unitAt(l).unit||+frozen.get('lesson')!==unitAt(l).lesson){location.href=courseLink();return}
 }
 if(tab===8&&n!==8){history.replaceState(null,'',classroom);frozen.delete('mode')}
 if(n===4){review=one;filterWeak=-1}
 if(n===3||n===5){room=currentRooms().find(x=>x.step<3)?.id||currentRooms()[0]?.id}
 return render(n)
}
scope.addEventListener('change',async e=>{
 const field=e.target.id
 if(!['ourClass','ourCourse'].includes(field))return
 if(!leave()){e.target.value=field==='ourClass'?one:l;return}
 dirty=false
 if(field==='ourClass')one=e.target.value
 else l=Number(e.target.value)
 filterWeak=-1;review=one;room=undefined
 await render(tab===4&&l!==8?7:tab)
})
scope.addEventListener('click',async e=>{
 const b=e.target.closest('[data-go]');if(!b||b.disabled)return
 const target=b.dataset.go;b.disabled=true
 try{
  if(target==='update'){
    const note=$('#syncNote')
    if(note)note.textContent='正在核对云端记录…'
    try{await syncDesk();if(tab===6)dashboard();if(tab===1)await show(1);toast('已同步云端学情。')}
    catch(e){if(note)note.textContent='同步未完成，当前仍为上次统计。';throw e}
  }else if(target.startsWith('analysis:')){
    const box=b.nextElementSibling
    box.textContent='正在生成本班讲评…'
    try{const r=await rawApi('teacherTaskAnalysis',{className:one,...unitAt(l),taskId:target.slice(9)})
     box.textContent=r.comment;b.textContent='刷新讲评'
    }catch(e){box.textContent=e.message}
  }else if(target.startsWith('effect:')){room=target.slice(7);await render(5)}
  else if(target==='launch'){
    if(dirty||!plan.approved||plan.stale){toast('请先确认并保存教学方案。');return}
    $('#arrange').open=true;$('#arrange').scrollIntoView({behavior:'smooth',block:'center'})
  }else if(target==='fullQr'){
    const d=$('#displayQr')
    if(d&&!d.open)d.showModal()
  }else if(target==='closeQr')$('#displayQr').close()
  else await changeView(+target)
 }catch(err){error(err)}finally{b.disabled=false}
})
function showMetrics(r){
 if(!r?.oral||!r.voice)return ''
 const v=r.oral
 return '<section class="card oral"><div class="between"><h2>本轮跟读</h2><span class="tag">'+v.n+' 组已练习</span></div><p class="ref" lang="en">'+esc(r.voice)+'</p>'+
 (v.n?((v.rated??v.n)?'<p>发音评测 · '+(v.rated??v.n)+' 组均值</p><div class="vscore"><span>准确度 <b>'+v.accuracy+'</b></span><span>流利度 <b>'+v.fluency+'</b></span><span>完整度 <b>'+v.complete+'</b></span></div>':'')+
 (v.checked?'<p>跟读文本核对 · '+v.checked+' 组</p><p>'+(v.gaps?.length?'建议再听一遍这些词，括号内为未识别到该词的组数。<br>'+v.gaps.map(x=>'<strong>'+esc(x.word)+'</strong>（'+x.n+'）').join('　'):'这些小组都读到了示范句里的词。')+'</p><small>识别可能有误，文本核对不作发音评分。</small><br>':'')+
 '<small>每台设备只统计最近一次练习，不计入正式成绩。</small>':'<p>学生完成初测后，讲评阶段会出现听读练习。</p>')+'</section>'
}
async function boot(){
 const jobs=await Promise.allSettled([call('home'),rawApi('courseFeed')])
 if(jobs[0].status==='rejected')throw jobs[0].reason
 catalog=jobs[1].value;db=jobs[0].value
 selectStart()
 if(!rootNode.querySelector('main header'))throw Error('请在统一登录页选择教师账号。')
 speechStop=bindVoice(scope,v=>call('voice',v))
 await render(lastView)
 if((tab===6||tab===0)&&(!db.syncedMs||Date.now()-db.syncedMs>1800000)){
 const note=$('#syncNote')||$('#syncInfo');if(note)note.textContent+=' · 正在核对云端…'
 syncDesk().then(()=>{if(tab===6)dashboard();if(tab===0)home()}).catch(()=>{if(note)note.textContent=db.sync+' · 同步未完成，请重试。'})
 }
 guideCourse()
 new MutationObserver(()=>{if(tab===8)syncCourse()}).observe(rootNode,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-pressed']})
 rootNode.addEventListener('change',e=>{if(tab===8&&e.target.matches('.tt-controls select')&&allowedClasses().includes(e.target.value)){one=e.target.value;remember()}})
 document.body.classList.add('desk-ready');window.dispatchEvent(new Event('desk-loaded'))
}
function classic(){
 if(!leave())return
 if(tab===8)syncCourse()
 sequence++
 dirty=false;speechStop();clearInterval(poll)
 document.body.classList.remove('desk-ready','desk-course')
 document.getElementById('desk-host').hidden=true
 window.scrollTo(0,0)
}
$('#classic').onclick=classic
window.addEventListener('desk-return',()=>{if(db){document.body.classList.add('desk-ready');document.getElementById('desk-host').hidden=false;dirty=false;render(6)}else location.reload()})
const guideKey=()=> 'yq.guide.38.'+db.staff.code
function onboard(){
 let seen=false
 try{seen=localStorage.getItem(guideKey())==='yes'}catch{}
 return '<div class="startRail '+(seen?'mini':'')+'"><div><b>'+(seen?'课堂工具':'第一次使用？先演练一次')+'</b><small>'+(seen?'':'选班备课 → 讲评复测 → 查看学生变化')+'</small></div><div class="row"><button data-tour="0">使用引导</button><button data-yqh="teach" class="tryIt">一键课堂演练</button>'+go(11,'课堂验证')+'</div></div>'
}
function training(start){
 const el=document.createElement('dialog')
 el.className='tryDialog'
 el.setAttribute('aria-labelledby','tryTitle')
 scope.querySelector('.desk').append(el)
 const questions=[
 ['The train models ___ at the open day tomorrow.',['will display','will be displayed','were displayed'],1,'模型是被展示的对象，tomorrow 指向将来。用 will be 加过去分词。'],
 ['The new railway museum ___ next month.',['will be opened','is opening by us','was opened'],0,'博物馆将在下个月开放。open 的过去分词是 opened。']]
 let first,second,stage=start
 function display(){
  const action=(n,s,cl='')=>'<button class="'+cl+'" data-move="'+n+'">'+s+'</button>'
  const question=stage===1?questions[0]:questions[1]
  el.innerHTML='<div class="between"><span class="route">试用示例　/　不发布、不计分</span>'+action(9,'关闭')+'</div><h2 tabindex="-1" id="tryTitle">'+['用一节课熟悉工作台','初测 · 以学生身份选答案','讲评 · 把判断过程说清楚','复测 · 换个场景独立作答','演练结束 · 查看两次作答'][stage]+'</h2>'+
  (stage===0?'<ol class="tourList"><li><b>课前　选择班级和课次</b><p>点「备课」查看班级难点，调整题目与范读，确认后保存。</p></li><li><b>课中　点「上课」展示二维码</b><p>正式授课选「实课」。等学生答题，再依次开启讲评、复测，最后结束本轮。</p></li><li><b>课后　点「学情 → 课堂验证」</b><p>核对两次都答题的人数和改对情况，决定下一课要复练什么。</p></li></ol>'+action(1,'一键课堂演练 →','action'):
  stage===2?'<div class="tryQ"><small>你的初测　'+(first===1?'答对了':'还差一步')+'</small><p lang="en">The train models <strong>will be displayed</strong> at the open day tomorrow.</p>'+questions[0][3]+'</div><p>教师可以追问　“Who displays the models?” 再让学生用模型作主语改写。</p>'+action(3,'开始换题复测 →','action'):
  stage===4?'<div class="tryQ"><b>初测 '+(first===1?'✓ 正确':'待订正')+'　→　复测 '+(second===0?'✓ 正确':'待订正')+'</b><p lang="en">The new railway museum <strong>will be opened</strong> next month.</p>'+questions[1][3]+'</div><p>'+(second!==0?'建议再圈出动作承受者，核对时间词后重试。':first===1?'两题都选对了。正式课堂可以让学生自己写一句。':'第二题已答对。换一个情境，再看能否独立运用。')+'</p><div class="row">'+action(1,'再练一次')+action(5,'返回备课 →','action')+'</div>':
  '<p class="tryQ" lang="en">'+question[0]+'</p>'+question[1].map((x,i)=>'<button lang="en" class="tryAnswer" data-choice="'+i+'">'+('ABC'[i])+'.　'+x+'</button>').join(''))
  el.querySelector('#tryTitle').focus()
 }
 el.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.dataset.choice!=null){if(stage===1)first=+b.dataset.choice;else second=+b.dataset.choice;stage++}
  else {const n=+b.dataset.move;if(n===9||n===5){el.close();if(n===5)changeView(2);return}stage=n}
  display()
 }
 el.onclose=()=>{el.remove();try{localStorage.setItem(guideKey(),'yes')}catch{}if(tab===6)dashboard()}
 el.showModal();display()
}
scope.addEventListener('click',e=>{const b=e.target.closest('[data-tour]');if(b)training(+b.dataset.tour)})
const time38=t=>Number.isFinite(t)?new Date(t+28800000).toISOString().slice(5,16).replace('T',' '):'未记录时间'
async function evidence(t){
 const d=await call('center',{...teachCtx(),single:true})
 if(t!==sequence)return
 const list=d.items.filter(r=>r.mode==='实课'),finished=list.filter(r=>r.stage===3&&r.paired>0&&!r.record?.expired)
 const add=k=>finished.reduce((n,r)=>n+r[k],0)
 const paired=add('paired'),noRecord=list.some(r=>!r.record)
 const stamp=(s,v,n)=>'<div class="moment"><small>'+s+'</small><strong>'+esc(n)+'</strong><small>'+(v?time38(v):'')+'</small></div>'
 const blocks=list.map((r,i)=>{
  const a=r.record||{},unpaired=r.stage===3&&!r.paired
  const status=a.expired?'已超时':r.stage===3?'已结束':(['初测中','讲评中','复测中'][r.stage]||'进行中')
  const how=!r.paired?'尚无同设备配对，暂不比较两次表现。':'同一轮的 '+r.paired+' 组作答中，'+r.up+' 组由错到对，'+(r.before+r.up-r.after)+' 组由对到错。'
  return '<article class="card proofCard"><div class="between"><h2>'+esc(r.started)+'　'+status+'</h2>'+go('effect:'+r.id,'查看本轮 →','sync')+'</div>'+
   '<div class="moments">'+stamp('开启课堂',a.opened,'第 '+r.l+' 课')+stamp('初测 · 首次提交',a.firstA,r.attempts+' 组')+stamp('开启讲评',a.explain,a.explain?'已开启':r.stage===0?'未开启':'无时间记录')+stamp('复测 · 首次提交',a.firstB,a.retested==null?'无人数记录':a.retested+' 组')+stamp('结束课堂',a.ended,a.expired?'超时关闭':r.stage===3?'已结束':'未结束')+'</div>'+
   (a.retest?'<small>教师开启复测　'+time38(a.retest)+(a.writing?'　·　开启写作　'+time38(a.writing):'')+(a.observed?'　·　保存观察　'+time38(a.observed):'')+'</small>':'')+
   '<p>'+how+'</p>'+(r.paired?bar('初测正确',r.before,r.paired,pct(r.before,r.paired),true)+bar('复测正确',r.after,r.paired,pct(r.after,r.paired)):'')+
   (r.record?'<p class="muted">跟读 '+a.oral+' 组，其中发音评测 '+a.rated+' 组　·　新题 '+(r.extension?.tested||0)+' 组　·　已评首稿 '+a.first+' 组　·　已改稿 '+a.revisions+' 组</p>':'')+
   (r.decisions?.length?'<details><summary>教师讲评决策 · '+r.decisions.length+' 条</summary>'+decisionList(r.decisions)+'</details>':'')+
   '<p class="notice">'+(a.expired?'超时关闭的课堂不纳入配对汇总。':unpaired?'已结束但没有配对，请核对复测是否完成。':r.stage<3?'本轮尚未结束，统计会随提交变化。':r.observed?'已保存课堂观察。':'可以在本轮详情补充课堂观察和下次调整。')+'</p></article>'
 }).join('')
 app.innerHTML='<div class="between title"><div><span class="route">课堂验证　/　'+esc(one)+' · 第 '+l+' 课</span><h1>课堂应用验证中心</h1></div>'+go(11,'刷新记录','sync')+'</div>'+
 '<p class="muted">按本账号'+(d.limited?'最近 80 轮中的':'')+'本班实课统计。参与按同一轮、同一浏览器计组，排除演练与同事试用。时间为北京时间。</p>'+
 outcomeLaunch+'<div class="grid four">'+card('新版实课轮次',list.length,'含进行中的课堂')+card('完成验证',finished.length,'已结束且有配对，排除已知超时')+card('两次都作答',paired,'累计组次')+card('由错到对',add('up'),'仅统计完成验证的课堂')+'</div>'+
 (noRecord?'<p class="notice">部分旧记录未包含时间信息，仅呈现已有数据。</p>':'')+
 (blocks||'<article class="card noProof"><h2>本班本课暂无新版互动轮次</h2><p>原平台的历史教学数据已另行汇总。查看已有教学，请点“两班对比与演练”或“教学成果”。此处单列新版课堂的初测、讲评与复测。</p><div class="row">'+go(2,'查看本课方案','action')+go(3,'进入上课')+'</div></article>')
}
function yqHub({holder,data,teacher=false,report,refresh},section='compare'){
 const el=document.createElement('dialog')
 el.className='yqHub'
 el.setAttribute('aria-label','公共英语教学成果与现场演练')
 holder.append(el)
 el.addEventListener('close',()=>el.remove(),{once:true})
 let view=section,i=0,j=1,selected=0,step=0,answers=[],stamp=0
 const tabs={compare:'两班对比',teach:'现场演练',result:'教学成果',staff:'教师使用',...(teacher?{audit:'成绩核验',growth:'复练效果'}:{})}
 const escape=v=>String(v??'').replace(/[<>&"']/g,ch=>'&#'+ch.charCodeAt(0)+';')
 const button=(v,t,cls='')=>'<button type="button" data-hub="'+v+'" class="'+cls+'">'+t+'</button>'
 const p=(n,d)=>d?(n*100/d).toFixed(1)+'%':'—'
 const fmt=v=>Number(v).toLocaleString('en-US')
 const card=(x)=>'<div class="hubBlock">'+x+'</div>'
 const metrics=arr=>'<div class="hubMetric">'+arr.map(([n,t])=>'<div><b>'+n+'</b>'+t+'</div>').join('')+'</div>'
 const row=(a,b)=>'<div class="hubRow">'+a+'<span>'+b+'</span></div>'
 const bar=(a,n,d)=>row(a,n+' / '+d+'　<b>'+p(n,d)+'</b>')+'<div class="hubRail"><i style="width:'+p(n,d)+'"></i></div>'
 const change=t=>t?.n?'<h3>同组首末稿 · '+t.n+' 组</h3>'+bar('首稿达标',t.before,t.n)+bar('末稿达标',t.after,t.n)+row('正文得分','提高 '+t.up+'　持平 '+t.same+'　下降 '+t.down):'<p>暂无可配对的首末稿。</p>'
 const basis='<small>按同班同名归组，首稿为首次提交。比较首末稿时仅保留同一课堂身份、正文有修改且无同文分差的记录。正文达到 4 / 5 计为达标。结果仅描述样本变化。</small>'
 const table=(headers,rows)=>'<table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(t=>'<td>'+escape(t)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 const choices=(n,k,omit=-1)=>'<select aria-label="'+(k==='one'?'左侧班级':k==='two'?'右侧班级':'选择班级')+'" data-sel="'+k+'">'+data.cases.map((t,h)=>'<option value="'+h+'" '+(n===h?'selected':'')+(h===omit?' disabled':'')+'>'+escape(t.label)+'</option>').join('')+'</select>'
 const tasks=[
  {title:'让学生说清“谁被展示”',input:'Train models ___ in Hall A tomorrow.',opts:['will display','will be displayed','will be display'],key:1,tip:'Who displays the models? Are the models doing the action?',reason:'模型是动作承受者。tomorrow 提示将来，display 要变成过去分词 displayed。',test:'The new workshop ___ next Friday.',more:['was opened','will be open it','will be opened'],key2:2,why:'车间将被开放。will be 后用 opened。',write:'A safety exhibition will be held next Friday. New tools will be shown in the workshop.'},
  {title:'让访客知道何时到、何时结束',input:'Train Show · Friday, 15:00–17:00. When does it end?',opts:['At 3 p.m.','At 5 p.m.','At 7 p.m.'],key:1,tip:'What time does it start? And when does it finish?',reason:'15:00 是下午三点，17:00 是下午五点。看清问题问开始还是结束。',test:'Rail Safety Day · Tuesday, 14:00–16:30. Choose the poster line.',more:['From 2 to 4:30 p.m.','At 4:30 a.m.','From 2 to 6:30 p.m.'],key2:0,why:'14:00 是下午两点，16:30 是下午四点半。用 from ... to ... 写出完整时段。',write:'Rail Safety Day will be held from 2 to 4:30 p.m. on Tuesday. Safety equipment will be displayed.'},
  {title:'让同学能按海报完成报名',input:'Train Show · Friday, 3–5 p.m. · Hall A. What should we add for sign-up?',opts:['Contact Li Ming to register.','It starts at three.','It is in Hall A.'],key:0,tip:'If you want to join, who can you contact?',reason:'register 表示报名。已给出时间和地点，还需交代报名方式。',test:'“Text Chen Lin by Thursday to join the tour.” What should you do?',more:['Arrive on Thursday.','Send Chen Lin a message.','Buy a ticket.'],key2:1,why:'text 在这里是动词，意思是发短信。by Thursday 表示最迟周四。',write:'A campus tour will be held on Friday. Train models will be displayed. Text Chen Lin by Thursday to join us.'}
 ]
 function focus(a,b){
   if(!b)return a.lost[5]/a.n>=.35?1:0
   const gaps=[1,5,0].map(k=>a.lost[k]/a.n-b.lost[k]/b.n)
   return gaps.indexOf(Math.max(...gaps))
 }
 let track=0
 function compare(a,b){
  const f=focus(a,b)
  return card('<h3>'+escape(a.label)+' · '+a.n+' 组首稿</h3>'+[1,5,0].map((k,h)=>bar(['将来时被动','活动时间','内容完整性'][h],a.lost[k],a.n)).join('')+'<div class="hubCue">讲评建议　'+tasks[f].title+'</div>'+button('lesson-'+data.cases.indexOf(a),'演练这一班 →','on')+'<hr style="border:0;border-top:1px solid #dfebe6;margin:20px 0">'+change(a.change))
 }
 function teach(){
  const t=tasks[track],q=step===0||step===2,options=step===0?t.opts:t.more,key=step===0?t.key:t.key2,answer=answers[step]
  return '<div class="hubRow">'+choices(selected,'selected')+'<span>现场演练 · 不写入成绩</span></div><div class="hubRow">'+tasks.map((t,k)=>button('focus-'+k,['被动表达','时间信息','邀请报名'][k],k===track?'on':'')).join('')+'</div>'+card('<small>第 8 课　/　'+(step+1)+' · '+['试一题','带着问题讲评','独立换题','迁移到新海报'][step]+'</small>'+
   (q?'<div class="hubPrompt">'+(step?t.test:t.input)+'</div>'+options.map((x,h)=>'<button class="hubAns '+(answer==null?'':h===key?'right':h===answer?'wrong':'')+'" data-hub="choose-'+h+'" '+(answer==null?'':'disabled')+'>'+'ABC'[h]+'. '+x+'</button>').join('')+(answer!=null?'<div class="hubCue" role="status">'+(answer===key?'答对了。':'再看 '+('ABC'[key])+' 项。')+(step?t.why:t.reason)+'</div>':''):step===1?'<h2>'+t.title+'</h2><div class="hubPrompt">'+t.tip+'</div><p>'+t.reason+'</p>':'<h2>试着写给外校同学</h2><p>换一个校园活动，写两句将来时被动句，再邀请同学参加。</p><div class="hubPrompt">'+t.write+' '+(track===2?'':'Come and join us!')+'</div><p>本次演练　初测'+(answers[0]===t.key?'正确':'有误')+' → 新题'+(answers[2]===t.key2?'正确':'有误')+'。仅本次页面可见。</p>')+'<div class="hubRow">'+button('reset','重新演练')+(!q||answer!=null?button(step===3?'compare':'next',['看讲评 →','换题复测 →','试写海报 →','返回两班对比'][step],'on'):'')+'</div>')
 }
 function render(){
  const ref=++stamp
  const a=data.cases[i],b=data.cases[j],c=data.cases[selected]
  const audit=teacher&&view==='audit',practice=teacher&&view==='growth'
  let body=''
  if(view==='compare'){
   let cue=''
   if(a&&b){
    const dif=[1,5,0].map(k=>(a.lost[k]/a.n-b.lost[k]/b.n)*100),f=dif.map(Math.abs).indexOf(Math.max(...dif.map(Math.abs)))
    cue='<div class="hubCue">'+['将来时被动','时间信息','内容完整性'][f]+'失分率相差 <b>'+Math.abs(dif[f]).toFixed(1)+' 个百分点</b>。'+(dif[f]?escape((dif[f]>0?a:b).label)+'可优先讲评这一项。':'两班可共用讲评。')+'</div>'
   }
   body='<h2>同一份海报，两班怎么教？</h2><small>原课程 · 校园开放日火车模型展。下图为各分项未得满分的首稿组数，可重复计入。讲评建议根据相对差异生成。</small>'+
   (a?'<div class="hubRow">'+choices(i,'one',b?j:-1)+(b?'对比 '+choices(j,'two',i)+button('swap','互换'):'')+'</div>'+cue+'<div class="hubPair">'+compare(a,b)+(b?compare(b,a):'')+'</div>'+basis:'<p>当前范围内暂无第八课海报首稿。</p>')
  }else if(view==='teach')body=c?teach():'暂无班级可选。'
  else if(view==='result')body='<h2>从课堂参与到写作变化</h2>'+metrics([[data.classes,'有记录的班级'],[data.lessons.filter(x=>x.l>0).length,'有提交的课次'],[fmt(data.sub),'全部记录（含问卷）'],[fmt(data.writing),'海报写作提交']])+'<div class="hubPair">'+card('<h3>全课次 · 提交记录</h3>'+data.lessons.map(x=>row(x.l>0?'第 '+x.l+' 课':x.l<0?'期初问卷':'待归课',fmt(x.sub))).join(''))+card(change(data.change)+basis+'<p>累计 '+data.groups+' 组海报，'+data.flags+' 组曾出现同文分差，单独交教师复核。</p>'+button('compare','查看班级案例 →','on'))+'</div><small>按同班同名统计 '+fmt(data.n)+' 组，含身份待核记录 '+fmt(data.pending)+' 条。提交次数不等于人数或成绩条数。</small>'
  else if(view==='staff')body='<h2>教师账号与班级使用情况</h2>'+card((data.team.length?table(['账号','已发布任务','有记录班级','课次','教学提交'],data.team.map((x,h)=>[teacher?x.key:'教师 '+String.fromCharCode(65+h),x.published,x.classes,x.lessons,x.sub]))+'<p>'+data.team.filter(x=>x.published).length+' 个账号有已发布任务，'+data.team.filter(x=>x.sub).length+' 个账号名下有教学提交。</p>':'<p>尚未同步发布记录，请联网刷新。</p>')+'<small>任务按原任务库创建账号统计，不含已归档任务。教学提交按所带班级归集，剔除问卷。可用来查看教学覆盖情况，不推算教师本人操作时长。</small>')+button('compare','查看同一任务在不同班的使用 →','on')
  else if(audit||practice){
   const k=data.all[selectedAll],x=data.byClass[k]
   body='<h2>'+(audit?'记录来源与核验':'复测与隔天复习')+'</h2><select data-sel="class" aria-label="查看班级">'+data.all.map((k,h)=>'<option value="'+h+'" '+(selectedAll===h?'selected':'')+'>'+escape(k)+'</option>').join('')+'</select>'
   if(audit&&x)body+=x.origin?metrics([[x.origin.formal,'正式成绩库记录'],[x.origin.pending,'课堂身份待核'],[x.origin.other,'其他教学记录'],[x.origin.survey,'问卷']])+card('<h3>先核身份，再看成绩</h3><p>本班合计 '+fmt(x.sub)+' 条。待核中 '+fmt(x.matched)+' 条与名册唯一同名，保留待核状态。不同班、同名冲突不自动确认为同一人。</p><p>其他教学记录含跟读、口语及已确认申请下的练习。原成绩以教师工作台“成绩与进步”为准。公开成果仅显示匿名统计。</p><p>写作同文分差 '+x.ids.filter(z=>z.alerts.length).length+' 组，'+x.ids.filter(z=>z.mixed).length+' 组涉及多次课堂身份。</p>'):'<p>请同步云端记录后查看核验分类。</p>'
   if(practice&&x){
    body+=card('<div id="hubReport" role="status">正在读取本班复练记录…</div>')
    report(k).then(d=>{
     if(ref!==stamp||!el.open)return
     const stats=t=>['retry','transfer','later'].map((name,index)=>{
      const r=t[name],title=['同类复测','独立新题','间隔至少 24 小时'][index]
      return r?'<h3>'+title+' · '+r.n+' 组次</h3>'+bar('配对初测正确',r.before,r.n)+bar('本次正确',r.after,r.n)+row('首次选择','错转对 '+r.up+'　对转错 '+r.down):row(title,'暂无配对')
     }).join('')
     const names={oral:'日常应答',grammar:'句子结构',reading:'阅读理解',time:'时间表达',vocab:'词汇与短语',passive:'被动语态',content:'海报信息',station:'车站服务',listening:'听取细节'}
     el.querySelector('#hubReport').innerHTML='<p>共开始 '+(d.totals.starts||0)+' 组练习。各阶段仅比较同一账号、同一主题、同一轮完成两次作答的记录。</p>'+stats(d.totals)+Object.entries(d.topics).map(([k,v])=>'<details><summary>'+escape(names[k])+' · '+v.starts+' 组次</summary>'+stats(v)+'</details>').join('')+'<small>来自学生学习台的成长路线。未完成不计错，现场演练不计入。</small>'
    }).catch(()=>{if(ref===stamp&&el.open)el.querySelector('#hubReport').textContent='未能读取，点刷新重试。'})
   }
  }
  el.innerHTML='<div class="hubNav">'+Object.entries(tabs).map(([k,label])=>button(k,label,k===view?'on':'')).join('')+button('close','关闭 ×')+'</div><div class="hubView">'+body+'<div class="hubRow"><small role="status">'+escape(data.status)+'</small>'+button('refresh','刷新')+'</div></div>'
  el.scrollTop=0
 }
 let selectedAll=Math.max(0,data.all?.indexOf(data.current)||0)
 function start(n){selected=n;track=data.cases[n]?focus(data.cases[n],data.cases[n===i?j:i]):0;answers=[];step=0;view='teach'}
 if(view==='teach')start(0)
 el.onchange=e=>{
  e.stopPropagation()
  const k=e.target.dataset.sel,n=Number(e.target.value)
  if(k==='one')i=n
  if(k==='two')j=n
  if(k==='selected')start(n)
  if(k==='class')selectedAll=n
  render()
 }
 el.onclick=async e=>{
  e.stopPropagation()
  const b=e.target.closest('[data-hub]');if(!b)return
  const v=b.dataset.hub,[k,n]=v.split('-')
  if(k==='close')return el.close()
  if(k==='refresh'){
   b.disabled=true;b.textContent='更新中…'
   try{
    const left=data.cases[i]?.label,right=data.cases[j]?.label,chosen=data.all?.[selectedAll]
    data=await refresh();if(!el.open)return
    i=Math.max(0,data.cases.findIndex(c=>c.label===left));j=data.cases.findIndex(c=>c.label===right)
    if(j<0||i===j)j=i===0?1:0
    selectedAll=Math.max(0,data.all?.indexOf(chosen)||0)
    if(view==='teach'&&!data.cases[selected])start(i)
   }
   catch{b.textContent='更新失败，重试';b.disabled=false;return}
  }
  if(k==='swap')[i,j]=[j,i]
  if(k in tabs)view=k
  if(k==='teach')start(i)
  if(k==='lesson')start(+n)
  if(k==='focus'){track=+n;answers=[];step=0}
  if(k==='choose')answers[step]=+n
  if(k==='next')step++
  if(k==='reset'){step=0;answers=[]}
  render()
 }
 render();el.showModal()
}

function progress(items){
 const list=items.filter(x=>x.changed&&!x.mixed&&!x.alerts.length&&Number.isFinite(x.first)&&Number.isFinite(x.last))
 const count=f=>list.filter(f).length
 return {n:list.length,before:count(x=>x.first>=4),after:count(x=>x.last>=4),up:count(x=>x.first<x.last),same:count(x=>x.first===x.last),down:count(x=>x.first>x.last)}
}
const outcomeLaunch='<div class="yqLaunch"><button data-yqh="compare">两班对比与演练 →</button><button data-yqh="result">教学成果</button><button data-yqh="staff">教师使用</button><button data-yqh="audit">成绩核验</button><button data-yqh="growth">复练效果</button></div>'
function teacherEvidence(){
 const all=Object.keys(db.classes),priority=["26-储能技术01班","26-机车125班","26-城轨信号53班","26-机车124班","26-城轨信号54班"]
 const cases=[...new Set([...priority.filter(k=>all.includes(k)),...all])].map(k=>{
  const x=db.classes[k]
  return {label:k,n:x.ids.length,lost:x.fields.map(f=>f.lost),change:progress(x.ids)}
 }).filter(x=>x.n)
 const s=db.summary
 return {cases,team:db.team||[],all,byClass:db.classes,current:one,sub:s.sub,n:s.n,groups:s.writing.n,writing:s.writing.sub,flags:s.paired,latest:s.latest,pending:s.pending,classes:s.classes,lessons:s.lessons,change:progress(all.flatMap(k=>db.classes[k].ids)),status:db.sync+' · 最近提交 '+s.latest+' · 统计截止 2026-12-31'}
}
scope.addEventListener('click',e=>{
 const which=e.target.closest('[data-yqh]')?.dataset.yqh
 if(!which)return
 e.stopPropagation()
 yqHub({holder:scope,data:teacherEvidence(),teacher:true,report:c=>call('routeStats',{c}),refresh:async()=>{await syncDesk();return teacherEvidence()}},which)
},true)
setInterval(async()=>{
 if(document.hidden||!db||reloading||!([6,0].includes(tab))||Date.now()-db.syncedMs<300000||scope.querySelector('dialog[open]')||document.querySelector('dialog[open]')||scope.activeElement?.matches('input,textarea,select'))return
 try{
   await syncDesk()
   if(tab===6)dashboard()
   if(tab===0)home()
 }catch{const t=$('#syncNote')||$('#syncInfo');if(t)t.textContent=db.sync+' · 云端暂未更新，保留上次数据。'}
},90000)

boot().catch(e=>{
 document.body.classList.remove('desk-ready','desk-course')
 document.getElementById('desk-host').hidden=true
 const a=rootNode.querySelector('[data-yq]')
 if(a){a.title=e.message;a.textContent='重试加载智联课堂'}
})

})()