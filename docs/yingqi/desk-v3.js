(()=>{'use strict';const scope=document.getElementById('desk-host').attachShadow({mode:'open'});scope.innerHTML="<style>*{box-sizing:border-box}body{margin:0;background:#f4f7fa;color:#183244;font:15px/1.65 \"Microsoft YaHei UI\",\"PingFang SC\",sans-serif;--teal:#007567;--navy:#092e43;--muted:#536d80}button,input,select,textarea{font:inherit;color:inherit}header{background:var(--navy);color:white}.head,main{width:min(1280px,94%);margin:auto}.head,.row,.brand,nav,.between,.tabs{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.head{padding:18px 0;justify-content:space-between}.brand{font-size:18px;letter-spacing:1px;font-weight:bold;line-height:1.45}.brand small{display:block;font-size:10px;color:#a7ccdb;letter-spacing:1.3px}.staff{background:#194256;color:#e4f4fe;padding:6px 13px;border-radius:22px;font-size:13px}nav{gap:5px}button,a.btn,select{border:1px solid #cedae2;background:white;border-radius:9px;padding:8px 14px;cursor:pointer;font-size:14px;font-weight:600;text-decoration:none;min-height:40px;max-width:100%}button:disabled{opacity:.5;cursor:wait}button:hover,a.btn:hover{border-color:#039e8e;color:#007367}button.pri,.tabs button.on,a.btn.pri{background:var(--teal);color:white;border-color:var(--teal)}nav button{background:transparent;color:#c8e0ed;border-color:transparent;padding:8px 11px}nav button.on,nav button:hover{background:#21506a;color:white;border-color:transparent}main{min-height:78vh;padding:28px 0 14px}h1,h2,h3,p{margin:0}h1{font-size:30px;letter-spacing:.03em}h2{font-size:20px;line-height:1.4;margin-bottom:8px}h3{font-size:16px;margin:0 0 5px}p{margin:6px 0}small,.muted,footer{color:var(--muted);font-size:13px}footer{text-align:center;padding:18px 12px 30px}.between{justify-content:space-between}.title{margin-bottom:20px}.kicker{font:700 12px/1.6 Consolas,monospace;color:var(--teal);letter-spacing:1.5px}.card,.notice,.hero{background:white;border-radius:16px;padding:22px 24px;margin:0 0 16px;border:1px solid #dee6ed}.hero{background:linear-gradient(115deg,#083752,#105568);color:white;border:none}.hero small,.hero .muted{color:#c3e4ec}.hero button{color:#0c3c4b}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.grid.four{grid-template-columns:repeat(4,minmax(0,1fr))}.grid.three{grid-template-columns:repeat(3,minmax(0,1fr))}.big{font:bold 34px/1.35 Arial,sans-serif;font-variant-numeric:tabular-nums;margin:5px 0}.stat .big{color:#123d5c}.stat:first-child{background:#103c56;color:#fff;border:0}.stat:first-child .big{color:#fff}.stat:first-child small{color:#ccdde9}.bar{border-radius:5px;background:#e8f0f6;height:9px;overflow:hidden;flex:1;min-width:32px}.bar b{display:block;background:#118b82;height:100%;border-radius:6px}.warm .bar b{background:#e79847}.brow{display:grid;grid-template-columns:100px 1fr 92px;gap:12px;align-items:center;padding:6px 0}.brow span:last-child{text-align:right;font-variant-numeric:tabular-nums}.notice{padding:13px 17px;border:0;border-left:4px solid #0d9587;background:#e2f4ee;color:#105b52;border-radius:5px 10px 10px 5px}.attention{background:#fff3df;border-color:#cf812e;color:#804714}.tag{display:inline-block;background:#def5ee;color:#086c5f;border-radius:6px;padding:3px 8px;font-size:12px;font-weight:600}.warn{background:#fff0de;color:#904d0d}.scroll{overflow:auto;max-height:560px}table{border-collapse:collapse;width:100%;font-size:14px;white-space:nowrap}td,th{padding:10px 12px;text-align:left;border-bottom:1px solid #e8edf2}th{background:#f1f6fa;position:sticky;top:0;color:#465d70}tr:hover td{background:#f4fbfa}td button{min-height:30px;padding:5px 10px;font-size:13px}label{display:block;font-size:14px;color:#365169;font-weight:600;margin:12px 0 4px}input,select,textarea{background:#fbfdff;border:1px solid #cddbe5;padding:9px 11px;border-radius:8px;max-width:100%}textarea,input{width:100%;resize:vertical;line-height:1.55}textarea{min-height:85px}select{min-width:128px}details{margin-top:12px}summary{cursor:pointer;color:#126362;font-weight:bold}hr{border:0;border-top:1px solid #e5edf3;margin:18px 0}.compact{margin-bottom:10px}.tools{margin:12px 0}.essay{font:18px/1.8 Georgia,serif;white-space:pre-wrap;overflow-wrap:anywhere;margin:14px 0;padding:15px;background:#f5f8fb;border-radius:10px}.essay mark{color:#006754;background:#c7f6e7}.essay del{color:#9b3428;background:#fce0db}.line{padding:10px 0;border-bottom:1px solid #e5edf1}.btnlink{padding:3px 6px;border:0;background:none;color:var(--teal);min-height:30px}.sticky{position:sticky;bottom:8px;background:#fff;padding:12px;border:1px solid #cfdce6;box-shadow:0 4px 15px #08345214;border-radius:12px}.roomcode{width:164px;max-width:100%}#toast{position:fixed;right:4%;bottom:24px;max-width:min(440px,92%);background:#092e43;color:white;border-radius:12px;padding:15px 20px;z-index:10;box-shadow:0 4px 16px #0002}.pad{padding-top:14px}.empty{padding:40px 0;text-align:center;color:#667e90}.wrap{overflow-wrap:anywhere;word-break:break-word}a{color:#076d68}.card .grid{gap:12px}.card .card{padding:14px}.hero .tag{color:#02394d}button:focus-visible,input:focus,textarea:focus,select:focus{outline:3px solid #49b9af}\n@media(max-width:940px){.grid.four{grid-template-columns:repeat(2,minmax(0,1fr))}.grid.three{grid-template-columns:1fr}.head{gap:8px}.staff{display:none}nav{width:100%;overflow-x:auto;flex-wrap:nowrap}nav button{white-space:nowrap;padding:6px 9px}.brand{font-size:16px}.grid{grid-template-columns:1fr;gap:0}main{padding:18px 0}.card,.hero{padding:16px;margin-bottom:12px}.big{font-size:27px}h1{font-size:24px}.brow{grid-template-columns:85px 1fr 82px;font-size:14px}.row{gap:7px}.grid.four{column-gap:9px}.sticky{position:static}}@media print{header,button,footer,.sticky,#toast{display:none}.scroll{overflow:visible;max-height:none}.card{break-inside:avoid}body{background:white}}\n.launch{background:#e4f4f1;border:1px solid #cbe7df;padding:24px 28px;border-radius:18px;display:grid;grid-template-columns:2fr 1fr;gap:18px}.lead h2{font-size:26px}.links{display:grid;gap:6px;padding-left:22px;border-left:1px solid #b1d7ce}a{color:#006353}.confirm input{width:auto}#app .links a{color:#084f50}.head{gap:12px}.head nav{display:flex;max-width:100%;overflow:auto;white-space:nowrap}.hero .tag{color:#0a524e}.wrap{overflow-wrap:anywhere}.essay{overflow-wrap:anywhere}@media(max-width:950px){.launch{display:block;padding:17px}.links{border:0;margin-top:12px;padding:0}.lead h2{font-size:21px}.row select{max-width:100%}.row>*{min-width:0}.head nav{width:100%}.sticky{position:static}}\n[hidden]{display:none!important}\n:host{display:block;isolation:isolate;color-scheme:light;font-size:15px}\n.desk{color:#172e34;background:#f4f7f6;font:15px/1.6 \"Microsoft YaHei UI\",\"PingFang SC\",Arial,sans-serif;--navy:#122f34;--teal:#006856;--muted:#526a6c;--edge:#dce7e4}\nh1,h2,h3,p{overflow-wrap:anywhere}\na{text-decoration:none;color:var(--teal)}\nbutton,a,select{touch-action:manipulation}\nbutton{cursor:pointer}\nbutton:disabled{opacity:.52;cursor:default}\nbutton:focus-visible,select:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #efa149;outline-offset:2px}\nbutton:hover:not(:disabled),a:hover{filter:brightness(.94)}\nbutton svg,.quick svg{vertical-align:middle;flex:none}\n.mast{background:white;border-bottom:1px solid var(--edge)}\n.band,.stage{width:min(1190px,93%);margin:auto}\n.band,.logo,.user,#topnav,#topnav button,.flow .phase,.quick a,.textBtn,.action,#who,#who label,.voice-btn,.foot,#subnav,.vscore{display:flex;align-items:center}\n.band{min-height:78px;justify-content:space-between;gap:16px}\n.logo,#topnav button,.user button,.foot button,.textBtn,.sync,#subnav button{background:none;border:0;box-shadow:none;padding:0;border-radius:0;color:inherit}\n.logo{text-align:left;gap:11px;font-size:20px;font-weight:800;line-height:1.32;white-space:nowrap}\n.logo small{display:block;font-size:11px;letter-spacing:1px;font-weight:500;color:var(--muted)}\n#topnav{align-self:stretch;gap:6px}\n#topnav button{padding:0 16px;gap:7px;color:#486064;height:100%;font-weight:600;border-bottom:3px solid transparent;border-top:3px solid transparent}\n#topnav button:hover,#topnav button.sel{color:var(--teal);border-bottom-color:var(--teal);background:#f6fbf9}\n.user{gap:10px;white-space:nowrap;font-size:14px}\n.user button{color:var(--muted);font-size:13px;border-left:1px solid var(--edge);padding-left:11px}\n.user img{border-radius:50%;object-fit:cover}\n#context{padding:20px 0;gap:10px}#who{gap:22px}\n#who label{color:var(--muted);font-size:14px;gap:9px;margin:0;white-space:nowrap}\n#who select{max-width:320px;font-size:15px;color:#17383c;font-weight:650;min-height:42px;padding:7px 32px 7px 12px}\nselect{background-color:#fff}\n#subnav{gap:18px;padding:4px 0 15px}\n#context[hidden]+#subnav{padding-top:20px}\n#subnav button{color:var(--muted);border-bottom:2px solid transparent;padding-bottom:6px}\n#subnav .current{border-color:var(--teal);color:var(--teal)}\n#app{width:100%;padding:0;margin:0}\n#app .title .kicker{display:none}\n#app .title{margin:0 0 16px}\n#app .title h1,#app>div>h1{font-size:23px;letter-spacing:0}\n#app h2{font-size:18px;line-height:1.45}#app h3{font-size:16px}\n#app .card,.quick,.flow{box-shadow:0 4px 12px #15373203;border-radius:18px;border:1px solid var(--edge);background:white}\n#app .card{padding:22px}\n#app .grid{gap:18px}\n#app .big{font-size:30px}\n#app .tag{background:#e2f1ea;color:#175e4d}\n#app .notice{background:#eef6f3;color:#2f5551}\n#app .notice.attention{background:#fff3d9;color:#744b10}\n#app .hero{background:#154c47;color:white;border-radius:16px}\n#app .hero p{color:#e1f1ee}\n#app input,#app select,#app textarea{border-color:#c6d7d3;border-radius:9px}\n#app textarea{line-height:1.65}\n#app .bar{background:#ecf1f0;border-radius:5px}\n#app .bar b{background:#21927b}\n#app .warm .bar b{background:#df853d}\n#app .brow{margin:17px 0}\n#app .pri,.action{background:#046653;border-color:#046653;color:white}\n#app .action{background:#ffda91;color:#173932;border:0;gap:8px}\n#app .glass{background:#ffffff0c;color:white;border:1px solid #ffffff80}\n#app .action,#app .glass{font-size:15px;padding:10px 19px;font-weight:700}\n#app .land{position:relative;isolation:isolate;border-radius:20px;overflow:hidden;background:linear-gradient(106deg,#103f3d 6%,#12695c 55%,#86bdb3);color:white;min-height:223px;display:flex;align-items:center}\n.art{position:absolute;z-index:-1;inset:0 0 0 auto;width:66%;height:100%;pointer-events:none;mask-image:linear-gradient(90deg,transparent,#000 34%)}\n.art svg{position:absolute;right:0;bottom:0;width:100%}\n.landtxt{padding:30px 38px;max-width:61%}\n.landtxt .route{color:#abe8d2;font-size:13px;font-weight:600;letter-spacing:2px}\n#app .land h1{font-size:clamp(27px,2.35vw,34px);line-height:1.3;letter-spacing:.015em;margin:7px 0}\n.landtxt p{font-size:15px;margin:0 0 20px;color:#e5f5ef}\n.flow,.quick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:17px 0;overflow:hidden}\n.flow .phase,.quick a{padding:21px 24px;border:none;gap:14px;justify-content:flex-start;text-align:left;color:#163639;background:white;border-radius:0}\n.flow .phase:hover,.quick a:hover{background:#edf7f3}\n.flow .phase:not(:last-child),.quick a:not(:last-child){border-right:1px solid var(--edge)}\n.phase i{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:#dcf3e9;color:#09715c;flex:none}\n.phase i svg{width:24px;height:24px}\n.phase:nth-child(2) i{background:#e3eef9;color:#235a8f}.phase:nth-child(3) i{background:#fff0db;color:#b36b19}.phase:nth-child(4) i{background:#e8ebfb;color:#5056a1}\n.phase span{flex:1}.phase>svg{color:#759590}\n.phase strong{display:block;font-size:17px}.phase small,.today small{font-size:13px;font-weight:400;color:#577075}\n.quick{grid-template-columns:repeat(6,minmax(0,1fr));margin-top:10px}\n.quick a{justify-content:center;gap:8px;padding:17px 10px;font-size:14px;font-weight:600}\n.quick svg{color:var(--teal)}\n#app .today h2,.today p{margin:0}\n.today h3{margin:13px 0 2px;font-weight:500}\n.today small{display:block;margin-top:4px}\n.today ul{list-style:none;padding:0;margin:10px 0 0;max-height:255px;overflow:auto}\n.today li,.resultRow{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 0;border-top:1px solid #e5ece9}\n.today li b{font:700 22px/1.2 Arial;color:var(--teal)}\n.resultRow span{color:var(--muted);font-size:14px}\n.taskLine{padding:12px 0;border-top:1px solid var(--edge)}\n.taskLine h3{margin:4px 0 8px}\n.tip,.aiReply:not(:empty){margin:14px 0!important;padding:12px 14px;border-radius:10px;background:#f1f7f3;color:#2c5145;font-size:14px;overflow-wrap:anywhere}\n.textBtn,.sync,#app .textBtn{font-size:14px;font-weight:600;color:var(--teal);gap:5px;padding:4px 0}\n.sync{border:1px solid #c9ddd6;border-radius:10px;padding:8px 14px;background:white}\n#app .brow span{font-size:14px}\n.foot{justify-content:center;gap:24px;font-size:13px;color:var(--muted);padding:22px 0 34px}\n.foot a,.foot button{color:var(--muted);font-size:inherit;font-weight:400}\n#app .sticky{z-index:12;border-radius:12px;bottom:6px;box-shadow:0 1px 20px #18353612}\n#app details>summary{cursor:pointer;font-weight:650}\n#app details[open]>summary{margin-bottom:15px}\n#app .frameSummary{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n#app .frameSummary>strong{flex:1}\n#app .roomcode{width:min(225px,88%);aspect-ratio:1}\n#displayQr{border:none;border-radius:20px;color:#102f34;width:min(76vh,94vw);padding:16px;text-align:center}\n#displayQr::backdrop{background:#122c36c4}#displayQr img{width:100%;display:block}\n#toast{z-index:1010}\n@media(max-width:1000px){#topnav button{padding:0 9px}#topnav button svg{display:none}.phase>svg{display:none}.flow .phase{padding:14px 10px;gap:9px}.quick{grid-template-columns:repeat(3,1fr)}.quick a:nth-child(-n+3){border-bottom:1px solid var(--edge)}}\n@media(max-width:760px){.band{flex-wrap:wrap;gap:8px;padding:12px 0 0}.logo{font-size:17px;gap:7px}.logo svg{width:36px}.logo small{font-size:10px}.user{font-size:13px;gap:7px}.user img{width:30px;height:30px}#topnav{width:100%;order:3;gap:0;justify-content:space-between}#topnav button{padding:9px 3px;white-space:nowrap;font-size:14px;letter-spacing:0}\n#context{padding:12px 0}#who{gap:6px;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)}#who label{display:block;font-size:12px;font-weight:400}#who select{display:block;width:100%;font-size:13px;padding:6px;min-height:38px;max-width:none}#contextExtra{display:none}#context{position:relative}#contextExtra:has(.sync){display:block;position:absolute;right:0;top:5px}#contextExtra .sync{font-size:12px;padding:0;border:0;background:none}\n#app .land{min-height:208px}.landtxt{padding:20px 17px 48px;max-width:95%}#app .land h1{font-size:24px}.landtxt p{font-size:13px;margin-bottom:15px}.art{width:71%;height:50%;mask-image:linear-gradient(90deg,transparent,#000 30%)}#app .action,#app .glass{padding:8px 12px;font-size:14px}\n.flow{grid-template-columns:1fr 1fr;margin:12px 0}.phase strong{font-size:15px}.phase i{width:34px;height:34px;border-radius:10px}.phase i svg{width:19px;height:19px}.phase small{font-size:12px}.flow .phase:nth-child(-n+2){border-bottom:1px solid var(--edge)}#app .card{padding:16px;margin-bottom:12px}#app .grid{grid-template-columns:minmax(0,1fr);gap:0}.quick a{flex-direction:column;text-align:center;padding:13px 4px;gap:5px;font-size:13px}#app .brow{grid-template-columns:83px 1fr 76px;gap:5px}#app .brow span{font-size:12px}#app .sticky button{padding:7px 9px;font-size:13px}#app .sticky small{font-size:12px}#app .title h1{font-size:21px}#app .scroll{max-width:100%}#app .between{flex-wrap:wrap}#app .title .row{width:100%}\n}\n@media(max-width:390px){.user img{display:none}#app .land h1{font-size:22px}#topnav button{font-size:13px}.user{font-size:12px}}\n#app[hidden]+.foot{display:none}\n#toast{pointer-events:none}\n#app .card .card{box-shadow:none}\n.card.wait{color:var(--muted)}\n@media(max-width:760px){\n .art{top:auto;right:0;bottom:0;height:94px;width:min(86%,345px);mask-image:linear-gradient(90deg,transparent,#000 48%)}\n .art svg{bottom:-23px}\n .landtxt{padding:20px 17px 76px;max-width:100%}\n #app .land{background:linear-gradient(140deg,#103f3d 13%,#12695c 64%,#83b7ac)}\n #who select{margin-top:5px}\n #app .sticky{position:static}\n #app .brow{grid-template-columns:78px minmax(0,1fr) 76px}\n .vscore span{font-size:12px;padding:5px 6px}\n}\n\n.voice{margin-top:14px;overflow-wrap:anywhere}.voice h2{margin:0;font-size:18px}.voice small{display:block;color:#537074;font-size:13px;line-height:1.65}.voice .between{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.voice textarea{margin:12px 0;display:block;width:100%;font-size:18px}.voice-btn,.vscore{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}.voice button{padding:9px 14px;width:auto;margin:0;border:1px solid #bddbd1;border-radius:12px;background:#edf9f4;color:#00604f;font-weight:600}.voice button.recording{color:white;background:#a63b25}.vscore span{background:#f0f5f8;padding:7px 10px;border-radius:8px;font-size:14px}.vscore b{font-size:20px;color:#134d48}.vmsg{font-size:14px;margin:10px 0;color:#235983}.vresult audio{max-width:100%}.ref,.q{font:500 20px/1.45 Georgia,serif}.voice .ref{color:#153b40}.oral small{display:block}#readStation:not(:empty){padding:5px 17px 18px;margin:12px auto;background:white;border-radius:15px;width:min(96%,660px);box-sizing:border-box}#readStation .voice{box-shadow:none;padding:8px}\n\n.voice .vown audio,.voice .vmodel audio{display:block;width:min(100%,370px);height:40px;margin:5px 0 12px}.voice .vresult:not(:empty){padding:12px 14px;background:#eff7f4;border-radius:12px;color:#194f47;margin:8px 0 12px}.voice .vresult p{margin:6px 0}.voice button[data-a=assess]:not(.recording){background:#11614d;color:white}@media(max-width:550px){.voice .voice-btn{gap:5px}.voice .voice-btn button{padding:10px 8px;font-size:14px;flex:1 0 auto}}.desk .coach{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;background:linear-gradient(105deg,#e5f4ed,#f7fcfa);padding:21px 25px;border-radius:18px;margin:16px 0;border:1px solid #cfe4d9}\n.desk .coachcopy{flex:1 1 330px;min-width:0}\n.desk .coach h3,.desk .coach p,.desk .nxEntry h3{margin:5px 0}\n.desk .coach.slim{padding:16px}\n.desk #nxLibrary{overflow-wrap:anywhere}\n.desk .nxProfile{margin-top:21px;align-items:center}\n.desk .nxPaired{border-top:1px solid #dce7e4;margin-top:20px;padding-top:14px}\n.desk .nxPaired h3{margin:0}\n.desk .nxPaired p{margin:5px 0 14px}\n.desk .nxSlopeList{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(212px,100%),1fr));gap:12px}\n.desk .nxSlope{background:#f6f9f8;padding:14px 16px;border-radius:12px;border:1px solid #dfebe6;min-width:0;font-variant-numeric:tabular-nums}\n.desk .nxSlope>div{display:flex;align-items:center;justify-content:space-between;gap:6px}\n.desk .nxSlopePlot{margin:6px auto;max-width:290px;color:#51686a;font-size:13px}\n.desk .nxSlopePlot span:last-child{text-align:right}\n.desk .nxSlopePlot b{display:block;font-size:19px;color:#1b353a}\n.desk .nxSlopePlot svg{width:100px;max-width:48%;height:auto;color:var(--mark)}\n.desk .nxSlope>strong{display:block;text-align:center;font-size:14px;color:var(--mark)}\n.desk .nxSlope .nxFew{display:block;text-align:center;margin-top:4px;font-size:12px;color:#75582f}\n.desk .nxDot{font-size:13px;color:#086450}\n.desk .nxAxis{display:grid;grid-template-columns:6em minmax(50px,1fr) 98px;align-items:center;gap:12px;margin:17px 0;font-size:14px}\n.desk .nxAxis span{text-align:right;font-size:13px;font-variant-numeric:tabular-nums;color:#405967}\n.desk .nxTrack{position:relative;height:11px;background:#ebf1ee;border-radius:18px}\n.desk .nxTrack div{height:100%;border-radius:18px;background:#12856f}\n.desk .nxTrack i{height:19px;position:absolute;top:-4px;width:3px;border-radius:2px;background:#b65a13;box-shadow:0 0 0 1px white}\n.desk .nxFocus{padding:24px;background:#f5f6ea;border-radius:16px}\n.desk .nxForm{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-top:15px}\n.desk .nxForm input,.desk .nxForm select{display:block;width:100%}\n.desk .nxForm label{min-width:0}\n.desk #nxSearch{max-width:160px}\n.desk #nxPerson{max-width:100%}\n.desk #nxOutcome .nxEntry{margin:0}\n.desk #nxOutcome{margin-bottom:18px}\n.desk .nxDrill{margin-bottom:18px}\n.desk #subnav{flex-wrap:wrap}\n.desk #nxVoice,.desk #nxLibrary,.desk #nxWhy{margin-top:10px}\n.desk #nxOutcome small{overflow-wrap:anywhere}\n.desk .stat:first-child{background:#0c554b!important;color:#fff!important}\n.desk .stat:first-child .big,.desk .stat:first-child small{color:#fff!important}\n.desk .nxExamples{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}\n@media(max-width:640px){.desk #nxOutcome .grid.four{grid-template-columns:1fr 1fr!important;gap:9px}.desk #nxOutcome .stat{padding:14px}.desk #nxOutcome .stat .big{font-size:23px}}\n@media(max-width:640px){.desk .coach{padding:15px}.desk .nxAxis{grid-template-columns:5em minmax(35px,1fr) 84px;gap:5px;font-size:13px}.desk .nxAxis span{font-size:12px}.desk .nxFocus{padding:15px}.desk #nxSearch{max-width:130px}.desk #subnav button{padding:9px 8px;font-size:13px}}\n#app .flow .phase{border-radius:0}\n#app .flow{border-radius:17px;overflow:hidden}\n#app .land .art svg{max-width:598px}\n.desk .tryDialog button{border:1px solid #c3d9d0;border-radius:11px}\n.desk .tryDialog .tryAnswer{display:block}\n#app .land{min-height:257px;background:linear-gradient(120deg,#d8ece1,#e5f3ea);border:1px solid #d1e4db;color:#0b393c;border-radius:23px}\n#app .land h1{color:#103a3c;font-family:\"Songti SC\",SimSun,serif;font-size:clamp(28px,2.65vw,39px);font-weight:800;line-height:1.38;letter-spacing:.02em;margin:10px 0 8px}\n#app .landtxt p{color:#355f5b}#app .land .route,.tryDialog .route,.title .route{color:#006b5d;font-weight:700;font-size:13px}\n#app .landtxt{padding:34px 40px;max-width:60%}#app .art{width:55%;height:100%;bottom:0;top:auto;mask-image:linear-gradient(90deg,transparent,#000 22%)}#app .art svg{width:100%;bottom:0}\n#app .land .action,#app .tryIt,.tryDialog .action{background:#006c60;color:white;border:1px solid #006c60}#app .land .glass{background:#fff;color:#095952;border:1px solid #bfdacf}\n#app .land button:hover,#app .tryIt:hover,.tryDialog .action:hover{background:#00524b;color:white}\n#app .phase{border-radius:17px;background:white;box-shadow:none}#app .phase:hover{border-color:#75b6a0;background:#f9fefb}\n.startRail{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;border:1px solid #d2e4db;border-radius:16px;background:#fff;margin:18px 0;padding:17px 22px}.startRail b{font-size:17px}.startRail small{display:block;margin-top:4px}.startRail.mini{border:0;border-radius:0;padding:0;background:none}.startRail.mini small{display:none}\n.tryDialog{background:#fff;color:#113b39;border:0;padding:28px;border-radius:22px;width:min(540px,92vw);max-height:86dvh;margin:auto;line-height:1.7;box-shadow:0 24px 100px #082a2747}\n.tryDialog::backdrop{background:#0a27289c;backdrop-filter:blur(3px)}.tryDialog #tryTitle{font-size:23px;line-height:1.4;margin:20px 0;outline:0}\n.tryDialog p{margin:12px 0 18px}.tryDialog button{padding:11px 17px;cursor:pointer}.tryDialog .tryAnswer{width:100%;justify-content:flex-start;margin:6px 0;font-size:17px;line-height:1.55;white-space:normal;text-align:left}.tryDialog .tryAnswer:hover{background:#e7f5ec}\n.tryQ,.tourList{padding:20px;background:#edf6f1;border-radius:14px}.tryDialog [lang=en]:not(button){font:600 22px/1.55 Georgia,serif}.tryDialog strong{color:#007467}.tourList{padding-left:37px}.tourList li::marker{color:#007463;font-weight:bold}.tourList p{margin:3px 0 12px;font-size:14px}\n#app .proofCard,#app .noProof{margin:18px auto}#app .moments{display:grid;gap:10px;grid-template-columns:repeat(5,minmax(0,1fr));margin:18px 0}.moment{background:#edf6f1;padding:16px;border-radius:12px}.moment strong,.moment small{display:block}.moment strong{margin:5px 0;color:#075b50}.moment small{font-variant-numeric:tabular-nums}\n@media(max-width:820px){#app .moments{grid-template-columns:repeat(2,1fr)}#app .landtxt{max-width:70%;padding:26px}#app .art{width:61%}#app .land{min-height:234px}.tryDialog{padding:20px}}\n@media(max-width:600px){#app .land{min-height:240px;border-radius:17px}#app .landtxt{padding:20px 17px 100px;max-width:100%}#app .land h1{font-size:24px}#app .art{width:min(82%,360px)}.startRail{padding:14px}.startRail .row{gap:6px;display:flex;flex-wrap:wrap}#app .startRail button{padding:9px 10px;font-size:13px}.moment{padding:12px}}\n@media(max-width:380px){#app .startRail button{padding:8px 6px;font-size:12px}.tryDialog{padding:16px}.tryDialog #tryTitle{font-size:20px}}#app .land{background:linear-gradient(110deg,#fbf9ef,#e8f5ef 50%);border-color:#d4e3d9;min-height:clamp(228px,21vw,278px)}\n#app .land .art{width:55%;mask-image:linear-gradient(90deg,transparent,#000 17%);overflow:hidden}\n#app .art .yqPainting{width:100%;height:100%;object-fit:cover;display:block;object-position:55% 48%}\n#app .landtxt{max-width:48%;padding:28px 12px 28px 38px}\n#app .land h1{text-wrap:balance;font-size:clamp(26px,2.55vw,36px)}\n#app .land .route{display:flex;align-items:center;gap:12px}\n#app .land .route:before{content:\"\";height:2px;width:25px;background:#e38548}\n@media(min-width:701px) and (max-width:980px){#app .land .art{width:51%}#app .landtxt{padding:22px 10px 22px 24px;max-width:51%}#app .landtxt p{font-size:14px}#app .land .action,#app .land .glass{font-size:14px;padding:8px 12px}}\n@media(max-width:700px){#app .land{display:flex;flex-direction:column-reverse;align-items:stretch;min-height:0}#app .landtxt{padding:18px 17px 9px;max-width:100%}#app .land .art{position:relative;inset:auto;height:auto;width:100%;mask-image:linear-gradient(transparent,#000 14%)}#app .art .yqPainting{height:auto;max-height:185px;object-position:center 46%}#app .land h1{font-size:23px;margin:5px 0}#app .landtxt p{margin-bottom:12px}}\n.yqLaunch{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:12px 0}\n.yqLaunch button,.yqHub button,.yqHub select{font:inherit;font-weight:600;line-height:1.45;padding:10px 16px;background:white;color:#10584e;border:1px solid #bbd8d1;border-radius:11px;cursor:pointer;max-width:100%;min-height:42px}\n.yqLaunch button:first-child,.yqHub button.on,.yqHub button:hover{color:white;background:#00685d;border-color:#00685d}\n.yqHub{margin:auto;width:min(1080px,96vw);max-width:96vw;max-height:93vh;max-height:93dvh;overflow:auto;border:none;border-radius:20px;padding:0;box-shadow:0 18px 80px #0b314948;color:#12384a;background:#f3f7f5;font:16px/1.65 \"Microsoft YaHei UI\",sans-serif;text-align:left;overscroll-behavior:contain}\n.yqHub::backdrop{background:#112f40ad}\n.yqHub *{box-sizing:border-box}\n.yqHub .hubNav{display:flex;align-items:center;flex-wrap:wrap;gap:8px;background:white;border-bottom:1px solid #dce8e2;padding:15px 22px;position:sticky;top:0;z-index:3}\n.yqHub .hubNav button:last-child{margin-left:auto}\n.yqHub .hubView{padding:22px 26px 28px}\n.yqHub .hubPair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}\n.yqHub .hubBlock{padding:20px 22px;border-radius:16px;background:white;border:1px solid #d9e7e4;margin:8px 0}\n.yqHub .hubMetric{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;background:#10384a;color:white;border-radius:16px;padding:18px 22px;margin:12px 0 18px}\n.yqHub .hubMetric b{display:block;font:600 32px/1.35 Georgia;color:#f8d386}\n.yqHub h2,.yqHub h3{margin:8px 0 14px;color:#103b43;line-height:1.32;font-weight:700;letter-spacing:0}\n.yqHub h2{font-size:26px}.yqHub h3{font-size:21px}\n.yqHub p{font:inherit;line-height:1.7;margin:10px 0;color:inherit}\n.yqHub b{color:inherit}.yqHub small,.hubText{color:#476568;line-height:1.6;font-size:14px}\n.yqHub .hubRow{display:flex;align-items:center;flex-wrap:wrap;gap:9px;margin:8px 0 14px}.yqHub .hubRow>*{min-width:0}\n.yqHub .hubRow span{margin-left:auto;font-variant-numeric:tabular-nums}\n.yqHub .hubRail{display:flex;border-radius:5px;height:9px;background:#edf3f1;margin:-7px 0 16px;overflow:hidden}\n.yqHub .hubRail i{display:block;background:#14796a;border-radius:5px}\n.yqHub .hubPair>div:nth-child(2) i{background:#cb7734}\n.yqHub .hubCue{border-left:4px solid #cb7734;background:#fff5e3;color:#754319;padding:12px 16px;margin:12px 0 14px;border-radius:0 10px 10px 0}\n.yqHub .hubPrompt{font:600 clamp(23px,3.2vw,38px)/1.5 Georgia;letter-spacing:.01em;margin:14px 0 22px;color:#123446}\n.yqHub .hubAns{font:600 22px/1.35 Georgia;width:100%;text-align:left;margin:6px 0}\n.yqHub .hubAns.right{background:#d8f3e7;color:#035e50}.yqHub .hubAns.wrong{background:#fff1e5;color:#8a4108}.yqHub button:disabled{opacity:1;cursor:default}\n.yqHub table{width:100%;text-align:left;border-collapse:collapse;font-size:15px}.yqHub td,.yqHub th{padding:8px 3px;border-bottom:1px solid #e6efea;white-space:normal}\n@media(max-width:700px){.yqHub .hubNav{padding:10px;gap:5px;position:static}.yqHub .hubPair{display:block}.yqHub .hubView,.yqHub .hubBlock{padding:14px}.yqHub .hubMetric{grid-template-columns:repeat(2,1fr);font-size:14px;padding:14px}.yqHub .hubMetric b{font-size:24px}.yqHub button,.yqHub select{font-size:14px;padding:8px 10px}.yqHub h2{font-size:21px}.yqHub .hubAns{font-size:18px}.yqHub table{font-size:13px}}\n.desk.inRail{background:#f5f6f1}.desk.inRail .stage,.desk.inRail .band{width:min(1480px,94%)}.desk.inRail .stage{padding:10px 0 18px}.desk.inRail #context,.desk.inRail #app,.desk.inRail #subnav,#railRoot[hidden]{display:none!important}.desk.inRail .foot{margin-top:10px}.desk.inRail #railRoot{min-width:0}@media(max-height:850px) and (min-width:981px){.desk.inRail .band{min-height:62px}.desk.inRail .stage{padding-top:4px}}@media(max-width:540px){.desk #topnav button{font-size:12px;padding:9px 2px}.desk #topnav button svg{display:none}} </style><div class=\"desk\">\n<div class=\"mast\"><div class=\"band\">\n<button data-go=\"14\" class=\"logo\" aria-label=\"教师首页\"><svg class=\"rail99\" width=\"44\" height=\"44\" viewBox=\"0 0 48 48\" aria-hidden=\"true\" fill=\"none\"><rect width=\"48\" height=\"48\" rx=\"13\" fill=\"#07384A\"/><path d=\"M4 25C8 24 9 11 13 11Q16 11 18 17Q21 7 25 7C29 7 31 15 33 16Q39 13 44 13V26H4Z\" fill=\"#168C82\"/><circle cx=\"36\" cy=\"9\" r=\"4.2\" fill=\"#FFD190\"/><path d=\"M43 15C29 15 24 16 18 21L7 30Q4 34 11 34L43 27Z\" fill=\"#F7FFFC\"/><path d=\"M21 21Q25 18 33 18L26 23L15 26Z\" fill=\"#0C4056\"/><path d=\"M33 22L43 21M36 18H43\" stroke=\"#0C4056\" stroke-width=\"1.8\"/><path d=\"M14 29L43 24\" stroke=\"#098577\" stroke-width=\"1.5\"/><path d=\"M8 38C20 38 26 32 42 32\" stroke=\"#FBC274\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M19 41C28 38 34 36 39 37\" stroke=\"#74DCC8\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg><span>英启未来<small>柳铁 · RAIL ENGLISH</small></span></button>\n<div id=\"topnav\" aria-label=\"教师工作台\"></div><div class=\"user\"><img id=\"face\" width=\"35\" height=\"35\" alt=\"\" hidden><b id=\"displayName\"></b><button id=\"logout\">退出</button></div>\n</div></div>\n<div class=\"stage\">\n<div class=\"between\" id=\"context\"><div id=\"who\"></div><div id=\"contextExtra\"></div></div>\n<div id=\"subnav\"></div><main id=\"app\" aria-live=\"polite\"></main>\n</div>\n<div id=\"toast\" hidden role=\"status\"></div></div>\n";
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
let db,tab=0,one='',two='',l=null,filterL='all',filterC='all',staff='all',plan,review='flags',selected,room,filterWeak=-1,poll,noticeTimer,syncTimer,dirty=false
const backend='https://cloudbase-d3gxxe4l88c3d5907-1431364187.ap-shanghai.app.tcloudbase.com/learningArchiveApi'
function staffToken(){
 try{const k='july-speaking-lab.teacher-session.v1',v=JSON.parse(localStorage.getItem(k)||sessionStorage.getItem(k)||'null');return v?.teacherToken||sessionStorage.getItem('july-speaking-lab.teacher-token')||''}catch{return ''}
}
const download=(v,file)=>{const link=document.createElement('a');link.href=URL.createObjectURL(v);link.download=file;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)}
const quoteCsv=x=>'"'+String(x??'').replace(/^[=+@\-\t\r]/,"'$&").replaceAll('"','""')+'"'
function writeCsv(rows,file){download(new Blob(['\ufeff',rows.map(row=>row.map(quoteCsv).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),file)}
async function call(op,values={},filename=''){
 const readOnly=['home','rooms','coachRead','teamList','teamShow','railPreview','railRecord','coachHistory','impact86','trace86'].includes(op)
 try{return await oneCall73(op,values,filename)}
 catch(err){
  if(!readOnly||!err.message.includes('网络暂时中断')||navigator.onLine===false)throw err
  await new Promise(resolve=>setTimeout(resolve,600+Math.random()*350))
  return oneCall73(op,values,filename)
 }
}

async function oneCall73(op,values={},filename=''){
 if(op==='qr'){
   const url=new URL('/july-speaking-lab/yingqi/join.html?'+(window.isTrial99?'session=test&':'')+'r='+values.room,location.href).href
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
 const aborter=new AbortController(),timeout=setTimeout(()=>aborter.abort(),['home','rooms','coachRead','teamList','teamShow'].includes(op)?16500:55000)
 try{
 const r=await fetch(backend,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,action:'englishStudio',op,token,projectId:'lzrtc-public-english-2026'}),signal:aborter.signal})
 const data=await r.json()
 if(!r.ok||!data.ok||data.payload===undefined)throw Error(data.error||'数据暂未返回，请稍后重试。')
 return data.payload
 }catch(e){if(e instanceof TypeError||e.name==='AbortError')throw Error('网络暂时中断，当前填写内容仍在本页，请稍后再试。');throw e}
 finally{clearTimeout(timeout)}
}
// Local analysis only. The server's filtered db is the exclusive source.
;(()=>{
 const skins="#compare91{--ink:#0d2745;--sub:#516981;--jade:#0a7168;--a:#48dfbf;--b:#ffcc75;--line:#d9e4eb;width:min(1000px,96vw);max-width:none;height:93dvh;max-height:96dvh;overflow:auto;overscroll-behavior:contain;background:#eef4f8;margin:auto;padding:0;border:0;border-radius:20px;color:var(--ink);font:14px/1.55 \"Microsoft YaHei\",system-ui,sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 26px 100px #03142855}\n#compare91::backdrop{background:rgba(2,19,39,.68);backdrop-filter:blur(5px)}\n#compare91 *{box-sizing:border-box;min-width:0}\n#compare91 :is(h2,h3,h4,p){margin:0;color:inherit;line-height:1.45;letter-spacing:normal}\n#compare91 button,#compare91 select{font:inherit;color:inherit;border:1px solid var(--line);background:white;cursor:pointer;border-radius:10px;min-height:40px;padding:8px 13px;font-weight:600;text-align:center;box-shadow:none;width:auto}\n#compare91 button:hover{filter:brightness(.95)}\n#compare91 :focus-visible{outline:3px solid #f29c28;outline-offset:2px}\n#compare91 small,#compare91 .fine{font-size:12px;color:var(--sub);line-height:1.65}\n#compare91 .fine{margin-top:6px}\n#compare91 :is(.head91,.title91,.filt91,.legend91,.taskopt,.end91,.changes,.tip91){display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:9px}\n#compare91 .head91{background:#0b2643;color:white;position:sticky;top:0;z-index:2;padding:12px 26px}\n#compare91 .head91 h2{font-size:23px}\n#compare91 .head91 small{font-size:10px;letter-spacing:.15em;color:#89e2d6}\n#compare91 .head91 button{background:#ffffff12;color:#fff;border-color:#ffffff52;margin-left:7px}\n#compare91 .pad91{padding:20px;display:grid;gap:14px}\n#compare91 .filt91 label{flex:1;display:flex;align-items:center;gap:10px}\n#compare91 .filt91 label span{font-weight:bold;flex:none}\n#compare91 select{flex:1;text-align:left;text-overflow:ellipsis;max-width:100%}\n#compare91 section{background:#fff;border:1px solid var(--line);padding:20px;border-radius:16px;margin:0;overflow:hidden}\n#compare91 .title91{margin-bottom:12px}\n#compare91 .title91 h3{font-size:17px}\n#compare91 .title91 h3 span{color:var(--jade);margin-right:12px;font-family:Consolas,monospace}\n#compare91 .term91{background:radial-gradient(circle at 85% 0,#16596400,#102c48 75%),linear-gradient(126deg,#0f2642,#135264);color:#fff;border:0}\n#compare91 .term91 small,#compare91 .term91 .title91 h3 span{color:#cae3ef}\n#compare91 .tag91{display:inline-grid;place-items:center;width:23px;height:23px;font-size:13px;font-weight:800;color:#09233e;border-radius:7px;background:var(--a)}\n#compare91 .tag91.B{background:var(--b)}\n#compare91 .legend91{justify-content:start;column-gap:25px}\n#compare91 .legend91 b{color:var(--a);font-size:22px}\n#compare91 .legend91 span:last-child b{color:var(--b)}\n#compare91 .graph91{display:flex;align-items:end;gap:4px;overflow:auto;scrollbar-width:thin;padding:6px 0;background:repeating-linear-gradient(0deg,transparent 0 24px,#ffffff12 24px 25px)}\n#compare91 .graph91 button{flex:1;min-width:32px;display:grid;justify-items:center;gap:4px;background:none;padding:6px 0 2px;color:#cfdfed;border:1px solid transparent;border-radius:9px;font-size:12px}\n#compare91 .graph91 button:hover,#compare91 .graph91 button[aria-pressed=true]{background:#ffffff21;color:white;border-color:#ffffff73}\n#compare91 .duo91{height:75px;width:100%;display:flex;align-items:end;justify-content:center;gap:3px}\n#compare91 .duo91 i{width:min(29%,19px);border-radius:4px 4px 0 0;display:block;transform-origin:bottom;background:var(--a)}\n#compare91 .duo91 i.B{background:var(--b)}\n#compare91 .tip91{font-size:14px;margin:3px 0 6px;color:#ffe1ac}\n#compare91 .taskopt label{display:flex;align-items:center;gap:8px;flex:1}\n#compare91 .changes{justify-content:start;gap:5px}\n#compare91 .changes button{font-size:13px;padding:7px 10px}\n#compare91 .changes button[aria-pressed=true],#compare91 .cta91{background:var(--jade);border-color:var(--jade);color:#fff}\n#compare91 .barset{display:grid;grid-template-columns:1fr minmax(156px,20%);gap:20px;margin:16px 0}\n#compare91 .delta{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;background:#f1f7fa;border-radius:12px;padding:10px}\n#compare91 .delta strong{font-size:20px}\n#compare91 .barrow{display:grid;grid-template-columns:minmax(148px,30%) 1fr 65px;gap:8px;align-items:center;padding:7px 0}\n#compare91 .barrow b{text-align:right;font-size:20px}\n#compare91 .rail{display:block;background:#ebf1f4;height:12px;border-radius:12px;overflow:hidden}\n#compare91 .rail i{display:block;height:100%;background:#079683;transform-origin:left;border-radius:12px}\n#compare91 .B .rail i{background:#e39930}\n#compare91 .fields91,#compare91 .two91{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}\n#compare91 .fields91 button{text-align:left}\n#compare91 .fields91 button[aria-pressed=true]{border-color:#168779;background:#edfaf7}\n#compare91 .fields91 button div{display:grid;grid-template-columns:12px 1fr 53px;gap:5px;align-items:center;font-size:12px;margin-top:3px}\n#compare91 .fields91 strong{text-align:right}\n#compare91 .fields91 .rail{height:7px}\n#compare91 .two91{grid-template-columns:repeat(2,1fr)}\n#compare91 .practice91{display:flex;flex-direction:column;align-items:start;gap:8px;background:#f2f9f8;padding:15px;border-radius:13px}\n#compare91 .practice91.B{background:#fff8ee}\n#compare91 .practice91 details{max-width:100%;overflow-wrap:anywhere}\n#compare91 .practice91 summary{cursor:pointer;color:var(--jade);font-weight:600}\n#compare91 .practice91 details p{padding:8px 0;color:var(--sub)}\n#compare91 .practice91 .signal91{font-weight:bold}\n#compare91 .practice91 .cta91{margin-top:auto}\n#compare91 .end91{justify-content:start}\n#compare91 textarea{width:100%;height:135px}\n@keyframes c91reveal{from{transform:scaleY(.08);opacity:.6}}\n@keyframes c91wide{from{transform:scaleX(.08);opacity:.6}}\n@media(prefers-reduced-motion:no-preference){#compare91 .duo91 i{animation:c91reveal .38s ease-out}#compare91 .rail i{animation:c91wide .38s ease-out}}\n@media(max-width:680px){\n#compare91{width:100vw;height:100dvh;max-height:100dvh;border-radius:0}\n#compare91 .pad91{padding:10px;gap:10px;grid-template-columns:100%}\n#compare91 .head91{padding:11px 12px}\n#compare91 .head91 small{display:none}\n#compare91 .filt91 label,#compare91 .taskopt label{flex-basis:100%}\n#compare91 .filt91 small br{display:none}\n#compare91 .filt91 small br+*{margin-left:6px}\n#compare91 section{padding:14px}\n#compare91 .barset,#compare91 .two91{grid-template-columns:1fr;gap:8px}\n#compare91 .barrow{grid-template-columns:1fr 62px;gap:4px}\n#compare91 .barrow .rail{grid-row:2;grid-column:1/-1}\n#compare91 .delta{flex-direction:row;gap:12px}\n#compare91 .fields91{grid-template-columns:1fr 1fr}\n#compare91 .fields91 button{padding:8px;font-size:13px}\n#compare91 .graph91{gap:1px}\n#compare91 .graph91 button{min-width:24px}\n#compare91 .changes button{padding:6px}\n}\n"
 const extra92="#compare91 .switch92{display:flex;align-items:center;background:#12314a;padding:5px 24px 12px;gap:6px}\n#compare91 .switch92 button{border:0;background:#21435e;color:#e0f4ff;padding:7px 17px;min-height:36px}\n#compare91 .switch92 button[aria-pressed=true]{background:#9af0da;color:#0e3440}\n#compare91 .switch92 small{color:#acd4dd;margin-left:auto}\n#compare91 .head91{background:linear-gradient(105deg,#0b223c,#12314a)}\n#compare91 .pick92{gap:5px}#compare91 .pick92 button{flex:1;font-size:14px}\n#compare91 .growthTitle92{display:flex;align-items:center;justify-content:space-between;gap:14px}\n#compare91 .growthTitle92 select{max-width:260px}\n#compare91 button.strict92{font-size:12px;padding:6px 10px;flex:none}\n#compare91 .pulse92{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding:25px 30px}\n#compare91 .pulse92 small{font-size:13px;color:#c3e2e6}\n#compare91 .jump92{font:600 40px/1.3 Arial;color:#9ff3df;margin:6px 0}\n#compare91 .jump92 small{margin-left:6px}\n#compare91 .gmeasure92{display:grid;grid-template-columns:auto 1fr 68px;align-items:center;gap:15px;color:#e5f7ff;margin:11px 0}\n#compare91 .gmeasure92 b{order:2;font-size:17px;text-align:right}\n#compare91 .gmeasure92 div{background:#ffffff1b;height:11px;border-radius:16px;overflow:hidden}\n#compare91 .gmeasure92 i{display:block;background:#8eb8ce;height:100%;transform-origin:left;border-radius:16px}\n#compare91 .gmeasure92+.gmeasure92 i{background:#48dfbf}\n#compare91 .ring92{border-left:1px solid #ffffff29;padding-left:24px}\n#compare91 .ringInner92{display:grid;grid-template-columns:minmax(100px,38%) 1fr;gap:16px;align-items:center;margin-top:12px}\n#compare91 .ringInner92>div:first-child{position:relative;max-width:143px}\n#compare91 .ringInner92 svg{display:block;width:100%;transform:rotate(-90deg)}\n#compare91 .ringInner92>div>div{position:absolute;inset:0;display:grid;place-content:center;text-align:center}\n#compare91 .ringInner92>div>div b{font:700 30px/1.2 Arial}\n#compare91 .ringInner92 button{display:flex;border:1px solid transparent;color:#ebfcff;background:none;justify-content:space-between;align-items:center;gap:6px;width:100%;padding:8px;font-size:13px;margin-top:2px}\n#compare91 .ringInner92 button[aria-pressed=true]{background:#ffffff14;border-color:#ffffff60}\n#compare91 .ringInner92 button b{margin-left:auto;font-size:16px}\n#compare91 .ringInner92 button span{color:#bddee4;text-align:right;width:54px;font-size:12px}\n#compare91 .ringInner92 i{width:9px;height:9px;border-radius:50%}\n#compare91 .matrix92{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;align-items:stretch}\n#compare91 .matrix92 b{display:flex;align-items:center;font-size:13px;color:#365773;padding:5px;justify-content:center;text-align:center}\n#compare91 .matrix92 button{border:2px solid transparent;background:var(--block);font-size:16px;transition:background .2s}\n#compare91 .matrix92 button[aria-pressed=true]{border-color:#146c68}\n#compare91 .matrix92 button:disabled{opacity:.52;cursor:default}\n#compare91 .matrixTip92,#compare91 .cue92{margin:15px 0 10px;padding:13px 15px;background:#e8f5f1;color:#185557;border-radius:10px}\n#compare91 .skills92{display:grid;gap:6px}\n#compare91 .skills92 button{display:grid;grid-template-columns:95px 90px minmax(0,1fr) 130px;gap:14px;align-items:center;text-align:left;padding:13px}\n#compare91 .skills92 span{color:#4e7083;font-size:13px}\n#compare91 .skills92 strong{text-align:right}\n#compare91 .skills92 small{grid-column:3/-1;text-align:right}\n#compare91 .skills92 button[aria-pressed=true]{border-color:#269c93;background:#edf8f6}\n#compare91 .scale92{background:linear-gradient(90deg,#dde9ef,#d3e5e8);position:relative;height:5px;border-radius:4px}\n#compare91 .scale92 i{position:absolute;background:#20a68c;height:5px}\n#compare91 .scale92 b,#compare91 .scale92 em{position:absolute;top:50%;transform:translate(-50%,-50%);width:15px;height:15px;border-radius:50%;border:2px solid #3d768c;background:white}\n#compare91 .scale92 em{background:#0e8377;border-color:#f3fffd;width:13px;height:13px}\n#compare91 .flow92{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:12px auto 16px}\n#compare91 .flow92 article{background:#f3f8f9;border-radius:13px;padding:16px;line-height:1.7}\n#compare91 .flow92 i{font:700 15px Arial;color:#087369;display:inline-block;margin-right:8px}\n#compare91 .flow92 p{margin-top:8px;line-height:1.7;color:#3d5664}\n#compare91 .empty92 p{margin-top:8px;color:#54708a}\n@keyframes sweep92{from{transform:rotate(-90deg) scale(.85);opacity:.2}}\n@keyframes appear92{from{transform:translateY(6px);opacity:.55}}\n@media(prefers-reduced-motion:no-preference){#compare91 .pulse92 svg{animation:sweep92 .6s both}#compare91 .gmeasure92 i{animation:c91wide .68s both}#compare91 .pulse92,#compare91 .matrixTip92,#compare91 .cue92,#compare91 .flow92 article,#compare91 .practice91,#compare91[open]{animation:appear92 .3s both}#compare91 button{transition:color .18s,background-color .18s,border-color .18s}#compare91 button:active{transform:scale(.985)}}\n@media(max-width:820px){#compare91 .pulse92{grid-template-columns:1fr;gap:16px;padding:18px}#compare91 .ring92{border:0;border-top:1px solid #ffffff24;padding:14px 0 0}#compare91 .ringInner92{grid-template-columns:29% auto;gap:12px}#compare91 .ringInner92>div:first-child{max-width:118px}#compare91 .ringInner92>div>div b{font-size:22px}#compare91 .ringInner92>div>div small{font-size:11px}#compare91 .flow92{grid-template-columns:1fr}#compare91 .ringInner92 button{font-size:12px;padding:5px}#compare91 .ringInner92 button b{font-size:14px}}\n@media(max-width:640px){#compare91 .switch92{padding:0 12px 12px}#compare91 .switch92 button{flex:1;font-size:13px}#compare91 .switch92 small{display:none}#compare91 .skills92 button{grid-template-columns:1fr 75px 98px;padding:10px;gap:8px;font-size:12px}#compare91 .skills92 span{font-size:11px}#compare91 .skills92 .scale92{grid-column:1/-1;margin:3px;grid-row:2}#compare91 .growthTitle92{align-items:start;flex-wrap:wrap;gap:8px}#compare91 .growthTitle92 h3{font-size:16px}#compare91 .matrix92{gap:3px}#compare91 .matrix92 b{font-size:11px;padding:0}#compare91 .matrix92 button{font-size:13px;padding:4px 2px}#compare91 .pulse92{padding:14px}#compare91 .jump92{font-size:32px}#compare91 .pick92 button{font-size:13px}#compare91 .ringInner92 button span{width:45px}}\n@media(max-width:365px){#compare91 .ringInner92 button{gap:3px}#compare91 .ringInner92>div>div small{display:none}}\n\n#compare91 button.raise92{display:grid;gap:6px;text-align:left;padding:13px 17px;background:linear-gradient(125deg,#f6fafc,#eaf6f4)}#compare91 .raise92 b{font-size:21px;color:#057263;font-variant-numeric:tabular-nums}#compare91 .ringInner92 button:disabled{opacity:.65;cursor:default}#compare91 .advice92:focus{outline:none}"
 const tactics=[
 [55,'访客看完海报，能直接去哪里、几点到？两人互相圈出仍需追问的信息。'],
 [7,'把 We will display the models. 改成以 The models 开头的句子，圈出 will be displayed。'],
 [7,'对比 will be display 与 will be displayed，用不同颜色标注助动词与过去分词。'],
 [55,'将活动、时间地点、邀请、报名四张句卡排序，完成一张可用的海报。'],
 [51,'展示日历，让两位同学分别标注 this Friday 与 next Friday，再核对。'],
 [52,'互换展览时间卡，用 from 3 p.m. to 5 p.m. 把 15:00–17:00 说给访客听。'],
 [55,'一人问 Where will it be held? 同伴在海报中指出地点并补全英文句子。'],
 [55,'区分主办方与到场对象，补全 Organized by the Students’ Union。'],
 [53,'模拟访客问 How can I sign up? 同伴用海报中明确的报名方式回答。']
 ]
 const focusByLesson={1:42,2:0,3:24,6:27,7:45,8:7,9:29,10:38,11:10,12:32,13:56,14:88}
 const pointByTask={'lesson14-read-1':84,'lesson14-read-2':85,'lesson14-read-3':86,'lesson14-read-4':87,'lesson14-talk':88,'railway-dialogue':33,'railway-short-dialogues':38,'railway-final-dialogue':79,'time-matching':18,'passive-homework':7,'campus-open-day-writing':55}
 const fallback={
 1:'用两张身份卡完成自我介绍，再换同伴复述对方信息。',2:'圈出时间词，替换一个时间再重写动词。',3:'限时找出通知中的人名与日期，要求用原文证明。',6:'对照拖延与过度忙碌两段，让学生各找一句证据，再概括共同主题。',7:'两人扮演同学，用一句邀请和一句回应完成约定。',8:tactics[1][1],9:'分组找出专业学习与社团活动相互补充的两条证据。',10:'重听车站问答时先记录旅客的真实需求，再交换角色核对关键信息。',11:'先标主语，再用单复数判断谓语，要求说明排除干扰项的依据。',12:'把已知事实和推断分两栏填写，给每项推断标出原文证据。',13:'两人互换通知，核对事件顺序、地点与日期。',14:'重听一个职业介绍，标出关键词和停顿，再换职业独立复述。'}
 const validNum=n=>Number.isFinite(n)&&n>=0
 const sum=xs=>xs.reduce((acc,x)=>acc+(+x.sub||0),0)
 const val=x=>validNum(x)?Number(x).toFixed(1):'—'
 const size=x=>Number.isFinite(x?.scored68)?x.scored68:0
 const score=x=>size(x)>=5&&validNum(x.mean)&&x.mean<=100?x.mean:null
 const ratio=(p,d)=>validNum(p)&&d>0?(100*p/d).toFixed(1)+'%':'—'
 const same=(a,b)=>!!a&&!!b&&!!a.a&&a.a===b.a&&+a.l===+b.l&&a.kind===b.kind&&a.title===b.title
 const band=(v,m)=>'<i class="rail"><i style="width:'+Math.max(0,Math.min(100,(+v||0)/Math.max(1,m)*100)).toFixed(2)+'%"></i></i>'
 const ctrl=(act,label,cls='',more='')=>'<button type="button" data-action91="'+act+'" class="'+cls+'" '+more+'>'+label+'</button>'
 const top=(n,t,small='')=>'<div class="title91"><h3><span>'+n+'</span>'+t+'</h3><small>'+small+'</small></div>'
 const ns=c=>c?esc(c):'可选班级不足'
 const tag=(key,c)=>'<span class="tag91 '+key+'">'+key+'</span> '+ns(c)
 let active
 function startCompare91(trigger){
 if(!db||active?.open)return
 const dlg=document.createElement('dialog')
 active=dlg;dlg.id='compare91';dlg.setAttribute('aria-label','班级差异分析')
 const style=document.createElement('style');style.textContent=skins+extra92;scope.append(style,dlg)
 const startCode=db.staff?.code
 let a=trigger.dataset.classpair98||one,b='',n=Number(trigger.dataset.lessonpair98)||+l,task=trigger.dataset.taskpair98||'',field=-1,metric='score',summary='',selection=[],briefs=[],loading=false
 const source117=trigger.closest('#compare98')?{teacher:filter98.teacher,college:filter98.college}:null
 const groups=()=>directoryRows98().filter(x=>!source117||(!source117.teacher||x.teacher===source117.teacher)&&(!source117.college||x.college===source117.college)).map(x=>x.c)
 const list=(c,unit)=>comparison125().filter(x=>x.c===c&&+x.l>0&&(unit==null||+x.l===unit))
 function chooseB(){return pair117(groups(),comparison125(),n,task,a).b}
  function matched(x){
 const sa=list(a,x),sb=list(b,x)
 return sa.map(r=>[r,sb.find(y=>same(r,y))]).filter(x=>x[1])
 }
 if(!groups().includes(a))a=groups()[0]||''
 b=groups().includes(trigger.dataset.peer107)&&trigger.dataset.peer107!==a?trigger.dataset.peer107:chooseB()
 const format=(x,y,tip='')=>'<option value="'+esc(x)+'" '+(x===y?'selected':'')+'>'+ns(x)+(tip?' · '+esc(tip):'')+'</option>'
 const pairLabel125=c=>{
  if(!task||!n)return ''
  const item=list(c,n).find(row=>keyFor(row)===task)
  if(!item)return '本项无记录'
  if(size(item)<5)return '计分不足 5 组'
  const v=pair107(item)
  return v?v.n+' 组配对':'可比均分'
 }
 const who=(x,key,other)=>'<label><span>'+key+' 班</span><select aria-label="选择 '+key+' 班" data-filter91="'+key+'">'+groups().filter(c=>key==='A'||c!==other).map(c=>format(c,x,pairLabel125(c))).join('')+'</select></label>'
 const nameOf=c=>db.classes?.[c]?.teachers||[]
 function assigned(c){
 const entry=directoryRows98().find(x=>x.c===c);if(entry?.teacher&&entry.teacher!=='待分配')return entry.teacher;const ids=nameOf(c)
 return ids.length?names116(ids).map(k=>db.team?.find(t=>t.key===k)?.display||String(k).slice(0,1).toUpperCase()+String(k).slice(1)).join('、'):'暂无关联教师'
 }
 function keyFor(k){return JSON.stringify([+k.l,k.kind,k.a,k.title])}
 function compareRows(pair){
 const [x,y]=pair
 const opts=[['score','末次均分'],['people','作答组数'],['tries','提交次数']]
 const label=opts.find(z=>z[0]===metric)[1]
 const nums=pair.map(x=>metric==='score'?score(x):metric==='people'?x.n:x.sub)
 const cap=metric==='score'?100:Math.max(1,...nums)
 const diff=nums.some(v=>v==null)?null:+(nums[0]-nums[1]).toFixed(1)
 const tip=diff==null?'有效计分不足':diff===0?'两班相同':(diff>0?'A 班':'B 班')+(metric==='score'?'高 ':'多 ')+Math.abs(diff)+(metric==='score'?' 分':metric==='people'?' 组':' 次')
 const rows=pair.map((r,k)=>'<div class="barrow '+(k?'B':'A')+'"><span>'+tag(k?'B':'A',r.c)+'</span>'+band(nums[k],cap)+'<b>'+(metric==='score'?val(nums[k]):fmt(nums[k]))+'</b></div>').join('')
 return '<section class="task91">'+top('02','同课同任务',esc(lesson(n)))+'<div class="taskopt">'+'<h4>'+esc(x.title)+'</h4>'
+'<div class="changes">'+opts.map(([k,t])=>ctrl('metric-'+k,t,'','aria-pressed="'+(metric===k)+'"')).join('')+'</div></div><div class="barset"><div>'+rows+'</div><div class="delta"><small>'+label+'差异</small><strong>'+tip+'</strong></div></div><small>'+pair.map((r,i)=>(i?'B':'A')+' 班 '+fmt(r.sub)+' 次提交，末次有效计分 '+fmt(size(r))+' 组').join('　·　')+'</small><p class="fine">按同班同名归组，每组取该任务末次成绩。有效计分少于 5 组时隐藏均分。任务以课次、类型、标识和名称一致为准，题目版本可能有变化。</p></section>'
 }
 function posterField(pair){
 if(n!==8||pair?.[0]?.a!=='campus-open-day-writing')return ''
 const first=db.classes[a]?.fields||[],second=db.classes[b]?.fields||[]
 const items=first.map((f,j)=>[f,second[j],j]).filter(([f,g])=>g?.name===f.name&&f.n>=5&&g.n>=5)
 if(!items.length)return ''
 if(!items.some(z=>z[2]===field))field=items.reduce((acc,y)=>Math.abs(y[0].lost/y[0].n-y[1].lost/y[1].n)>Math.abs(acc[0].lost/acc[0].n-acc[1].lost/acc[1].n)?y:acc)[2]
 return '<section class="poster91">'+top('↳','海报首稿未满分比例','点选分项查看各班建议')+'<div class="fields91">'+items.map(([f,g,j])=>ctrl('field-'+j,'<b>'+esc(f.name)+'</b>'+[f,g].map((r,i)=>'<div class="'+(i?'B':'A')+'"><span>'+(i?'B':'A')+'</span>'+band(r.lost,r.n)+'<strong>'+ratio(r.lost,r.n)+'</strong></div>').join(''),'','aria-pressed="'+(j===field)+'"')).join('')+'</div></section>'
 }
 function teachers(c,id){
 const current=nameOf(c)
 const authors=ordered116(db.team).filter(t=>current.includes(t.key))
 const rooms=(db.rooms||[]).filter(r=>r.c===c&&+r.l===n&&r.mode==='实课')
 const tasks=authors.map(u=>({by:u.display||u.key,count:u.published,items:(u.materials||[]).filter(m=>{const x=String(m.unit||'').match(/\d+/),y=String(m.lesson||'').match(/\d+/);return x&&y&&(+x[0]-1)*3+Number(y[0])===n})}))
 return '<div class="practice91 '+id+'"><b>'+tag(id,c)+'</b><p>当前分班 · '+esc(assigned(c))+'</p>'+
 (tasks.length?tasks.map(t=>'<details><summary>'+esc(t.by)+' 账号当前发布 '+fmt(t.count||0)+' 项</summary><p>'+(t.items.length?'本课发布　'+t.items.map(x=>esc(x.title)).join('、'):'当前可见清单中没有可定位到本课的发布项。')+'</p></details>').join(''):'<small>当前账号无可见的发布明细。</small>')+
 '<p>本账号近期记录中，本班本课实课 '+rooms.length+' 轮'+(rooms.length?'，结束 '+rooms.filter(r=>r.step===3).length+' 轮。':'。')+'</p></div>'
 }
 let point107=null,model107='flash',item107=''
 const notes107=new Map()
 const checks107=new Map()
 async function loadChecks107(){
   const token=staffToken()
   const targets=[a,b].filter(c=>c&&groups().includes(c)&&!checks107.get(c)?.pending)
   const jobs=targets.map(async c=>{
     checks107.set(c,{pending:true})
     try{
       const result=await call('rail88',{mode:'mapGroup100',c})
       if(!result?.marks)throw Error()
       checks107.set(c,result)
     }catch{checks107.set(c,{error:true})}
   })
   draw()
   await Promise.all(jobs)
   if(dlg.open&&db&&db.staff?.code===startCode&&staffToken()===token)draw()
 }
 function self107(c,i){
   const cur=checks107.get(c)
   if(!cur)return null
   if(cur.pending)return {pending:true,text:'正在读取自测…'}
   if(cur.error)return {text:'暂未取得自测记录，请重试。'}
   const m=cur.marks?.[i],ok=m&&Number.isInteger(m.n)&&m.n>=5&&Array.isArray(m.miss)&&m.miss.length===2&&[m.pass,...m.miss].every(y=>Number.isInteger(y)&&y>=0&&y<=m.n)
   if(!ok)return {text:m?'已完成两题的样本不足 5 组':'暂无自测记录'}
   return {ok:true,text:'完成两题 '+m.n+' 组，两题均答对 '+m.pass+'/'+m.n+' 组。首次答错原题 '+m.miss[0]+' 组、迁移题 '+m.miss[1]+' 组'}
 }
 const pair107=x=>{
  const v=x?.pair56
  return v&&Number.isInteger(v.n)&&v.n>=5&&v.n<=x.n&&[v.before,v.after].every(y=>Number.isFinite(y)&&y>=0&&y<=100)&&[v.up,v.tied,v.down].every(y=>Number.isInteger(y)&&y>=0)&&v.up+v.tied+v.down===v.n?v:null
 }
 const errors107=x=>{
   if(!x||x.kind!=='课堂'||list(x.c,n).filter(t=>t.title===x.title).length!==1)return []
   return (db.classes[x.c]?.difficulties||[]).filter(y=>+y.l===n&&y.task===x.title&&Number.isInteger(y.n)&&y.n>=5&&Number.isInteger(y.lost)&&y.lost>=0&&y.lost<=y.n&&y.prompt).sort((a,b)=>b.lost/b.n-a.lost/a.n||b.n-a.n)
 }
 function compareTask107(picked,days){
   const unit=window.yqAtlas?.units95?.().find(x=>x.lesson===n),points=unit?.options||[]
   const focusByTask={club:97,dormitory:96,tense:104,verbs:103,writingClass:105,writingEssay:106,matching1:109,matching2:109,'time-reading':128,'unit3-speaking':133,'passive-homework':139,'campus-open-day-writing':field===1?139:143,'growth-reading':145,'railway-dialogue':169,'railway-short-dialogues':170,'railway-final-dialogue':172,'lesson14-read-1':150,'lesson14-read-2':150,'lesson14-read-3':151,'lesson14-read-4':151,'lesson14-talk':150,'sim-quiz-5':123}
   const point=[point107,focusByTask[picked?.[0]?.a],focus95].map(id=>points.find(p=>p.i===id)).find(Boolean)||points[0]
   const select=(key,label,rows,value)=>'<label><span>'+label+'</span><select aria-label="'+label+'" data-filter91="'+key+'">'+opts(rows,value)+'</select></label>'
   const start='<div class="picker107">'+select('lesson107','课次',days.map(k=>[k,lesson(k)]),n)+
     (picked?select('task','共同任务',selection.map(([x,y],i)=>[i,x.title+' · '+sample125({min:Math.min(size(x),size(y)),paired:Math.min(pair107(x)?.n||0,pair107(y)?.n||0)})]),selection.indexOf(picked)):'')+
     (point?select('point107','备课知识点',points.map(p=>[p.i,p.name]),point.i):'')+'</div>'
   const both=point&&b?[self107(a,point.i),self107(b,point.i)]:[]
   const pending=both.some(x=>x?.pending)
   const self=both.length?'<div class="both107"><div><b>同知识点自测</b><small>'+esc(point.name)+' · 单独统计，不计入成绩</small>'+ctrl('check107',pending?'读取中…':both.some(x=>!x)?'查看两班结果':'刷新自测','',pending?'disabled':'')+'</div>'+
     (both.some(Boolean)?'<div class="two91">'+both.map((v,k)=>'<span>'+tag(k?'B':'A',k?b:a)+'<p>'+esc(v?.text||'点击查看两班结果')+'</p></span>').join('')+'</div>':'')+'</div>':''
   if(!picked)return start+self
   const rows=picked.map(x=>errors107(x))
   const common=rows[0].flatMap(x=>{
    const y=rows[1].find(y=>y.prompt===x.prompt)
    return y&&(x.lost||y.lost)?[[x,y]]:[]
   }).sort(([x,y],[v,w])=>Math.abs(v.lost/v.n-w.lost/w.n)-Math.abs(x.lost/x.n-y.lost/y.n))
   const itemKey=x=>JSON.stringify([n,task,x.prompt])
   const shared=field<0&&(common.find(([x])=>itemKey(x)===item107)||common[0])
   const numbered=shared&&/^(?:Task\s+\d+\s*)?第\s*\d+\s*[题空]$/i.test(shared[0].prompt)
   const facts=picked.map((r,k)=>{
     const c=r.c,v=pair107(r),diff=v?+(v.after-v.before).toFixed(1):null
     const f=field>=0?db.classes[c]?.fields?.[field]:null
     const d=shared?.[k]||rows[k].find(r=>r.lost)
     const high=f?.n>=5&&f.lost>=0&&f.lost<=f.n
     const count=high?f:d
     const signal=count?(high?'首稿「'+f.name+'」未满分':shared?'该项首答错误':'易错题首答错误')+' '+count.lost+'/'+count.n+' 组 · '+ratio(count.lost,count.n):'暂无足量的逐题错答记录'
     const commonText=v?'配对 '+v.n+' 组，首末均分 '+val(v.before)+' → '+val(v.after):'不足 5 组有效配对'
     const mean=score(r)==null?'暂无可比末次均分':'核实组末次均分 '+val(score(r))+' 分'
     const brief=mean+'。'+commonText+'。'+(count?signal:'暂无逐题依据')+(both[k]?.ok?'。另计本知识点自测，'+both[k].text:'')
     return {r,c,v,d,high,count,signal,commonText,brief,diff,mean}
   })
   const commonHeader=shared?'<div class="stem107">'+select('item107','首答对照',common.map(([x,y])=>[itemKey(x),x.prompt+'　·　相差 '+(Math.abs(x.lost/x.n-y.lost/y.n)*100).toFixed(1)+' 个百分点']),itemKey(shared[0]))+(numbered?'<small>仅记录相同题号，核对试题版本后再判断差异。</small>':'<p>'+esc(shared[0].prompt)+'</p>')+'</div>':''
   const deck=(q,k)=>{
    const {c,v,d,high,count,signal,commonText,brief,diff,r}=q
    const id=k?'B':'A',color=diff>0?'up107':diff<0?'down107':'flat107'
    const voice=r.kind==='口语'||r.kind==='跟读'
    const step=splitTip92(high?count:null,r,d)
    const example=high?tactics[field]?.[1]:voice?'先听范读，再分意群录音，回放时只检查一个重音。':d?'请学生圈出关键线索，说出排除一个干扰项的理由。':point?.action||fallback[n]||'圈出线索，换一个场景独立再练。'
    const tip=step+example
    const who=directoryRows98().find(t=>t.c===c)
    const key=JSON.stringify([c,a,b,n,task,field,d?.prompt,point?.i,brief,facts[1-k].brief,db.sync])
    const ai=notes107.get(key)
    const details=v?'<div class="track107"><div><small>配对首次</small><b>'+val(v.before)+'</b></div><span>→</span><div><small>配对末次</small><b>'+val(v.after)+'</b></div><strong class="'+color+'">'+(diff>0?'+':'')+valSigned107(diff)+' 分</strong></div><small>配对 '+v.n+' 组　提高 '+v.up+' · 持平 '+v.tied+' · 下降 '+v.down+'</small>':
      '<div class="insufficient107">未达到 5 组有效配对</div><small>仅查看末次成绩，暂不判断进步。</small>'
    const question=(!shared&&!high&&d?'<p class="single107">'+esc(d.prompt)+'</p>':'')
    const actions=point?'<div class="actions107">'+ctrl('ai107-'+k,ai?.pending?'生成中…':ai?.answer?'重新分析':'DeepSeek 分析','',ai?.pending?'disabled':'')+ctrl('prepare-'+k,'带入备课','cta91')+(typeof teachPoint100==='function'?ctrl('teach107-'+k,'练习与复测 →'):'')+'</div>':''
    const result=ai?.answer?'<div class="ai107"><b>DeepSeek · '+(ai.model==='pro'?'Pro':'Flash')+'</b><p>'+esc(ai.answer)+'</p><p lang="en">'+esc(ai.example)+'</p><p>'+esc(ai.try)+'</p></div>':ai?.error?'<p class="error107" role="status">暂未取得完整回复，仍可带入当前建议备课。</p>':''
    const parts=ai?.answer?[ai.answer,ai.example,ai.try]:[tip]
    const prompt=['分层示范后换题复测。',...parts,'本班参考　'+brief].reduce((a,b)=>a.length+b.length+1<=1000?(a?a+'\n':'')+b:a,'')
    const ask='围绕选定知识点设计本班的练习，先给出一条具体做法和英文示例，再给出同一考点的新情境复测与参考答案。用本班专业场景。以下均为同一任务的班级汇总，不能推断单个知识点的掌握率、个人表现或因果。根据两班差异给出本班的分层支架，缺少依据时先设计诊断。仅输出教学建议，不复述数字。'+(numbered?'仅有题号，不推断题目内容。':'')+'本班的记录为'+brief+'。参照班级的记录为'+facts[1-k].brief+'。'
    briefs.push({c,i:point?.i,lesson:n,prompt,key,ask,current107:true,summary:c+' '+brief+'。建议 '+(ai?.answer?ai.answer+' '+ai.example+' '+ai.try:tip)})
    return '<article class="practice91 diag107 '+id+'"><b>'+tag(id,c)+'</b><small>'+esc(assigned(c))+'　·　'+esc(who?.college)+'</small><div class="mean107"><b>'+esc(q.mean)+'</b><span>'+fmt(r.sub)+' 次提交</span></div>'+details+'<div class="evidence107">'+esc(signal)+question+'</div><p class="tip107"><b>建议　</b>'+esc(tip)+'</p>'+result+actions+'</article>'
   }
   return start+self+'<section class="diagGrid107">'+top('01','同任务首末次对照',point?select('model107','DeepSeek',[['flash','Flash'],['pro','Pro']],model107):'')+commonHeader+'<div class="two91">'+facts.map(deck).join('')+'</div><small class="method107">提交和首答统计含待核记录。均分按同班同名、同任务统计，排除身份待核和异常记录，至少 5 组才显示。首末配对限同一会话或同一已核实档案。</small></section>'
 }
 function valSigned107(x){return Number.isFinite(x)?x.toFixed(1):'—'}
 async function feedback107(idx){
  const t=briefs[idx]
  if(!t?.current107||!Number.isInteger(t.i)||!groups().includes(t.c)||notes107.get(t.key)?.pending)return
  const token=staffToken(),model=model107
  const prev=notes107.get(t.key)
  const note={...prev,pending:true}
  notes107.set(t.key,note);draw()
  try{
    const reply=await call('ask87',{c:t.c,l:t.lesson,point:t.i,model97:model,q:t.ask.slice(0,500),history:[]})
    if(!reply||![reply.answer,reply.example,reply.try].every(x=>typeof x==='string'&&x.trim()))throw Error()
    notes107.set(t.key,{model,answer:reply.answer,example:reply.example,try:reply.try})
  }catch{notes107.set(t.key,prev?.answer?prev:{error:true})}
  if(!dlg.open||!db||db.staff?.code!==startCode||token!==staffToken())return
  if(briefs.some(x=>x.key===t.key))draw()
 }

 let learn92=trigger.hasAttribute('data-growth92'),view92='',skill92=-1,round92=-1,cell92=-1,group92=0,strict92=true
 const modeBar92=()=>'<div class="switch92">'+[['compare','两班诊断'],['grow','进步追踪']].map(([k,t])=>ctrl('view-'+k,t,'','aria-pressed="'+(learn92===(k==='grow'))+'"')).join('')+'<small>'+(learn92?'同一组　/　看前后变化':'同一任务　/　看班级差异')+'</small></div>'
 const names92=['听力','口语与跟读','阅读','写作','词汇','语法']
 const method92=[
 [10,38,'先听旅客的第一句话，只记录需要什么服务。','将站台和车次做干扰项，请同桌复述需求。','换一段广播，再选一次正确回应。'],
 [14,88,'听职业介绍，标记岗位名称和理由。','套用 I would choose … because … 说两句，再由搭档追问。','换成新岗位，独立录音并回听重音。'],
 [12,32,'圈出通知的人物、时间和地点。','给每个推断找一句原文证据，排除过度推断。','换成临时改签通知，再独立定位一处变化。'],
 [8,55,'用展览海报预判访客最关心的三件事。','一人当访客、一人做讲解员，缺什么信息就补写哪一句。','换活动写邀请，复查地点、时间、报名方式。'],
 [6,18,'看行程安排，找出 put off 后面的宾语。','用 it 替换名词并复述 We put it off until Friday.','换成另一项安排，独立完成一问一答。'],
 [8,7,'先找出动作承受者和时间词。','把 We will display the models. 改为 The models will be displayed.','换一个主语和动词，检查 be 和过去分词。']]
 const upText92=['提高','持平','下降']
 const good92=(r,m=100)=>r&&Number.isInteger(r.n)&&r.n>=5&&[r.first,r.last].every(x=>validNum(x)&&x<=m)&&[r.up,r.same,r.down].every(x=>Number.isInteger(x)&&x>=0)&&r.up+r.same+r.down===r.n
 function bySkill92(tc){
 return names92.map((title,i)=>{
 const raw=tc.term75?.skills?.[i],v=strict92?raw?.clear:raw,n=v?.paired
 const r={title,n,first:v?.first/n,last:v?.last/n,up:v?.up,same:v?.same,down:v?.down,pending:strict92?0:raw?.pending||0,attempts:raw?.attempts||0,lessons:raw?.lessons||[]}
 return {...r,ok:!!good92(r)}
 })
 }
 function poster92(tc){
 const items=(tc.ids||[]).filter(x=>x.changed&&!x.mixed&&!x.alerts?.length&&[x.first,x.last].every(y=>validNum(y)&&y<=5))
 const count=f=>items.filter(f).length,n=items.length,first=count(x=>x.first>=4),last=count(x=>x.last>=4)
 const r={n,items,first:first/n*100,last:last/n*100,up:count(x=>x.last>x.first),down:count(x=>x.last<x.first),same:count(x=>x.last===x.first),countFirst:first,countLast:last}
 return {...r,ok:!!good92(r)}
 }
 function pairRoom92(x){
 const t=x?.summary68||{},r={n:t.n,first:100*t.before/t.n,last:100*t.after/t.n,up:t.up,down:t.down,same:t.n-t.up-t.down,countFirst:t.before,countLast:t.after}
 return {...r,ok:!!good92(r)}
 }
 function scale92(x,y){return '<div class="scale92"><i style="left:'+Math.min(x,y)+'%;width:'+Math.abs(y-x)+'%"></i><b style="left:'+x+'%"></b><em style="left:'+y+'%"></em></div>'}
 function scene92(r,kind){
 const room=kind==='room',writing=kind==='writing',unit=kind==='skill'?' 分':'%',diff=+(r.last-r.first).toFixed(1),delta=(diff>0?'+':'')+diff
 const labels=room?['初测','复测']:writing?['首稿','末稿']:['首次','末次']
 const title=room?'同设备答对比例':writing?'正文达标比例 · 4 分及以上':'同任务首末次均分 · 百分制'
 const split=[r.up,r.same,r.down],tags=room?['错转对','正误未变','对转错']:upText92
 const colors=['#48dfbf','#81a6c0','#ffbf68']
 const ring=split.map((v,i)=>'<circle cx="63" cy="63" r="52" pathLength="100" fill="none" stroke="'+colors[i]+'" stroke-width="12" stroke-dasharray="'+v*100/r.n+' 100" stroke-dashoffset="'+(-split.slice(0,i).reduce((a,b)=>a+b,0)*100/r.n)+'" />').join('')
 const measure=[r.first,r.last].map((s,i)=>'<div class="gmeasure92"><span>'+labels[i]+'</span><b>'+s.toFixed(1)+unit+'</b><div><i style="width:'+s+'%"></i></div></div>').join('')
 return '<section class="term91 pulse92"><div><small>'+title+'</small><div class="jump92">'+delta+'<small>'+(kind==='skill'?' 分':' 个百分点')+'</small></div>'+measure+'<small>'+(kind==='skill'?'同组任务配对 '+r.n+' 组次':labels[0]+' '+r.countFirst+' / '+r.n+' 组　·　'+labels[1]+' '+r.countLast+' / '+r.n+' 组')+'</small></div><div class="ring92"><small>'+(room?'答题变化':'得分变化')+'　·　点选看教学建议</small><div class="ringInner92"><div><svg viewBox="0 0 126 126" aria-hidden="true">'+ring+'</svg><div><b>'+r.n+'</b><small>配对'+(kind==='skill'?'组次':'组数')+'</small></div></div><div>'+split.map((z,i)=>ctrl('group-'+i,'<i style="background:'+colors[i]+'"></i>'+tags[i]+'<b>'+z+'</b><span>'+ratio(z,r.n)+'</span>','','aria-pressed="'+(i===group92)+'" '+(z?'':'disabled'))).join('')+'</div></div></div></section>'
 }
 function mapScore92(r){
 const levels=['3 分以下','3 至不足 4 分','4 至 5 分'],rank=x=>x<3?0:x<4?1:2
 const cells=Array(9).fill(0)
 r.items.forEach(x=>cells[rank(x.first)*3+rank(x.last)]++)
 if(cell92<0||!cells[cell92])cell92=cells.indexOf(Math.max(...cells))
 const i=Math.floor(cell92/3),j=cell92%3
 const rows=levels.map((t,i)=>'<b>'+t+'</b>'+levels.map((u,j)=>{
 const q=i*3+j,v=cells[q],ink=i===j?'72,109,141':i>j?'231,158,50':'1,140,123'
 return ctrl('matrix-'+q,v+' 组','','aria-label="首稿 '+t+'，末稿 '+u+'，'+v+' 组" aria-pressed="'+(q===cell92)+'" style="--block:rgba('+ink+','+(.05+.38*v/Math.max(...cells))+')" '+(v?'':'disabled'))
 }).join('')).join('')
 return '<section>'+top('02','正文分数流向','首稿看行 · 末稿看列 · 满分 5 分')+'<div class="matrix92"><b>首稿 ↓　末稿 →</b>'+levels.map(t=>'<b>'+t+'</b>').join('')+rows+'</div><p class="matrixTip92">首稿 '+levels[i]+' → 末稿 '+levels[j]+'，共 '+cells[cell92]+' 组。'+(j===2?'请同伴检查海报能否直接用于报名，再换题写作。':j===1?'用两句将来时被动补充展出内容与时间，再核对信息完整性。':'先从主办方、时间、地点三张词卡拼成一条完整的通知。')+'</p><p class="fine">按同班同名归组，比较有正文修改的首末稿，排除跨身份会话与评分异常。分档相同也可能有分数变化。</p></section>'
 }
 function skillRows92(items){
 return '<section>'+top('02','六项能力 · 同任务配对','本学期全部课次 · 空心为首次，实心为末次')+'<div class="skills92">'+items.map((r,i)=>ctrl('skill-'+i,'<b>'+r.title+'</b>'+(r.ok?'<span>'+r.n+' 组次</span>'+scale92(r.first,r.last)+'<strong>'+val(r.first)+' → '+val(r.last)+'</strong>':'<span>'+fmt(r.attempts)+' 次提交</span><small>暂缺 5 组有效配对</small>'),'','aria-pressed="'+(i===skill92)+'"')).join('')+'</div><p class="fine">按同班、同名、同课、同任务配对。每项取首次与末次分数，排除身份未能关联或评分异常的记录。一个学生可有多项任务，不等同于人数。</p></section>'
 }
 function guide92(r,mode,subject,skill){
 const room=mode==='room',writing=mode==='writing'
 const counts=[r.up,r.same,r.down]
 if(!counts[group92])group92=counts.indexOf(Math.max(...counts))
 const section=mode==='skill'?method92[skill]:writing?method92[3]:[subject,focusByLesson[subject],'查看初测中的干扰项，定位学生误解。',fallback[subject]||'同桌对照题干，说出支持答案的证据。','保留知识点更换场景，做一次独立检测。']
 const name=(room?['错转对','正误未变','对转错']:upText92)[group92],signal=name+' '+counts[group92]+(mode==='skill'?' 组次':' 组')
 const grow=['请提高组解释改对的依据，撤掉提示再试。','请持平组先区分已掌握和仍偏弱两种情况，再选任务。','请下降组先对照两次作答，找出漏读或误解的条件。'][group92]
 const next=room?['让改对组说出排除错误选项的理由。','先区分两次都对与两次都错，再调整提示。','先检查新题场景是否改变了答案条件。'][group92]:grow
 const route=[['课前 · 找证据',section[2]],['课中 · 练一轮',section[3]],['课后 · 再验证',section[4]]]
 const suggestion=route.map(([t,v],i)=>'<article><b><i>0'+(i+1)+'</i>'+t+'</b><p>'+esc(v)+'</p></article>').join('')
 const prep='第'+section[0]+'课。'+signal+'。'+next+section[3]+' 请设计分层活动、英文示范和换题检测。'
 briefs=section[1]!=null?[{c:a,i:section[1],lesson:section[0],prompt:prep,summary:signal+'。'+next+section.slice(2).join('')}]:[]
 return '<section class="advice92" tabindex="-1">'+top('03','接下来怎么教','建议示例 · 可调整')+'<p class="cue92"><strong>'+signal+'</strong>　'+next+'</p><div class="flow92">'+suggestion+'</div>'+(briefs.length?ctrl('prepare-0','带到第 '+section[0]+' 课 · DeepSeek 备课 ↗','cta91'):'')+'</section>'
 }
 function see92(sel){
 const box=dlg.querySelector(sel)
 if(!box)return
 const top=dlg.scrollTop+box.getBoundingClientRect().top-dlg.getBoundingClientRect().top-dlg.querySelector('.head91').offsetHeight-12
 dlg.scrollTo({top:Math.max(0,top),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 box.focus({preventScroll:true})
 }
 function splitTip92(f,r,d){
 const loss=f&&f.n>=5?f.lost/f.n:d?.n>=5?d.lost/d.n:null
 const mean=r?score(r):null
 if(loss===null&&mean===null)return '先用一道诊断题确认起点。'
 const stage=loss!==null?(loss>=.5?0:loss>=.25?1:2):(mean<70?0:mean<85?1:2)
 return ['先示范，再给半句支架。','同伴互查，再独立回答。','撤掉句架，换情境复述。'][stage]
 }
 function pairShortcut92(){
 if(n!==8||!a||!b)return ''
 const links=[a,b].map((c,i)=>{
 const r=poster92(db.classes[c]||{})
 if(!r.ok)return ''
 return ctrl('track-'+i,'<span>'+tag(i?'B':'A',c)+'</span><b>'+r.first.toFixed(1)+'% → '+r.last.toFixed(1)+'%　↗</b><small>'+r.n+' 组改稿配对 · 查看学生分布</small>','raise92')
 }).join('')
 return links?'<section>'+top('↗','课后变化 · 海报正文达标率','满分 5 分，4 分达标 · 可比改稿至少 5 组才展示')+'<div class="two91">'+links+'</div></section>':''
 }
 function drawGrowth92(reset){
 const scroll=reset?0:dlg.scrollTop
 const tc=db.classes[a]||{},poster=poster92(tc),skills=bySkill92(tc)
 const rooms=(db.rooms||[]).filter(t=>t.c===a&&t.mode==='实课')
 const rounds=rooms.map(pairRoom92)
 if(round92<0||!rooms[round92]){
 round92=rooms.findIndex((x,i)=>+x.l===n&&rounds[i].ok)
 if(round92<0)round92=Math.max(0,rounds.findIndex(x=>x.ok))
 }
 const selected=rooms[round92]
 if(!view92)view92=rounds[round92]?.ok&&+selected.l===n?'room':'skill'
 if(skill92<0){
 const preferred=skills.findIndex(x=>x.ok&&x.lessons.includes(n))
 skill92=preferred>=0?preferred:Math.max(0,skills.findIndex(x=>x.ok))
 }
 const mode=view92,skillsMode=mode==='skill',writing=mode==='writing'
 const r=writing?poster:skillsMode?skills[skill92]:rounds[round92]
 const subject=writing?8:skillsMode?method92[skill92][0]:+selected?.l
 const label=writing?'第 8 课 · 海报正文改写':skillsMode?'学期 · '+r.title:selected?lesson(subject)+' · 随堂初测与复测':'随堂初测与复测'
 const head='<div class="head91"><div><small>LIUZHOU　 /　 LEARNING GROWTH</small><h2 id="head91">进步追踪</h2></div><div>'+ctrl('sync',loading?'更新中…':'同步','',loading?'disabled':'')+ctrl('close','关闭 ×')+'</div></div>'
 const filt='<div class="filt91"><label><span>班级</span><select aria-label="追踪班级" data-filter91="grow">'+groups().map(c=>format(c,a)).join('')+'</select></label><small>'+esc(db.sync)+'</small></div>'
 const tabs='<div class="changes pick92">'+[['skill','六项能力'],['room','课堂复测'],...(poster.ok||view92==='writing'?[['writing','海报改写']]:[])].map(([k,v])=>ctrl('channel-'+k,v,'','aria-pressed="'+(mode===k)+'"')).join('')+'</div>'
 const options=skillsMode?ctrl('strict',strict92?'已排除待核 · 点击纳入':'含待核 · 点击排除','strict92','aria-pressed="'+strict92+'"'):mode==='room'&&selected?'<select data-filter91="round" aria-label="选择实课轮次">'+rooms.map((v,i)=>'<option value="'+i+'" '+(i===round92?'selected':'')+'>'+lesson(v.l)+' · '+esc(v.created)+'</option>').join('')+'</select>':''
 const detail=skillsMode?(r.ok?strict92?'已排除身份待核。':'含身份待核 '+r.pending+' 组次。':'')+'各技能可能涉及不同课次和任务。':writing?'得分提高和达到 4 分是两项不同指标。':'仅显示当前账号的近期实课，同一设备前后均作答才配对。'
 const intro='<div class="growthTitle92"><div><h3>'+label+'</h3><small>'+detail+'</small></div>'+options+'</div>'
 briefs=[]
 if(r?.ok&&![r.up,r.same,r.down][group92])group92=[r.up,r.same,r.down].indexOf(Math.max(r.up,r.same,r.down))
 const hero=r?.ok?scene92(r,mode):'<section class="empty92"><h3>'+(mode==='room'&&!selected?'尚无该班近期实课记录':'暂缺 5 组可比记录')+'</h3><p>'+(writing?'保留首稿，让学生修改后再次提交正文。':skillsMode?'同一任务再次提交后，可核对首末次表现。':'完成初测、讲评和复测后，同步已结束的实课。')+'可切换其他栏目或班级查看。</p></section>'
 const chart=skillsMode?skillRows92(skills):writing?(r.ok?mapScore92(r):''):selected?'<section>'+top('02','本轮教学记录',esc(selected.created))+'<p>课次　'+lesson(subject)+'　·　'+(selected.step===3?'已结束':'进行中')+'</p><p>课堂安排　'+esc(selected.decision||'暂无记录')+'</p><p>教师备注　'+esc(selected.comment||'暂无记录')+'</p></section>':''
 const guide=r?.ok?guide92(r,mode,subject,skill92):''
 const note='本页按可比组统计，不能据此判断单一教学方法的效果。'
 summary=[a+'　'+label+'　'+(db.sync||''),r?.ok?'配对 '+r.n+(skillsMode?' 组次，首末均分 ':writing?' 组，首末稿达标比例 ':' 组，初复测正确比例 ')+val(r.first)+(skillsMode?'':'%')+' → '+val(r.last)+(skillsMode?'':'%')+'。'+(mode==='room'?'错转对':'提高')+' '+r.up+'，'+(mode==='room'?'正误未变':'持平')+' '+r.same+'，'+(mode==='room'?'对转错':'下降')+' '+r.down+'。':'暂无足量配对。',detail,...briefs.map(x=>'教学建议　'+x.summary),note].join('\n')
 dlg.innerHTML=head+modeBar92()+'<div class="pad91">'+filt+tabs+intro+hero+chart+guide+'<div class="end91">'+ctrl('copy','复制进步小结','cta91')+'<small>'+note+'</small><span role="status" id="note91"></span></div><textarea id="fallback91" hidden readonly aria-label="手动复制进步小结"></textarea></div>'
 dlg.scrollTop=scroll
 }


 function draw(reset=false){
 if(!db||db.staff?.code!==startCode)return dlg.close()
 const qq=groups()
 if(!qq.length){dlg.innerHTML='<div class="head91">暂无可分析的授权班级。'+ctrl('close','关闭')+'</div>';return}
 if(!qq.includes(a))a=qq[0]
 if(!qq.includes(b)||b===a)b=chooseB()
 if(learn92){drawGrowth92(reset);return}
 const scroll=reset?0:dlg.scrollTop,aa=list(a),bb=list(b)
 const days=[...new Set([...aa,...bb].map(x=>+x.l).concat(n>0?[n]:[],Array.from({length:16},(_,i)=>i+1)))].sort((x,y)=>x-y)
 if(!days.includes(n))n=days[0]||1
 const common=days.filter(d=>matched(d).length)
 selection=matched(n).sort((u,v)=>Math.min(size(v[0]),size(v[1]))-Math.min(size(u[0]),size(u[1]))||keyFor(u[0]).localeCompare(keyFor(v[0]),'zh-CN'))
 const picked=task?selection.find(([x])=>keyFor(x)===task):selection[0]
 if(picked)task=keyFor(picked[0])
 const poster=posterField(picked)
 if(!poster)field=-1
 briefs=[]
 const series=days.map(z=>[z,sum(aa.filter(x=>+x.l===z)),sum(bb.filter(x=>+x.l===z))])
 const cap=Math.max(1,...series.flatMap(x=>x.slice(1)))
 const graph=series.map(([d,v,w])=>ctrl('unit-'+d,'<span class="duo91"><i class="A" style="height:'+100*v/cap+'%"></i><i class="B" style="height:'+100*w/cap+'%"></i></span><span>'+d+'</span>','', 'aria-pressed="'+(d===n)+'" aria-label="第'+d+'课，A班提交'+v+'次，B班提交'+w+'次" title="A '+v+' 次 · B '+w+' 次"')).join('')
 const tip=series.find(x=>x[0]===n)||[n,0,0]
 const compare=picked?compareRows(picked):'<section>'+top('02',lesson(n)+(selection.length?' · 所选任务暂无两班记录':' · 暂无共同任务'))+'<p>选择另一个共同任务或调整班级，查看可比数据。</p><div class="changes">'+(selection.length?selection.map(([r],i)=>ctrl('other107-'+i,esc(r.title))).join(''):common.map(k=>ctrl('unit-'+k,lesson(k))).join(''))+'</div></section>'
 const panel107=compareTask107(picked,days)
 const head='<div class="head91"><div><small>LIUZHOU　 /　 TEACHING INSIGHTS</small><h2 id="head91">班级差异</h2></div><div>'+ctrl('sync',loading?'更新中…':'同步', '', loading?'disabled':'')+ctrl('close','关闭 ×')+'</div></div>'
 dlg.innerHTML=head+modeBar92()+'<div class="pad91"><div class="filt91">'+who(a,'A',b)+who(b,'B',a)+'<small>'+esc(db.sync)+'<br>同课共同任务覆盖 '+common.length+' 课</small></div>'+
 panel107+(picked?'':compare)+'<details class="extra107"><summary>全学期提交分布与教学记录</summary><section class="term91">'+top('01','全学期提交分布','点击课次下钻 · 纵轴为提交次数')+'<div class="legend91"><span>'+tag('A',a)+'　<b>'+fmt(sum(aa))+'</b> 次</span><span>'+tag('B',b)+'　<b>'+fmt(sum(bb))+'</b> 次</span></div><div class="graph91">'+graph+'</div><div class="tip91">'+lesson(n)+'　A 班 '+tip[1]+' 次　/　B 班 '+tip[2]+' 次　·　'+selection.length+' 项共同任务</div><small>仅统计已归入课次的提交，含重练和身份待核记录。统计量受班级规模和任务安排影响。</small></section>'+
 (picked?compare:'')+'<section>'+top('03','教学记录','当前分班和账号行为分别统计')+'<div class="two91">'+teachers(a,'A')+(b?teachers(b,'B'):'')+'</div><p class="fine">发布记录按创建账号统计。班级有提交不能证明某位老师已授课。实课只显示本人账号近期可见的实课记录。</p></section>'+
 '</details>'+poster+(poster?pairShortcut92():'')+
 '<div class="end91">'+ctrl('copy','复制对比小结','cta91')+'<span role="status" id="note91"></span></div><textarea id="fallback91" hidden readonly aria-label="手动复制对比小结"></textarea></div>'
 summary=[lesson(n)+' · 班级差异　'+(db.sync||''),a+' 本课 '+tip[1]+' 次'+(b?'，'+b+' 本课 '+tip[2]+' 次':''),picked?picked[0].title+'，两班末次均分 '+picked.map(z=>val(score(z))+'（'+size(z)+' 组计分）').join(' / '):'暂无同任务成绩对照',...briefs.map(z=>z.summary),'按同班同名统计，含身份待核记录。计分不足 5 组不显示均分。教学建议待教师采用。'].join('\n')
 dlg.scrollTop=scroll
 }
 dlg.addEventListener('change',e=>{
 const key=e.target.dataset.filter91,val=e.target.value
 if(key==='lesson107'){n=+val;task='';field=-1;point107=null;draw();return}
 if(key==='point107'){point107=+val;draw();return}
 if(key==='item107'){item107=val;draw();return}
 if(key==='model107'){model107=val==='pro'?'pro':'flash';return}
 if(key==='grow'){a=val;if(a===b)b=chooseB();view92='';skill92=-1;round92=-1;cell92=-1;field=-1;task='';draw(true);return}
 if(key==='round'){round92=+val;draw();return}
 if(key==='A'){a=val;if(a===b)b=chooseB()}
 if(key==='B')b=val
 if(key==='task'){task=keyFor(selection[+val][0]);point107=null}else if(!matched(n).some(([x])=>keyFor(x)===task)){task='';point107=null}
 field=-1;draw()
 dlg.querySelector('[data-filter91="'+key+'"]')?.focus({preventScroll:true})
 })
 dlg.addEventListener('click',async e=>{
 const target=e.target.closest('[data-action91]');if(!target)return
 const [k,v]=target.dataset.action91.split('-')
 if(k==='close')return dlg.close()
 if(!db||db.staff?.code!==startCode)return dlg.close()
 if(k==='view'){learn92=v==='grow';if(learn92){view92='';skill92=-1;round92=-1;}draw(true);return}
 if(k==='channel'){view92=v;cell92=-1;draw();return} if(k==='track'){learn92=true;if(+v===1){[a,b]=[b,a]}view92='writing';cell92=-1;skill92=-1;round92=-1;group92=0;draw(true);return}
 if(k==='skill'){skill92=+v;view92='skill';draw();see92('.growthTitle92');return}
 if(k==='matrix'){cell92=+v;draw();dlg.querySelector('[data-action91="matrix-'+v+'"]')?.focus({preventScroll:true});return}
 if(k==='group'){group92=+v;draw();see92('.advice92');return}
 if(k==='strict'){strict92=!strict92;draw();return}
 if(k==='copy'){
  try{await navigator.clipboard.writeText(summary);dlg.querySelector('#note91').textContent='已复制对比小结'}
  catch{const text=dlg.querySelector('#fallback91');text.hidden=false;text.value=summary;text.focus();text.select()}
  return
 }
 if(k==='sync'){
  if(loading)return
  loading=true;target.disabled=true;target.textContent='更新中…'
  try{await syncDesk();if(tab===14)landing69();if(tab===10&&panel79===1)draw79()}catch{if(dlg.open)dlg.querySelector('#note91').textContent='同步失败，保留上次数据。';target.textContent='重试';target.disabled=false;loading=false;return}
  loading=false;if(dlg.open)draw();return
 }
 if(k==='other107'){task=keyFor(selection[+v][0]);point107=null;draw();return}
 if(k==='check107')return await loadChecks107()
 if(k==='ai107')return await feedback107(+v)
 if(k==='teach107'||k==='prepare'){
  const t=briefs[+v];if(!t||!groups().includes(t.c)||!leave())return
  one=t.c;l=t.lesson||n;room=undefined;selected69=null;filterWeak=-1;review=one;if(t.current107){focus95=t.i;window.yqPoint95=t.i;window.yqLesson91=l}remember();handed=true;dlg.close();document.body.style.overflow=overflow
  if(k==='teach107'){try{await teachPoint100(t.c,t.lesson,t.i)}catch(ex){error(ex)}return}
  if(tab===14)landing69()
  scope.host.dispatchEvent(new CustomEvent('comparison-design91',{detail:t}))
  return
 }
 if(k==='unit'){n=+v;task='';field=-1;point107=null}
 if(k==='field'){field=+v;point107=null}
 if(k==='metric')metric=v
 draw()
 dlg.querySelector('[data-action91="'+target.dataset.action91+'"]')?.focus({preventScroll:true})
 })
 const overflow=document.body.style.overflow
 let handed=false
 dlg.addEventListener('close',()=>{style.remove();dlg.remove();if(!handed){document.body.style.overflow=overflow;if(trigger.isConnected)trigger.focus({preventScroll:true})}active=null},{once:true})
 draw(true);dlg.showModal();document.body.style.overflow='hidden'
 }
 scope.addEventListener('click',e=>{const trigger=e.composedPath().find(b=>b?.matches?.('[data-compare91],[data-growth92]'));if(trigger){if(trigger.hasAttribute('data-compare91')&&!trigger.hasAttribute('data-classpair98'))openCompare98();else startCompare91(trigger)}})
})()

function ordered116(team) {
  const n = v => Number.isFinite(+v) && +v > 0 ? +v : 0
  return [...(team || [])].sort((a, b) =>
    n(b.published) - n(a.published) || n(b.lessons) - n(a.lessons) || n(b.sub) - n(a.sub))
}
function names116(names) {
  const rank = new Map()
  const key = x => String(x).trim().split(' · ')[0].toLowerCase()
  ordered116(db.team).forEach((t, i) => {
    for (const name of [t.key, t.display]) if (name) rank.set(key(name), i)
  })
  const pos = name => Math.min(...String(name).split(/[、/]/).map(k =>
    key(k) === '待分配' ? Infinity : (rank.get(key(k)) ?? rank.size)))
  return [...names].sort((a, b) => pos(a) - pos(b))
}
function applyData(d){db=validate116(d);loaded116(db);if(!allowedClasses().includes(one))one=allowedClasses()[0];if(!available(l).includes(two)||one===two)two=available(l).find(x=>x!==one)}
function openPanel(){
 return '<div class="card"><h2>本轮教学安排</h2><p>课堂记录与原课程总评分开。选择实课或同事试用前，请核对原稿和班级。纯演练单独标记。</p><div class="row tools">'+select('kind',[['演练','仅演练'],['实课','真实课堂'],['同事试用','同事换班试用']],'演练')+(l===8?select('transfer',[['safety','换题 · 铁路实训中心安全体验日'],['poster','原题 · 校园火车模型展']],'safety'):'')+'</div><label>本轮讲评理由<textarea id="decision" maxlength="400">'+esc(plan.line+'。'+plan.sections[0])+'</textarea></label><label class="confirm"><input type="checkbox" id="checked"> 已抽查本班原稿或答题情况，并确认教学重点</label><p class="muted">开启后可出示本轮二维码，8 小时内有效，建议下课后结束本轮。</p></div>'
}
let report
async function effects(){const at=sequence;
 const recent=currentRooms((await call('rooms',{room})).rooms)
 if(at!==sequence||tab!==5)return
 if(!recent.some(r=>r.id===room))room=recent[0]?.id
 app.innerHTML=title('单轮教学反馈','每轮分别统计。演练与实课分开记录。',btn('刷新','effectRefresh'))+
 (room?'<div class="row tools">'+select('effectChoice',recent.map(r=>[r.id,r.mode+' · '+r.c+' · '+r.created]),room)+'</div><div id="reportBody">正在读取本轮记录…</div>':'<section class="card"><h2>还没有课堂记录</h2><p>先在本课方案中确认两道题，选择演练或实课后开启一轮复测。</p>'+btn('去备课','nav',2,'pri')+'</section>')
 if(!room)return
 const x=await call('effect',{room})
 if(at!==sequence||tab!==5||x.report.id!==room)return
 report=x;const r=x.report,e=r.effect
 if(r.task==="deck100")return report100(r)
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
const fmtStaff=c=>names116(db.classes[c].teachers).map(t=>t[0].toUpperCase()+t.slice(1)).join(' / ')||'待分配'
const table=(headers,lines)=>'<div class="scroll"><table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+lines.map(r=>'<tr>'+r.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
async function refresh(){applyData(await call('home'))}
function home(){
 const s=db.summary
 app.innerHTML=title('全课教学记录','统计上限 2026 年 12 月 31 日　·　当前最后一笔纳入记录 '+s.latest,btn('同步云端记录','sync')+btn('导出全课明细','csv','','pri'))+
 '<div class="grid four">'+card('有记录班级',s.classes,s.participating.length+' 位教师有对应班级')+card('参与学生分组',s.n,'同班同名归组，待核验标识保留')+card('已纳入记录',s.sub,'含问卷 '+s.modules['问卷'].sub+' 份，复练保留')+card('本课提交',currentRows().reduce((t,x)=>t+x.sub,0),esc(one)+' · '+lesson(l))+'</div>'+
 '<div class="notice" id="syncInfo">'+esc(s.sync||db.sync)+'　已读取 '+fmt(s.raw)+' 条。'+(s.pending!=null?'身份待核的 '+fmt(s.pending)+' 条仅供教学分析。'+(s.matched!=null?'其中 '+fmt(s.matched)+' 条与班级名册唯一同名。':''):'仅显示账号负责的班级。')+''+(db.syncing?'正在同步…':'')+'</div>'+
 '<div class="grid"><section class="card"><div class="between"><h2>各课提交分布</h2><small>按提交次数</small></div>'+s.lessons.map(x=>bar(lesson(x.l),x.sub,Math.max(...s.lessons.map(y=>y.sub)),fmt(x.sub))).join('')+'</section>'+
 comparisonHome117()+'</div>'+
 '<div class="card"><div class="between"><h2>班级与任务明细</h2><small>分数按各任务末次记录汇总。无分数显示 —</small></div><div id="filters" class="row tools"></div><div id="rows"></div></div>'+
 '<details class="card"><summary>核对统计范围与暂未纳入的记录</summary><p>'+s.first+' 至 '+s.latest+'。按平台课次归类，历史第二课沿用平台映射。独立词单 '+s.unmapped+' 次已计入总量，尚无唯一课次。没有提交的课次不计零分。'+(s.old!=null?'早期英语记录 '+s.old+' 条。':'')+'</p>'+
 Object.entries(s.excluded).map(([k,n])=>'<p>'+k+'　'+n+' 条</p>').join('')+'<p>班级及姓名匹配不等于学籍核验。疑似同名学号冲突的记录单列，未删除原数据。语法与写作分别统计，未变更正式成绩。</p></details>'
 rows()
 if(db.syncing)watchSync()
}
function rows(){
 const cl=classes().filter(c=>staff==='all'||db.classes[c].teachers.includes(staff))
 $('#filters').innerHTML=select('staff',[['all','全部教师'],...names116(db.summary.teachers).map(x=>[x,x[0].toUpperCase()+x.slice(1)])],staff)+select('filterC',[['all','全部班级'],...pairs(cl)],filterC)+select('filterL',[['all','全部课次'],...lessons()],filterL)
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
   (qr?'<div class="row"><img class="roomcode" src="'+qr.image+'" alt="本轮课堂二维码"><div style="flex:1;min-width:170px"><a class="btn" href="'+esc(qr.url)+'" target="_blank" rel="noopener">打开学生页 ↗</a> '+go('fullQr','放大投屏')+''+board58(r,qr)
+'<p>请本班学生扫码，在同一浏览器完成两次作答。本轮 8 小时内有效。</p></div></div>':'')+'<small>每5秒刷新。同一浏览器在本轮只计一次初测和一次复测。请勿把匿名浏览器数当作学生名册人数。</small></section>'+
   '<div class="grid">'+r.questions.map((q,i)=>i===1&&r.step<2?'<section class="card"><div class="kicker">02　复测</div><h3>复测题已隐藏</h3><p>开始复测后显示。</p></section>':'<section class="card"><div class="kicker">'+(i?'02　复测':'01　初测')+'</div><h3>'+esc(q.stem)+'</h3><div id="stats'+i+'"></div></section>').join('')+'</div><div id="pair"></div>'
  if(qr)setup58(r,qr);if(r.l===8&&r.step>=2&&!r.rail56&&r.task!=='deck100')$('#pair').insertAdjacentHTML('afterend','<section class="card"><h2>'+(r.task==='safety'?'铁路实训中心安全体验日':'火车模型展')+' · 匿名改稿</h2>'+(r.writing?'<div id="queue"></div><div class="row">'+btn('点评本批待评稿','markQueue',r.id,'pri')+btn('查看作品与复核','nav',5)+'</div><p id="markStatus" class="muted">点评会将学生提交的匿名英文练习交给 DeepSeek。学生在同一页面查看反馈和修改。请等改稿完成再结束本轮。</p>':r.step===2?'<p>答完复测即可写作。沿用本轮二维码，每人最多三稿。只提交虚构的练习内容，不填个人信息。</p>'+btn('开启本轮匿名写作','enableWriting',r.id,'pri'):'本轮未安排改稿。')+'</section>')
  if(r.rail56&&r.step<3)$('#roomview').querySelector('h2').textContent+=' · '+r.rail56.title
  if(r.step===3&&r.rail56)$('#roomview').insertAdjacentHTML('afterbegin','<section class="card between"><div><b>本轮复盘</b><p>'+esc(r.summary68?.tip||'本轮没有足够的配对记录。')+'</p></div>'+btn('查看课后复盘','reflect68',r.id,'pri')+'</section>')
 if(r.comment)$('#pair').insertAdjacentHTML('beforebegin','<section class="card"><h2>本轮讲评</h2><p>'+esc(r.comment)+'</p></section>')
  if(r.step===1)$('#pair').insertAdjacentHTML('beforebegin','<section class="card" id="explain"><h2>根据初测结果调整讲评</h2><p class="muted">至少3份初测回答后，可根据选项分布生成新的讲评与同考点复测题。确认采用前保留原题。</p>'+btn('生成讲评与复测题','explain',r.id,'pri')+'<div id="proposal"></div></section>')
  update(r)
 }
 function update(r){
  if(!$('#pair'))return
  if($('#queue'))$('#queue').textContent='待评 '+r.waiting+' 份 · 已有点评 '+r.graded+' 组'
  r.questions.forEach((q,i)=>{
    const z=r.results[i],visible=i===0?r.step>=1:r.step===3
    if(!$('#stats'+i))return;$('#stats'+i).innerHTML='<p class="muted">'+z.n+' 份回答　答对 '+z.correct+' 份　'+pct(z.correct,z.n)+'</p>'+q.choices.map((v,k)=>'<p>'+('ABCD'[k])+'. '+esc(v)+'</p>'+bar(visible&&k===q.key?'参考答案':'选择分布',z.counts[k],z.n,z.counts[k]+' 份',visible&&k!==q.key)).join('')+(visible?'<div class="notice">'+esc(q.reason)+'</div>':'')
  })
  $('#pair').innerHTML=intervention(r)+practiceStats(r.extension)+showMetrics(r)+'<div class="card"><h2>同一批参与者的变化</h2>'+(r.paired?'<p>两次均作答 '+r.paired+' 组。初测正确 '+r.before+' 组，复测正确 '+r.after+' 组，答错后改对 '+r.up+' 组。</p>':'<p>两次都已作答后显示配对结果。</p>')+'</div>'
 }
 await publish();if(at!==sequence)return
 clearInterval(poll);let waiting114=false;if(tab===3)poll=setInterval(async()=>{if(waiting114||document.hidden||at!==sequence||tab!==3)return;waiting114=true;try{let d=await call('rooms',{room}),x=d.rooms.find(x=>x.id===room);if(at!==sequence||tab!==3||!x)return;if($('#displayQr')?.open){$('#displayQr').update58?.(x);return}if(x.step!==db.rooms.find(y=>y.id===room)?.step||db.ip!==d.ip){Object.assign(db,d);await publish()}else update(x)}catch{if(at===sequence&&tab===3)toast('暂时未能刷新，保留上次结果。')}finally{waiting114=false}},5000)
}
function outstanding(q){
 const done=new Set([...(db.done||[]).filter(([id])=>id===q.id).map(([,draft])=>draft),...db.reviews.filter(r=>r.id===q.id&&r.confirmed===true).map(r=>r.draft)])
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
 if(review==='class61')return db.pairs.filter(x=>x.c===one).sort((a,b)=>(byGap61(b)?.n??-1)-(byGap61(a)?.n??-1))
 const scoped=classes().includes(review)
 return db.pairs.filter(q=>!scoped||q.c===review)
}
function dataStatus(){
 const s=db.summary
 return '<div class="between" style="margin:14px 0;gap:8px"><small role="status" id="syncNote">'+esc(db.sync)+'　·　最近提交 '+esc(s.latest)+'</small><small>'+fmt(s.sub)+' 条记录　·　'+(s.unmapped?'待归课 '+fmt(s.unmapped)+' 条':'跟读已归课')+'</small></div>'
}
let reloading,background125=null

function comparison125(){
  if(window.isTrial99)return db.bins
  return db.bins.map(r=>({...r,...(r.clean125||{scored68:0,mean:null,pair56:null})}))
}
function end125(){return window.isTrial99?'模拟班级':'统计截至 '+(db.through125||'2026-12-31')}
let owner116='',lastError116=false,checking116=false
function signed116(){return owner116&&owner116===staffToken()}
function aggregateOk116(a){
 const s=a?.term100
 return Number.isFinite(a?.synced)&&Array.isArray(s?.skills)&&s.skills.length===6&&s.skills.every(v=>v&&(!v.n||Number.isFinite(v.first)&&Number.isFinite(v.last)))
}
function acceptAggregate116(a,touch=false){
 if(!signed116()||!aggregateOk116(a)||totals100?.synced>a.synced)return false
 totals100=a
 totalError100=false
 if(touch)lastPull100=a.stale||Date.now()-a.synced>60000?0:Date.now()-Math.max(0,Date.now()-a.synced)
 if(!window.isTrial99)window.saveCounts116?.(a)
 return true
}
function validate116(d){
 let code
 try{
  const key='july-speaking-lab.teacher-session.v1'
  code=JSON.parse(localStorage.getItem(key)||sessionStorage.getItem(key)||'null')?.code
 }catch{}
 if(!signed116()||!d?.staff?.code||!d.summary||!Array.isArray(d.bins)||!d.classes||Array.isArray(d.classes)||typeof d.classes!=='object'||!Array.isArray(d.rooms)||
   !window.isTrial99&&code&&String(code).toLowerCase()!==String(d.staff.code).toLowerCase()||
   db&&(db.staff.code!==d.staff.code||Number(db.syncedMs||0)>Number(d.syncedMs||0)))
    throw Error('本次学情未更新，请核对教师账号后重试。')
 return d
}
function loaded116(d){
 homeRead114=Date.now()
 lastError116=false
 if(!window.isTrial99&&acceptAggregate116(d.aggregate116,true))paintTotals100()
}
function notice116(){
 const stage=reloading||checking116||homeReq114?'后台更新中 · 可继续操作':lastError116?'未能同步 · 保留上次统计':''
 for(const id of ['#sync89','#syncInfo','#syncNote','.work79>header>div:last-child>small']){
  const b=$(id)
  if(!b)continue
  if(stage){
   if(b.dataset.previous116==null)b.dataset.previous116=b.textContent
   b.textContent=(db.sync||'已读取')+' · '+stage
  }else if(b.dataset.previous116!=null){
   b.textContent=b.dataset.previous116
   delete b.dataset.previous116
  }
 }
 for(const b of scope.querySelectorAll('[data-go="update"],[data-report="sync"],[data-do="sync"]')){
  if(reloading){
   if(b.dataset.refresh116==null)b.dataset.refresh116=b.innerHTML
   b.textContent='同步中…';b.disabled=true;b.setAttribute('aria-busy','true')
  }else if(b.dataset.refresh116!=null){
   b.innerHTML=b.dataset.refresh116;delete b.dataset.refresh116;b.disabled=false;b.removeAttribute('aria-busy')
  }
 }
}
function syncDesk(){
 if(reloading)return reloading
 if(!signed116())return Promise.reject(Error('账号已切换，请重新打开教师工作台。'))
 const view=sequence
 lastError116=false
 const inFlight=background125
  reloading=(inFlight?inFlight.then(ok=>ok?call('home'):call('sync',{reuse125:true})):call('sync',{reuse125:true})).then(d=>{
  applyData(d)
  return d
 }).catch(err=>{lastError116=true;throw err}).finally(()=>{
  reloading=null
  if(!lastError116&&view!==sequence&&checkView116())updateView116()
  notice116()
 })
 notice116()
 return reloading
}
function summaryPage116(){
 return !!(db&&signed116()&&!document.hidden&&navigator.onLine!==false&&!stationShown98()&&
   (tab===14&&$('#snapshot89')||tab===0&&$('#syncInfo')||tab===10&&[0,1,2,3].includes(panel79)&&$('#panel79')))
}
function checkView116(){
 return summaryPage116()&&!scope.querySelector('dialog[open]')&&!document.querySelector('dialog[open]')&&
  !scope.activeElement?.matches('input,textarea,[contenteditable=true]')
}
function updateView116(){
 if(tab===14){paint114();updatePhase100();return}
 if(tab===0){home();return}
 if(tab===10){
  const el=$('.work79>header>div:last-child>small')
  if(el){el.textContent=db.sync||'';delete el.dataset.previous116}
  draw79()
 }
}
function checkOwner116(){
 if(!owner116||signed116()||window.isTrial99)return
 window.clearCounts116?.()
 document.getElementById('desk-host')?.setAttribute('hidden','')
 document.documentElement.classList.add('warm93')
 location.reload()
}
window.addEventListener('storage',event=>{if(!event.key||event.key==='july-speaking-lab.teacher-session.v1')checkOwner116()})
window.addEventListener('pageshow',checkOwner116)
window.addEventListener('focus',checkOwner116)


function status61(){
 const origin=db.classes[one]?.origin
 const awaiting=db.pairs.filter(q=>q.c===one&&outstanding(q).length)
 const stats=origin?'<div class="grid four">'+[['正式成绩库','formal','任务提交记录'],['身份待核','pending','暂作课堂分析'],['其他教学记录','other','单独统计'],['学情问卷','survey','不计入平时分']].map(([t,k,n])=>card(t,origin[k],n)).join('')+'</div>':'<p>本班暂无来源统计。</p>'
 return '<details class="card" id="origin61" '+(l===8?'open':'')+'><summary style="cursor:pointer"><b>'+esc(one)+' · 学期记录来源</b>　<span>同文分差待核 '+awaiting.length+' 组</span></summary>'+stats+
 '<div class="between"><small>按提交记录计数。匿名随堂练习单列，未计入以上各项。</small>'+(awaiting.length?btn('复核本班分差 →','local61','','pri'):'')+'</div></details>'
}
function byGap61(q){
 const open=outstanding(q)
 return open.map(([i,j])=>{
   const diff=q.spreads?.[q.alerts.findIndex(t=>t[1]===j)]
   return {i,j,diff,n:diff?Math.abs(diff[1]-diff[0]):-1}
 }).sort((x,y)=>y.n-x.n)[0]
}
function label61(q){
 const pair=byGap61(q)
 if(!pair)return reviewStatus(q)
 const hint=pair.diff?' · '+pair.diff[0]+' → '+pair.diff[1]+'（差 '+pair.n+' 分）':''
 return '第 '+(pair.i+1)+'、'+(pair.j+1)+' 稿'+hint+' · '+reviewStatus(q)
}
function local61(){
 return db.pairs.filter(q=>q.c===one&&outstanding(q).length).sort((a,b)=>byGap61(b).n-byGap61(a).n)
}
function diff61(e,i,j){
 if(!e.alerts.some(([x,y])=>x===i&&y===j))return ''
 const a=e.drafts[i],b=e.drafts[j]
 const rubric=a.rubric.flatMap(([s],k)=>s!==b.rubric[k][0]?[names[k]+' '+s+' → '+b.rubric[k][0]]:[])
 return '<div class="notice attention"><b>同文分差 · 第 '+(i+1)+' 稿和第 '+(j+1)+' 稿相差 '+Math.abs(a.points-b.points)+' 分</b><p>'+esc(rubric.join('　'))+'</p>请根据分项核对右侧版本，复核意见单独保存。原始分数保留，本组不作进步证明。</div>'
}

function writing(){
 let cl=classes().filter(c=>db.classes[c].ids.length)
 let all=cl.flatMap(c=>db.classes[c].ids)
 const flags=db.pairs,queue=flags.filter(q=>outstanding(q).length)
 let list=review==='class61'?local61():review==='pendingFlags'?queue:review==='flags'?flags:review==='five'?flags.filter(e=>db.notes[e.id]):review==='edited'?all.filter(r=>r.changed):review==='all'?all:all.filter(e=>e.c===review&&(filterWeak===-1||e.weak.includes(filterWeak)))
 const seen=new Set(db.reviews.map(r=>r.id))
 app.innerHTML=title('写作轨迹与教师复核','信息栏 5 分，正文 5 分。教师复核只另存意见，原始分数与综合成绩不变。',btn('匿名试写与评分','trial','','pri'))+
 '<div class="grid four">'+card('写作分组',all.length,'共 '+db.summary.writing.sub+' 份提交')+card('多次提交',all.filter(x=>x.count>1).length,'每组保留全部版本')+card('同文分差',flags.length,'共 '+db.summary.anomalies+' 次评分不同')+card('分差复核完成',flags.length-queue.length,'共 '+flags.length+' 组 · 仅本人意见')+'</div>'+
 reviewProgress(queueForView(),review==='class61'?one:classes().includes(review)?review:'所辖班级')+'<div class="notice attention">同一课堂身份、同一题目及评分版本、五栏和正文完全相同，系统给出的正文分数却不同。此类分差单独标记，不能作为进步证据。</div>'+
 '<div class="card"><div class="row tools">'+select('review',[['class61','本班待核 · '+one+'（'+local61().length+'）'],['pendingFlags','待复核的同文分差（'+queue.length+'）'],['flags','全部同文分差'],['five','最初核查的 5 组'],['edited','正文发生变化'],['all','全部作品'],...pairs(cl)],review)+'<span>'+list.length+' 组</span>'+(filterWeak>=0?btn('清除分项筛选 ×','clearWeak'):'')+'</div>'+
 table(['班级','作品','版本数','首稿正文 / 5','末次正文 / 5','标记',''],list.map(e=>[e.c,e.index,e.count,e.first,e.last,[label61(e),e.mixed?'跨身份待核':'',!e.alerts.length&&seen.has(e.id)?'已有意见':''].filter(Boolean).join(' · ')||'—',btn('逐稿对照','view',e.id)]))+'</div>'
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
 diff61(e,i,j)+(e.alerts.length?reviewProgress(queueForView(),review==='class61'?one:classes().includes(review)?review:'所辖班级'):'')+(e.mixed?'<div class="notice attention">该组跨不同课堂身份，需核实名册后再判断是否为同一学生。</div>':'')+
 (db.notes[e.id]?'<div class="notice">初步复核　'+esc(db.notes[e.id])+'</div>':'')+
 (e.alerts.length?'<div class="row tools">定位分差 '+e.alerts.map(([x,y])=>btn((outstanding(e).some(p=>p[1]===y)?'待核 · ':'已核 · ')+'第'+(x+1)+'稿 ↔ 第'+(y+1)+'稿','pair',x+','+y)).join('')+'</div>':'')+
 '<div class="grid">'+[a,b].map((d,k)=>'<section class="card">'+select('ver'+k,options,k?j:i)+'<p>'+esc(d.tier||'')+'　信息 '+d.blank+'/5　正文 '+d.points+'/5　合计 '+d.total+'/10</p><div class="essay">'+text[k]+'</div><details><summary>核对五项填答</summary>'+d.feedback.map(f=>'<p>'+esc(f[0])+'　'+esc(f[1])+'　'+(f[2]?'✓':'待核')+'</p>').join('')+'</details><h3 class="pad">AI 原点评</h3><p>'+esc(d.overall)+'</p>'+d.rubric.map(([v,m,s],idx)=>'<div class="line"><b>'+names[idx]+'　'+v+' / '+m+'</b><p class="muted">'+esc(s)+'</p></div>').join('')+d.tips.map(t=>'<p>'+esc(t[0])+' → '+esc(t[1])+'<br><small>'+esc(t[2])+'</small></p>').join('')+'<p>'+esc(d.next)+'</p>'+(d.reason?'<div class="notice">修改理由　'+esc(d.reason)+'</div>':'')+'</section>').join('')+'</div>'+
 '<section class="card"><p class="notice">复核依据为原稿、五栏信息和正文四项评分。请核对证据后逐项给分，说明具体理由。暂存意见不结案，最终确认后移出待核队列。原始成绩不变。</p><h2>复核右侧第 '+(j+1)+' 稿</h2><div class="grid four">'+b.rubric.map(([v,m],k)=>'<label>'+names[k]+' / '+m+'<input type="number" id="score'+k+'" min="0" step="0.5" max="'+m+'" value="'+v+'"></label>').join('')+'</div><label>复核依据<textarea id="reason" maxlength="400" placeholder="引用原句，简要说明保留或调整分数的原因。"></textarea></label>'+((e.finals||[]).some(t=>t.draft===b.id)?'<div class="notice">教师已确认正文 '+e.finals.find(t=>t.draft===b.id).points+' / 5　·　'+esc(e.finals.find(t=>t.draft===b.id).reason)+'</div>':btn('另存复核意见','reviewSave',b.id)+btn('最终确认正文分','reviewFinal',b.id,'pri'))+db.reviews.filter(r=>r.id===e.id).map(r=>'<div class="line">第 '+(1+e.drafts.findIndex(d=>d.id===r.draft))+' 稿 · '+r.time+'　原 '+r.old+' 分 → '+(r.confirmed?'教师确认 ':'复核 ')+r.points+' 分　'+esc(r.reason)+'</div>').join('')+'</section>'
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
 if(k==='compare')return openCompare98()
 if(k==='reflect68'){await render(12);await railWidget.summary68(v);return}
 if(k==='local61'){l=8;review='class61';filterWeak=-1;await show(4)}
 if(k==='flags'){l=8;review='flags';filterWeak=-1;await show(4)}
 if(k==='prep'){const [c,n]=v.split('|');one=c;l=+n;await show(2)}
 if(k==='weak'){const [c,n]=v.split('|');one=c;review=c;filterWeak=+n;await show(4)}
 if(k==='clearWeak'){filterWeak=-1;writing()}
 if(k==='csv')await call('csv',{},'公共英语_全课班级明细.csv')
 if(k==='sync'){await syncDesk();if(tab===0)home()}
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
 if(k==='view'){const at=++sequence;const d=await call('draft',{id:v});if(at!==sequence)return;const pair=byGap61(db.pairs.find(q=>q.id===d.id)||d);drafts(d,...(pair?[pair.i,pair.j]:[]));window.scrollTo(0,0)}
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
const allowedDays=()=>[...db.summary.lessons.map(u=>+u.l),...(db.rooms||[]).map(x=>x.l)].filter(x=>x>0)
const schoolDays=()=>[...new Set([...Array.from({length:16},(_,i)=>i+1),...allowedDays(),...topic69.map(x=>x[2]),...(catalog?.units||[]).flatMap(u=>u.lessons.map(x=>(u.number-1)*3+x))])].sort((a,b)=>a-b)
const allowedClasses=()=>[...new Set([...((db.assigned||[]).filter(x=>x&&!x.includes('测试'))),...classes(),...(db.classDirectory98||[]).map(row=>row.c)])]
const currentRows=()=>db.bins.filter(x=>x.c===one&&+x.l===+l)
const currentRooms=(list=db.rooms)=>list.filter(x=>x.c===one&&+x.l===+l)
const classroomKey=()=>one+'|'+l
const storage={read:k=>{try{return JSON.parse(sessionStorage.getItem(k)||'null')}catch{}},write:(k,x)=>{try{sessionStorage.setItem(k,JSON.stringify(x))}catch{}}}
const unitAt=v=>({unit:Math.ceil(v/3),lesson:((v-1)%3)+1})
const courseLink=()=>classroom+'?unit='+unitAt(l).unit+'&lesson='+unitAt(l).lesson+'&mode=course'
let catalog,lastView=14,sequence=0,selectedLesson,flashTimer,speechStop=()=>{}
const namesByLesson={1:'校园生活与自我介绍',2:'英语结构与校园表达',3:'词汇与阅读理解',6:'时间管理与阅读',7:'和 Alex 练口语',8:'被动语态与海报写作',9:'课外活动与成长',10:'春运志愿者 · 车站听力',11:'B 级词汇与结构',12:'B 级阅读',13:'B 级翻译与写作',14:'职业英语 · 四组跟读与职业对话'}
const escLesson=()=>esc(namesByLesson[l]||currentRows()[0]?.title||'公共英语')
const moreIcon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>'
const icons={
 network98:'M5 8a3 3 0 1 0 0-6 3 3 0 1 0 0 6M19 15a3 3 0 1 0 0-6 3 3 0 1 0 0 6M5 22a3 3 0 1 0 0-6 3 3 0 1 0 0 6M8 5h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8M12 12h4',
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
function comparisonHome117(){
 const rows=directoryRows98(),scope117=new Set(rows.map(x=>x.c))
 const current=db.bins.filter(x=>scope117.has(x.c)&&+x.l===+l&&x.sub>0)
 const active=new Set(current.map(x=>x.c))
 const own=current.filter(t=>t.c===one)
 const label=esc(one)+' · '+lesson(l)
 return '<section class="card"><h2>'+label+'</h2><p class="muted">'+active.size+' / '+scope117.size+' 个班有本课提交</p>'+(own.length?own.map(x=>bar(esc(x.title),x.sub,Math.max(...own.map(y=>y.sub)),fmt(x.sub)+' 次')).join(''):'<p>本班本课暂无提交。</p>')+'<div class="row pad">'+btn('班级对比 →','compare','','pri')+(db.summary.paired?btn('复核 '+db.summary.paired+' 组写作分差','flags'):'')+'</div></section>'
}
const teachCtx=()=>({c:one,l})
const frozen=new URLSearchParams(location.search)
function remember(){
 if(one&&l>0)storage.write(dataKey(),{c:one,l,v117:true})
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
const style69=document.createElement("style");style69.textContent=".desk .hall69{margin:16px auto 22px;max-width:1190px;font-family:\"Microsoft YaHei\",Arial,sans-serif;color:#153940}\n.desk .hall69 button,.desk .hall69 select{font:inherit;cursor:pointer}\n.desk .hall69 a{color:#0a6259;text-decoration:none;font-weight:650}\n.desk .hero69{display:grid;grid-template-columns:1.05fr 1fr;border-radius:24px;background:#0c383e;color:#fff;overflow:hidden;position:relative;align-items:stretch;box-shadow:0 12px 34px #183c3e0b}\n.desk .hero69>div{padding:35px 0 32px 38px;z-index:1}\n.desk .hero69>img{height:100%;width:100%;position:absolute;right:0;top:0;width:54%;object-fit:cover;object-position:55% 48%;mask-image:linear-gradient(to right,transparent,#000 25%)}\n.desk .hero69 small{font-size:13px;letter-spacing:.12em;color:#aedbd0;font-weight:550}\n.desk .hero69 h1{font-size:clamp(26px,2.8vw,37px);font-weight:700;color:white;letter-spacing:.02em;line-height:1.4;margin:12px 0 23px}\n.desk .fields69{display:flex;gap:10px;flex-wrap:wrap}\n.desk .fields69 label{margin:0;font-size:13px;color:#c2dfdb;display:grid;gap:5px}\n.desk .fields69 select{font-size:15px;font-weight:650;padding:0 10px;background:#fcfffe;border-radius:10px;height:44px;min-width:95px;color:#183844;border:none;max-width:240px}\n.desk .subtitle69{display:flex;color:#ffcf8a;gap:10px;align-items:center;font-size:14px;margin-top:22px}\n.desk .subtitle69 i{height:2px;background:#ffcb80;width:60px;position:relative}\n.subtitle69 i:before,.subtitle69 i:after{content:\"\";width:7px;height:7px;border-radius:50%;background:#ffcb80;position:absolute;top:-2.5px}\n.subtitle69 i:after{right:0}\n.desk .stops69{display:grid;grid-template-columns:repeat(3,1fr);gap:19px;position:relative;margin:24px 0 18px}\n.desk .stops69>button{display:flex;align-items:stretch;text-align:left;flex-direction:column;padding:22px 25px 24px;background:#fff;border:1px solid #d8e4e0;color:#173e44;border-radius:20px;transition:box-shadow .22s,border-color .2s,transform .2s;white-space:normal}\n.desk .stops69>button:hover,.desk .stops69>button:focus-visible{transform:translateY(-3px);border-color:#14776c;box-shadow:0 9px 20px #16433b12}\n.desk .route69{display:flex;align-items:center;gap:12px;--color:#006758;--paper:#e0f5ee}\n.stops69>button:nth-child(2) .route69{--color:#954719;--paper:#ffefd9}.stops69>button:last-child .route69{--color:#315582;--paper:#e6effb}\n.desk .route69 i{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:var(--paper);color:var(--color)}\n.desk .route69 i svg{width:24px;height:24px}.desk .route69 small{color:var(--color);font:700 13px/1.4 Consolas,monospace;letter-spacing:.1em}\n.desk .route69:after{content:\"\";height:2px;background:var(--paper);flex:1}\n.desk .stops69 strong{display:flex;align-items:center;justify-content:space-between;color:#12333c;font-size:24px;margin:13px 0 4px}\n.desk .stops69 strong svg{width:22px;height:22px;color:#41736b}\n.desk .stops69 span:last-child{font-size:14px;line-height:1.6;color:#52686a}\n.desk .links69,.links69>div,.more69,.status69{display:flex;gap:8px 22px;flex-wrap:wrap;align-items:center}\n.desk .links69{justify-content:space-between;background:#e7efea;padding:13px 22px;border-radius:13px;font-size:15px}\n.desk .links69 button,.desk .more69 button,.desk .status69 button{background:none;padding:5px 0;border:0;color:#145b52;font-weight:650}\n.desk .links69 button:hover,.desk .links69 a:hover,.old69 summary:hover{text-decoration:underline}\n.desk .old69{background:transparent;margin:18px 2px;border:none;font-size:14px}.desk .old69 summary{cursor:pointer;color:#375656;font-weight:550}\n.desk .status69{font-size:13px;color:#52676a}.desk .status69 a{margin-left:auto;font-size:13px;font-weight:500}\n.desk .line73{padding:12px 16px;background:#fff1d9;margin:8px 0;border-radius:12px;color:#67390f}\n.desk .line73 a{color:inherit;text-decoration:underline}\n.desk:has(.hall69:not([hidden])) #app:not([hidden]){max-width:none}\n@media(max-width:1080px){.desk .hero69>div{padding:26px}.desk .hero69>img{width:49%}.desk .hero69{grid-template-columns:1.18fr 1fr}.desk .fields69 select{font-size:14px}}\n@media(max-width:760px){.desk .hero69{grid-template-columns:1fr;border-radius:18px}.desk .hero69>div{padding:19px 17px}.desk .hero69>img{position:relative;width:100%;height:125px;object-position:center 55%;mask-image:none;grid-row:1}\n.desk .hero69 h1{margin:4px 0 11px;font-size:23px}.desk .hero69 small{font-size:11px}.desk .fields69{gap:7px}.desk .fields69 label{flex:auto;font-size:12px}.desk .fields69 select{font-size:14px;max-width:100%;width:100%;height:39px;padding:0 6px}.desk .subtitle69{margin-top:11px;font-size:13px}\n.desk .stops69{grid-template-columns:1fr;gap:9px;margin:12px 0}.desk .stops69>button{display:grid;grid-template-columns:54px 1fr;align-items:center;gap:2px 10px;padding:13px 16px;border-radius:15px}.desk .route69{grid-row:1/3;justify-content:center}.desk .route69:after,.desk .route69 small{display:none}.desk .stops69 strong{margin:0;font-size:19px}.desk .stops69 span:last-child{font-size:13px}.desk .links69{padding:12px 14px;gap:6px}.desk .links69>div{width:100%;justify-content:space-between;font-size:14px;gap:6px}.desk .links69 a{font-size:14px}.desk .status69 a{margin-left:0}}\n@media(prefers-reduced-motion:reduce){.desk .stops69>button{transition:none}}\n\n.desk .stops69>button{position:relative}.desk .stops69>button:not(:last-child):after{content:'';width:19px;background:#89aca3;height:3px;position:absolute;top:43px;left:100%}@media(max-width:760px){.desk .stops69>button:not(:last-child):after{top:100%;height:10px;left:42px;width:3px}}\n.desk:has(.hall69) #topnav{justify-content:center}.desk #topnav [data-go='14']{font-weight:700}";scope.append(style69)
const topic69=[[0,"自我介绍与跟读",1,0,"Unit 1 · Self-introduction"],[0,"动词时态",2,1,"时态练习"],[0,"阅读定位",3,2,"Unit 1 · 阅读理解"],[1,"时间管理短语",6,3,"阅读 · 词组匹配"],[1,"观点与例证",6,4,"What Is Time? · 时间主题阅读"],[2,"邀请与回应",7,5,"与 Alex 对话 · 社团邀请"],[2,"一般将来时被动",8,8,"校园开放日 · 火车模型展海报"],[2,"活动时间表达",8,9,"校园开放日 · 海报时间栏"],[2,"海报信息组织",8,10,"校园开放日 · 海报正文"],[2,"课外活动与成长",9,6,"Extracurricular Activities · 阅读"],[3,"车站服务应答",10,7,"春运志愿服务 · 站内接话"],[3,"词汇与结构",11,-11,"PRETCO · Vocabulary and Structure"],[3,"阅读理解",12,-12,"PRETCO · Reading"],[3,"翻译与写作",13,-13,"PRETCO · Translation and Writing"]]
const signs71=[
 [/信号/,'M9 4h6a2 2 0 012 2v8a2 2 0 01-2 2H9a2 2 0 01-2-2V6a2 2 0 012-2Zm3 12v5m-4 0h8M12 7.5h.1M12 12.5h.1'],
 [/储能|电气/,'M5 6h14v13H5ZM8 6V4m8 2V4m-3 4-3 5h4l-3 4'],
 [/无人机/,'M8 8h8v8H8ZM4 4l4 4m8 0 4-4M8 16l-4 4m12-4 4 4M2 5h4m12 0h4M2 19h4m12 0h4'],
 [/人工智能|智能控制|机电/,'M5 5h14v14H5Zm4 4h6v6H9ZM8 2v3m8-3v3M8 19v3m8-3v3M2 8h3m-3 8h3m14-8h3m-3 8h3'],
 [/运营|酒店/,'M3 6h18v4a2 2 0 000 4v4H3v-4a2 2 0 000-4ZM15 6v3m0 3v1m0 3v2'],
 [/测量|铁工/,'M2 19h20M3 16l9-12 9 12M7 10h10m-5-5v14'],
 [/汽车/,'M3 16V9l4-5h10l4 5v7H3Zm2 0v3m14-3v3M3 9h18M7 12h1m8 0h1'],
 [/制造/,'M3 18h18M5 18a4 4 0 118 0M11 18a4 4 0 118 0M4 7h16l-2 5H6ZM8 7V4m8 3V4'],
 [/.*/,'M8 3h8a3 3 0 013 3v11H5V6a3 3 0 013-3ZM5 11h14M12 3v8M8 17l-4 5m12-5 4 5M6 20h12M8 14h1m6 0h1']
]
function marker71(major){
 const shape=signs71.find(([rx])=>rx.test(major.name))[1]
 return '<span class="marker71"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shape+'"/></svg>'+esc(major.name)+'　·　'+esc(major.scenario)+'</span>'
}

// Keep the classic course board, lesson graph and per-teacher tools reachable from the new landing page.
let selected69=null,route69=''
const backup73='https://cloudbase-d3gxxe4l88c3d5907-1431364187.tcloudbaseapp.com'
const primary73='https://1274526084-dot.github.io'
const backupHref73=(location.origin===backup73?primary73:backup73)+classroom
const ownChoice69=()=>storage.read('english.map52.'+db.staff.code)?.topic
const group69=()=>topic69.map((x,k)=>({title:x[1],n:x[2],k})).filter(x=>x.n===l)

// Regular updates share the public aggregate's existing refresh lock. A full
// staff sync is reserved for manual updates, never used by this home timer.
let homeReq114=null,homeRead114=0,phaseAt114=0,live114=false,again114=0
function visible114(){
 return tab===14&&db&&!document.hidden&&navigator.onLine!==false&&$('#snapshot89')&&!stationShown98()
}
function paint114(){
 if(tab!==14||!$('#snapshot89'))return
 const old=$('#snapshot89'),a=scope.activeElement
 const key=old.contains(a)?a?.dataset:null
 old.outerHTML=panel89()
 const selector=key?.home95?'[data-home95="'+key.home95+'"]':key?.go?'[data-go="'+key.go+'"]':key&&('growth92'in key?'[data-growth92]':'openCompare98'in key?'[data-open-compare98]':'')
 if(selector)$('#snapshot89')?.querySelector(selector)?.focus({preventScroll:true})
 if($('#syncInfo'))$('#syncInfo').textContent=db.sync||''
}
function pullHome114(force=false){
 if(!checkView116()||homeReq114||reloading)return
 const trial=!!window.isTrial99,last=Date.now()-homeRead114
 if(!force&&(trial?last<62000:!(totals100?.synced>db.syncedMs)))return
 if(last<12500&&!force)return
 const auth=staffToken(),before=db
 homeRead114=Date.now()
 homeReq114=call('home').then(d=>{
  if(auth!==staffToken()||before!==db||reloading||!checkView116())return
  if(!d?.summary||!Array.isArray(d.bins)||!d.classes||d.staff?.code!==before.staff?.code||Number(d.syncedMs)<Number(before.syncedMs)||!Array.isArray(d.rooms))throw Error()
  if(scope.querySelector('dialog[open]')||document.querySelector('dialog[open]'))return
  const origin=one
  applyData(d)
  if(origin!==one){render(tab);return}
  updateView116()
 }).catch(()=>{
  if(signed116()&&summaryPage116()){lastError116=true;notice116()}
 }).finally(()=>{homeReq114=null;notice116()});notice116()
}
function wake114(){
 if(!summaryPage116())return
 loadTotals100()
 pullHome114()
 if(visible114()&&Date.now()-phaseAt114>3500)updatePhase100()
}
function signal114(e){
 if(!['score','room','course','library'].includes(e.detail))return
 if(e.detail==='room'||e.detail==='library'){
  statusCache100.clear()
  if(visible114())updatePhase100()
  return
 }
 if(e.detail==='score'){
  clearTimeout(again114)
  // When an older course submits, respect the shared summary's one-minute
  // gate. The trial has its own isolated on-demand summary.
  const wait=window.isTrial99?650:Math.max(700,Math.min(61000,(db?.syncedMs||0)+61000-Date.now()))
  again114=setTimeout(()=>{
   if(!summaryPage116())return
   if(window.isTrial99)pullHome114(true)
   else if(Date.now()-Number(db.syncedMs||0)>60000)loadTotals100(true)
  },wait)
 }
}
document.addEventListener('yq-signal114',signal114)
document.addEventListener('visibilitychange',wake114)
window.addEventListener('pageshow',e=>{if(e.persisted)wake114()})
window.addEventListener('online',()=>{lastPull100=0;homeRead114=0;wake114()})
window.addEventListener('focus',wake114)
window.addEventListener('courseexit114',wake114)
setInterval(()=>{
 if(!summaryPage116())return
 if(visible114()&&Date.now()-phaseAt114>(live114?4500:34000))updatePhase100()
 if(Date.now()-lastPull100>=65000)loadTotals100()
 pullHome114()
},5000)


let phaseT91=0
 const desk92=document.createElement('style')
 desk92.textContent=".desk .hall69.t91{max-width:1230px;color:#113649}\n.desk .t91 .banner91{border-radius:24px;background:linear-gradient(118deg,#0a2037,#0f4151);box-shadow:0 10px 28px -20px #132f4d96}\n.desk .t91 .banner91:before{width:55%;background:linear-gradient(90deg,#0d3044 0%,transparent 59%),linear-gradient(0deg,#072c3b75,transparent 40%),url(/july-speaking-lab/assets/yq-classroom-v1.webp) center 42% / cover}\n.desk .t91 .banner91:after{content:\"\";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at left bottom,#138b8055,transparent 53%)}\n.desk .t91 .banner91>div{padding:26px 3% 23px}\n.desk .t91 .banner91 h1{font-size:clamp(24px,2.3vw,35px);letter-spacing:.015em;margin:10px 0 16px}\n.desk .t91 .banner91 .eyebrow92{display:flex;align-items:center;flex-wrap:wrap;gap:15px}\n.desk .t91 .banner91 .eyebrow92 small{font-size:12px;letter-spacing:.11em;color:#aeefde}\n.desk .t91 #snapshot89{margin:15px 0;gap:10px;border-color:#dae6e9;box-shadow:0 6px 26px #0b405008}\n.desk .t91 #snapshot89 button{padding:9px 14px}.desk .t91 #snapshot89 [data-growth92]{background:#067368;color:#fff}\n.desk .t91 .launch91{border-radius:0 0 22px 22px;grid-template-columns:minmax(0,2fr) minmax(280px,1.02fr);gap:0;min-height:196px}\n.desk .t91 .launch91>div{padding:25px 30px}\n.desk .t91 .launch91 h2{font-size:clamp(22px,1.85vw,27px);letter-spacing:.01em;margin:9px 0 6px}\n.desk .t91 .launch91 p{line-height:1.7;font-size:15px}\n.desk .t91 .launch91 aside{position:relative;isolation:isolate;background:linear-gradient(125deg,#0b3247,#125560);gap:3px;padding-left:30px}\n.desk .t91 .launch91 aside b{font:600 13px \"Microsoft YaHei UI\",sans-serif;letter-spacing:.07em;color:#98efda}\n.desk .t91 .launch91 aside p{font-size:14px;color:white}\n.desk .t91 .launch91 aside b:nth-of-type(2){color:#ffdd9d;margin-top:6px}\n.desk .t91 .launch91 aside:after{content:\"\";width:55%;position:absolute;right:0;bottom:0;height:70%;z-index:-1;opacity:.13;background:repeating-radial-gradient(ellipse at 100% 130%,transparent 0 10px,#89cbd2 11px, transparent 12px 17px);mask-image:linear-gradient(150deg,transparent 12%,black)}\n.desk .t91 .links69{background:#fff;border:1px solid #dce9eb;border-radius:16px;padding:12px 18px}\n.desk .t91 .phaseRail91 button[aria-pressed=true]{background:linear-gradient(180deg,transparent,#d6f0eb59)}\n.desk .t91 .phaseRail91 button b{font-size:18px}.desk .t91 .phaseRail91 button i{background:#dbebf1;color:#346172}\n.desk .t91 .phaseRail91 button[aria-pressed=true] i{background:#103f50;color:#fff;animation:glow91 2.4s infinite}\n.desk .t91 .acts91{gap:8px}.desk .t91 .acts91 button{font-size:14px;border-radius:10px;transition:background .24s,box-shadow .25s}\n.desk .t91 .acts91 button:first-child{background:linear-gradient(120deg,#067368,#09685f);color:white}\n.desk .t91 .acts91 button[data-go=\"12\"]{background:#0d384d;color:white}\n.desk .t91 .acts91 button[data-rail88=\"resume\"]{background:#f9e8c5;color:#65461d}\n.desk .t91 .launch91[data-part92=\"2\"] aside{background:linear-gradient(120deg,#162f50,#335583)}\n.desk .t91 .launch91[data-part92=\"1\"] aside{background:linear-gradient(115deg,#113d48,#116c67)}\n.desk .t91 .topic91{font-size:14px;line-height:1.6;margin-top:13px;display:flex;align-items:center;gap:12px;color:#fff1c8}\n.desk .t91 .topic91:before{content:\"\";height:2px;width:26px;background:#fbd27b}\n.desk .t91 .resume92{display:flex;align-items:center;gap:10px;margin-top:10px;color:#39586b;font-size:13px}\n@media(max-width:820px){.desk .t91 .launch91{grid-template-columns:1fr}.desk .t91 .launch91>div,.desk .t91 .launch91 aside{padding:19px}.desk .t91 .launch91 aside{display:grid;gap:9px 14px;grid-template-columns:auto 1fr}.desk .t91 .launch91 aside b:nth-of-type(2),.desk .t91 .launch91 aside p{margin:0}.desk .t91 #snapshot89 nav{display:grid;grid-template-columns:1fr 1.38fr 1.38fr;width:100%;gap:5px}.desk .t91 #snapshot89 nav button{font-size:13px;padding-inline:4px}}\n@media(max-width:600px){.desk .t91 .phaseRail91 button b{font-size:16px}.desk .t91 .banner91>div{padding:20px 17px}.desk .t91 .banner91 .eyebrow92{gap:5px;justify-content:space-between}.desk .t91 .banner91 .eyebrow92 small{font-size:10px}.desk .t91 .launch91 h2{font-size:21px}.desk .t91 .launch91>div p{font-size:14px}.desk .t91 .acts91 button{flex-grow:1;font-size:13px;padding-inline:10px}.desk .t91 .launch91 aside{padding:16px}.desk .t91 .banner91:before{opacity:.4}.desk .t91 #snapshot89{padding:13px 17px}.desk .t91 .topic91{font-size:12px}.desk .t91 .resume92{align-items:flex-start;flex-direction:column}}\n"
 scope.append(desk92)
const skin95=document.createElement('style');skin95.textContent=".term95,.term95 *{box-sizing:border-box}\n.term95{background:#fff;border:1px solid #dbe4e7;padding:18px 22px 20px;border-radius:20px;color:#173747;box-shadow:0 10px 38px -24px #193d5344;container-type:inline-size;margin:0 0 14px}\n.term95 header{display:flex;align-items:center;gap:12px;position:static;min-height:0;padding:0;margin:0 0 14px;background:none;border:none;box-shadow:none}\n.term95 header h2{margin:0;font-size:19px;letter-spacing:.01em;font-weight:780;line-height:1.32;color:#113848}\n.term95 header span,.term95 header em{font-weight:500;font-size:12px;line-height:1.6;color:#4f6974;font-style:normal}\n.term95 header .full95,.term95 header em{color:#08685e;margin-left:auto;border:none;padding:4px;background:none;font-weight:700;font-size:14px}\n.term95 .stations95{display:grid;grid-template-columns:3fr 3fr 3fr 4fr 3fr;gap:5px;align-items:stretch}\n.term95 .unit95{min-width:0;background:#f7f9fb;border-radius:13px;position:relative;padding:9px 0 10px}\n.term95 .unit95.picked95{background:color-mix(in srgb,var(--t95) 8%,white);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--t95) 22%,transparent)}\n.term95 .unit95 h3{font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px;justify-content:center;line-height:1.5;color:var(--t95);margin:0 0 8px}\n.term95 .unit95 h3 b{font:700 12px/1.6 system-ui;color:var(--t95)}\n.term95 .unit95>div{display:flex;position:relative}\n.term95 .unit95>div:before{content:\"\";position:absolute;height:3px;left:-3px;right:-3px;background:var(--t95);top:14px;opacity:.55}\n.term95 .unit95:first-child>div:before{left:16%}.term95 .unit95:last-child>div:before{right:16%}\n.term95 .unit95 button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:start;gap:6px;flex:1 1 0;padding:0;min-width:0;border:none;background:none;cursor:pointer;color:#425b67;border-radius:8px;font:600 12px/1.25 \"Microsoft YaHei\",system-ui;text-align:center}\n.term95 .unit95 button b{font-size:12px;font-weight:550;line-height:1.25;overflow-wrap:anywhere;padding:1px}\n.term95 .unit95 button span{display:grid;place-items:center;color:var(--t95);background:white;font:700 12px/1 system-ui;border:1.5px solid var(--t95);width:31px;height:31px;border-radius:50%;transition:transform .22s,box-shadow .3s}\n.term95 .unit95 button:hover span{transform:translateY(-2px);box-shadow:0 3px 0 var(--t95)}\n.term95 .unit95 button[aria-pressed=true] b{color:var(--t95);font-weight:800}\n.term95 .unit95 button[aria-pressed=true] span{background:var(--t95);color:#fff;box-shadow:0 0 0 3px white,0 0 0 5px color-mix(in srgb,var(--t95) 24%,transparent);animation:station95 .42s ease-out}\n.term95 .unit95 button.done95 b:after{content:\"\";display:block;height:3px;border-radius:4px;margin:4px auto 0;background:var(--t95);width:16px}\n.term95 button:focus-visible{outline:2px solid #2564a6;outline-offset:3px}\n@keyframes station95{from{transform:scale(.8)}65%{transform:scale(1.12)}to{transform:scale(1)}}\n@media(max-width:940px){.term95{padding:14px}}\n@container(max-width:855px){\n.term95 .stations95{grid-template-columns:1fr;gap:4px}\n.term95 .unit95{display:grid;grid-template-columns:100px 1fr;align-items:center;padding:6px 6px}\n.term95 .unit95 h3{gap:4px;justify-content:flex-start;margin:0 0 0 4px}\n.term95 .unit95>div:before{display:none}\n.term95 .unit95 button{flex-direction:row;align-items:center;justify-content:center;gap:3px}\n.term95 .unit95 button span{width:26px;height:26px;flex-shrink:0;font-size:11px}\n.term95 .unit95 button[aria-pressed=true] span{box-shadow:0 0 0 2px #fff}\n.term95 .unit95 button.done95 b:after{position:absolute;bottom:-3px}\n}\n@container(max-width:466px){\n.term95 header{margin:0 0 8px;gap:5px;flex-wrap:wrap}\n.term95 header h2{font-size:16px}\n.term95 header span{display:none}\n.term95 header em,.term95 header .full95{font-size:12px}\n.term95 .unit95{grid-template-columns:58px 1fr;padding:4px 0}\n.term95 .unit95 h3{display:grid;gap:0;font-size:11px;text-align:center;justify-content:center;line-height:1.4;margin:0}\n.term95 .unit95 h3 b{font-size:11px}\n.term95 .unit95 button{flex-direction:column;gap:1px}\n.term95 .unit95 button b{font-size:11px}\n.term95 .unit95 button span{width:23px;height:23px}\n.term95 .unit95>div:before{display:block;top:11px;left:14%!important;right:14%!important;height:2px}\n}\n@media(prefers-reduced-motion:reduce){.term95 button span{animation:none!important;transition:none!important}}\n@container(max-width:466px){\n.term95 .unit95{grid-template-columns:68px 1fr}\n.term95 .unit95 h3{white-space:nowrap;margin:0;padding:0;justify-items:center;align-items:center}\n.term95 .unit95 button b{font-size:11px;white-space:nowrap;letter-spacing:-.04em}\n}\n@container(max-width:310px){\n.term95 .unit95{grid-template-columns:55px 1fr}\n.term95 .unit95 h3,.term95 .unit95 button b{font-size:10px}\n}\n.desk .hall69.today95{max-width:1230px;color:#123749;display:grid;gap:15px;width:100%;margin:0 auto;padding:0}\n.today95 *{box-sizing:border-box;min-width:0}\n.today95 .term95{margin:0}\n.today95 :is(.top95,.switch95,.switch95 label,.pick95,.flag95,.signal95,.counts95,.kit95,.hi95,.last95){display:flex;align-items:center;gap:13px}\n.today95 .top95,.today95 .signal95{justify-content:space-between}\n.today95 .hi95{font-size:19px;font-weight:750;gap:18px}\n.today95 .hi95 small{color:#58717a;font:500 13px/1.5 inherit;font-size:13px;font-weight:500}\n.today95 .switch95 label,.today95 .pick95 label{color:#506974;font-size:14px;font-weight:600;gap:8px}\n.today95 .switch95 select,.today95 .pick95 select{color:#173949;background:white;border:1px solid #d6e2e3;height:41px;border-radius:10px;padding:0 22px 0 11px;font-size:15px;font-weight:700;width:auto;margin:0;cursor:pointer;max-width:100%}\n.today95 .pairTop95{display:grid;grid-template-columns:2fr 1fr;gap:15px}\n.today95 .intro95{isolation:isolate;position:relative;background:#0b2f40;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;overflow:hidden;color:white;min-height:265px;border-radius:21px;padding:27px 4%;scroll-margin-top:95px}\n.today95 .intro95:before{content:\"\";position:absolute;inset:0 0 0 22%;background:url(/july-speaking-lab/assets/yq-classroom-v1.webp) center 43% / cover;z-index:-2}\n.today95 .intro95:after{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#09283d 0%,#0a303f 25%,#0d3744ee 40%,#0b2a3770 67%,transparent 90%),linear-gradient(0deg,#032430bd,transparent 48%)}\n.today95 .intro95 h1{color:white;letter-spacing:.01em;max-width:77%;text-wrap:balance;font-size:clamp(23px,2.2vw,34px);line-height:1.26;font-weight:780;margin:16px 0 8px}\n.today95 .intro95 p{color:#e0f2ef;max-width:61%;font-size:15px;line-height:1.65;margin:0 0 20px;text-wrap:pretty}\n.today95 .flag95{color:#aff2dc;font-weight:700;font-size:14px}\n.today95 .flag95 span{border-radius:7px;padding:4px 10px;color:#ffde95;background:#ffcf7018;letter-spacing:.04em}\n.today95 .pick95{margin-top:auto;flex-wrap:wrap;gap:9px}\n.today95 .pick95 label{color:#e6f4f5;margin:0 6px 0 0}\n.today95 .pick95 button,.today95 .kit95 button,.today95 .report95 button,.today95 .last95 button{font-weight:700;border:0;border-radius:10px;padding:10px 16px;background:#ebf3f2;color:#20505b;font-size:15px;line-height:1.5}\n.today95 .pick95 button{background:#102f3c95;color:white;border:1px solid #ffffff80;backdrop-filter:blur(6px);padding:9px 16px}\n.today95 .pick95 button:first-of-type{background:#ffda88;color:#263847;border-color:#ffda88}\n.today95 #snapshot89,.today95 .steps95{background:#fff;border:1px solid #dce6e6;border-radius:20px;box-shadow:0 10px 36px -26px #1c43453d}\n.today95 .snap95{padding:16px 22px 18px;display:flex;height:100%;flex-direction:column;justify-content:space-between;gap:7px}\n.today95 .signal95 b{font-size:17px;display:flex;align-items:center;gap:8px}\n.today95 .signal95 i{height:9px;width:9px;border-radius:50%;background:#009c82;box-shadow:0 0 0 4px #ddf6ee}\n.today95 .signal95 button{color:#12655f;background:none;font-size:13px;padding:2px 4px}\n.today95 .counts95>div{flex:1;display:grid;gap:3px}\n.today95 .counts95>div+div{border-left:1px solid #dfebec;padding-left:18px}\n.today95 .counts95 strong{font-size:30px;line-height:1.1;letter-spacing:-.02em;font-weight:780;font-variant-numeric:tabular-nums}\n.today95 .counts95 div:first-child strong{color:#007b6c}\n.today95 .snap95 small{font-size:13px;line-height:1.5;color:#526c77}\n.today95 .snap95 #sync89{font-size:12px}\n.today95 .bars95{display:flex;gap:3px}\n.today95 .bars95 button{flex:1;display:grid;grid-template-rows:38px 14px;gap:4px;align-items:end;justify-items:stretch;margin:0;padding:0 1px;border:none;background:transparent;border-radius:0;font:500 11px/14px system-ui;color:#56707b}\n.today95 .bars95 i{height:var(--h);min-height:2px;background:#a2c8ce;border-radius:3px 3px 0 0;transition:background .2s}\n.today95 .bars95 button:hover i,.today95 .bars95 button[aria-pressed=true] i{background:#00776a}\n.today95 .bars95 button[aria-pressed=true] span{color:#00776a;font-weight:850}\n.today95 .report95{display:flex;gap:9px}\n.today95 .report95 button{flex:1;color:#10645b;font-size:14px;padding:8px 7px}\n.today95 .steps95{padding:0 22px 19px}\n.today95 .steps95 nav{display:flex;gap:25px;border-bottom:1px solid #e6ecef}\n.today95 .steps95 nav button{background:none;border:0;color:#5a717e;font-size:16px;padding:14px 3px;border-radius:0;border-bottom:3px solid transparent}\n.today95 .steps95 nav button[aria-pressed=true]{color:#016e62;border-color:currentColor;font-weight:800}\n.today95 .pair95{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin:16px 0}\n.today95 .pair95 p{margin:0;font-size:15px;line-height:1.65;display:flex;align-items:flex-start;gap:10px;color:#284957}\n.today95 .pair95 b{flex:none;padding:1px 7px;background:#ddf3e9;color:#116450;font-size:13px;border-radius:7px}\n.today95 .pair95 p+p b{background:#e9effc;color:#325295}\n.today95 .kit95,.today95 .last95{flex-wrap:wrap;gap:8px}\n.today95 .last95{margin-top:12px}\n.today95 .kit95 button:first-child{background:#123c4d;color:white}\n.today95 .links69>div{display:flex;flex-wrap:wrap;gap:10px}\n.today95 button:hover{filter:brightness(.955)}\n.today95 button:focus-visible{outline:3px solid #d18e29;outline-offset:2px}\n\n@media(max-width:1070px){\n.today95 .hi95 small{display:none}.today95 .pairTop95{grid-template-columns:minmax(0,1.8fr) minmax(294px,1fr)}.today95 .snap95{padding:14px}.today95 .pick95 label{font-size:0;gap:0;margin:0}\n.today95 .pick95 button{padding:9px}.today95 .pick95 select{padding:0 3px}.today95 .intro95 p{max-width:78%}\n}\n@media(max-width:820px){\n.today95 .top95{flex-wrap:wrap;position:relative;gap:9px}\n.today95 .switch95{width:100%;gap:10px}\n.today95 .switch95 rail-sound92{position:absolute;top:-6px;right:0;transform:scale(.9);transform-origin:top right}\n.today95 .switch95 label{flex:1 1 auto;gap:6px;font-size:13px}\n.today95 .switch95 label:first-child{flex-grow:2}\n.today95 .switch95 select{width:auto;flex:1;max-width:100%;padding:0 4px;height:37px;font-size:14px}\n.today95 .pairTop95,.today95 .pair95{grid-template-columns:1fr;gap:10px}\n.today95 .intro95{min-height:215px;padding:20px}\n.today95 .intro95 h1{margin:12px 0 7px}\n.today95 .intro95 p{font-size:14px;max-width:70%;margin-bottom:15px}\n.today95 .snap95{display:grid;grid-template-columns:1fr 1fr;gap:8px 15px;align-items:center}\n.today95 .snap95 .signal95{grid-column:1/-1}\n.today95 .snap95 .counts95 strong{font-size:23px}\n.today95 .snap95 .counts95{gap:4px}.today95 .counts95>div+div{padding-left:7px}\n.today95 .steps95{padding:0 14px 15px}\n.today95 .steps95 nav{justify-content:space-between;gap:2px}\n.today95 .steps95 nav button{font-size:14px}\n.today95 .kit95 button{font-size:13px;padding:9px 10px}\n}\n@media(max-width:560px){\n.desk .hall69.today95{gap:10px}\n.today95 .intro95{padding:16px}\n.today95 .intro95:before{inset:0 0 0 26%}\n.today95 .intro95:after{background:linear-gradient(90deg,#09283d 8%,#09283dee 37%,#09283d36 98%),linear-gradient(0deg,#062433 0%,transparent 70%)}\n.today95 .intro95 h1{font-size:22px;max-width:84%}\n.today95 .pick95{gap:6px;width:100%;display:grid;grid-template-columns:1fr 1fr}\n.today95 .pick95 label{grid-column:1/-1;gap:12px;font-size:13px}\n.today95 .pick95 label select{font-size:14px;height:36px;flex:1;padding:0 5px}\n.today95 .pick95 button,.today95 .report95 button{font-size:14px;padding:7px 9px}\n.today95 .snap95{display:flex;align-items:stretch;gap:6px}\n.today95 .bars95 button{grid-template-rows:27px 14px}\n.today95 .counts95>div{display:flex;align-items:center;gap:9px}\n.today95 .counts95>div+div{padding-left:12px}\n.today95 .switch95 label{font-size:0;gap:0}\n.today95 .snap95 #sync89{font-size:11px}\n}\n@media(prefers-reduced-motion:no-preference){.today95 .bars95 i,.today95 .intro95 h1{animation:rise95 .35s ease-out both;transform-origin:bottom}@keyframes rise95{from{opacity:.5;transform:translateY(3px)}}}\n.today95 .signal95 button{border:0;border-radius:7px;line-height:1.5;height:auto;min-height:0;padding:5px 10px;background:#edf5f5}\n.today95 .intro95 .pick95 label{display:flex;gap:9px;align-items:center}\n.today95 .pick95 select:focus-visible{outline:2px solid #f6ca75;outline-offset:1px}\n.today95 .pick95 select{max-width:215px}\n.today95 .intro95 h1{opacity:1;animation:none}\n.today95 .bars95 i{background:#86b8bf}\n.today95 .bars95 button[aria-pressed=true] i{min-height:3px}\n.today95 .switch95 label{white-space:nowrap;gap:7px}\n@media(max-width:1070px){.today95 .intro95 .pick95 label{gap:0}}\n@media(max-width:560px){\n.today95 .intro95 .pick95{display:grid;grid-template-columns:1fr 1fr;align-items:stretch;gap:10px}\n.today95 .intro95 .pick95 label{font-size:14px;gap:12px}\n.today95 .intro95 .pick95 label select{max-width:none}\n.today95 .switch95 label{gap:0}\n.today95 .switch95 select{max-width:60vw}\n.today95 .snap95 .bars95{gap:1px}\n.today95 .snap95 .bars95 button{padding:0 1px}\n.today95 .snap95 .counts95 strong{font-size:20px}\n.today95 .intro95 h1{font-size:21px}\n}\n";skin95.textContent+=".desk .hall69.hub97{gap:14px;padding:0 0 16px}\n.hub97 .pairTop95{grid-template-columns:minmax(0,1.6fr) minmax(370px,1fr);gap:16px}\n.hub97 .intro95{padding:24px 4%;border-radius:21px;background:#0a2b40;justify-content:flex-start;min-height:268px}\n.hub97 .intro95:before{display:none}\n.hub97 .intro95 .cover97{position:absolute;inset:0 0 0 auto;height:100%;width:62%;max-width:none;object-fit:cover;z-index:-2;animation:enter97 .45s ease both}\n.hub97 .intro95:after{background:linear-gradient(90deg,#09293e 0%,#0a2d40 38%,#0a3044b5 53%,transparent 88%),linear-gradient(0deg,#001b30b0 0%,transparent 54%)}\n.hub97 .intro95 h1{max-width:63%;margin:15px 0 8px;font-size:clamp(24px,2vw,32px);line-height:1.32;letter-spacing:0}\n.hub97 .intro95 p{color:#dcefe9;font-size:14px;max-width:61%;margin-bottom:12px}\n.hub97 .pick95 label{display:flex;max-width:100%;font-size:0;gap:0;margin:0}\n.hub97 .pick95 select{max-width:215px;font-size:14px;height:41px}\n.hub97 .pick95 button{padding:0 13px;display:inline-flex;align-items:center;justify-content:center;gap:7px;font-size:14px;min-height:41px;background:#0a2b40ce}\n.hub97 .pick95 button svg{width:17px;height:17px}\n.hub97 #snapshot89{border:0;background:linear-gradient(115deg,#064848,#065854);box-shadow:0 12px 25px -22px #024d43a8;overflow:hidden}\n.hub97 .snap95{padding:19px 22px 17px;gap:9px;color:#fff}\n.hub97 .signal95 b{color:#fff;font-size:17px}\n.hub97 .signal95 i{background:#74e2be;box-shadow:0 0 0 4px #8bffde22}\n.hub97 .signal95 button{color:#effffb;border:1px solid #ffffff4d;padding:3px 12px;border-radius:8px;background:#ffffff0a}\n.hub97 .snap95 small,.hub97 .snap95 #sync89{color:#c4e5e1}\n.hub97 .counts95{gap:0;display:grid;grid-template-columns:1fr 1.12fr .9fr}\n.hub97 .counts95 button{text-align:left;display:grid;gap:3px;background:none;padding:0;line-height:1.18;border-radius:0;color:white;border:none}\n.hub97 .counts95 button+button{border-left:1px solid #c3f7ed40;padding-left:18px}\n.hub97 .snap95 .counts95 strong{font-size:clamp(27px,2.55vw,39px);font-weight:760;color:#fff}\n.hub97 .counts95 button:first-child strong{color:#ffdf90}\n.hub97 .snap95 .counts95 button:hover small{text-decoration:underline;color:#fff}\n.hub97 .bars95 button{color:#b8dedb;grid-template-rows:43px 15px;gap:4px}\n.hub97 .bars95 i{background:#77cebb;min-height:0;border-bottom:1px solid #cafffc4f}\n.hub97 .bars95 button:hover i,.hub97 .bars95 button[aria-pressed=true] i{background:#ffdb89;border-color:#ffdb89}\n.hub97 .bars95 button[aria-pressed=true] span{color:#ffdb89}\n.hub97 .report95 button{font-size:14px;min-height:37px;border-radius:9px;background:#ffffff12;color:#f5fffc;border:1px solid #fff4;white-space:nowrap}\n.hub97 .report95 button:last-child{background:#fff;color:#064747}\n.hub97 .stages97{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}\n.hub97 .booth97{--color97:#116c62;--tint97:#e0f4ed;--deep97:#133e3f;position:relative;border:1px solid #d6e6e4;background:linear-gradient(158deg,var(--tint97),white 65%);border-radius:20px;box-shadow:0 4px 0 #dbe8e7,0 14px 25px -22px #07192b66;padding:18px 20px 13px;overflow:hidden;display:grid;grid-template-rows:auto 1fr auto auto;gap:12px;transition:transform .2s,box-shadow .2s}\n.hub97 .booth97:hover,.hub97 .booth97:focus-within{transform:translateY(-2px);box-shadow:0 4px 0 var(--color97),0 12px 26px -18px #14374055}\n.hub97 .b97-2{--color97:#21567a;--tint97:#e3eef7;--deep97:#11334e}\n.hub97 .b97-3{--color97:#80501f;--tint97:#fcf1dc;--deep97:#4d341f}\n.hub97 .mark97{display:flex;align-items:center;gap:10px}\n.hub97 .mark97 small{margin-left:auto;font:italic 660 36px/1 Georgia,serif;color:var(--color97);opacity:.29;letter-spacing:-1px}\n.hub97 .mark97 h2{font-size:21px;color:var(--deep97);font-weight:800;line-height:1.3;margin:0}\n.hub97 .mark97 i{border-radius:12px;width:39px;height:39px;background:white;color:var(--color97);display:grid;place-items:center;box-shadow:0 3px 8px #164c5810}\n.hub97 .mark97 svg{width:23px;height:23px}\n.hub97 .booth97 p{font-size:14px;line-height:1.56;color:#36515f;min-height:42px;margin:0;text-wrap:pretty}\n.hub97 .main97{background:var(--color97);border:0;border-radius:10px;color:white;display:flex;align-items:center;justify-content:center;min-height:43px;font-size:16px;font-weight:700}\n.hub97 .tool97{display:grid;grid-template-columns:1fr 1fr;gap:4px 8px}\n.hub97 .tool97 :is(button,a){display:flex;align-items:center;justify-content:center;text-decoration:none;background:#ffffffab;border:1px solid #d7e2e6;min-height:34px;border-radius:8px;padding:3px 7px;color:#193e4a;font-size:14px;font-weight:630}\n.hub97 .tool97 :is(button,a):hover{color:var(--color97);border-color:currentColor}\n.hub97 .term95{margin-top:5px;padding:14px 18px}\n.hub97 .term95 .unit95{--t95:#386377!important;background:#f5f8f9}\n.hub97 .term95 .unit95.picked95{--t95:#006d60!important;background:#e8f5f0}\n.hub97 .term95 .stations95{margin-top:10px}\n.hub97 .manage97{display:flex;align-items:center;flex-wrap:wrap;gap:7px;padding:15px 18px;background:white;border:1px solid #dce5e8;border-radius:17px}\n.hub97 .manage97 strong{margin-right:9px;font-size:16px}\n.hub97 .manage97 :is(a,button),.hub97 .foot97 :is(a,button){display:inline-flex;align-items:center;font-size:14px;line-height:1.5;padding:7px 11px;background:#edf4f5;border-radius:9px;border:0;text-decoration:none;color:#174a56;font-weight:650}\n.hub97 .manage97 a:last-child{margin-left:auto;background:#153c49;color:white}\n.hub97 .foot97{display:flex;align-items:center;justify-content:center;gap:12px;color:#516c79;font-size:13px;flex-wrap:wrap}\n.hub97 .foot97 :is(a,button){padding:0;background:none;font-size:13px}\n.hub97 :is(button,a):hover{filter:brightness(.96)}\n.hub97 :is(a,button):active{transform:translateY(1px)}\n.hub97 :is(button,a):focus-visible{outline:3px solid #efb449;outline-offset:2px}\n@keyframes enter97{from{opacity:.3;transform:scale(1.025)}to{opacity:1;transform:scale(1)}}\n@media(max-width:1080px){.hub97 .booth97{padding:14px;gap:10px}.hub97 .stages97{gap:10px}.hub97 .tool97 :is(a,button){font-size:13px;padding:4px}.hub97 .pairTop95{grid-template-columns:1.48fr minmax(335px,1fr)}.hub97 .snap95{padding:15px}.hub97 .intro95 .pick95 label{flex:0 0 100%}.hub97 .mark97 h2{font-size:19px}.hub97 .report95 button{font-size:13px}}\n@media(max-width:820px){.hub97 .pairTop95{grid-template-columns:1fr}.hub97 .intro95 .pick95 label{flex:auto}.hub97 .intro95{min-height:210px}.hub97 .snap95{display:grid;grid-template-columns:1fr 1fr}.hub97 .report95,.hub97 #sync89{grid-column:1/-1}.hub97 .mark97 small{display:none}.hub97 .tool97{grid-template-columns:1fr}.hub97 .booth97 .main97{font-size:14px;padding:7px}.hub97 .stages97{gap:8px}}\n@media(max-width:670px){.desk .hall69.hub97{gap:12px}.hub97 .intro95 .pick95{display:flex;gap:7px;width:100%;align-items:center}.hub97 .intro95 .pick95 label{flex:0 0 100%;display:flex}.hub97 .intro95 .pick95 select{max-width:63%;height:36px;padding:0 6px}.hub97 .intro95 .pick95 button{font-size:13px;padding:0 8px;min-height:37px}.hub97 .intro95{padding:17px}.hub97 .intro95 h1{font-size:21px}.hub97 .intro95 p{display:none}.hub97 .intro95 .cover97{width:72%;object-position:center}.hub97 .stages97{grid-template-columns:1fr;gap:14px}.hub97 .booth97{padding:15px;grid-template-columns:1fr auto;grid-template-rows:auto auto auto;align-items:center;gap:8px}.hub97 .booth97 p{grid-area:2/1/3/3;min-height:0}.hub97 .booth97 .main97{grid-area:1/2/2/3;font-size:13px;min-height:37px}.hub97 .booth97 .tool97{grid-area:3/1/4/3;grid-template-columns:repeat(2,1fr);gap:6px}.hub97 .mark97 i{width:30px;height:32px}.hub97 .mark97 h2{font-size:17px}.hub97 .mark97{gap:6px}.hub97 .snap95{display:flex;gap:8px;align-items:stretch}.hub97 .snap95 .counts95 strong{font-size:26px}.hub97 .snap95 .bars95 button{grid-template-rows:28px 13px}.hub97 .snap95 .counts95 button+button{padding-left:10px}.hub97 .manage97{display:grid;grid-template-columns:repeat(2,1fr)}.hub97 .manage97 strong{grid-column:1/-1}.hub97 .manage97 :is(button,a){justify-content:center}.hub97 .manage97 a:last-child{margin:0}}\n@media(max-width:375px){.hub97 .booth97{padding:11px}.hub97 .mark97 i{display:none}.hub97 .signal95 b{font-size:15px}.hub97 .snap95 .report95{gap:4px}.hub97 .snap95 .report95 button{padding:6px 3px;font-size:12px}}\n@media(prefers-reduced-motion:reduce){.hub97 *{animation:none!important;transition:none!important}}\n.desk .hub97 .snap95 .counts95{display:grid;grid-template-columns:1fr 1.17fr .92fr}\n.desk .hub97 .snap95 .counts95 button{display:flex;flex-direction:column;align-items:flex-start}\n@media(max-width:520px){.desk .hub97 .intro95 .pick95 label{font-size:0;gap:0}.desk .hub97 .intro95 .pick95 select{max-width:72%;width:auto}.desk .hub97 .intro95 .cover97{width:65%}.desk #topnav{gap:6px;justify-content:space-evenly}.desk #topnav button{padding-inline:4px}}\n.desk #subnav:not([hidden]){display:flex;gap:7px;flex-wrap:wrap;border:0;margin:10px 0 14px;padding:0}\n.desk #subnav button{padding:11px 17px;border-radius:10px;font-size:15px;border:1px solid #c9dbdd;background:white;color:#163d4c;font-weight:700}\n.desk #subnav button.current{background:#0d394c;color:white;border-color:#0d394c}\n.desk .work79 header{border-radius:17px;background:linear-gradient(105deg,#0f3247,#085957);padding:15px 22px}\n.desk .work79 header h1{font-size:23px;line-height:1.25}\n.desk .work79 #rail79{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));padding:0;gap:7px;margin:12px 0}\n.desk #rail79 button{font-size:15px;font-weight:700;line-height:1.5;border-radius:11px;background:#fff;display:flex;justify-content:center;min-height:48px;align-items:center;gap:6px;padding:7px 4px;border:1px solid #cfdee1;color:#19465c}\n.desk #rail79 button.fill79{background:#08685f;color:white;box-shadow:0 3px 0 #004f48;border-color:#08685f}\n.desk #rail79 button svg{width:18px;height:18px}\n.desk .work79 .stat79{grid-template-columns:repeat(3,minmax(0,1fr));background:none;padding:0;gap:14px;display:grid}\n.desk .work79 .stat79>div{padding:17px 22px;border-radius:16px;border:1px solid #d9e6ea;background:#eef4f9;color:#0b3851;display:grid;gap:4px;position:relative;overflow:hidden}\n.desk .work79 .stat79>div:after{content:\"\";position:absolute;right:-45px;bottom:-80px;width:150px;height:150px;border-radius:100%;border:17px solid currentColor;opacity:.05;box-shadow:0 0 0 15px}\n.desk .work79 .stat79 strong{font-size:clamp(26px,2.55vw,39px);font-weight:780;font-variant-numeric:tabular-nums;color:inherit;line-height:1.22;margin:0}\n.desk .work79 .stat79 small{font-size:13px;color:inherit;opacity:.88}\n.desk .work79 .stat79 small:first-child{font-size:15px;font-weight:700}\n.desk .work79 .stat79>div:nth-child(2){background:#075d58;color:white;border-color:transparent}\n.desk .work79 .stat79>div:nth-child(2) strong{color:#ffdf8e}\n.desk .work79 .stat79>div:nth-child(3){background:#e8f5f0;color:#084d46}\n.desk .work79 .stat79:has(>div:nth-child(4)){grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}\n#volume97{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,21%);align-items:stretch;gap:16px;margin:19px 0;padding:17px;border:1px solid #dce9e9;border-radius:16px}\n#volume97 h3{font-size:17px;margin:0 0 10px;display:flex;align-items:center;gap:10px}\n#volume97 small{font:500 13px/1.5 system-ui;color:#466672}\n#volume97 .columns97{display:grid;grid-template-columns:repeat(16,minmax(0,1fr));gap:3px;background:linear-gradient(transparent 50%,#e0ebed 50%,#e0ebed 51%,transparent 51%)}\n#volume97 button{display:grid;grid-template-rows:1fr 18px;position:relative;font:600 12px/1.2 system-ui;min-width:0;min-height:119px;align-items:end;justify-items:center;border-radius:7px;gap:5px;border:0;background:none;color:#406271;padding:0 0 3px}\n#volume97 button i{width:min(58%,31px);background:#97c6c5;height:calc(var(--pct)*.74);border-radius:5px 5px 0 0;min-height:1px;transform-origin:bottom;animation:rise97 .4s ease}\n#volume97 button span{position:absolute;top:calc(100% - 42px - var(--pct)*.585);font-size:clamp(10px,1vw,13px)}\n#volume97 button[aria-pressed=true],#volume97 button:hover{background:#e7f4f2;color:#00685e}\n#volume97 button[aria-pressed=true] i{background:#007165}\n#volume97 .read97{background:#eff6f6;color:#123747;border-radius:12px;padding:12px 16px;display:grid;gap:3px;align-content:center}\n#volume97 .read97 h3{font-size:18px;margin:0}\n#volume97 .read97 span{font-size:13px;color:#3d606c;font-weight:500}\n#volume97 .read97 strong{font-size:27px;color:#00665d}\n.desk .work79 .tiles79 article{border-radius:15px}\n.desk .work79 .tiles79 .between small{background:#e5f2ed;color:#05665b;border-radius:7px;padding:4px 8px;font-weight:700}\n.desk .work79 .delta97{display:inline-block;padding:3px 9px;border-radius:6px;background:#e4f5ee;color:#0a6652;font-weight:750;line-height:1.4;margin-top:10px}\n.desk .work79 .delta97.down97{color:#8d451a;background:#fff0dd}\n.desk .work79 .delta97.same97{color:#466371;background:#eef3f5}\n@keyframes rise97{from{transform:scaleY(.12)}to{transform:scaleY(1)}}\n@media(max-width:930px){.desk #rail79 button svg{display:none}#volume97{grid-template-columns:1fr}.desk .work79 .stat79>div{padding:14px}.desk .work79 #rail79{grid-template-columns:repeat(4,minmax(0,1fr))}}\n@media(max-width:680px){.desk #subnav button{padding:8px;font-size:13px}.desk .work79 header{padding:12px}.desk #rail79 button{font-size:13px;min-height:40px}.desk .work79 .stat79{grid-template-columns:1fr 1fr;gap:8px}.desk .work79 .stat79>div:nth-child(2){grid-column:1/-1;grid-row:1}.desk .work79 .stat79 strong{font-size:23px}.desk .work79 .stat79 small{font-size:12px}#volume97{padding:11px}#volume97 .columns97{grid-template-columns:repeat(8,minmax(0,1fr));row-gap:12px;background:none}#volume97 .read97{padding:9px;grid-template-columns:1fr 1fr;align-items:center}#volume97 .read97 h3{font-size:16px}#volume97 .read97 strong{font-size:23px}#volume97 .read97 small{font-size:11px}#volume97 button{min-height:115px}#volume97 button span{font-size:10px}}\n@media(prefers-reduced-motion:reduce){#volume97 button i{animation:none}}\n.desk #panel79 #volume97 .columns97 button{height:120px;grid-template-rows:17px 74px 18px;gap:4px;align-content:end;border:0}\n.desk #panel79 #volume97 .columns97 button span{position:static;color:inherit}\n.desk #panel79 #volume97 .columns97 button i{height:var(--pct)}\n.desk #panel79 #volume97 .columns97 button b{font-size:12px}\n.desk #panel79 .stat79>div{display:flex;flex-direction:column;align-items:flex-start}\n@media(max-width:680px){.desk #subnav:not([hidden]){gap:5px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}.desk #subnav button{font-size:12px;padding:8px 1px}.desk .work79 #panel79 .stat79>div{gap:3px;display:flex;align-items:flex-start;flex-direction:column;padding:12px}.desk .work79 #panel79 .stat79>div:nth-child(2){display:grid;grid-template-columns:1fr auto;align-items:center}.desk .work79 #panel79 .stat79>div:nth-child(2) strong{grid-column:2;grid-row:1/3}.desk #panel79 #volume97 .columns97 button span{font-size:10px}}\n";scope.append(skin95)
 const timeName92=()=>{const hour=new Date().getHours();return hour<6?'夜深了，辛苦了':hour<12?'上午好':hour<18?'下午好':'晚上好'}
 let resumeT92=null
 function resumeInfo92(){return resumeT92?.c===one&&resumeT92.lesson===Number(l)?resumeT92:null}
 

 const skin99=document.createElement('style')
 skin99.textContent=`
 .desk .tools99{display:flex;align-items:center;gap:10px;background:white;border:1px solid #dce8e6;padding:15px 18px;border-radius:18px;margin:15px auto;color:#123947}
 .desk .tools99 h2{font-size:17px;font-weight:750;line-height:1.4;flex:none;margin:0 8px 0 0}
 .desk .tools99 button,.desk .tools99 a{display:flex;flex:1;min-width:0;gap:10px;align-items:center;justify-content:flex-start;border:1px solid #e4edeb;border-radius:12px;background:#f7faf9;color:#123947;padding:10px 14px;line-height:1.35;font-size:15px;text-decoration:none;font-weight:650;min-height:54px}
 .desk .tools99 button:hover,.desk .tools99 a:hover{background:#e8f5f2;color:#075e55;border-color:#a9cfca}
 .desk .tools99 i{display:grid;place-items:center;width:32px;height:32px;background:#e4f2ee;border-radius:10px;color:#086f61;flex:none}
 .desk .tools99 b{font-weight:700;text-align:left}
 .desk .tools99 b small{display:block;color:#516c74;font-size:12px;font-weight:500;margin-top:4px}
 .desk .tools99 b+svg{margin-left:auto;flex:none;color:#517777}
 .desk .tools99 .aux99{flex:.65;justify-content:center;color:#17615c;background:#fff;gap:7px}
 .desk .tools99 .aux99 svg{flex:none}
 .desk .deskTools99{margin:0;padding:0 0 12px}
 .desk .deskNav99{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin:0 0 12px}
 .desk .deskNav99 button{border-radius:10px;padding:9px 14px;font-size:14px;line-height:1.3;color:#1a4956;background:white;border:1px solid #cfe1df;font-weight:650}
 .desk .deskNav99 button[aria-current]{color:white;background:#07675d;border-color:#07675d}
 .desk .deskNav99 button.back99,.desk .deskNav99 button.refresh99{color:#0a655e;border:0;background:transparent}
 .desk .deskNav99 button.back99{margin-right:auto;padding-left:3px}
 .desk .deskNav99 button.refresh99{padding-right:3px}
 .desk .deskTools99 iframe{height:calc(100vh - 180px);height:calc(100dvh - 180px);min-height:405px;display:block;width:100%;background:white;border:1px solid #dae5e2;border-radius:16px}
 .desk .deskTools99 iframe[hidden],.desk .deskTools99 [hidden]{display:none!important}
 .desk .deskTools99 .status99{text-align:center;padding:35px 16px;background:white;color:#47646c;border-radius:16px}
 .desk .deskTools99 .status99 a{color:#00665c;font-weight:650}
 @media(max-width:970px){
 .desk .tools99{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:13px}
 .desk .tools99 h2{grid-column:1/-1;margin-bottom:3px;font-size:16px}
 .desk .tools99 .aux99:last-child:nth-child(even){grid-column:1/-1}
 .desk .tools99 button,.desk .tools99 a{padding:9px;min-height:43px;font-size:14px;gap:7px}
 .desk .tools99 b+svg{display:none}}
 @media(max-width:580px){
 .desk .tools99 b small{display:none}
 .desk .tools99 i{width:25px;height:26px}
 .desk .tools99 i svg{width:17px}
 .desk .deskNav99{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
 .desk .deskNav99 button{font-size:13px;padding:8px 0}
 .desk .deskNav99 .back99,.desk .deskNav99 .refresh99{grid-row:1;min-height:28px;padding:1px 0}
 .desk .deskNav99 .back99{grid-column:1/3}
 .desk .deskNav99 .refresh99{grid-column:3;justify-self:end}
 .desk .deskTools99 iframe{height:calc(100dvh - 223px)}}
 @media(max-width:360px){.desk .tools99{grid-template-columns:1fr}}
 `
 scope.append(skin99)
 const trialTools99=()=>Boolean(window.isTrial99)||String(db?.staff?.code||'').toLowerCase()==='test'
 const account99=()=>!trialTools99()&&String(db?.staff?.code||'').toLowerCase()==='july'
 function management99(){
  const item=(attr,icon,head,sub)=>'<button type="button" '+attr+'><i>'+glyph(icon)+'</i><b>'+head+'<small>'+sub+'</small></b>'+moreIcon+'</button>'
  const entries=trialTools99()?
    item('data-manage99="marks"','people','班级与成绩','本课成绩与进步')+item('data-rail88="report"','sound','实训数据','查看班级练习'):
    item('data-manage99="archive"','people','班级与成绩','班级档案 · 每课成绩')+item('data-manage99="words"','sound','跟读与录音','单词跟读 · 口语记录')
  return '<section aria-label="教学管理" class="tools99"><h2>教学管理</h2>'+entries+
   (trialTools99()?'<button class="aux99" data-manage99="student">'+glyph('page')+'学生端</button>':'<a class="aux99" href="'+path+'archive/" target="_blank" rel="noopener">'+glyph('page')+'学生端 ↗</a>')+
   (account99()?'<button class="aux99" data-manage99="account">'+glyph('grade')+'体验账号</button>':'')+'</section>'
 }
 const teacherTools99={archive:['班级与成绩','archive/teacher/'],words:['单词跟读','words/teacher/'],oral:['口语与录音','teacher/']}
 let toolKey99='archive'
 function mountTool99(){
  if(trialTools99())return changeView(8)
  const [label,relative]=teacherTools99[toolKey99]
  const tools=Object.keys(teacherTools99).map(k=>'<button data-manage99="'+k+'"'+(toolKey99===k?' aria-current="page"':'')+'>'+teacherTools99[k][0]+'</button>').join('')
  const refresh=toolKey99==='archive'?'<button class="refresh99" data-manage99="refresh">刷新数据</button>':''
  app.innerHTML='<section class="deskTools99"><nav class="deskNav99" aria-label="教学管理">'+go(14,'← 返回首页','back99')+tools+refresh+'</nav><div class="status99" role="status">正在打开'+label+'…</div></section>'
  document.title='智联课堂 · '+label
  const frame=document.createElement('iframe'),box=$('.deskTools99'),note=$('.status99')
  const link=path+relative
  frame.hidden=true;frame.title=label
  const fallback=()=>{
   if(!box.isConnected)return
   frame.hidden=true
   note.hidden=false;note.innerHTML='未能载入'+label+'。 <button data-manage99="'+toolKey99+'">重试</button>　<a href="'+link+'" target="_blank" rel="noopener">在新标签页打开 ↗</a>'
  }
  const wait=setTimeout(fallback,15000)
  frame.onload=()=>{
   clearTimeout(wait)
   if(!box.isConnected)return
   try{
    const doc=frame.contentDocument,url=new URL(doc.URL)
    if(url.origin!==location.origin||url.pathname!==link||!doc.querySelector('#root'))return fallback()
    const style=doc.createElement('style')
    style.textContent=`
      body,.archive-teacher,main.word-shell,#root>main{background:#fff!important;color:#173d48;font-family:"Microsoft YaHei UI","PingFang SC",sans-serif}
      .archive-teacher .at-topbar,.archive-teacher .at-dashboard-hero,main>.word-nav,header [aria-label="退出教师端"]{display:none!important}
      .archive-teacher .at-shell{width:100%!important;max-width:none!important;padding:14px!important;margin:0!important}
      .archive-teacher .at-tabs,main .word-tabs{top:0!important;background:#f3f8f7!important;box-shadow:none!important;border:1px solid #deeae7!important;border-radius:12px!important;margin:0 0 16px!important;padding:5px!important}
      .archive-teacher .at-tabs button,main .word-tabs button{font-size:14px!important;border-radius:9px!important;box-shadow:none!important;color:#315663!important}
      .archive-teacher .at-tabs button.active,main .word-tabs button.is-active,main .word-primary,header [aria-label="导出当前页筛选结果"]{background:#08685f!important;border-color:#08685f!important;color:#fff!important}
      main>header.glass{background:#f4f9f8;border-color:#daeae5}
      main>header.glass h1{font-family:inherit;color:#173d48;font-size:18px}
      main.word-shell>section,#root>main>header.glass+section{padding:14px}
      @media(max-width:600px){.archive-teacher .at-shell,main.word-shell>section,#root>main>header.glass+section{padding:8px!important}}
    `
    doc.head.append(style)
    doc.addEventListener('click',e=>{
     const a=e.target.closest('a[href]')
     if(!a||a.download||!/^https?:/.test(a.protocol))return
     const to=new URL(a.href)
     if(to.origin===location.origin&&to.pathname===classroom){e.preventDefault();changeView(to.searchParams.has('unit')?8:14);return}
     if(to.origin!==location.origin||to.pathname!==link){a.target='_blank';a.rel='noopener noreferrer'}
    },true)
    note.hidden=true;frame.hidden=false
   }catch{return fallback()}
  }
  frame.onerror=()=>{clearTimeout(wait);fallback()}
  frame.src=link
  box.append(frame)
 }
 async function openMarks99(){
  await changeView(8)
  if(tab!==8)return
  const version=sequence
  const activate=()=>{
   if(tab!==8||sequence!==version)return true
   const marks=[...rootNode.querySelectorAll('.tabs98 button')].find(b=>b.textContent.trim()==='成绩与进步')
   if(!marks)return false
   if(marks.getAttribute('aria-pressed')!=='true')marks.click()
   return true
  }
  if(activate())return
  const watcher=new MutationObserver(()=>{if(activate())watcher.disconnect()})
  watcher.observe(rootNode,{childList:true,subtree:true})
  setTimeout(()=>watcher.disconnect(),5000)
 }
 scope.addEventListener('click',async e=>{
  const b=e.target.closest('[data-manage99]')
  if(!b||b.disabled)return
  const k=b.dataset.manage99
  b.disabled=true
  try{
   if(k==='account'&&account99())return await window.manageTrial99()
   if(k==='student'&&trialTools99())return await window.studentTrial99()
   if(k==='marks'||trialTools99())return await openMarks99()
   if(k==='refresh'){
    const sync=$('.deskTools99 iframe')?.contentDocument?.querySelector('.at-top-actions button')
    if(sync)sync.click()
    else mountTool99()
    return
   }
   if(!Object.hasOwn(teacherTools99,k))return
   toolKey99=k
   await changeView(15)
  }catch(err){error(err)}finally{b.disabled=false}
 })

let focus95=window.yqTrial100?.point??null
if(window.isTrial99)window.yqReadTrial100=()=>({c:one,l:+l,point:focus95})
// The school-wide strip is always read from the anonymous aggregate endpoint.
// The class tools below use only the logged-in teacher's own scope.
let totals100=null,fetching100=null,lastPull100=0,totalError100=false,phaseSeq100=0,phaseTimer100
const area100=document.createElement('style')
area100.textContent=".hub97 #totals100{background:linear-gradient(115deg,#0c3445,#0e4950);border-radius:20px;color:#fff;overflow:hidden}\n#totals100 summary,#totals100 .line100{display:flex;gap:16px;align-items:center;padding:14px 22px;list-style:none;justify-content:space-between}\n#totals100 summary{cursor:pointer}\n#totals100 summary::-webkit-details-marker{display:none}\n#totals100 summary:hover{background:#ffffff06}\n#totals100 summary:focus-visible{outline:2px solid #ffcf74;outline-offset:-4px}\n#totals100 span{line-height:1.3;min-width:0}\n#totals100 span.k100,#totals100 b,.hub97 #totals100 .k100 b,#totals100 .gain100{color:#fff!important}\n#totals100 .t100>b{color:#ffda97!important}\n#totals100 .line100>span{color:white}\n#totals100 summary .k100 b{font:750 25px/1.12 system-ui}\n#totals100 small{color:#c1e3e1;font-size:13px;display:block}\n#totals100 .k100{border-left:1px solid #ffffff35;padding-left:clamp(10px,2vw,29px);font-variant-numeric:tabular-nums}\n#totals100 .k100 b{font-size:24px;letter-spacing:.2px;line-height:1.14}\n#totals100 .t100 b{color:#ffda97;font-size:18px}\n#totals100 .t100 small{margin-top:4px;font-weight:450}\n#totals100 .see100{border:1px solid #98d0ca61;border-radius:12px;padding:9px 15px;color:white;font-size:14px;font-weight:600}\n#totals100 .see100 span{margin-right:8px}\n#totals100 em{font-style:normal}\n#totals100 .see100 em{display:inline-block;margin-left:8px}\n#totals100 details[open] .see100 em{transform:rotate(180deg)}\n#totals100 .trendMore100{padding:5px 22px 18px;border-top:1px solid #ffffff26}\n#totals100 .head100,#totals100 article>div{display:flex;gap:9px;align-items:center;justify-content:space-between;flex-wrap:wrap}\n#totals100 .head100 small{margin-left:auto}\n#totals100 button{background:#e6f3f2;color:#095356;border:0;border-radius:9px;padding:6px 12px;font-size:13px}\n#totals100 .skills100{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0 12px}\n#totals100 .skills100 article{padding:12px 15px;border-radius:13px;background:#ffffff0e;min-width:0}\n#totals100 .gain100{margin:6px 0;font-size:16px;justify-content:start}\n#totals100 .gain100 em{margin-left:auto;color:#ffe0a3;font-weight:700}\n#totals100 .skills100 i{display:block;margin:6px 0;background:#041e2d77;height:6px;overflow:hidden;border-radius:3px}\n#totals100 .skills100 i em{display:block;height:100%;border-radius:3px;background:#92b0c1}\n#totals100 .skills100 i+i em{background:#5de1bf}\n#totals100 p{color:#cee3e5;margin:4px 0;font-size:13px;line-height:1.52}\n.hub97 .nextStep100 .mark97 small{font:700 12px/1.2 system-ui;color:var(--color97);background:var(--tint97);border-radius:8px;padding:5px 9px;opacity:1;letter-spacing:0}\n.hub97 .booth97.nextStep100{border-color:var(--color97)}\n.hub97 .booth97>p{overflow-wrap:anywhere}\n.rep100{padding:24px;background:#fff;border:1px solid #dbe7e8;border-radius:18px;margin-top:14px}\n.rep100 .r100title{margin:0;color:#123744;font-size:24px}\n.rep100 .r100bar{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;line-height:1.6;margin:7px 0}\n.rep100 .r100bar i{background:#dce9ec;height:11px;border-radius:7px;overflow:hidden}\n.rep100 .r100bar i b{display:block;background:#248f86;height:100%}\n.rep100 .r100bar:first-of-type i b{background:#6992a9}\n.rep100 .r100grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:16px 0}\n.rep100 article{padding:14px 18px;background:#f3f8f8;border-radius:14px;overflow-wrap:anywhere}\n.rep100 article p{margin:6px 0}\n.rep100 .ans100{font-weight:700;color:#096554}\n.rep100 .guide100{background:#fff6e2;padding:10px 14px;border-radius:9px}\n@media(max-width:840px){#totals100 .skills100{grid-template-columns:repeat(2,1fr)}#totals100 .see100 span{display:none}}\n@media(max-width:700px){#totals100 summary,#totals100 .line100{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px 4px;padding:12px}\n#totals100 .see100{grid-column:3/5;grid-row:1;justify-self:end;padding:5px 8px;font-size:13px}\n#totals100 .t100{grid-column:1/3}#totals100 .t100 b{font-size:15px}#totals100 .t100 small{font-size:11px}\n#totals100 .k100:nth-child(2){border:0;padding-left:0}\n#totals100 small{font-size:12px}#totals100 .k100{padding-left:6px}\n#totals100 summary .k100 b{font-size:clamp(16px,5.2vw,22px)}\n#totals100 .skills100 article{padding:9px}#totals100 .trendMore100{padding:12px}\n#totals100 .head100 small{margin:0}#totals100 .gain100{font-size:14px;gap:4px}#totals100 .gain100 em{margin-left:0}\n.rep100{padding:14px}.rep100 .r100grid{grid-template-columns:1fr}\n}\n"
scope.append(area100)
function totalsView100(){
 const stats=totals100?.term100
 const head='<span class="t100"><b>平台英语学情</b><small>匿名汇总 · 截至 2026-12-31</small></span>'
 if(!stats)return '<div class="line100">'+head+'<span>'+(totalError100?'汇总暂未载入':'正在读取全校汇总…')+'</span>'+(totalError100?'<button data-total100>重试</button>':'')+'</div>'
 const unit=(n,t)=>'<span class="k100"><b>'+fmt(n)+'</b><small>'+t+'</small></span>'
 const nick=['听力','口语与跟读','阅读','写作','词汇','语法']
 const series=stats.skills.map(({n,first,last,attempts},i)=>{
   const score=v=>'<b>'+v.toFixed(1)+'</b>',diff=(last-first).toFixed(1)
   const band=v=>'<i><em style="width:'+v+'%"></em></i>'
   return '<article><div><b>'+nick[i]+'</b><small>'+fmt(attempts)+' 次</small></div>'+(n?'<div class="gain100">'+score(first)+' → '+score(last)+'<em>'+(diff>0?'+':'')+diff+' 分</em></div>'+band(first)+band(last)+'<small>'+fmt(n)+' 组有效配对</small>':'<p>有效配对不足 5 组</p>')+'</article>'
 }).join('')
 const updated=new Date(totals100.synced).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false,month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})
 return '<details id="trend100"><summary>'+head+unit(stats.teachers,'关联教师')+unit(stats.classes,'有记录班级')+unit(stats.groups,'学生记录（组）')+unit(stats.practice,'练习提交')+'<span class="see100"><span>六项能力</span>首末次对比 <em>⌄</em></span></summary>'+
 '<div class="trendMore100"><div class="head100"><b>同任务首末次均分　/　百分制</b><small>'+(totalError100?'更新失败，保留上次汇总 · ':totals100.stale?'上次汇总 · ':'同步于 ')+esc(updated)+'</small><button data-total100 '+(fetching100?'disabled aria-busy="true">同步中…':'>刷新汇总')+'</button></div><div class="skills100">'+series+'</div>'+
 '<p>学生按同班同名归组，含待核身份。练习计提交次数，另有 '+fmt(stats.survey)+' 份问卷。关联教师按有记录的任课班级去重，平台有 '+fmt(stats.publishers)+' 位教师发布过任务。</p><p>同一任务只比较可核对的首末两次有效评分，排除身份待核和异常记录。'+(window.isTrial99?'体验班作答仅留在模拟空间。':'')+'</p></div></details>'
}
function paintTotals100(){
 const box=$('#totals100')
 if(!box)return
 const active=box.querySelector('details')?.open
 box.innerHTML=totalsView100()
 if(active&&box.querySelector('details'))box.querySelector('details').open=true
}
async function loadTotals100(refresh=false){
 if(!signed116()||fetching100||reloading||(!refresh&&Date.now()-lastPull100<65000))return
 if(!refresh&&totals100?.synced&&Date.now()-totals100.synced>60000)refresh=true
 lastPull100=Date.now()
 fetching100=true;checking116=refresh&&!window.isTrial99
  let finish125,success125=false
  if(checking116)background125=new Promise(resolve=>{finish125=resolve})
  paintTotals100();notice116()
 try{
  const resp=await fetch(backend,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'englishStudio',op:'outcomes',projectId:'lzrtc-public-english-2026',quick:!refresh}),signal:AbortSignal.timeout(refresh?43000:15000)})
  const r=await resp.json()
  if(!signed116())return
  if(!resp.ok||!r.ok||!aggregateOk116(r.payload))throw Error()
  success125=!r.payload.stale&&r.payload.synced>=Number(db.syncedMs||0)
  if(reloading)return
  acceptAggregate116(r.payload)
  if(!window.isTrial99&&totals100?.synced>db.syncedMs){
   if(Date.now()-homeRead114<12500&&homeRead114&&db.syncedMs)homeRead114=0
   pullHome114()
  }
 }catch{totalError100=true}
 finally{
    if(finish125){finish125(success125);background125=null}
    fetching100=false;checking116=false;paintTotals100();notice116()
  }
 if(!refresh&&(totals100?.stale||totalError100)&&summaryPage116()&&!reloading)loadTotals100(true)
  else if(refresh&&totals100?.stale&&!totalError100)lastPull100=Date.now()-50000
}
scope.addEventListener('click',e=>{if(e.target.closest('[data-total100]'))loadTotals100(true)})
function updatePhase100(){
 phaseAt114=Date.now()
 const scopeId=++phaseSeq100,c=one,n=+l,pt=focus95,host=$('.stages97')
 if(!host||tab!==14||pt==null)return
 const cards=Array.from(host.querySelectorAll('.booth97'))
 if(cards.length!==3)return
 clearTimeout(phaseTimer100)
 phaseTimer100=setTimeout(async()=>{
  if(scopeId!==phaseSeq100||tab!==14)return
  const valid=()=>scopeId===phaseSeq100&&tab===14&&c===one&&n===+l&&pt===focus95&&host.isConnected
  try{
   const {deck,room:r}=await statusCourse100(c,n,pt)
   if(!valid())return
   const live=r&&r.step<3,finished=r?.finished100,paired=finished&&r.paired>0
   live114=!!live
   const old=db.rooms.findIndex(t=>t.id===r?.id)
   if(r&&old>=0)db.rooms[old]=r
   else if(r)db.rooms=[r,...db.rooms].slice(0,80)
   const next=live?1:finished?2:deck?1:0
   const prep=deck?(deck.scope==='class'?'已发到班级库':'个人库已保存')+' · '+deck.title:'本知识点可新备课或直接用示范课件'
   const task=live?['初测中','讲评中','复测中'][r.step]+' · 初测 '+r.results[0].n+' 份，复测 '+r.results[1].n+' 份':finished?'随堂测已结束 · 初测 '+r.results[0].n+' 份，复测 '+r.results[1].n+' 份':r?'上一轮已超时，可重新发起':'用课件发起初测、讲评和复测'
   const sub=currentRows().reduce((a,x)=>a+(x.sub||0),0)
   const recap=paired?r.paired+' 组配对 · 答对 '+r.before+' → '+r.after+' 组，'+r.up+' 组由错转对':finished?'本轮暂无两次都提交的记录':sub?'第 '+n+' 课已有 '+fmt(sub)+' 次提交，查看反馈':'完成两轮答题后可比较同组变化'
   cards.forEach((card,j)=>{
    const body=card.querySelector('p')
    body.title=body.dataset.hint100||body.textContent
    body.dataset.hint100=body.title
    body.textContent=[prep,task,recap][j]
    card.classList.toggle('nextStep100',j===next)
    card.querySelector('.mark97 small').textContent=j===next?'下一步':'0'+(j+1)
   })
   const prepButton=cards[0].querySelector('.main97')
   prepButton.textContent=deck?'继续编辑课件　→':'制作交互 PPT 与教案　→'
   prepButton.dataset.rail88=deck?'edit100':'design'
   const feedback=cards[2].querySelector('.main97')
   feedback.dataset.go='7';feedback.textContent='查看本课反馈　→'
   cards[1].querySelector('.main97').textContent=live?'继续本轮讲练　→':deck?'用本课课件上课　→':'示范课件与随堂测　→'
   if(finished){
    const nextLink=cards[2].querySelector('.main97')
    nextLink.textContent=paired?'看本轮前后对比　→':'查看本轮作答　→'
    nextLink.dataset.go='effect:'+r.id
   }
   }catch{if(valid()){
    const txt=cards[0].querySelector('p')
    if(!txt.dataset.hint100)txt.textContent='未能读取课件进度，仍可进入备课室。'
    else if($('#sync89'))$('#sync89').textContent=(db.sync||'')+' · 课堂进度暂未更新'
  }}
 },175)
}
window.addEventListener('coursechange100',()=>{if(tab===14)updatePhase100()})


function follow125(r,axis){
 if(!r.finished100||!axis||!allowedClasses().includes(r.c)||!/^[0-9a-f]{32}$/.test(r.id))return
 const pack=window.yqAtlas.follow125?.(r.point100,+r.l,r.questions,!r.paired||r.paired>r.after)
 if(!pack)return
 const wrap=document.createElement('section')
 wrap.className='follow125'
 const target=$('#planAgain100')
 target.parentElement.before(wrap)
 const trial=!!window.isTrial99,canPublish=trial||r.mode==='实课'
 const stamp=staffToken(),valid=()=>wrap.isConnected&&staffToken()===stamp&&allowedClasses().includes(r.c)&&room===r.id
 const invoke=(mode,args={})=>call('rail88',{mode,c:r.c,...args})
 const title='第'+r.l+'课 · '+axis.name+' · 课后巩固'
 const checks=pack.slides.filter(x=>x.check).length
 const badge=trial?'仅体验班':canPublish?'本班自主练习':'演练预览'
 wrap.innerHTML='<div class="head125"><div><small>'+badge+'　/　不计入平时成绩</small><h3>课后巩固 · '+esc(axis.name)+'</h3></div><button type="button" id="open125">'+(canPublish?'预览与发布':'预览练习')+' →</button></div><div id="details125" hidden></div>'
 const body=wrap.querySelector('#details125'),open=wrap.querySelector('#open125')
 const button=(text,id,pri=false)=>'<button type="button" id="'+id+'" class="'+(pri?'pri':'')+'">'+esc(text)+'</button>'
 const message=text=>'<p role="status">'+esc(text)+'</p>'
 let busy=false,known=false,card=null
 let id=r.id.slice(0,28)
 async function report(){
  if(!card||busy||!valid())return
  busy=true
  body.innerHTML=message('正在核对本班练习记录…')
  try{
   const data=await invoke('trainingReport93')
   if(!valid())return
   if(!Array.isArray(data.decks))throw Error()
   const x=data.decks.find(a=>a.deckId===card.id&&a.rev===card.rev&&a.point===card.point)
   const stats=!x?'本版本暂无完成记录。':x.active+' 人练习　'+x.count+' 次提交'+(x.avg!=null?'　最近一次均分 '+x.avg+' 分':'　未满 5 人不显示均分')+(x.improved!=null?'　首末次提高 '+x.improved+' / '+x.paired+' 人':'')
   body.innerHTML='<div class="head125"><div><b>'+esc(r.c)+' · 班级库 · v'+card.rev+'</b>'+message(stats)+'</div>'+button('刷新进度','reload125')+'</div><small>学生从班级库打开「'+esc(card.title)+'」。近 30 天按同一课件和版本统计，每人最近 160 条内计数。</small>'
  }catch{
   if(!valid())return
   body.innerHTML=message('已发布至 '+r.c+'，暂时无法读取完成情况。')+button('重试','reload125')
  }finally{busy=false}
 }
 function preview(){
  body.innerHTML='<p>'+checks+' 道选择题和 1 项迁移表达。'+(pack.slides[0].hint?'首题可展开提示，下一步独立练习。':'学生独立作答后查看解析。')+'</p><div class="grid125">'+pack.slides.map(x=>{
   const q=x.check
   return '<section><small>'+esc(x.title)+'</small><p>'+esc(x.body)+'</p>'+(q?'<b>'+esc(q.stem)+'</b>'+q.opts.map((opt,j)=>'<div class="'+(q.key===j?'correct125':'')+'">'+'ABC'[j]+'　'+esc(opt)+(q.key===j?' ✓':'')+'</div>').join('')+'<small>讲解　'+esc(q.why)+'</small>'+(x.hint?'<p>提示　'+esc(x.hint)+'</p>':''):'<small>参考表达</small><p>'+esc(x.model)+'</p>')+'</section>'
  }).join('')+'</div>'+(canPublish?'<div class="head125"><span>学生在班级库查阅，完成后可在此查看进度。</span>'+button('发布至 '+r.c,'publish125',true)+'</div>':'<small>演练中的练习仅预览。正式课堂结束后可发布至班级库。</small>')+'<p role="status" id="note125"></p>'
  if(!body.hidden&&valid())wrap.scrollIntoView({block:'start',behavior:'instant'})
 }
 async function check(){
  if(busy||!valid())return
  if(!canPublish){known=true;preview();return}
  busy=true
  body.innerHTML=message('正在核对班级库…')
  try{
   const list=await invoke('shelf93',{scope:'class'})
   if(!valid())return
   card=list.items.find(x=>x.follow125===r.id&&x.point===r.point100)
   known=true
   if(card){busy=false;return report()}
   preview()
  }catch{
   if(valid())body.innerHTML=message('暂未读到班级库，请联网后重试。')+button('重试','reload125')
  }finally{busy=false}
 }
 open.onclick=()=>{
  body.hidden=!body.hidden
  open.textContent=!body.hidden?'收起 ↑':card?'查看进度 →':canPublish?'预览与发布 →':'预览练习 →'
  if(!body.hidden&&!busy&&(!known||card))check()
 }
 body.onclick=async e=>{
  if(busy||!valid())return
  const el=e.target.closest('button')
  if(el?.id==='reload125')return check()
  if(el?.id!=='publish125'||!known||card||!canPublish)return
  const note=body.querySelector('#note125')
  busy=true;el.disabled=true;note.textContent='正在发布…'
  try{
   const result=await invoke('save93',{scope:'class',id,rev:0,follow125:r.id,point:r.point100,style:0,route:1,zone:1,title,pack})
   if(!valid())return
   if(result.id!==id||result.follow125!==r.id||result.point!==r.point100||result.rev!==1)throw Error('请刷新班级库后核对发布状态。')
   card=result;changedCourse100();window.yqAtlas.shared125?.()
   open.textContent=body.hidden?'查看进度 →':'收起 ↑'
   body.innerHTML=message('已发布至 '+r.c+' · 班级库。学生可打开「'+title+'」完成练习。')+button('查看完成情况','reload125')
  }catch(e){
   if(valid()){
    if(e.message?.includes('课件已更改或移除'))id=Array.from(crypto.getRandomValues(new Uint8Array(14)),x=>x.toString(16).padStart(2,'0')).join('')
    note.textContent=(e.message||'发布结果未确认。')+' 请重新核对班级库。'
    el.id='reload125';el.textContent='核对发布状态';el.disabled=false
   }
  }finally{busy=false}
 }
}
area100.textContent+=".rep100 .follow125{border:1px solid #b8dcd6;border-radius:16px;background:#f1faf8;padding:16px 20px;margin:14px 0 18px;color:#123846;overflow-wrap:anywhere}.follow125 .head125{display:flex;gap:12px;justify-content:space-between;align-items:center;flex-wrap:wrap}.follow125 .head125 h3,.follow125 p{margin:6px 0}.follow125 .grid125{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:10px;margin:12px 0}.follow125 .grid125 section{background:white;padding:15px;line-height:1.6;border-radius:12px}.follow125 .grid125 p{white-space:pre-line}.follow125 small,.follow125 .correct125{color:#08675e;font-weight:700}.follow125 #details125{border-top:1px solid #cae6df;padding:14px 0 0;margin-top:14px}.follow125 button{max-width:100%;white-space:normal}.follow125 .grid125 small{display:block;margin-top:7px}"
function report100(r){
 const axis=window.yqAtlas.units95()[r.l-1]?.options.find(x=>x.i===r.point100)
 const paired=r.paired,after=r.after,wrong=paired-after
 const line=(name,v)=>'<div class="r100bar"><span>'+name+'</span><i><b style="width:'+(100*v/paired)+'%"></b></i><strong>'+v+' / '+paired+'</strong></div>'
 const task=(q,i)=>{
  const v=r.results[i]
  return '<article><b>'+(i?'复测':'初测')+'　·　'+v.n+' 份</b><h3>'+esc(q.stem)+'</h3>'+
  q.choices.map((x,j)=>'<p class="'+(q.key===j?'ans100':'')+'">'+('ABC'[j])+'　'+esc(x)+'　·　'+v.counts[j]+' 份'+(q.key===j?' ✓':'')+'</p>').join('')+'<p>'+esc(q.reason)+'</p></article>'
 }
 const tip=!paired?'用同一设备完成初测和复测，才能比较前后表现。':wrong?'复测仍有 '+wrong+' 组答错。先让学生对照两题的关键线索，再换一个例子检验。':'当前配对组复测均答对，可让学生解释判断依据，迁移到下一个场景。'
 $('#reportBody').innerHTML='<div class="rep100"><h2 class="r100title">'+esc(r.c)+' · 第 '+r.l+' 课　'+esc(axis?.name||'课件随堂测')+'</h2><p>'+esc(r.mode)+' · '+(!r.finished100?(r.step===3?'已超时':'进行中'):'已结束')+' · 按同一浏览器配对，不计入平时成绩</p>'+
  (paired?line('初测答对',r.before)+line('复测答对',r.after)+'<p>错转对 '+r.up+' 组　对转错 '+(r.before+r.up-after)+' 组</p>':'<p>暂无可对比的配对。</p>')+
  '<div class="r100grid">'+r.questions.map(task).join('')+'</div><p class="guide100">'+tip+'</p><div class="row tools">'+
  '<button class="pri" id="planAgain100">按本次结果再备课 →</button>'+go(7,'本课任务反馈')+go(14,'回到首页')+'</div></div>'
 follow125(r,axis)
 $('#planAgain100').onclick=async()=>{
   const context={c:r.c,i:r.point100,lesson:r.l,prompt:'围绕「'+(axis?.name||'本节知识点')+'」再备一轮。'+(paired?'同组初测答对 '+r.before+'/'+paired+'，复测 '+r.after+'/'+paired+'。':'暂无配对。')+tip}
   if(!allowedClasses().includes(r.c)||!axis)return
   one=r.c;l=+r.l;focus95=r.point100;selected69=null;review=one;remember();await render(14)
   document.getElementById('desk-host')?.dispatchEvent(new CustomEvent('comparison-design91',{detail:context}))
 }
}

function panel89(){
 const all=db.bins.filter(r=>r.c===one&&+r.l>0),sum=xs=>xs.reduce((a,r)=>a+(+r.sub||0),0)
 const amounts=Array.from({length:16},(_,i)=>sum(all.filter(r=>+r.l===i+1))),peak=Math.max(1,...amounts)
 const bar=amounts.map((v,i)=>'<button data-home95="'+(i+1)+'" title="第'+(i+1)+'课 · '+v+' 次提交" aria-label="第'+(i+1)+'课 · '+v+' 次提交" aria-pressed="'+(+l===i+1)+'"><i style="--h:'+Math.max(v?7:0,Math.round(v/peak*100))+'%"></i><span>'+(i+1)+'</span></button>').join('')
 const count=(key,v,n)=>'<button data-go="'+key+'"><small>'+n+'</small><strong>'+fmt(v)+'</strong></button>'
 return '<section id="snapshot89" aria-label="当前班级统计"><div class="snap95"><div class="signal95"><b><i></i>' +(window.isTrial99?'模拟班学情':'本班学情')+'</b>'+go('update','刷新')+'</div><div class="counts95">'+count(7,sum(currentRows()),'第 '+esc(l)+' 课提交')+count(10,sum(all),'学期提交')+count(10,amounts.filter(Boolean).length,'有记录课次')+'</div><div class="bars95" aria-label="各课提交次数">'+bar+'</div><small id="sync89">'+esc(db.sync||'已读取')+' · '+esc(end125())+'</small><div class="report95"><button data-open-compare98 data-compare91>班级对比 →</button><button data-growth92>进步追踪 ↗</button>'+go(10,'教学成效 →')+'</div></div></section>'
}
scope.addEventListener('click',e=>{
 if(tab!==14)return
 const h=e.target.closest('[data-home95]')
 if(h){
  l=Number(h.dataset.home95);selected69=null;filterWeak=-1;review=one;room=undefined
  const inBar=!!h.closest('.bars95')
  remember();landing69()
  $((inBar?'.bars95':'.term95')+' [data-home95="'+l+'"]')?.focus({preventScroll:true})
  if(matchMedia('(max-width:760px)').matches)$('.intro95')?.scrollIntoView({block:'start'})
 }
})
scope.addEventListener('change',e=>{
 if(tab!==14||e.target.id!=='point95')return
 focus95=Number(e.target.value)
 landing69();$('#point95')?.focus({preventScroll:true})
})
const statusCache100=new Map()
const key100=(c,l,point)=>[db?.staff?.code,c,l,point].join('|')
async function statusCourse100(c,l,point,fresh=false){
 if(!allowedClasses().includes(c)||!Number.isInteger(point)||!Number(l))return {deck:null,room:null}
 const k=key100(c,l,point),old=statusCache100.get(k)
 if(!fresh&&old&&(old.busy||old.until>Date.now()))return old.pending
 const pending=call('statusCourse100',{c,l:+l,point})
 const job={pending,busy:true}
  statusCache100.set(k,job)
  try{
   const v=await pending
   job.busy=false;job.until=Date.now()+(v.room?.step<3?3500:11000)
   return v
  }catch(err){if(statusCache100.get(k)?.pending===pending)statusCache100.delete(k);throw err}
}
function changedCourse100(r){
 statusCache100.clear()
 if(r?.task==='deck100'&&r.id&&allowedClasses().includes(r.c)){
   db.rooms=[r,...db.rooms.filter(t=>t.id!==r.id)].slice(0,80)
 }
 window.dispatchEvent(new CustomEvent('coursechange100'))
}
async function teachPoint100(cls,num,point){
 if(!allowedClasses().includes(cls)||!startStation98||!window.yqAtlas.units95()[Number(num)-1]?.options.some(v=>v.i===point))return toast('请选择当前班级的教材知识点。')
 if(!leave())return
 one=cls;l=Number(num);focus95=point;selected69=null;review=one;filterWeak=-1;room=undefined;remember()
 if(tab!==14)await render(14)
 else landing69()
 if(tab===14&&one===cls&&l===Number(num)&&focus95===point)startStation98('teach100')
}

const trialHome115=()=>window.isTrial99===true&&String(db?.staff?.code||'').toLowerCase()==='test'
let step115,guideOwner125='',resume125=1
function guideStaff125(){
 const code=String(db?.staff?.code||'').toLowerCase()
 return trialHome115()?'trial':code&&code!=='test'&&!window.isTrial99?'staff.'+code:''
}
function guideStore125(next){
 const key='yq.lessons.125.'+guideOwner125,trial=trialHome115()
 const step=value=>[-3,-2,-1,1,2,3].includes(value)?value:1
 if(trial){
  const ticket=window.yqGuide115?.(next===0?-resume125:next)
  return ticket===0?-1:step(ticket)
 }
 try{if(next===undefined)return step(Number(localStorage.getItem(key)));localStorage.setItem(key,String(next||-resume125))}catch{}
 return next??1
}
function lessonGuide115(){
 const owner=guideStaff125()
 if(!owner)return ''
 if(guideOwner125!==owner){
  guideOwner125=owner
  const state=guideStore125()
  step115=Math.max(0,state);resume125=Math.abs(state)
 }
 if(!$('#guideStyle125')){
  const style=document.createElement('style')
  style.textContent="#lessonGuide115[hidden]{display:none}\n#lessonGuide115{display:flex;align-items:center;gap:18px;min-width:0;padding:10px 14px;border-radius:14px;background:#f1f9f7;border:1px solid #c8e4dd;color:#133d45;scroll-margin-top:96px}\n#lessonGuide115 .stations115,#lessonGuide115 .actions115,#lessonGuide115 button{display:flex;align-items:center;justify-content:center;gap:6px;flex-shrink:0}\n#lessonGuide115 button{white-space:nowrap;line-height:1.4;font-size:14px;font-weight:650;border:0;border-radius:9px;background:transparent;color:#355b60;padding:6px 8px;min-height:36px}\n#lessonGuide115 .stations115 {gap:0}\n#lessonGuide115 .stations115 button{padding:4px 0;font-size:13px}\n#lessonGuide115 .stations115 button+button:before{display:block;content:\"\";height:2px;width:16px;background:#b1d1cb;margin-left:6px}\n#lessonGuide115 .stations115 i{font:700 13px/24px Arial;border-radius:50%;width:24px;background:#dfede9;color:#365a61}\n#lessonGuide115 button[aria-current]{color:#00675d;font-weight:760}\n#lessonGuide115 [aria-current] i,#lessonGuide115 .go115{background:#00685e;color:#fff}\n#lessonGuide115 .hint115{flex:1;font-size:14px;line-height:1.55;color:#244959}\n#lessonGuide115 .go115{padding-inline:14px}\n#lessonGuide115 .actions115 button:not(.go115):hover{background:#deeeea}\n#lessonGuide115 .stations115 button:hover{text-decoration:underline;text-underline-offset:3px}\n#lessonGuide115 button:focus-visible{outline:3px solid #b0661d;outline-offset:2px}\n@media(max-width:970px){\n #lessonGuide115{display:grid;grid-template-columns:auto 1fr;gap:5px 12px;padding:9px 14px}\n #lessonGuide115 .actions115{grid-column:2;grid-row:1;justify-self:end}\n #lessonGuide115 .hint115{grid-column:1/-1}\n}\n@media(max-width:640px){\n #lessonGuide115{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:8px 12px}\n #lessonGuide115 .stations115,#lessonGuide115 .actions115{flex-wrap:wrap;gap:1px;justify-content:flex-start}\n #lessonGuide115 .hint115{font-size:13px}\n #lessonGuide115 .actions115 button{font-size:13px;padding:6px;min-height:38px}\n #lessonGuide115 .go115{padding-inline:9px}\n}\n@media print{#lessonGuide115{display:none}}"
  style.id='guideStyle125';style.textContent+=".hub97:has(#lessonGuide115:not([hidden])) [data-resume125]{display:none}\n.hub97 [data-resume125]{display:inline-flex;align-items:center;padding:6px 11px;min-height:33px;font-size:13px;font-weight:650;border:1px solid #bddad7;border-radius:18px;color:#0a5c60;background:#fff;white-space:nowrap}\n#lessonGuide115{background:linear-gradient(103deg,#e5f4ee 0%,#f4faf7 72%);border:1px solid #c5e1da}\n#lessonGuide115 .stations115 i{background:#fff;box-shadow:inset 0 0 0 1px #b6d6cf}\n#lessonGuide115 .stations115 [aria-current] i{background:#00695d;box-shadow:0 0 0 4px #0174641c}\n#lessonGuide115 .hint115 b{color:#006357}\n#lessonGuide115 button.go115{color:white;background:#006d61;box-shadow:0 3px 7px #01483820}\n#lessonGuide115 button.go115:hover{background:#034b4a}\n@media(max-width:640px){#lessonGuide115 .stations115{width:100%;justify-content:space-between}#lessonGuide115 .stations115 button{flex:auto}#lessonGuide115 .stations115 button+button:before{width:clamp(10px,4vw,22px)}#lessonGuide115 .actions115{width:100%;justify-content:space-between}#lessonGuide115 .go115{flex:1;min-width:0}#lessonGuide115 .hint115{padding-block:2px}}"
  scope.append(style)
 }
 return '<aside aria-label="教学引导" id="lessonGuide115"'+(!step115?' hidden':'')+'>'+guideBody115()+'</aside>'
}
function guideBody115(){
 if(!step115)return ''
 const topic=window.yqAtlas?.units95?.()[Number(l)-1]?.options?.find(x=>x.i===focus95)?.name
 const copy=[
   ['选好班级和课次，'+(topic?'围绕<b>「'+esc(topic)+'」</b>备课。':'挑选知识点，生成教案与课件。'),'进入备课室'],
   ['打开「扫码随堂测」，让学生用同一浏览器初测、听讲评、再答一题。','打开互动课件'],
   ['查看本课作答，找出需要再练的知识点。','查看本课反馈']
 ][step115-1]
 const steps=['课前','课中','课后'].map((name,i)=>'<button type="button" data-guide115="'+(i+1)+'"'+(i+1===step115?' aria-current="step"':'')+'><i>'+(i+1)+'</i>'+name+'</button>').join('')
 return '<div class="stations115" role="group" aria-label="选择引导步骤">'+steps+'</div>'+
   '<span class="hint115" aria-live="polite">'+copy[0]+'</span>'+
   '<div class="actions115"><button type="button" class="go115" data-guide115="open">'+copy[1]+' →</button>'+
   (step115<3?'<button type="button" data-guide115="'+(step115+1)+'">下一步</button>':trialHome115()?'<button type="button" data-guide115="student">切换学生端</button>':'')+
   '<button type="button" data-guide115="0" title="可在首页继续教学引导">'+(step115===3?'完成':'收起')+'</button></div>'
}
function showGuide115(n,focus=false){
 const box=$('#lessonGuide115')
 if(!box||!guideOwner125||guideStaff125()!==guideOwner125||tab!==14||!Number.isInteger(n)||n<0||n>3)return
 resume125=n||step115||1
 step115=n
 guideStore125(n)
 box.hidden=!n
 box.innerHTML=guideBody115()
 if(focus){
  if(!n){$('[data-resume125]')?.focus({preventScroll:true});return}
  box.querySelector('[aria-current=step]')?.focus({preventScroll:true})
  box.scrollIntoView({block:'nearest'})
 }
}
scope.addEventListener('click',event=>{
 if(!guideOwner125||guideStaff125()!==guideOwner125||tab!==14)return
 if(event.target.closest('[data-resume125]'))return showGuide115(resume125,true)
 const hit=event.target.closest('#lessonGuide115 [data-guide115]')
 if(!hit)return
 const choice=hit.dataset.guide115
 if(choice==='student'){
  if(!trialHome115())return
  if(!window.studentTrial99)return toast('学生端暂未就绪，请在顶部重试。')
  showGuide115(0)
  return window.studentTrial99()
 }
 if(choice==='0'&&step115===3)step115=1
 if(choice!=='open')return showGuide115(Number(choice),true)
 // Reuse the lesson-specific target, including saved edits and a completed round.
 const action=$('.stages97 .b97-'+step115+' .main97')
 if(!action||action.disabled||(!startStation98&&action.dataset.rail88))return toast('课程正在加载，请稍后重试。')
 if(step115<3)showGuide115(step115+1)
 action.click()
})
// One compact, course-specific example. Student rehearsal stays on this page
// and is never registered as a scored assignment or a knowledge assessment.
const passages112=[["柳铁迎新日","Welcome to Campus","1","Welcome to Liuzhou! What’s your major?","用两句话介绍专业，再问一句对方的兴趣。","新同学问你学什么专业。","I study railway engineering.","I’m from Liuzhou.","It starts at nine.","听到 major 就回答所学专业。说完可以追问 What about you?"],["窑埠古镇","Yaobu Ancient Town","9","I usually study on campus, but last Sunday I showed a friend around Yaobu.","把日常活动改写成上周日的一次经历，圈出两个时间词。","Last Sunday, we ___ a visitor around Yaobu.","showed","show","will show","last Sunday 指过去发生并结束的事。show 的过去式是 showed。"],["室外轨道综合实训场","Track Training Ground","p1-8","She noticed a mistake in her notes and measured the distance again.","用一次复测的行动说明“认真”，让同伴指出证据。","Which action shows that she was careful?","She checked the distance again.","She wrote down the time.","She took a photo.","measured … again 说明她重新测量，和 checked … again 对应。"],["柳州站志愿岗","Liuzhou Railway Station","6","The visitors arrive in ten minutes. Let’s meet them first.","听两件待办事项，按紧急程度说出先做哪一件。","The poster is due tomorrow. What should we do first?","Meet the visitors.","Finish tomorrow’s poster.","Choose a poster font.","in ten minutes 比 tomorrow 更紧迫，先去接人。"],["铁道运输与信号实训中心","Railway Operations and Signalling","p0-4","By the time the session began, we had checked the timetable.","把核对时刻表与实训开始画在时间轴上，再写一句实训日志。","Which happened earlier?","The timetable check.","The start of the session.","Both happened at once.","had checked 是过去完成时，核对时刻表发生在实训开始之前。"],["柳江晨跑","Along the Liujiang River","9","I used to put off my reading. Now I read for ten minutes before my run.","对比两周的时间记录，找出改变拖延习惯的具体做法。","What has changed?","Reading is now part of the morning routine.","The run takes ten minutes.","Reading has been put off again.","used to 与 now 提示前后对比。ten minutes 修饰 read。"],["龙潭公园志愿服务","Longtan Park","7","Would you like to help visitors at Longtan Park this Saturday?","先邀请同伴，再让对方礼貌婉拒并提出另一个时间。","你周六没空，希望改到周日。","I’d love to, but I’m busy. How about Sunday?","Yes, Saturday works for me.","You’re welcome.","I’d love to, but … 表示婉拒。How about …? 提议改期。"],["柳铁开放日","Campus Open Day","8","Our train models will be displayed in the hall on Friday.","把主动句改成海报标题，保留时间与地点。","The club will display the models. → The models ___ by the club.","will be displayed","will display","were displayed","模型是被展出的对象，will be 加过去分词表示将来被动。"],["柳江河畔公益行动","Liujiang River Cleanup","9","A volunteer made a bilingual map so that more people could join the cleanup.","找出专业能力、志愿行动与受益者之间的关系。","Why did the volunteer make the map?","To help more people take part.","To count the volunteers.","To change the meeting point.","so that 引出目的。take part 对应原句中的 join。"],["柳州站问询台","Station Information Desk","p0-10","The tour was set for 9:15, but it now starts at 9:50.","先遮住原句读两遍，让学生记下原时间和改后时间，再核对尾音。","What time does the tour start now?","9:50","9:15","9:05","听到 but 和 now 后更新记录。fifteen 与 fifty 的重音和词尾不同。"],["轨道测量实训","Track Surveying","p1-8","Our group recorded the results accurately.","先看空格修饰谁，再由形容词变为副词。","The team recorded the results ___ (accurate).","accurately","accurate","accuracy","修饰动词 recorded 的方式用副词 accurately，不能选形容词或名词。"],["柳州站失物招领","Lost and Found","p0-8","Found a bag? Please take it to the service desk by Gate 3.","圈出地点词，辨别服务台与检票口之间的位置关系。","Where should a found bag be taken?","To the service desk near Gate 3.","To the ticket office.","To Platform 3.","by 表示在旁边。Gate 3 是定位线索，目的地是服务台。"],["柳铁实训通知","Training Notice","p4-3","Please confirm your visit by Friday and bring your student ID on Monday.","先圈出截止时间，再把通知改写为一封英文确认邮件。","哪句准确传达两项要求？","最迟周五确认，周一带学生证。","周五带学生证，周一确认。","周五以后确认，周一领学生证。","by Friday 表示最迟周五。区分 confirm 和 bring 对应的动作及日期。"],["铁道运输与信号实训中心","Railway Operations and Signalling","p0-4","I’m good at explaining things. Could I show visitors how the simulator works?","两人打电话，一人说兴趣和长处，另一人推荐合适的实训岗位。","Which role best matches this strength?","A guide for the training centre.","A photographer for the school paper.","A designer for the event poster.","explaining things 对应讲解工作。推荐时可用 You’d make a good guide."],["机车检修实训","Locomotive Maintenance","p4-3","I worked with an engineer. The engineer taught me to keep a maintenance log.","用两句求职信写明实训经历，区分首次提到与再次提到的人。","I met ___ engineer. ___ engineer showed me the log.","an / The","a / The","the / An","engineer 以元音音素开头，初次提到用 an，再次指同一人用 the。"],["柳州洋紫荆观察","Bauhinia in Liuzhou","16","She recorded the flowering dates every spring. Now she wants to study plant science.","把长期行动和职业意向连起来，用文中证据说明判断。","What supports her interest in plant science?","Keeping a record of when the trees flower.","Reading a train timetable.","Making a station announcement.","flowering dates 指花期。持续记录是判断她对植物感兴趣的依据。"]]
function story112(n,faculty,asset){
 const line=passages112[n-1]
 if(!line)return ''
 const [place,en,pic,say,task,q,answer,alt1,alt2,why]=line
 const file=/^p/.test(pic)?'pix'+pic[1]:'study97-'+pic
 const cell=Number(pic.split('-')[1])
 const pos=Number.isFinite(cell)?(cell%4*100/3)+'% '+Math.floor(cell/4)*50+'% / 402% 302%':'center / cover'
 const image='<div class="pic112" aria-hidden="true" style="background:url('+asset+'yingqi/'+file+'.webp) '+pos+'"></div>'
 const phrase='<div class="copy112"><div class="spot112"><span>柳铁英语 · 第 '+String(n).padStart(2,'0')+' 课</span><b>'+place+'</b><em lang="en">'+en+'</em></div><div lang="en" class="line112">'+say+'</div></div>'
 const opts=[alt1,alt2]
 opts.splice((n*2+Math.floor(n/3))%3,0,answer)
 const sample=faculty?'<div class="coach112"><p>'+task+'</p><button type="button" data-plan112="'+n+'">带入备课室 <span aria-hidden="true">→</span></button></div>':
 '<details class="try112"><summary>试答一题</summary><strong>'+q+'</strong><div class="answers112">'+opts.map((s,j)=>'<button type="button" data-answer112="'+(s===answer?'yes':'no')+'" aria-pressed="false"><span>'+('ABC'[j])+'</span>'+s+'</button>').join('')+'</div><p role="status"></p><small>课外自练 · 不计分</small></details>'
 return '<section class="local112" data-lesson112="'+n+'" aria-label="柳铁英语情境">'+image+phrase+sample+'</section>'
}
const css110=document.createElement('style')
css110.textContent=".local112{--pine112:#086b62;--ink112:#103549;border-radius:19px;border:1px solid #d6e5e5;display:grid;grid-template-columns:118px minmax(0,1fr) minmax(220px,26%);align-items:center;gap:21px;padding:12px 22px 12px 12px;background:linear-gradient(100deg,#edf7f5,#fff 63%);color:var(--ink112);overflow:hidden;position:relative;isolation:isolate}\n.local112 .pic112{min-height:96px;align-self:stretch;border-radius:12px;box-shadow:inset 0 0 0 1px #0032400a}\n.local112 .spot112{display:flex;gap:6px 12px;align-items:center;flex-wrap:wrap;line-height:1.42}\n.local112 .spot112 span{display:flex;align-items:center;gap:7px;font-size:13px;font-weight:750;color:var(--pine112)}\n.local112 .spot112 span:before{content:'';background:#078679;border:3px solid #b4e3db;border-radius:50%;width:12px;height:12px;box-sizing:border-box}\n.local112 .spot112 b{font-size:14px;color:#193d49}\n.local112 .spot112 em{font:600 11px/1.4 Arial,sans-serif;color:#536d78;letter-spacing:.06em;text-transform:uppercase}\n.local112 .line112{font:500 clamp(18px,1.48vw,23px)/1.32 Georgia,'Times New Roman',serif;text-wrap:pretty;margin-top:7px;letter-spacing:.003em;max-width:64ch}\n.local112 .coach112{border-left:1px dashed #b5cecd;padding:4px 0 4px 20px}\n.local112 .coach112 p{color:#365664;font-size:14px;line-height:1.5;margin:0 0 3px}\n.local112 .coach112 button,.local112 .try112 summary{background:none;border:0;padding:4px 0;margin:0;min-height:30px;color:var(--pine112);font-size:14px;font-weight:700;border-radius:0;cursor:pointer}\n.local112 .coach112 button:hover,.local112 .try112 summary:hover{text-decoration:underline;color:#044943}\n.local112 .coach112 button span{margin-left:6px}\n.start97+.lab97+.local112{margin-top:17px;grid-template-columns:108px 1fr auto}\n.local112 .try112 summary{border:1px solid #b9ddd8;background:#f3faf9;padding:10px 17px;border-radius:12px;list-style:none;width:max-content}\n.local112 summary::-webkit-details-marker{display:none}\n.local112 .try112 summary:after{content:' ＋';font-weight:500}\n.local112 .try112[open] summary:after{content:' －'}\n.local112 .try112[open]{grid-column:1/-1;border-top:1px solid #d7e8e7;padding:11px 4px 2px}\n.local112 .try112[open] summary{float:right;background:none;border:0;padding:2px 10px}\n.local112 .try112 strong{font-size:16px;display:block;padding:5px 0 12px;line-height:1.6}\n.local112 .answers112{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;clear:both}\n.local112 .answers112 button{background:white;display:flex;gap:9px;align-items:center;text-align:left;color:#133d50;border:1px solid #c8dcd9;border-radius:11px;padding:11px 12px;line-height:1.5;font-size:15px;font-weight:500;min-height:44px;cursor:pointer}\n.local112 .answers112 button span{color:#087365;font-size:13px;font-weight:700}\n.local112 .answers112 button:hover{border-color:#128071}\n.local112 .answers112 button[aria-pressed=true]{background:#fff3de;border-color:#b1691e}\n.local112 .answers112 button[data-answer112=yes][aria-pressed=true]{background:#e1f7ec;border-color:#00776b}\n.local112 .try112 p{margin:12px 0 4px;color:#824009;font-weight:600}\n.local112 .try112 p.hit112{color:#016756}\n.local112 .try112 small{display:block;font-weight:500;color:#59717b;margin-top:7px}\n.local112 :is(button,summary):focus-visible{outline:3px solid #c7841c;outline-offset:2px}\n@media(max-width:980px){\n .local112{padding:12px;gap:13px;grid-template-columns:95px minmax(0,1fr) minmax(184px,28%)}\n .local112 .coach112{padding-left:13px}\n .local112 .spot112 em{display:none}\n .local112 .line112{font-size:18px}\n}\n@media(max-width:740px){\n .local112,.start97+.lab97+.local112{grid-template-columns:76px minmax(0,1fr);gap:10px 13px;padding:13px}\n .local112 .coach112,.local112 .try112{grid-column:1/-1}\n .local112 .pic112{min-height:80px;max-height:111px}\n .local112 .coach112{border:0;border-top:1px dashed #bed8d5;padding:8px 0 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n .local112 .coach112 p{margin:0;font-size:13px;flex:1 1 155px}\n .local112 .coach112 button{margin-left:auto;min-height:38px}\n .local112 .spot112{gap:1px 9px}\n .local112 .spot112 span{font-size:12px}\n .local112 .line112{font-size:17px;margin-top:3px}\n .local112 .answers112{grid-template-columns:1fr;gap:6px}\n .local112 .try112:not([open]) summary{width:100%;text-align:center;box-sizing:border-box}\n .local112 .try112[open] summary{padding-right:0}\n .local112 .try112 strong{font-size:15px}\n}\n.desk .hub97 .stages97{align-items:start;gap:16px}\n.desk .hub97 .stages97 .booth97{padding:18px 20px 16px;gap:11px 9px;border-radius:18px;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 44px auto;align-items:center;overflow:visible;box-shadow:0 3px 9px #08253405}\n.desk .hub97 .stages97 .mark97{grid-area:1/1/2/3}\n.desk .hub97 .stages97 .mark97 i{width:34px;height:34px;border-radius:10px}\n.desk .hub97 .stages97 .mark97 i svg{width:20px;height:20px}\n.desk .hub97 .stages97 .mark97 h2{font-size:19px;letter-spacing:.02em}\n.desk .hub97 .stages97 .mark97 small{display:flex;align-items:center;gap:6px;letter-spacing:.12em;font:700 11px/1.5 Arial,sans-serif;color:var(--color97);opacity:.85}\n.desk .hub97 .stages97 .mark97 small:before{content:attr(data-en110)}\n.desk .hub97 .stages97 .nextStep100 .mark97 small{color:#fff;font:700 12px/1.5 system-ui;background:var(--color97);opacity:1;letter-spacing:0;border-radius:8px}\n.desk .hub97 .stages97 .nextStep100 .mark97 small:before{content:\"\";height:6px;width:6px;border-radius:100%;background:#ffdf96}\n.desk .hub97 .stages97 .booth97>p{grid-area:2/1/3/3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:0;line-height:21px;align-self:start;font-size:14px;letter-spacing:.005em}\n.desk .hub97 .stages97 .booth97 .main97{grid-area:3/1/4/2;min-height:44px;padding:7px 8px;font-size:15px;line-height:1.4;transition:filter .2s}\n.desk .hub97 .stages97 .booth97 .main97:hover{filter:brightness(.93)}\n.desk .hub97 .stages97 .more110{grid-area:3/2/4/3;align-self:stretch}\n.desk .hub97 .stages97 .more110>.trigger110{display:flex;align-items:center;justify-content:center;list-style:none;cursor:pointer;border-radius:10px;padding:0 13px;height:100%;min-height:44px;font-size:14px;font-weight:670;color:var(--color97);background:var(--tint97);gap:10px}\n.more110>.trigger110::-webkit-details-marker{display:none}\n.more110>.trigger110:after{content:'';width:6px;height:6px;border-right:1.6px solid currentColor;border-bottom:1.6px solid currentColor;transform:translateY(-2px) rotate(45deg)}\n.more110[open]>.trigger110:after{transform:translateY(1px) rotate(-135deg)}\n.more110[open]>.trigger110,.more110>.trigger110:hover{box-shadow:inset 0 0 0 1px currentColor}\n.desk .hub97 .stages97 .more110{display:contents}\n.desk .hub97 .stages97 .more110>.trigger110{grid-area:3/2/4/3;border:none}\n.desk .hub97 .stages97 .more110 .tool97[hidden]{display:none}\n.desk .hub97 .stages97 .more110 .tool97{grid-area:4/1/5/3;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding-top:11px;border-top:1px solid #dce8e9}\n.desk .hub97 .stages97 .tool97 :is(button,a){font-size:14px;min-height:40px;line-height:1.4;font-weight:600;border-color:transparent;color:var(--deep97);background:#f4f8f9;padding:6px}\n.desk .hub97 .stages97 .tool97 :is(button,a):hover{border-color:var(--color97);background:var(--tint97)}\n.desk .hub97 .stages97 :is(summary,button,a):focus-visible{outline:3px solid #d3922d;outline-offset:3px}\n.desk .hub97 .stages97 .booth97:has(.more110[open]){border-color:var(--color97);transform:none}\n.desk .hub97 .stages97 .booth97:active{transform:none}\n.desk .hub97 .term95{margin-top:0}\n@media(min-width:761px) and (max-width:1090px){\n .desk .hub97 .stages97{gap:10px}\n .desk .hub97 .stages97 .booth97{padding:14px;gap:10px 6px}\n .desk .hub97 .stages97 .booth97 .main97{font-size:14px;letter-spacing:-.02em}\n .desk .hub97 .stages97 .more110>.trigger110{padding:0 10px;gap:7px;font-size:13px}\n .desk .hub97 .stages97 .mark97{gap:6px}\n .desk .hub97 .stages97 .mark97 small:before{content:none}\n}\n@media(max-width:760px){\n .desk .hub97 .stages97{grid-template-columns:1fr;gap:10px}\n .desk .hub97 .stages97 .booth97{padding:13px 15px;gap:8px;grid-template-rows:auto auto auto}\n .desk .hub97 .stages97 .mark97 h2{font-size:17px}\n .desk .hub97 .stages97 .booth97>p{font-size:14px}\n .desk .hub97 .stages97 .mark97 i{display:grid;width:29px;height:29px}\n .desk .hub97 .stages97 .booth97 .main97{font-size:14px}\n .desk .hub97 .stages97 .booth97:hover{transform:none}\n}\n@media(prefers-reduced-motion:no-preference){\n .more110[open] .tool97{animation:open110 .19s ease-out}\n @keyframes open110{from{opacity:.2;transform:translateY(-5px)}to{opacity:1;transform:none}}\n}"
scope.append(css110)
function more110(b,visible){
 const menu=b.closest('.more110')
 const pane=menu.querySelector('.tool97')
 b.setAttribute('aria-expanded',String(visible))
 menu.toggleAttribute('open',visible)
 pane.hidden=!visible
}
function close110(except){
 for(const other of scope.querySelectorAll('.more110[open] button[data-menu110]'))if(other!==except)more110(other,false)
}
scope.addEventListener('click',e=>{
 const open=e.target.closest('button[data-menu110]')
 close110(open)
 if(open){
  more110(open,open.getAttribute('aria-expanded')!=='true')
  if(open.getAttribute('aria-expanded')==='true')open.closest('.booth97')?.scrollIntoView({block:'nearest',behavior:'instant'})
 }
 const plan=e.target.closest('[data-plan112]')
 if(!plan||tab!==14||+plan.dataset.plan112!==+l)return
 const n=Number(l),i=pointAt98(),point=window.yqAtlas?.units95()[n-1]?.options.find(k=>k.i===i)
 if(!point||!startStation98)return toast('本课尚在载入，请稍后再试。')
 const [place,en,,line,activity,question,answer,alt1,alt2,notes]=passages112[n-1]
 const prompt=['第 '+n+' 课，聚焦「'+point.name+'」，用柳州铁道职业技术学院的校园或城市情境做课堂导入。','地点为'+place+'（'+en+'）。示范句 '+line,activity,'参考题 '+question,'正确答案 '+answer+'  干扰项 '+alt1+' / '+alt2,'讲评要点 '+notes,'请围绕当前知识点调整示例，再用新题做一次复测。举例的时间与任务仅供课堂模拟。'].join('\n')
 scope.host.dispatchEvent(new CustomEvent('comparison-design91',{detail:{c:one,i,prompt}}))
})
scope.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 const b=scope.querySelector('.more110[open] button[data-menu110]')
 if(!b)return
 more110(b,false)
 b.focus({preventScroll:true})
})
function tools110(i,links){
 const title=['备课','讲练','复盘'][i-1]+'工具'
 return '<div class="more110"><button class="trigger110" type="button" data-menu110 aria-label="'+title+'" aria-controls="phaseMenu110-'+i+'" aria-expanded="false">更多</button><div class="tool97" hidden id="phaseMenu110-'+i+'" role="group" aria-label="'+title+'">'+links+'</div></div>'
}
// On small screens give the bottom action room, leaving manual drag in control.
let pending110=false,raised110=0
function clearControls110(){
 if(pending110)return
 pending110=true
 requestAnimationFrame(()=>{
   pending110=false
   const robot=document.getElementById('rail-companion87')?.shadowRoot?.querySelector('#dock87')
   if(!robot)return
   const reset=()=>{if(raised110){robot.style.removeProperty('translate');raised110=0}}
   if(innerWidth>740||tab!==14||robot.style.left||robot.hidden||!robot.offsetWidth)return reset()
   const frame=robot.getBoundingClientRect(),baseTop=frame.top+raised110,baseBottom=frame.bottom+raised110
   const spots=Array.from(scope.querySelectorAll('.stages97 button,.intro95 button,.report95 button,.coach112 button')).map(x=>x.getBoundingClientRect()).filter(x=>x.right>frame.left-4&&x.bottom>0&&x.top<=baseBottom+3).sort((a,b)=>b.top-a.top)
   let y=0
   for(const r of spots)if(r.bottom>=baseTop-y-3&&r.top<baseBottom-y+3)y=baseBottom-r.top+5
   if(y===raised110)return
   if(y<=0||y>innerHeight*.47)return reset()
   robot.style.translate='0 -'+y+'px';raised110=y
 })
}
window.addEventListener('scroll',clearControls110,{passive:true})
window.addEventListener('resize',clearControls110)
scope.addEventListener('click',clearControls110)
scope.addEventListener('change',clearControls110)
scope.addEventListener('keydown',clearControls110)
function welcome91({options,choice,list,total,live,caption,lessons,field,name}){
 const all=window.yqAtlas.units95(),n=Number(l),c=all[n-1],x=c?.options.find(a=>a.i===focus95)||c?.options[n===8?1:0]
 focus95=x?.i??null
 window.yqLesson91=n;window.yqPoint95=focus95
 const saved92=resumeInfo92(),rail=(k,a,cls='')=>'<button class="'+cls+'" data-rail88="'+k+'">'+a+'</button>'

 const title=c?c.headline:caption
 const intro=c?(c.exam?'B 级解题方法':c.code+'　·　'+c.kind):'课堂任务'
 const headline='<div class="top95"><div class="hi95">'+esc(name.charAt(0).toUpperCase()+name.slice(1))+' 老师，'+timeName92()+'<small><svg class="bau99" aria-hidden="true" width="22" height="22" viewBox="0 0 26 26"><path d="M13 14Q4 3 10 2Q12 1 13 3Q17 0 18 5Q18 8 13 14" transform="rotate(0 13 13)" fill="#E9679A"/><path d="M13 14Q4 3 10 2Q12 1 13 3Q17 0 18 5Q18 8 13 14" transform="rotate(72 13 13)" fill="#F7B0C7"/><path d="M13 14Q4 3 10 2Q12 1 13 3Q17 0 18 5Q18 8 13 14" transform="rotate(144 13 13)" fill="#E590BA"/><path d="M13 14Q4 3 10 2Q12 1 13 3Q17 0 18 5Q18 8 13 14" transform="rotate(216 13 13)" fill="#EC7CAA"/><path d="M13 14Q4 3 10 2Q12 1 13 3Q17 0 18 5Q18 8 13 14" transform="rotate(288 13 13)" fill="#FFC5D7"/><circle cx="13" cy="13" r="2.4" fill="#FFDA84"/></svg>柳州铁道职业技术学院　/　公共英语 Ⅰ</small></div><div class="switch95">'+field('班级','class69',pairs(allowedClasses()),one)+field('课次','lesson69',lessons.map(k=>[k,lesson(k)]),l)+(guideStaff125()?'<button type="button" data-resume125 aria-controls="lessonGuide115">教学引导</button>':'')+'<rail-sound92></rail-sound92></div></div>'
 const art=c?'<img class="cover97" alt="" src="'+path+'yingqi/study97-'+n+'.webp" fetchpriority="high">':''
 const hero='<section class="intro95">'+art+'<div class="flag95"><span>第 '+String(n).padStart(2,'0')+' 课</span>'+esc(intro)+'<span class="place99">LIUZHOU · RAIL ENGLISH</span></div><h1>'+esc(title)+'</h1><p>'+esc(c?.exam?c.title:c?.steps?.[0]||caption)+'</p><div class="pick95">'+(c?field(c.exam?'解题方法':'知识点','point95',c.options.map(a=>[a.i,a.name]),focus95)+rail('presets97',glyph('play')+' 本课示范 PPT'):'')+go(12,'图谱与原页 ↗')+'</div></section>'
 const phase=(i,t,icon,head,action,links)=>'<article class="booth97 b97-'+i+'"><div class="mark97"><i>'+glyph(icon)+'</i><h2>'+t+'</h2><small data-en110="'+['PLAN','TEACH','REVIEW'][i-1]+'">0'+i+'</small></div><p>'+esc(head)+'</p>'+action+tools110(i,links)+'</article>'
 const center=live||!options.length?3:'teach69'
 const stages=phase(1,'课前备课','page','围绕「'+(x?.name||caption)+'」设计导入和练习。',rail('design','制作交互 PPT 与教案　→','main97'),rail('shelf93','课件库')+rail('ppt','上传课件点评')+rail('lib','AI 题库')+(options.length?go('faculty69','同课异构'):go(12,'看教学路径')))+
 phase(2,'课中讲练','play',c?.steps?.[1]||'学生先作答，再讲评和复测。',(c?rail('teach100',live?.point100===focus95?'继续课件随堂测　→':'互动课件与随堂测　→','main97'):go(center,'进入互动课堂　→','main97')),rail('lesson93','班级课件')+rail('board','图词投屏')+go(8,'课堂任务')+go(3,'课堂记录'))+
 phase(3,'课后复盘','chart',c?.steps?.[2]||'核对作答情况，给出下一次练习。',go(7,'查看本课反馈　→','main97'),'<button data-manage99="marks">个人成绩</button>'+go(9,'能力画像')+go(11,'课堂验证')+rail('report','实训数据'))
 const recent=saved92?'<div class="last95"><b>最近课件</b>'+esc(saved92.label)+rail('resume','继续编辑或放映 →')+'</div>':''
 const manage=management99()
 const foot='<footer class="foot97"><button data-tour="0">使用引导</button><span id="syncInfo">'+esc(db.sync||'')+'</span><a target="_blank" rel="noopener" href="'+backupHref73+'">'+(location.origin===backup73?'返回主站':'备用站')+' ↗</a></footer>'
 return '<div class="hall69 today95 hub97">'+headline+lessonGuide115()+'<section id="totals100" aria-label="全校英语匿名汇总">'+totalsView100()+'</section>'+'<div class="pairTop95">'+hero+panel89()+'</div><section aria-label="教学展台" class="stages97">'+stages+'</section>'+recent+story112(n,true,path)+window.yqAtlas.ribbon95(c?n:1,true)+manage+foot+'</div>'
}

function landing69(){
 const options=group69(),choice=[selected69,ownChoice69(),options[0]?.k].find(v=>options.some(x=>x.k===v))
 selected69=choice
 const list=currentRows(),total=list.reduce((n,x)=>n+x.sub,0)
 const live=currentRooms().find(x=>x.step<3)
 const caption=topic69[choice]?.[4]||namesByLesson[l]||list[0]?.title||'公共英语'
 const lessons=[...new Set([...schoolDays(),...topic69.map(x=>x[2])])].filter(x=>x>0).sort((a,b)=>a-b)
 const field=(label,id,opt,v)=>'<label>'+label+select(id,opt,v).replace('aria-label="'+id+'"','aria-label="'+label+'"')+'</label>'
 const step=(id,key,title,desc,tag,icon)=>'<button type="button" data-go="'+key+'"><span class="route69"><i>'+glyph(icon)+'</i><small>'+id+'　'+tag+'</small></span><strong>'+title+' '+moreIcon+'</strong><span>'+esc(desc)+'</span></button>'
 const name=String(db.staff.name||db.staff.code)
 app.innerHTML=welcome91({options,choice,list,total,live,caption,lessons,field,name})
 loadTotals100();updatePhase100();clearControls110();notice116()
}
scope.addEventListener('change',e=>{
 const f=e.target.id
 if(tab!==14||!['class69','lesson69','point69'].includes(f))return
 if(f==='class69'&&allowedClasses().includes(e.target.value))one=e.target.value
 if(f==='lesson69'){l=Number(e.target.value);selected69=null}
 if(f==='point69')selected69=Number(e.target.value)
 filterWeak=-1;review=one;room=undefined
 remember();landing69();$('#'+f)?.focus({preventScroll:true})
})
async function routeFrom69(target){
 if(target==='prep69'&&startStation98&&pointAt98()!=null){
  if(!leave())return
  const detail=handoff78
  if(detail&&detail.c===one&&detail.text){
    handoff78=null
    scope.host.dispatchEvent(new CustomEvent('comparison-design91',{detail:{i:pointAt98(),c:one,prompt:detail.text}}))
  }else{
    launchPoint98=pointAt98()
    try{startStation98('design')}finally{launchPoint98=null}
  }
  return
 }
 const chosen=group69().some(x=>x.k===selected69)
 if(target==='data69'){
  if(currentRows().length)return changeView(7)
  if(currentRooms().length)return changeView(3)
  if(!chosen)return changeView(0)
 }
 if(!chosen)return changeView(12)
 route69=target
 await changeView(target==='data69'?12:13)
}
const line73=document.createElement('div')
line73.className='line73';line73.setAttribute('role','status');line73.hidden=true
app.parentElement.prepend(line73)
function offline73(){
 line73.innerHTML='网络已断开。请保留本页，恢复后会重试保存课件。<a href="'+backupHref73+'" target="_blank" rel="noopener noreferrer">备用入口 ↗</a>'
 line73.hidden=false
}
window.addEventListener('offline',offline73)
window.addEventListener('online',()=>{
 line73.hidden=true
 toast('网络已连接。请核对云稿状态，AI 请求需手动重试。')
 if(db&&tab===14)landing69()
})
if(navigator.onLine===false)offline73()


function select117(fav,days,cur,requested,slot,rows) {
 const saved=cur?.v117&&fav.includes(cur.c)?cur:null
 const valid=n=>Number.isInteger(n)&&days.includes(n)
 const fresh=rows.filter(x=>fav.includes(x.c)&&valid(+x.l)&&x.sub>0)
   .sort((a,b)=>String(b.latest||'').localeCompare(String(a.latest||''))||b.l-a.l||b.sub-a.sub)
 const recent=fresh.find(x=>!saved||x.c===saved.c)
 const at=Number(slot?.at)||0
 const seen=recent?.latest?Date.parse(String(recent.latest).replace(' ','T')+':00+08:00'):0
 const target=valid(slot?.l)?slot.l:null
 const l=requested.find(valid)||[saved?.l,target&&at>=seen?target:null,+recent?.l,target,...days].find(valid)
 const c=saved?.c||fresh.find(x=>+x.l===l)?.c||recent?.c||fav[0]
 return {c,l}
}
function selectStart(){
 try{if(!window.isTrial99&&db.staff?.code&&db.staff.code!=='test')localStorage.setItem('yq.lastTeacher116',db.staff.code)}catch{}
 const cur=storage.read(dataKey()),fav=allowedClasses(),days=schoolDays()
 const deep=frozen.has('unit')&&frozen.has('lesson')?(Number(frozen.get('unit'))-1)*3+Number(frozen.get('lesson')):null
 const requested=[frozen.get('view')==='map'?Number(frozen.get('session')):null,deep]
 const chosen=select117(fav,days,cur,requested,db.current117,db.bins)
 one=chosen.c;l=chosen.l
 two=available(l).find(c=>c!==one)||fav.find(c=>c!==one)
 if(!one)throw Error('当前账号还没有负责的班级。')
 if(frozen.get('mode')==='course'||(deep&&!frozen.has('view')))lastView=8
 else if(frozen.get('view')==='review')lastView=7
 else if(frozen.get('view')==='analysis')lastView=0
 else if(frozen.get('view')==='prep')lastView=2
 else if(frozen.get('view')==='map')lastView=12
 else if(frozen.get('view')==='studio')lastView=13
 else if(frozen.get('view')==='legacy')lastView=6
 else if(frozen.get('view')==='teach')lastView=3
 else if(frozen.get('view')==='impact')lastView=5
 else if(frozen.get('view')==='profile')lastView=9
 else if(frozen.get('view')==='compare'){lastView=10;panel79=1;only79=false;resetComparison98()}
 else if(frozen.get('view')==='center')lastView=10
 else if(frozen.get('view')==='proof')lastView=11
}
// All seven destinations share one row of controls. Keep the same buttons mounted
// when moving between routes so their positions and keyboard focus remain stable.
const navStyle98=document.createElement('style')
navStyle98.textContent=".desk .mast{background:#fff;border-bottom:1px solid #d9e7e5;color:#163a47}\n.desk .mast.studio98{position:fixed;inset:0 0 auto;z-index:100}\n.desk .mast .band{display:grid;width:min(1190px,94%);grid-template-columns:168px minmax(0,1fr) 168px;gap:12px;min-height:74px;padding:0;align-items:center}\n.desk .mast .logo{gap:10px;color:#0c3544;justify-self:start}\n.desk .mast .logo small{color:#577176;letter-spacing:.06em}\n.desk .mast .logo svg{width:41px;height:41px}\n.desk .mast .user{justify-content:flex-end;gap:9px;min-width:0}\n.desk .mast .user img,.desk .mast .user button{flex:none}\n.desk .mast button{transform:none!important;scale:none!important}\n.desk .mast .user img{width:35px;height:35px;box-shadow:0 0 0 2px #e1f1ec}\n.desk .mast #displayName{min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:14px}\n.desk .mast #logout{height:32px;padding:0 0 0 9px;font-weight:600}\n.desk .mast #topnav{display:flex;justify-content:space-evenly;align-items:stretch;align-self:stretch;flex-wrap:nowrap;gap:2px;order:initial;width:auto;min-width:0}\n.desk .mast #topnav button{display:flex;flex:1 0 auto;position:relative;justify-content:center;height:auto;padding:0 6px;gap:7px;white-space:nowrap;letter-spacing:0;font:600 15px/1.35 \"Microsoft YaHei UI\",\"PingFang SC\",sans-serif;color:#47616b;border:0;background:none;outline-offset:-4px;opacity:1}\n.desk .mast #topnav button svg{display:block;width:19px;height:19px}\n.desk .mast #topnav button:hover{background:#f5faf9;color:#06665e;filter:none}\n.desk .mast #topnav button.sel{background:linear-gradient(0deg,#e5f5f0,transparent 95%);color:#00685e}\n.desk .mast #topnav button.sel:after{content:\"\";height:3px;background:#008673;position:absolute;bottom:0;left:10px;right:10px;border-radius:4px 4px 0 0}\n@media(max-width:1080px){\n .desk .mast .band{grid-template-columns:138px minmax(0,1fr) 140px;gap:8px;min-height:68px}\n .desk .mast .logo{font-size:17px;gap:7px}\n .desk .mast .logo small{font-size:10px;letter-spacing:0}\n .desk .mast .logo svg{width:35px;height:35px}\n .desk .mast #displayName{font-size:13px}\n .desk .mast .user{gap:7px}\n .desk .mast .user img{width:30px;height:30px}\n .desk .mast #topnav button{padding-inline:4px;gap:5px;font-size:14px}\n .desk .mast #topnav button svg{width:17px;height:17px}\n}\n@media(max-width:946px){\n .desk .mast #topnav button{flex-direction:column;gap:4px;padding:8px 2px;font-size:13px}\n .desk .mast #topnav button svg{width:18px;height:18px}\n .desk .mast #topnav button.sel:after{left:4px;right:4px}\n}\n@media(max-width:760px){\n .desk .mast .band{grid-template-columns:auto minmax(0,1fr);gap:4px 10px;padding:9px 0 0}\n .desk .mast .user{grid-column:2;grid-row:1}\n .desk .mast #topnav{grid-column:1/-1;gap:0;overflow-x:auto;overscroll-behavior-x:contain}\n .desk .mast #topnav button{flex-direction:row;gap:5px;padding:11px 3px;min-height:43px}\n .desk .mast .logo svg{width:32px;height:32px}\n}\n@media(max-width:545px){\n .desk .mast #topnav button{flex-direction:column;padding:6px 2px 9px;min-height:52px;gap:4px;font-size:clamp(12px,3.15vw,14px)}\n .desk .mast .band{width:calc(100% - 18px)}\n .desk .mast .user img{display:block;width:27px;height:27px}\n}\n@media(max-width:359px){\n .desk .mast .user img{display:none}\n .desk .mast #topnav button{letter-spacing:-.02em;padding-inline:1px}\n}\n@media(max-height:500px) and (max-width:760px){\n .desk .mast .band{padding-top:4px;row-gap:0}\n .desk .mast .logo small,.desk .mast #topnav button svg{display:none}\n .desk .mast #topnav button{min-height:34px;padding-block:5px}\n}\n"
navStyle98.textContent+="\n.desk .mast .logo>span>small{color:#0d6967;font:700 10px/1.4 Arial,sans-serif;letter-spacing:.045em;margin-top:2px}\n.desk .mast .logo .rail99{flex:none}\n.today95 .hi95 .bau99{height:18px;width:18px;margin:-3px 7px 0 0;vertical-align:middle}\n.today95 .hi95 small{color:#375f68;letter-spacing:.015em}\n.today95 .intro95 .flag95 .place99{padding:0;color:#ffdda3;background:none;font:600 11px/1.4 Arial,sans-serif;letter-spacing:.12em;border-left:1px solid #ffffff57;padding-left:13px;border-radius:0}\n@media(max-width:1080px){.desk .mast .logo>span>small{font-size:9px}.today95 .intro95 .flag95 .place99{display:none}}\n@media(max-width:1070px){.desk .mast .logo>span>small{display:block;letter-spacing:0}}\n@media(max-height:540px) and (max-width:760px){.desk .mast .logo>span>small{display:none}}";scope.append(navStyle98)
const navItems98=[[14,'首页','dashboard'],[12,'教学图谱','network98'],[13,'备课室','page'],[3,'上课','play'],[7,'反馈','review'],[10,'学情数据','chart'],[8,'课程管理','book']]
navBar.setAttribute('role','navigation')
navBar.innerHTML=navItems98.map(([n,text,icon])=>go(n,glyph(icon)+'<span>'+text+'</span>')).join('')
let startStation98,launchPoint98=null,station98
const stationShown98=()=>station98?.style.display==='block'
function pointAt98(){
 const xs=window.yqAtlas?.units95?.()[Number(l)-1]?.options
 if(!xs?.length)return null
 return (xs.find(x=>x.i===focus95)||xs[+l===8?1:0]||xs[0]).i
}
function paintNav98(){
 const here=stationShown98()?13:({0:10,1:13,2:13,4:7,5:10,6:14,9:10,11:10,15:8})[tab]??tab
 for(const link of navBar.children){
  const selected=Number(link.dataset.go)===here
  link.classList.toggle('sel',selected)
  if(selected)link.setAttribute('aria-current','page')
  else link.removeAttribute('aria-current')
 }
}
function installStation98(){
 station98=document.getElementById('lrvtc-rail88')
 const tools=station98?.shadowRoot,main=tools?.querySelector('main')
 if(!main)return
 const mast=$('.mast'),stage=$('.stage')
 const style=document.createElement('style')
 style.textContent="main>header{position:static;background:#f4f7f6;border:0;box-shadow:none}\nmain>header .max.bar{min-height:52px;gap:8px;justify-content:space-between;padding-block:7px}\nmain>header .brand,main>header .teachname{display:none}\nmain>header .max.bar:before{content:'备课室';font-weight:750;color:#153946;font-size:19px}\nmain>header .account{margin-left:auto;flex-wrap:wrap}\nmain>header .account button{font-size:14px}\nmain>.max.main{padding-top:6px}\nmain{scroll-padding-top:15px}\n@media(max-width:600px){main>header .max.bar:before{display:none}main>header .account{width:100%;justify-content:space-between}}\n"
 style.textContent+='main.studio111>header .max.bar:before{content:"柳铁英语　/　备课室";font-size:16px;color:#10394b}main.studio111>header .max.bar{min-height:55px}main.studio111>header .x{background:#e1ebeb;color:#184957}main.studio111>header .max.bar .account{gap:8px}'
 tools.append(style)
 main.setAttribute('role','region')
 main.removeAttribute('aria-modal')
 main.setAttribute('aria-label','备课室')
 const align=()=>{
  if(!stationShown98())return
  const ticket111=document.getElementById('mode99')
  if(ticket111)mast.style.top=Math.ceil(ticket111.getBoundingClientRect().height)+'px'
  const offset=Math.ceil(mast.getBoundingClientRect().bottom)+'px'
  if(station98.style.top!==offset)station98.style.setProperty('top',offset,'important')
 }
 const reflect=()=>{
  const shown=stationShown98()
  mast.classList.toggle('studio98',shown);if(!shown)mast.style.removeProperty('top')
  stage.inert=shown
  rootNode.inert=shown
  align()
  paintNav98()
 }
 new MutationObserver(reflect).observe(station98,{attributes:true,attributeFilter:['style']})
 if(window.ResizeObserver)new ResizeObserver(align).observe(mast)
 else window.addEventListener('resize',align)
 reflect()
 mast.addEventListener('click',e=>{
  const hit=e.target.closest('button')
  if(!hit)return
  const prep=hit.dataset.go==='13'
   if(hit.dataset.go==='3'&&startStation98&&pointAt98()!=null){
    if(stationShown98()&&tools.querySelector('[data-j="play91"]')){e.stopImmediatePropagation();tools.querySelector('[data-j="play91"]').click();return}
    if(!stationShown98()){e.stopImmediatePropagation();if(tab===8)syncCourse();teachPoint100(one,l,pointAt98());return}
   }
  if(stationShown98()){
   if(prep){
    e.stopImmediatePropagation()
    const first=tools.querySelector('[data-j="pane:design"]')
    if(first&&!first.classList.contains('primary'))first.click()
    main.scrollTop=0
    return
   }
   // Use the tool's own exit action so an unsaved-work confirmation is honored.
   tools.querySelector('[data-j="leave"]')?.click()
   if(stationShown98()){e.stopImmediatePropagation();return}
   reflect()
  }
  if(!prep||!startStation98)return
  e.stopImmediatePropagation()
  if(tab===8)syncCourse()
  const point=pointAt98()
  if(point==null){toast('该课尚未关联教材，请先在教学图谱中选择知识点。');return}
  launchPoint98=point
  try{startStation98('design')}finally{launchPoint98=null}
 },true)
}

function setHeader(){
 const active=({6:12,1:2,4:7,5:0,9:0,10:0,11:0})[tab]??tab
 paintNav98()
 $('#displayName').textContent=db.staff.name.charAt(0).toUpperCase()+db.staff.name.slice(1)+' 老师'
 const avatar=rootNode.querySelector('main header img')
 if(!window.isTrial99&&avatar?.src&&$('#face').getAttribute('src')!==avatar.src){$('#face').src=avatar.src;$('#face').hidden=false}
 $('#who').innerHTML='<label>班级 '+select('ourClass',pairs(allowedClasses()),one)+'</label><label>课次 '+select('ourCourse',schoolDays().map(n=>[n,lesson(n)+(namesByLesson[n]?' · '+namesByLesson[n]:'')]),l)+'</label>'
 const context=$('#context');const inRail=tab===12||tab===13;railArea.hidden=!inRail;$('.desk').classList.toggle('inRail',inRail);context.hidden=tab===15||tab===14||inRail||tab===0||tab===8
 const link=$('#contextExtra')
 link.innerHTML=''
 let sub=active===2?[[2,'本课方案'],[1,'对照两班']]:active===0?[[10,'教学成效'],[0,'全课统计'],[9,'能力画像'],[11,'课堂验证'],[5,'单轮详情']]:active===7?[[7,'本课反馈'],...(l===8?[[4,'写作复核']]:[])]:[]
 $('#subnav').innerHTML=sub.map(([n,t])=>go(n,t,n===tab?'current':'')).join('')
 $('#subnav').hidden=!sub.length
 $('#app').hidden=tab===8||inRail
 document.body.classList.toggle('desk-course',tab===8)
 if(tab!==8){window.railCourse98?.show({active:false,c:one,l,classes:[]});if(frozen.get('mode')==='course'){history.replaceState(null,'',classroom);frozen.delete('mode')}}
 else document.title='智联课堂 · 课程管理'
 if(tab!==8)document.title='智联课堂 · '+(['全课统计','双班诊断','备课','上课','写作复核','课堂成效','教师工作台','本课反馈','课程管理','能力画像','教学成效','课堂验证','教学图谱','备课室','教师首页'][tab]||'公共英语')
 remember()
}
function quick(){return management99()}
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
 quick()
}
function formNotice(txt){return '<section class="card empty"><h2>'+esc(txt)+'</h2><p>可先发布任务，或同步后查看最新情况。</p>'+go(8,'布置任务')+' '+go('update','同步学情','pri')+'</section>'}
function statsLine(a){
 const parts=a.parts?.length?a.parts:[a]
 return parts.map(t=>'<div class="resultRow"><strong>'+esc(t.title||'任务成绩')+'</strong><span>'+t.graded+' 人获评</span><b>'+(t.average==null?'—':esc(t.nativeAverage??t.average)+' / '+(t.maxScore||100))+'</b></div>').join('')+
 (a.dimensions||[]).slice(0,4).map(d=>bar(d.label,d.percent,100,d.percent+'%')).join('')
}
async function feedback(){
 const key=classroomKey()
 app.innerHTML='<div class="between"><h1>本课反馈</h1>'+go(7,'刷新成绩')+'</div>'+status61()+'<div class="grid"><section class="card"><div class="between"><h2>正式任务</h2><button class="textBtn" data-manage99="marks">个人成绩 →</button></div><div id="liveFeed" role="status">读取本班正式任务…</div>'+(l===8?go(4,'复核本班海报','pri'):'')+'</section><section class="card"><h2>随堂练习</h2><p>按同一浏览器配对，单独展示，不计入平时分。</p>'+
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
const style79=document.createElement("style");style79.textContent=".work79{--pine:#105949;--ash:#536d66;color:#173c36;line-height:1.65;overflow-wrap:anywhere;min-width:0}\n.work79 header,.work79 .top79,.rows79>div{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}\n.work79 header{background:#103c39;color:white;border-radius:20px;padding:18px 26px;position:relative;isolation:isolate;overflow:hidden;min-height:105px}\n.work79 header:after{content:\"\";position:absolute;inset:-44px 10% 0 33%;z-index:-1;opacity:.3;background:repeating-radial-gradient(ellipse at 100% 190%,transparent 0 25px,#61ab9733 26px 27px)}\n.work79 header h1{font-size:27px;margin:0;color:inherit}\n.work79 header small{color:#d7ede7;letter-spacing:.05em}\n#rail79{display:flex;gap:6px;flex-wrap:wrap;padding:16px 0}\n.work79 button{background:white;color:var(--pine);padding:9px 15px;border:1px solid #d7e6df;border-radius:12px;min-height:39px;font-size:14px;line-height:1.4;font-weight:650;cursor:pointer}\n.work79 button:disabled{opacity:.65}.work79 button.fill79,.work79 button:not(:disabled):hover{background:var(--pine);border-color:var(--pine);color:white}\n.work79 button:focus-visible,.work79 select:focus-visible{outline:3px solid #e79142;outline-offset:2px}\n#panel79{background:white;border:1px solid #dde6df;border-radius:20px;padding:22px 24px;min-width:0}\n.work79 .top79{margin:0 0 15px}\n.work79 :is(h2,h3,p){margin:0 0 5px}\n.work79 h2{font-size:21px;color:#133b32;letter-spacing:.012em}\n.work79 h3{font-size:18px;color:#143c34}\n.work79 .ex79,.work79 small{font-size:13px;color:var(--ash)}\n.work79 .stat79,.work79 .tiles79,.work79 .days79{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:12px 0 16px}\n.work79 .stat79{background:#eff6f0;padding:17px 20px;border-radius:16px}\n.stat79 strong,.work79 .rate79{display:block;color:#0e5c4e;line-height:1.4;font-size:24px;font-weight:750;font-variant-numeric:tabular-nums}\n.stat79>div+div{border-left:1px solid #cfe1d8;padding-left:16px}\n.work79 .days79{grid-template-columns:repeat(auto-fit,minmax(82px,1fr));gap:8px}\n.days79>div{padding:10px;background:#f3f7f4;border-radius:10px}.days79 span{font-size:13px;display:block}\n.work79 details{padding:12px 1px;border-top:1px solid #e4ebe7;margin-bottom:13px}\n.work79 details summary{cursor:pointer;color:#135646;font-weight:650}\n.work79 article{box-shadow:0 5px 15px #28514007;border-radius:15px;border:1px solid #d9e5de;padding:17px;min-width:0}\n.work79 article>select,.work79 article>button{width:100%}\n.work79 select{font-size:15px;padding:8px;border-radius:9px;background:#f6faf7;border:1px solid #c8ddd0;color:#17483f;font-weight:600;min-width:0;max-width:100%}\n.work79 .ratebar79,.work79 .move79{font-size:13px;display:grid;grid-template-columns:auto 1fr 40px;align-items:center;text-align:right;gap:7px;margin:13px 0}\n.work79 .ratebar79{grid-template-columns:1fr auto;color:#994612}\n.scale79{background:#ecf2ef;border-radius:20px;overflow:hidden;height:10px}\n.scale79 span{height:100%;display:block;background:#227967;border-radius:20px}\n.move79 .scale79:nth-child(2) span{background:#8da8a7}.ratebar79 .scale79 span{background:#dd812f}\n.work79 .end79{font-size:13px;font-weight:650}.work79 .empty79{color:#61756e;padding:19px 0;font-size:14px}\n.work79 .label79{font-size:14px;margin-top:18px}.work79 aside{display:block;position:static;padding:12px 14px;color:#194e45;background:#f0f7f3;margin:14px 0;border-radius:12px;font-size:14px;min-height:116px;width:auto}\n.work79 aside p{margin-top:6px}.work79 article>button{margin-top:14px}\n.work79 .badges79{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}.badges79 span{background:#eaf3ee;border-radius:8px;padding:3px 9px;color:var(--pine);font-size:13px;font-weight:650}\n.rows79{margin:10px 0 16px}.rows79>div{border-bottom:1px solid #dee8df;padding:14px 0}.rows79 .pass79{color:#087453;font-weight:bold}.rows79 p{margin-bottom:3px}\n@media(max-width:990px){.work79 .tiles79{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:740px){#panel79{padding:15px}.work79 header{padding:16px}.work79 header h1{font-size:23px}.work79 header small{color:#ecf4ef}.work79 .stat79{padding:12px}.work79 .stat79,.work79 .tiles79{grid-template-columns:minmax(0,1fr);gap:10px}.stat79>div+div{padding:8px 0 0;border-top:1px solid #cadbd1;border-left:none}.stat79>div{display:grid;grid-template-columns:1fr auto;align-items:center}.stat79>div small:last-child{grid-column:1/-1}.stat79 strong{font-size:19px}#rail79{display:grid;grid-template-columns:repeat(3,1fr)}#rail79 button{font-size:14px;padding:9px 3px}.work79 article{padding:14px}.work79 aside{min-height:auto}.work79 .top79>div{max-width:100%}}\n";style79.textContent+=".desk:has(#app:not([hidden]) #compare98) #context{display:none!important}\n#panel79 #compare98{color:#12384a;container-type:inline-size;font-variant-numeric:tabular-nums}\n#compare98 *,#poster98 *{box-sizing:border-box}\n#compare98 .intro98,#compare98 .caption98,#compare98 .band98{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between}\n#compare98 .intro98 h2{font-size:21px;margin:0;line-height:1.3;color:#12384a}\n#compare98 .intro98 button{min-height:36px;padding:6px 13px;font-size:14px;color:#095f59;border:1px solid #caddde;background:#f6fbfa}\n#compare98 .filters98{display:grid;grid-template-columns:1fr 1fr 1.7fr 1.6fr;gap:10px;margin:12px 0 16px}\n#compare98 .filters98 label{min-width:0;display:flex;flex-direction:column;gap:4px;color:#496572;font-size:14px;font-weight:600;margin:0}\n#compare98 .filters98 select{width:100%;max-width:100%;min-width:0;min-height:43px;padding:7px 10px;border-radius:10px;border:1px solid #c8dadd;background:#fff;color:#12384a;font-size:15px;text-overflow:ellipsis;cursor:pointer}\n#compare98 .filters98 label:has(#task98){grid-column:1 / -1}\n#compare98 .kpis98{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}\n#compare98 .kpis98>div{display:flex;align-items:baseline;justify-content:space-between;gap:2px 8px;flex-wrap:wrap;padding:15px 20px;border-radius:14px;background:#e8f6f1;color:#0b544c}\n#compare98 .kpis98>div:first-child{color:#fff;background:linear-gradient(115deg,#10384c,#075d58)}\n#compare98 .kpis98>div:last-child{background:#eef3f8;color:#275167}\n#compare98 .kpis98 span{font-weight:650;font-size:15px}\n#compare98 .kpis98 strong{color:inherit;font-weight:780;font-size:clamp(24px,3.5cqw,34px);line-height:1.18}\n#compare98 .kpis98>div:first-child strong{color:#ffdfa0}\n#compare98 .kpis98 small{font-size:14px;font-weight:600;color:inherit}\n#compare98 .caption98{margin-top:19px;gap:3px;font-size:16px}\n#compare98 .caption98 span,#compare98 .ex79{font-size:13px;color:#516c76;margin:3px 0}\n#compare98 .group98{margin:14px 0;border:1px solid #dbe6ea;border-radius:15px;overflow:hidden;background:#fff}\n#compare98 .band98{background:#edf4f5;color:#214654;padding:10px 18px;gap:5px 16px}\n#compare98 .band98 h3{font-size:17px;margin:0 auto 0 0;font-weight:780;line-height:1.35;color:#12394a}\n#compare98 .band98 span{font-size:13px;color:#466873}\n#compare98 .band98 strong{font-size:16px;color:#09675e}\n#compare98 button.row98{display:grid;gap:16px;grid-template-columns:minmax(190px,23%) minmax(0,1fr) 132px 15px;padding:10px 18px;align-items:center;text-align:left;width:100%;margin:0;border:none;border-top:1px solid #e6eeee;border-radius:0;cursor:pointer;background:white;color:#153e50;min-height:60px;}\n#compare98 .row98 b{font-size:15px;line-height:1.4;color:inherit}\n#compare98 .row98 small{display:block;color:#526e79;font-size:12px;font-weight:500;line-height:1.5}\n#compare98 .value98{text-align:right}\n#compare98 .value98 b{color:#086b61;font-size:17px}\n#compare98 .arr98{text-align:right;color:#45717c;font-size:22px}\n#compare98 .row98.empty98 .value98 b{color:#526e79}\n#compare98 button.row98.highlight98{box-shadow:inset 4px 0 #d09425;background:#fffaec}\n#compare98 button.row98:hover{background:#eff8f7}\n#compare98 button:focus-visible,#compare98 select:focus-visible{outline:3px solid #008678;outline-offset:-3px}\n#compare98 .bar98{height:12px;background:#ecf2f3;display:block;border-radius:8px;overflow:hidden}\n#compare98 .bar98 i{height:100%;display:block;border-radius:8px;background:linear-gradient(100deg,#067064,#19a192);animation:cmpGrow98 .36s ease-out;transform-origin:left center}\n#compare98 .highlight98 .bar98 i{background:linear-gradient(100deg,#945012,#d6931f)}\n#compare98 .none98{display:grid;place-items:center;min-height:110px;background:#f2f6f7;border-radius:14px;padding:18px}\n#panel79 #poster98{border-top:1px solid #dbe5e6;padding-top:15px;margin-top:20px}\n#poster98>summary{border-radius:10px;cursor:pointer;background:#eef5f6;font-weight:bold;font-size:16px;line-height:1.55;color:#194859;padding:11px 16px}\n#poster98[open]>summary{margin-bottom:20px}\n@keyframes cmpGrow98{from{transform:scaleX(0)}}\n@media(prefers-reduced-motion:reduce){#compare98 .bar98 i{animation:none}}\n@container(max-width:780px){\n #compare98 .filters98{grid-template-columns:1fr 1fr;gap:8px}\n #compare98 .kpis98>div{padding:12px}\n #compare98 button.row98{padding:10px 12px;gap:10px;grid-template-columns:minmax(160px,29%) minmax(0,1fr) 110px 12px}\n}\n@media(max-width:680px){\n .desk .work79:has(#compare98) header{min-height:0;padding:9px 14px;gap:4px}\n .desk .work79:has(#compare98) header h1{font-size:17px;line-height:1.3}\n .desk .work79:has(#compare98) header>div:first-child small{display:none}\n .desk .work79:has(#compare98) header button{min-height:32px;padding:4px 7px;font-size:13px}\n .desk .work79 #panel79:has(#compare98){padding:14px 11px}\n}\n@container(max-width:540px){\n #compare98 .intro98 h2{font-size:18px}\n #compare98 .intro98 button{font-size:13px;padding:4px 9px}\n #compare98 .kpis98{gap:7px;grid-template-columns:1fr 1fr}\n #compare98 .kpis98>div:first-child{grid-column:1/-1}\n #compare98 .kpis98>div{border-radius:10px;padding:10px 12px}\n #compare98 .kpis98>div:not(:first-child){display:grid}\n #compare98 .kpis98 span{font-size:13px}\n #compare98 .filters98 select{font-size:14px;padding:5px 6px}\n #compare98 .band98{padding:9px 11px;gap:3px 14px}\n #compare98 .band98 h3{width:100%;font-size:16px}\n #compare98 button.row98{grid-template-columns:minmax(0,1fr) minmax(70px,35%) 10px;grid-template-areas:\"left right arrow\" \"bar bar bar\";gap:5px 6px;padding:10px}\n #compare98 .row98 b{font-size:14px}\n #compare98 .row98 .key98{grid-area:left}\n #compare98 .row98 .value98{grid-area:right}\n #compare98 .row98 .arr98{grid-area:arrow}\n #compare98 .row98 .bar98{grid-area:bar;height:7px}\n}\n@container(max-width:325px){#compare98 .filters98 label:nth-child(3){grid-column:1 / -1;order:3}#compare98 .filters98 label:nth-child(5){order:4}#compare98 .filters98 label:nth-child(4){grid-column:1/-1}#compare98 .kpis98 small{font-size:12px}}\n\n";style79.textContent+="#compare98 .quick107{margin-top:12px;padding:15px 20px;background:linear-gradient(110deg,#10354c,#104f59);color:#fff;border-radius:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}\n#compare98 .quick107 div{display:grid;gap:5px;min-width:0;overflow-wrap:anywhere}\n#compare98 .quick107 small{color:#a3eadc;font-size:13px}\n#compare98 .quick107 b{font-size:clamp(16px,2.3cqw,23px);line-height:1.4}\n#compare98 .quick107 i{font-style:normal;color:#c9e1e9;font-size:14px}\n#compare98 .quick107 button{padding:9px 16px;text-align:center;background:#ffdf9c;color:#153645;min-height:42px;border:none;border-radius:10px;font-weight:bold;font-size:15px;cursor:pointer}\n#compare98 .quick107.empty107{background:#ecf5f6;color:#40636c;font-size:14px}\n#compare91 .picker107{display:grid;grid-template-columns:1fr 2fr 1.55fr;gap:14px}\n#compare91 .picker107 label,#compare91 .diagGrid107 .title91 label{display:flex;align-items:center;gap:8px;font-weight:bold}\n#compare91 .picker107 label span{flex:none}\n#compare91 .picker107 select{width:0;min-width:0}\n#compare91 .both107{padding:8px 14px;border-radius:12px;background:#ddefeb}\n#compare91 .both107>div:first-child{display:flex;align-items:center;gap:5px 10px;flex-wrap:wrap}\n#compare91 .both107 button{margin-left:auto;padding:4px 10px;font-size:13px;min-height:34px;color:#086051;border-color:#a9d8d0}\n#compare91 .both107 .two91{margin:5px 0}\n#compare91 .both107 .two91 span{font-weight:bold}\n#compare91 .both107 .two91 p{font-weight:500;margin-top:5px}\n#compare91 .diagGrid107 .title91 small{min-width:145px}\n#compare91 .diagGrid107 .title91 select{font-size:14px;min-height:34px;padding:5px 10px}\n#compare91 .diagGrid107 .title91 h3{font-size:18px}\n#compare91 .diagGrid107 .diag107{padding:16px 18px;gap:6px}\n#compare91 .diag107>b{font-size:16px}\n#compare91 .mean107,#compare91 .track107{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:4px 14px;width:100%}\n#compare91 .mean107{padding-top:6px;border-top:1px solid #cfdeda;color:#214960}\n#compare91 .track107{justify-content:start}\n#compare91 .track107 b{font-size:25px;color:#103f50}\n#compare91 .track107 small{display:block;font-weight:600}\n#compare91 .track107 strong{font-size:16px;margin-left:auto;padding:6px 9px;background:white;border-radius:8px}\n#compare91 .up107{color:#006c61}\n#compare91 .down107{color:#a04e25}\n#compare91 .insufficient107{margin:10px 0 4px;font-size:17px;font-weight:700;color:#476076}\n#compare91 .evidence107{background:white;border-radius:8px;width:100%;padding:8px 11px;color:#244959;font-weight:700;overflow-wrap:anywhere}\n#compare91 .evidence107 p{font-weight:500;padding-top:4px}\n#compare91 .diagGrid107 .stem107{padding:10px 15px;background:#f1f5fc;margin-bottom:10px;border-radius:10px;overflow-wrap:anywhere}\n#compare91 .stem107 b{color:#046759;margin-right:6px}\n#compare91 .stem107 small{display:block}\n#compare91 .stem107 label{display:flex;align-items:center;gap:10px;font-weight:bold;color:#0d4053}\n#compare91 .stem107 select{width:0;min-height:34px;padding:4px 9px;font-size:14px}\n#compare91 .stem107 p,#compare91 .stem107 small{margin-top:5px}\n#compare91 .diagGrid107 .tip107{color:#204351;line-height:1.6;margin:4px 0;overflow-wrap:anywhere}\n#compare91 .diagGrid107 .ai107{border-left:3px solid #127267;padding:8px 10px;background:#fff;color:#12464e;overflow-wrap:anywhere;max-width:100%}\n#compare91 .diagGrid107 .ai107 p{margin:5px 0;line-height:1.6}\n#compare91 .diagGrid107 .ai107 p[lang=en]{color:#255997}\n#compare91 .actions107{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:auto}\n#compare91 .practice91 .actions107 button{min-height:38px;padding:7px 10px;font-size:13px}\n#compare91 .actions107 button:disabled{opacity:.7;cursor:wait}\n#compare91 .method107{display:block;margin-top:12px}\n#compare91 .extra107>summary{font-weight:700;cursor:pointer;color:#123d51;padding:12px 18px;background:white;border-radius:12px}\n#compare91 .extra107>section{margin-top:10px}\n@media(max-width:830px){#compare91 .picker107{grid-template-columns:1fr 1.5fr;gap:8px}#compare91 .picker107 label:nth-child(2){grid-row:2;grid-column:1/-1}}\n@media(max-width:550px){#compare91 .picker107{grid-template-columns:1fr}#compare91 .picker107 label span{width:74px}#compare91 .diagGrid107{padding:12px 8px}#compare91 .diagGrid107 .diag107{padding:12px}#compare91 .diagGrid107 .title91{padding:0 6px}#compare91 .actions107{width:100%}#compare91 .practice91 .actions107 button{flex:auto;padding:6px 9px}#compare91 .track107 b{font-size:21px}}\n@container(max-width:540px){#compare98 .quick107{padding:12px}#compare98 .quick107 button{width:100%;font-size:14px;padding:8px 10px}}\n";scope.append(style79)
let handoff78=null,notes78=[],panel79=0,only79=false,clean79=true,compare78=[],focus78=0,checks80={},testing80=false
const labels79=['学期学情','班级对比','教师实践','数据核对','AI 自检','本课实录','教学改进']
const b79=(k,v,cls='')=>'<button type="button" class="'+cls+'" data-report="'+esc(k)+'">'+esc(v)+'</button>'
const border79=(text,n,info)=>'<div><small>'+esc(text)+'</small><strong>'+esc(n)+'</strong><small>'+esc(info)+'</small></div>'
const heading79=(t,v)=>'<h2>'+esc(t)+'</h2><p class="ex79">'+esc(v)+'</p>'
const sum79=(a,fn)=>a.reduce((n,t)=>n+fn(t),0)
const scale79=(n,v)=>'<div class="scale79"><span style="width:'+Math.max(0,Math.min(100,n))+'%"></span></div><b>'+esc(v)+'</b>'
const missed79=f=>f.n?(100*f.lost/f.n).toFixed(1)+'%':'—'
const sel79=(key,list,x)=>'<select data-choice="'+key+'" aria-label="'+(key==='focus'?'选择比较指标':'对比班级 '+(+key+1))+'">'+opts(list,x)+'</select>'
let reportLesson97=0
function volumes97(rows){
 const series=window.yqAtlas.units95().map(x=>({...x,count:sum79(rows.filter(t=>+t.l===x.lesson),t=>t.sub)}))
 const peak=Math.max(...series.map(x=>x.count),1),focus=series.find(x=>x.lesson===reportLesson97)||series.find(x=>x.lesson===+l&&x.count)||series.find(x=>x.count===peak)||series[0]
 const selected=rows.filter(x=>+x.l===focus.lesson&&x.sub>0)
 const depts=new Set(selected.map(x=>x.c))
 const buttons=series.map(x=>'<button data-series97="'+x.lesson+'" aria-pressed="'+(x.lesson===focus.lesson)+'" title="'+esc('第 '+x.lesson+' 课 · '+x.short+' · '+x.count+' 次提交')+'" style="--pct:'+Math.max(x.count?4:0,x.count/peak*100)+'%"><span>'+fmt(x.count)+'</span><i></i><b>'+String(x.lesson).padStart(2,'0')+'</b></button>').join('')
 const detail='<div class="read97"><small>'+esc(focus.code)+'　/　第 '+focus.lesson+' 课</small><h3>'+esc(focus.short)+'</h3><strong>'+fmt(focus.count)+'<span> 次提交</span></strong><span>'+(selected.length?(only79?esc(one):depts.size+' 个班有提交'):'本课暂无提交记录')+'</span></div>'
 return '<section id="volume97" aria-label="各课提交次数"><div><h3>各课提交次数 <small>点选柱形查看课次</small></h3><div class="columns97">'+buttons+'</div></div>'+detail+'</section>'
}
scope.addEventListener('click',e=>{
 const target=e.target.closest('[data-series97]')
 if(!target||tab!==10||panel79!==0)return
 reportLesson97=Number(target.dataset.series97)
 const box=$('#volume97')
 if(box){box.outerHTML=volumes97(only79?db.bins.filter(x=>x.c===one):db.bins);$('[data-series97="'+reportLesson97+'"]')?.focus({preventScroll:true})}
})

function lessons79(list){
 const set=only79?db.bins.filter(x=>x.c===one):db.bins
 const sum=k=>sum79(list,t=>t.coverage[k])
 const all=sum79(set,x=>x.sub)
 const days=[...new Set(set.map(t=>t.l).filter(l=>l>0))].sort((a,b)=>a-b)
 const lessons=days.map(n=>'<div><span>第 '+n+' 课</span><strong>'+fmt(sum79(set.filter(t=>t.l===n),x=>x.sub))+'</strong></div>').join('')
 const groups=['听力','口语与跟读','阅读','写作','词汇','语法']
 const skills=groups.map((name,i)=>{
  const data=list.map(t=>t.skills[i]),total=k=>sum79(data,t=>t[k])
  const score=k=>sum79(data,t=>(clean79?t.clear:t)[k])
  const n=score('paired'),first=score('first'),last=score('last')
  const from=n?first/n:0,to=n?last/n:0
  const ids=[...new Set(data.flatMap(x=>x.lessons))].sort((a,b)=>a-b)
  const delta=+(to.toFixed(1))-+(from.toFixed(1))
  const detail=n>=5?'<span class="delta97 '+(delta<0?'down97':delta===0?'same97':'')+'">'+(delta===0?'首末持平':(delta>0?'提高 ':'下降 ')+Math.abs(delta).toFixed(1)+' 分')+'</span><div class="move79"><span>首次</span>'+scale79(from,from.toFixed(1))+'<span>末次</span>'+scale79(to,to.toFixed(1))+'</div><div class="end79">上升 '+score('up')+'　持平 '+score('same')+'　下降 '+score('down')+'</div>':'<p class="empty79">'+(n?'有效配对不足 5 组，暂不比较均分。':total('attempts')?'暂无可比的重复作答。':'暂无本项练习记录')+'</p>'
  return '<article><div class="between"><h3>'+name+'</h3><small>'+fmt(total('attempts'))+' 次提交</small></div><small>'+(ids.length?'第 '+ids.join('、')+' 课':'暂无对应课次')+'</small>'+detail+'<small>配对 '+n+' 组'+(clean79?' · 已滤除待核标记':' · 含待核 '+total('pending')+' 组')+'</small></article>'
 }).join('')
 return '<div class="top79"><div>'+heading79('本学期练习情况',only79?one:'当前账号可见班级 · 所有已有记录的课次')+'</div>'+b79('scope',only79?'查看全部班级':'只看 '+one)+'</div>'+
 '<div class="stat79">'+border79('已记录课次',days.length+' 课',only79?'当前班级':list.length+' 个班有记录')+border79('练习提交',fmt(all-sum('survey'))+' 次','另有 '+sum('survey')+' 份问卷')+border79('技能练习',fmt(all-sum('survey')-sum('unknown'))+' 次','另有 '+sum('unknown')+' 次综合或未分类')+'</div>'+
 volumes97(set)+
 '<div class="top79"><div>'+heading79('六项能力 · 同任务首末次均分','按百分制统计。同班、同名、同课、同任务配对，满 5 组显示均分。')+'</div>'+b79('filter',clean79?'已排除待核 · 点击纳入':'含待核 · 点击排除')+'</div>'+
 '<div class="tiles79">'+skills+'</div><p class="ex79">配对要求有同一会话或已核实的同一档案，首末均有有效分数。同文分差组、海报正文未改的重复提交不参与分数比较。提交次数保留全部记录，均分变化仅描述重复练习情况。</p>'
}
function sample125(x){
 if(!x)return '暂无共同任务'
 if(x.min<5)return '计分不足 5 组'
 return x.paired>=5?'各 ≥'+x.paired+' 组配对':'可比均分 · 配对不足'
}
function pair117(names,bins,n,task,wanted,peer){
 const key=x=>JSON.stringify([+x.l,x.kind,x.a,x.title])
 const collate=(a,b)=>a.localeCompare(b,'zh-CN',{numeric:true})
 const sets=new Map(names.map(c=>[c,new Map()]))
 for(const x of bins){
   if(!sets.has(x.c)||!(+x.l>0)||n&&+x.l!==+n||!(x.sub>0)||!x.a)continue
   const k=key(x)
   if(!task||k===task)sets.get(x.c).set(k,x)
 }
 const candidates=[...sets.keys()].sort((x,y)=>sets.get(y).size-sets.get(x).size||collate(x,y))
 const a=sets.has(wanted)?wanted:candidates[0]||''
 const samples=x=>Math.max(0,Number(x.scored68)||0)
 const peers=candidates.filter(c=>c!==a).map(c=>{
   const shared=[]
   for(const [k,x] of sets.get(a)){
     const y=sets.get(c).get(k)
     if(!y)continue
     const min=Math.min(samples(x),samples(y))
     const paired=Math.min(x.pair56?.n||0,y.pair56?.n||0)
     shared.push({k,l:+x.l,min,paired,gap:Math.abs(samples(x)-samples(y)),title:x.title||x.a})
   }
   shared.sort((x,y)=>Number(y.min>=5)-Number(x.min>=5)||Number(y.paired>=5)-Number(x.paired>=5)||y.l-x.l||y.min-x.min||x.gap-y.gap||collate(x.k,y.k))
   return {c,matched:shared.length,valid:shared.filter(x=>x.min>=5).length,best:shared[0]}
 })
 peers.sort((x,y)=>Number(y.best?.paired>=5)-Number(x.best?.paired>=5)||y.valid-x.valid||y.matched-x.matched||
   (x.best?.gap??0)-(y.best?.gap??0)||(y.best?.min??0)-(x.best?.min??0)||
   sets.get(y.c).size-sets.get(x.c).size||collate(x.c,y.c))
 const b=peers.find(x=>x.c===peer)||peers[0]
 return {a,b:b?.c||'',best:b?.best,peers,candidates}
}
let filter98
function resetComparison98(){
 filter98={group:'all',teacher:'',college:'',lesson:+l>0?+l:0,task:'',a117:'',b117:''}
}
resetComparison98()
function openCompare98(){
 if(!db||!leave())return
 resetComparison98()
 dirty=false;panel79=1;only79=false;reportLesson97=+l
 render(10).catch(error)
}
function directoryRows98(){
 const live=Array.isArray(db.classDirectory98)
 const src=live?db.classDirectory98:allowedClasses().map(c=>({c}))
 const byName=new Map()
 for(const x of src){
   const c=x?.c
   if(typeof c!=='string'||!c||/测试|演示/.test(c)||byName.has(c))continue
   const teachers=db.classes?.[c]?.teachers||[]
   const staff=(Array.isArray(x.teacher)?x.teacher.join('、'):x.teacher)||teachers.map(k=>db.team?.find(t=>t.key===k)?.display||k).join('、')||'待分配'
   byName.set(c,{c,teacher:staff,college:x.college||'学院待核',major:c.replace(/^\d{2}[-－]/,'').replace(/\d+班$/,'')||'其他'})
 }
 return [...byName.values()]
}
function comparisonRows98(directory,bins,filter){
 const sort=(a,b)=>a.localeCompare(b,'zh-CN',{numeric:true})
 const unique=key=>[...new Set(directory.map(x=>x[key]))].sort(sort)
 const teachers=names116(unique('teacher')),colleges=unique('college')
 if(!teachers.includes(filter.teacher))filter.teacher=''
 if(!colleges.includes(filter.college))filter.college=''
 const rows=directory.filter(x=>(!filter.teacher||filter.teacher===x.teacher)&&(!filter.college||filter.college===x.college))
 const chosen=new Map(rows.map(x=>[x.c,{...x,sub:0,lessons:new Set(),tasks:0,score:null,scored:0}]))
 const available=new Map(),grouped=new Map()
 const id=r=>JSON.stringify([+r.l,r.kind,r.a,r.title])
 const visible=bins.filter(r=>chosen.has(r.c)&&+r.l>0&&(!+filter.lesson||+r.l===+filter.lesson)&&Number.isFinite(+r.sub)&&+r.sub>0)
 if(+filter.lesson)for(const r of visible)if(r.a)available.set(id(r),r.title||r.a)
 if(!available.has(filter.task))filter.task=''
 let peak=0,total=0,active=0
 for(const r of visible){
   if(filter.task&&id(r)!==filter.task)continue
   const item=chosen.get(r.c)
   item.sub+=+r.sub;item.tasks++;item.lessons.add(+r.l)
   if(filter.task){
     item.scored=Number.isFinite(r.scored68)?r.scored68:0
     item.score=item.tasks===1&&item.scored>=5&&Number.isFinite(r.mean)&&r.mean>=0&&r.mean<=100?r.mean:null
   }
   peak=Math.max(peak,item.sub);total+=+r.sub
 }
 for(const item of chosen.values()){
   const grp=filter.group==='all'?(filter.teacher||filter.college?'筛选结果':'全部班级'):item[filter.group]
   if(item.sub)active++
   if(!grouped.has(grp))grouped.set(grp,{name:grp,items:[],sub:0,active:0})
   const g=grouped.get(grp);g.items.push(item);g.sub+=item.sub;if(item.sub)g.active++
 }
 const groups=[...grouped.values()].sort((a,b)=>filter.group==='teacher'
     ?Number(b.sub>0)-Number(a.sub>0)||teachers.indexOf(a.name)-teachers.indexOf(b.name)
     :sort(a.name,b.name))
 for(const g of groups)g.items.sort((a,b)=>(filter.group==='all'?Number(b.c===(filter.a117||one))-Number(a.c===(filter.a117||one)):0)||b.sub-a.sub||sort(a.c,b.c))
 return {teachers,colleges,groups,active,peak,total,size:chosen.size,options:[...available]}
}
function compare79(){
 const rows=directoryRows98(),all=comparison125(),f=filter98
 const m=comparisonRows98(rows,all,f)
 const course=new Map(window.yqAtlas?.units95?.().map(x=>[x.lesson,x.short])||[])
 const days=[...new Set([...Array.from({length:16},(_,i)=>i+1),...all.map(t=>+t.l).filter(v=>v>0)])].sort((a,b)=>a-b)
 const pick=(id,title,values,selected)=>'<label><span>'+esc(title)+'</span><select data-cmp98="'+id+'" id="'+id+'98" aria-label="'+esc(title)+'">'+opts(values,selected)+'</select></label>'
 const allOf=(t,values)=>[['','全部'+t],...values.map(x=>[x,x])]
 const other=f.group==='teacher'?'college':'teacher',groupTitle=f.group==='teacher'?'教师':f.group==='major'?'专业方向（据班名）':'学院'
 const pool117=m.groups.flatMap(g=>g.items.map(x=>x.c))
  const chosen117=pair117(pool117,all,+f.lesson,f.task,f.a117||one,f.b117)
  const bar=x=>{
   const rowPair=pair117(pool117,all,+f.lesson,f.task,x.c,x.c===chosen117.a?chosen117.b:chosen117.a)
   const tip=x.sub===0?'暂无提交':f.task?(x.score==null?'暂无可比均分':x.score.toFixed(1)+' 分 · '+x.scored+' 组'):f.lesson?x.tasks+' 项有记录':x.lessons.size+' 课有记录'
   const selected=x.c===one
   return '<button type="button" data-class98="'+esc(x.c)+'" data-compare91 data-classpair98="'+esc(x.c)+'" data-peer107="'+esc(rowPair.b)+'" data-lessonpair98="'+(f.lesson||rowPair.best?.l||+l)+'" data-taskpair98="'+esc(f.task||rowPair.best?.k||'')+'" class="row98 '+(selected?'highlight98 ':'')+(x.sub?'':'empty98')+'" title="选为 A 班，打开两班诊断">'+
   '<span class="key98"><b>'+esc(x.c)+'</b><small>'+esc(f.group==='all'?x.teacher+' · '+x.college:x[other])+'</small></span>'+
   '<span class="bar98" aria-hidden="true"><i style="width:'+(m.peak?x.sub*100/m.peak:0).toFixed(3)+'%"></i></span>'+
   '<span class="value98"><b>'+fmt(x.sub)+' 次</b><small>'+esc(tip)+'</small></span><span class="arr98" aria-hidden="true">›</span></button>'
 }
  const quick107=()=>{
   if(!m.size)return ''
   if(m.size<2)return '<div class="quick107 empty107">当前范围内只有一个班。请调整教师或学院筛选后再对比。</div>'
   const {a,b,best,peers,candidates}=chosen117
   const optionsB117=[['','自动匹配同课班级'],...peers.map(x=>[x.c,x.c+' · '+sample125(x.best)])]
   const picker=(id,values,selected)=>'<label style="display:grid;gap:4px;min-width:0;flex:1 1 195px"><small>'+id+' 班</small><select data-pair117="'+id+'" aria-label="诊断 '+id+' 班" style="width:100%;min-width:0;max-width:100%;color:#10354c;background:white;font-size:15px;padding:9px;border-radius:9px;border:0">'+opts(values,selected)+'</select></label>'
   const scope=best?lesson(best.l)+' · '+best.title+'　'+sample125(best):'暂无共同提交，可查同课自测'
   return '<div class="quick107">'+picker('A',candidates.map(c=>[c,c]),a)+picker('B',optionsB117,f.b117===b?b:'')+'<div style="flex:1 1 210px"><small>'+esc(scope)+'</small><button data-compare91 data-classpair98="'+esc(a)+'" data-peer107="'+esc(b)+'" data-lessonpair98="'+(f.lesson||best?.l||+l)+'" data-taskpair98="'+esc(f.task||best?.k||'')+'">'+(best?'对比两班学情 →':'查看知识点自测 →')+'</button></div></div>'
  }

 const section=g=>'<section class="group98" data-group98="'+esc(g.name)+'"><div class="band98"><h3>'+esc(g.name)+'</h3><span>'+g.active+' / '+g.items.length+' 班有提交</span><strong>'+fmt(g.sub)+' 次</strong></div>'+g.items.map(bar).join('')+'</section>'
 const hero='<div class="intro98"><h2>班级对比</h2><button type="button" data-reset98>重置筛选</button></div>'
 const controls='<div class="filters98">'+pick('group','分组',[['all','不分组'],['teacher','按教师'],['college','按学院'],['major','按专业']],f.group)+
   pick('teacher','教师',allOf('教师',m.teachers),f.teacher)+pick('college','学院',allOf('学院',m.colleges),f.college)+
   pick('lesson','课次',[[0,'全学期'],...days.map(d=>[d,lesson(d)+(course.has(d)?' · '+course.get(d):'')])],f.lesson)+
   (f.lesson&&m.options.length?pick('task','本课任务',[['','全部任务'],...m.options],f.task):'')+'</div>'
 const summary='<div class="kpis98" role="status"><div><span>练习提交</span><strong>'+fmt(m.total)+'<small> 次</small></strong></div><div><span>有提交班级</span><strong>'+m.active+'<small> / '+m.size+' 班</small></strong></div><div><span>暂无提交</span><strong>'+(m.size-m.active)+'<small> 班</small></strong></div></div>'
 const cap='<div class="caption98"><b>'+esc(f.lesson?lesson(f.lesson):'全学期')+(f.group==='all'?' · 班级明细':' · 按'+groupTitle+'分组')+'</b><span>点班级查看两班诊断 →</span></div>'+
 '<p class="ex79">'+(f.group==='teacher'?'有符合筛选条件的提交记录的教师组在前，组内按班级提交次数排序。':'')+'按已归课记录统计，含复练和身份待核记录。'+(f.task?'末次均分排除待核及异常记录，至少 5 组才显示。':'班级人数和任务安排会影响提交次数。')+'</p>'
 const charts=m.groups.length?m.groups.map(section).join(''):'<p class="none98">当前筛选下没有班级。请调整筛选条件。</p>'
 const isPoster99=!!f.task&&all.some(r=>r.a==='campus-open-day-writing'&&JSON.stringify([+r.l,r.kind,r.a,r.title])===f.task)
 const poster=isPoster99?posterReport98(m.groups):''
 const detail=poster?'<details id="poster98"><summary>写作分析 · 校园开放日海报</summary>'+poster+'</details>':''
 return '<section id="compare98">'+hero+controls+summary+quick107()+detail+cap+charts+'</section>'
}
scope.addEventListener('change',e=>{
 const peer=e.target.dataset?.pair117
 if(tab===10&&panel79===1&&peer){
   const x=e.target.value
   if(peer==='A'){filter98.a117=x;filter98.b117=''}
   if(peer==='B'){filter98.a117=$('[data-pair117="A"]')?.value||'';filter98.b117=x}
   draw79();$('[data-pair117="'+peer+'"]')?.focus({preventScroll:true});return
 }
 const key=e.target.dataset?.cmp98
 if(tab!==10||panel79!==1||!['group','college','teacher','lesson','task'].includes(key))return
 filter98[key]=key==='lesson'?Number(e.target.value):e.target.value
 if(key==='lesson')filter98.task=''
 if(key==='teacher'||key==='college'){filter98.a117='';filter98.b117=''}
 draw79();$('#'+key+'98')?.focus({preventScroll:true})
})
scope.addEventListener('click',e=>{
 if(tab!==10||panel79!==1||!e.target.closest('[data-reset98]'))return
 resetComparison98();draw79();$('#group98')?.focus({preventScroll:true})
})


function posterReport98(groups){
 const available=groups.flatMap(g=>g.items).map(x=>x.c).filter(c=>{
  const t=db.classes?.[c]
  return t?.ids?.length>=5&&t.fields?.length&&t.fields.every(f=>f.n>=5&&Number.isFinite(f.lost))
 })
 if(!available.length)return ''
 compare78=groups.flatMap(g=>g.items.map(x=>x.c)).sort((x,y)=>Number(y===one)-Number(x===one))
 const d=db.classes[available[0]].fields
 if(!d[focus78])focus78=0
 const ideas=['请一位同学充当访客，找出缺少的活动信息，再由主办方补全。','用 The students will display the models. 练习调换主语，再补上 will be displayed。','两人交换海报，圈出动词形式或搭配问题，各改一句。','按活动、安排、邀请、报名的顺序整理成 4 至 5 句。','对照本周和下周的日历，区分 this Friday 和 next Friday。','把 15:00–17:00 改写成 from 3 p.m. to 5 p.m.，互相核对。','在校园地图上标出实训中心，用 at the Training Center 说明地点。','核对主办方名称与所有格，再补全英文活动信息。','以访客身份提问 How can I sign up?，再写明联系人。']
 notes78=[]
 const cards=compare78.map((c,i)=>{
  if(!available.includes(c))return '<article><h3>'+esc(c)+'</h3><p>首稿未满 5 组，暂不比较分项。</p></article>'
  const t=db.classes[c],f=t.fields[focus78],z=progress(t.ids)
  const k=focus78,s=f
  const tip=s.lost?ideas[k]:'换成一次专业实训开放日，请同桌互换海报，核对“'+s.name+'”是否准确。'
  notes78[i]={c,text:'请为本班的校园开放日火车模型展海报设计一个 3 分钟活动。首稿中“'+s.name+'”未满分 '+s.lost+' / '+s.n+' 组。'+tip+' 请给出 B 级难度的英语示例、同伴任务和一道检查题。'}
  return '<article><h3>'+esc(c)+'</h3><p class="label79">'+esc(f.name)+' · 首稿未满分</p><div class="rate79">'+f.lost+' / '+f.n+' 组</div><div class="ratebar79">'+scale79(100*f.lost/f.n,missed79(f))+'</div>'+
  '<aside><b>备课建议 · '+esc(s.name)+'</b><p>本项有 '+s.lost+' 组未满分。'+esc(tip)+'</p></aside>'+
  '<p>'+(z.n>=5?'正文达到 4 分的组数从 '+z.before+' 到 '+z.after+'，共 '+z.n+' 组可比。':'可比改稿不足 5 组，暂不比较。')+'</p>'+
  b79('plan-'+i,'带着建议备课 →','fill79')+'</article>'
 }).join('')
 return '<div class="top79"><div>'+heading79('首稿与改稿','首稿满 5 组才比较分项。切换指标查看各班建议。')+'</div>'+sel79('focus',d.map((f,i)=>[i,f.name]),focus78)+'</div>'+
 '<div class="tiles79">'+cards+'</div><p class="ex79">首稿按同班同名归组。改稿只统计同一会话内有改动、无同文分差的首末稿。</p>'
}
function teachers79(){
 const work=ordered116(db.team),types={link:'活动链接',word:'词汇跟读',quiz:'测验',reading:'阅读',speaking:'口语',other:'其他'}
 return heading79('教师实践','按账号已发布任务数降序，同数时依次看所带班级的练习课次和提交量。班级记录不代表本人授课次数。')+
 '<div class="tiles79">'+work.map(t=>{
  const items=t.materials||[],kinds=[...new Set(items.map(x=>types[x.type]||'其他'))]
  return '<article><div class="between"><h3>'+esc(t.display||t.key)+'</h3><small>已发布 '+t.published+' 项</small></div>'+
  '<div class="badges79">'+(kinds.map(k=>'<span>'+esc(k)+'</span>').join('')||'<small>暂未查到本人发布的任务</small>')+'</div>'+
  '<p>所辖 '+t.classes+' 个班有练习，覆盖 '+t.lessons+' 课，共 '+fmt(t.sub)+' 次提交。</p>'+
  (items.length?'<details><summary>查看已发布任务</summary>'+items.map(m=>'<p><small>'+esc(m.unit+' · '+m.lesson)+'</small><br>'+esc(m.title)+'</p>').join('')+'</details>':'')+'</article>'
 }).join('')+'</div><div class="top79"><p class="ex79">仅列目前在发布中的任务。共享课件的追加、改编与实际授课分开统计。</p>'+b79('peer','查看同课异构 →')+'</div>'
}

function checks79(list){
 const totals=k=>sum79(list,x=>x.identity[k])
 const all=db.pairs||[],open=all.filter(x=>outstanding(x).length).sort((a,b)=>byGap61(b).n-byGap61(a).n)
 const diffs=all.flatMap(x=>x.delta76||[]),missing=sum79(open,x=>outstanding(x).length)
 const classes=Object.entries(db.classes).map(([c,t])=>[c,t.term75?.identity]).filter(([c,t])=>t).sort((a,b)=>b[1].excluded-a[1].excluded||b[1].grouped-a[1].grouped)
 return heading79('身份归类','按规范班名和姓名核对，跨班不合并。同班同名存在多个档案或不同学号时，整组隔离。')+
 '<div class="stat79">'+border79('唯一名册匹配',fmt(totals('linked'))+' 条',totals('linkedGroups')+' 组 · '+totals('linkedTasks')+' 个任务组')+
 border79('仅按同班同名归组',fmt(totals('grouped'))+' 条',totals('groupedGroups')+' 组 · 无唯一正式档案')+
 border79('冲突隔离',fmt(totals('excluded'))+' 条','含待核 '+totals('uncertain')+' 条，已排除')+'</div>'+
 '<p>待核标记共 '+fmt(totals('linked')+totals('grouped'))+' 条，按人和任务归组后，'+fmt(totals('repeats'))+' 次重复练习保留在对应任务下。匹配仅用于教师统计，不改变学生账号、权限及正式成绩。</p>'+
 '<details><summary>按班级核对 · 冲突优先</summary><div class="rows79">'+classes.map(([c,v])=>'<div><b>'+esc(c)+'</b><span>匹配 '+v.linked+'　归组 '+v.grouped+'　隔离 '+v.excluded+'</span></div>').join('')+'</div>'+(trialTools99()?go(8,'本课任务与成绩 →'):'<button data-manage99="archive">打开班级档案 →</button>')+'</details>'+
 heading79('第 8 课 · 同文评分复核','同一会话、相同评分版本、相同填空和正文，正文总分出现差异。分差记录不纳入首末稿成效对比。')+
 '<div class="stat79">'+border79('曾出现分差',all.length+' 组','共 '+diffs.length+' 次差异')+border79('已最终确认',(diffs.length-missing)+' 次','仅计本账号最终确认')+border79('待确认',missing+' 次',open.length+' 组需查看')+'</div>'+
 '<div class="badges79">'+names.map((n,i)=>'<span>'+n+' '+diffs.filter(x=>x[i]!==0).length+' 次</span>').join('')+'</div><p class="ex79">一次差异可能涉及多个分项。先看分差较大的原稿，暂存意见仍列为待确认。复核不覆盖历史分数。</p>'+
 (open.length?'<div class="rows79">'+open.slice(0,5).map(x=>'<div><span><b>'+esc(x.c+' · '+x.index)+'</b><br>'+esc(label61(x))+'</span>'+b79('review-'+x.id,'核对原稿 →')+'</div>').join('')+'</div>':'')+b79('queue','查看全部分差')
}
function services79(){
 const record={"at":"2026-12-30 06:01","all":{"plan":"已接通","write":"已接通","tts":"已接通","asr":"已接通","soe":"已接通"}}
 const label={plan:'DeepSeek 备课',write:'海报写作批改',tts:'语音合成',asr:'一句话识别',soe:'口语评测'}
 return heading79('教学服务自检','使用固定教学示例，不传学生作品，不写入学生成绩。仅点击检测时调用服务，会使用少量已购额度。')+
 '<div class="badges79"><b>平台抽检 · '+esc(record.at)+'</b>'+Object.entries(record.all).map(([k,v])=>'<span>'+esc(label[k]+' '+v)+'</span>').join('')+'</div><small>上方为上线时实测结果。下方为当前教师的自检记录。</small>'+
 '<div class="rows79">'+['plan','write','voice'].map(k=>{
 const keys=k==='voice'?['tts','asr','soe']:[k],r=checks80[k]
 return '<div><div>'+keys.map(n=>'<p><b>'+esc(n==='plan'&&r?.provider?r.provider+' 备课':label[n])+'</b>　<span class="'+(r?.results?.[n]==='已接通'?'pass79':'')+'">'+esc(r?.results?.[n]||'本账号尚无记录')+'</span></p>').join('')+'<small>'+esc(r?.at?'上次检测 '+r.at:'')+'</small></div>'+b79('test-'+k,k==='voice'?'检测三项语音':'单项检测')+'</div>'
 }).join('')+'</div><div class="top79">'+b79('test-all','检测全部服务','fill79')+'<span role="status" id="state80"></span></div><small>备课检查生成的示例句，批改检查四项量表与建议，语音检查实际返回的音频、转写及评测分项。</small>'
}
const style86=document.createElement('style');style86.textContent=".work79 .trail86{border-block:1px solid #d7e4df;margin:20px 0;padding:22px 0}.work79 .trail86 ol{list-style:none;padding:0;margin:6px 0 18px}.trail86 li{display:grid;grid-template-columns:minmax(145px,20%) minmax(0,1fr);gap:10px;padding:12px 0}.trail86 li+li{border-top:1px dashed #dbe7df}.trail86 li b{color:var(--pine)}.trail86 li p{margin:4px 0;color:#55716a}.work79 .details86>summary{cursor:pointer;color:var(--pine);font-weight:600;padding-block:8px}.details86 .rows79>div{font-size:14px}.work79 #lesson86,.work79 #class86{max-width:100%;min-width:0}.work79 #path86{font-size:15px}\n@media(max-width:660px){.trail86 li{display:block}.trail86 li b{display:block;margin-bottom:6px}.work79 #lesson86{width:100%}}\n\n#history86 .top79{margin:10px 0}#history86 select{max-width:100%;min-width:0}";scope.append(style86)
async function impact86(box){
 box.innerHTML='<p role="status">正在读取本账号的教学记录…</p>'
 const anchor=box.firstChild
 let report
 try{report=await call('impact86')}
 catch{if(anchor.isConnected)box.innerHTML=heading79('教学记录暂未载入','请稍后重试，暂不显示次数。')+b79('tab-6','重新读取');return}
 if(!anchor.isConnected||panel79!==6)return
 const names=allowedClasses()
 let picked='',current='',stamp=0
 function render86(){
  const matched=r=>!picked||picked===r.c
  const real=report.list.filter(matched)
  const t=report.totals.filter(matched),days=report.days.filter(matched)
  const count=(rows,keys)=>rows.reduce((s,r)=>s+keys.reduce((n,k)=>n+(r[k]||0),0),0)
  const actions={ask:'备课问答',page:'单页修改',deck:'整套课件',plan:'教案生成',quiz:'随堂题组',explain:'课堂讲评',grade:'实课批改'}
  const cards=[['AI 备课',['ask','page','deck','plan'],'次'],['AI 出题与讲评',['quiz','explain'],'次'],['AI 作文批改',['grade'],'份']]
  const totals=cards.map(([label,keys,unit])=>border79(label,fmt(count(t,keys))+' '+unit,keys.length===1?'实课新批改，不含缓存复用':keys.map(k=>actions[k]+' '+fmt(count(t,[k]))).join(' · '))).join('')
  const recent=report.latest.filter(matched).slice(0,6)
  const since=days.filter(r=>report.d-r.d<7),earlier=days.filter(r=>report.d-r.d>=7)
  const breakdown=cards.map(([label,keys])=>'<div><span>'+label+'</span><b>前 7 天　'+count(earlier,keys)+'　→　近 7 天　'+count(since,keys)+'</b></div>').join('')
  const all=Object.entries(db.classes).filter(([name])=>matched({c:name})).map(([,v])=>v)
  const z=progress(all.flatMap(x=>x.ids||[])),field=all.map(x=>x.fields?.[1]).filter(Boolean)
  const n=sum79(field,x=>x.n),lost=sum79(field,x=>x.lost)
  const writing=sum79(db.bins.filter(r=>matched(r)&&r.a==='campus-open-day-writing'),r=>r.sub)
  const cases=all.flatMap(x=>x.ids||[]).filter(x=>x.changed&&!x.mixed&&!x.alerts?.length&&Number.isFinite(x.first)&&Number.isFinite(x.last))
  const story=heading79('第 8 课 · 海报改稿','历史作业单独统计，不计入上方 AI 使用次数。')+
   '<div class="stat79">'+border79('海报提交',fmt(writing)+' 次','含多次提交')+border79('将来时被动',n>=5?lost+' / '+n+' 组':'样本不足','首稿该项未满分')+
   border79('正文首末稿',z.n>=5?z.n+' 组可比':'样本不足',z.n>=5?'上升 '+z.up+' · 持平 '+z.same+' · 下降 '+z.down:'至少 5 组再比较')+'</div>'+
   '<div class="top79"><small>同一会话内有改动且无同文分差的首末稿。改稿变化不能单独证明教学效果。</small>'+b79('tab-1','查看班级对比 →')+'</div>'+
   (cases.length?'<details id="history86" class="details86"><summary>查看首末稿与 AI 原点评</summary><div class="top79"><select aria-label="筛选改稿变化" id="filter86">'+opts([['any','全部可比改稿'],['1','正文上升'],['0','正文持平'],['-1','正文下降']],'any')+'</select><select aria-label="选择匿名改稿" id="case86"></select><button class="fill79" id="draft86">对照两稿</button></div><small>仅向有本班权限的教师显示。可查看原点评、修改内容和教师复核记录。</small></details>':'')
  box.innerHTML='<div class="top79"><div>'+heading79('我的 AI 辅助记录','仅当前账号 · 自本功能上线起累计')+'</div><select id="class86" aria-label="筛选本人教学记录">'+opts([['','全部可见班级'],...names.map(k=>[k,k])],picked)+'</select></div>'+
   '<div class="stat79">'+totals+'</div>'+
   '<details class="details86"><summary>查看近两周用量和最近记录</summary><div class="rows79">'+breakdown+'</div><p class="ex79">近 7 天含今天，按北京时间统计。仅计成功返回的备课、题组、实课讲评和新批改。整套教案计入备课，未再拆分题数。用量不等同于节省时间。</p>'+
   (recent.length?'<div class="rows79">'+recent.map(r=>'<div><span>'+esc(new Date(r.at+28800000).toISOString().slice(5,16).replace('T',' '))+'　'+esc(r.c)+' · 第 '+r.l+' 课</span><b>'+esc(actions[r.action])+'</b></div>').join('')+'</div>':'<p>暂无近期记录。</p>')+
   '<small>从本账号最近 60 条操作中按班级筛选。实测用时可在“本课实录”中记录。</small></details>'+
   '<section class="trail86"><div class="top79"><div>'+heading79('一堂课的改进过程','同一轮实课的初测、讲评和复测 · 最近 80 轮')+'</div>'+
   (real.length?'<select id="lesson86" aria-label="选择课堂记录">'+opts(real.map(r=>[r.id,r.at+' · '+r.c+' · 第 '+r.l+' 课']),current)+'</select>':'')+'</div>'+
   '<div id="path86" aria-live="polite">'+(real.length?'正在读取该轮记录…':'暂无对应实课。正式课堂收集答题后，这里会显示实际讲评和复测情况。')+'</div></section>'+story
  $('#class86').onchange=e=>{picked=e.target.value;current='';render86()}
  if(cases.length){
   const pick=$('#case86'),filter=$('#filter86'),open=$('#draft86')
   filter.onchange=()=>{
    const list=cases.filter(x=>filter.value==='any'||Math.sign(x.last-x.first)===Number(filter.value))
    pick.innerHTML=list.length?opts(list.map(x=>[x.id,x.c+' · '+x.index+'　'+x.first+' → '+x.last+' 分']),list[0].id):'<option>暂无该类改稿</option>'
    open.disabled=pick.disabled=!list.length
   }
   filter.onchange()
   open.onclick=async()=>{
    const id=pick.value,v=cases.find(x=>x.id===id)
    if(!v)return
    open.disabled=true
    try{
     const d=await call('draft',{id})
     if(!open.isConnected||pick.value!==id)return
     if(!d?.drafts?.length||d.id!==id||v.c!==d.c||!d.changed||d.mixed||d.alerts?.length){toast('该记录有更新，请先同步学情。');return}
     one=v.c;l=8;review='edited';setHeader();drafts(d,0,d.drafts.length-1);window.scrollTo(0,0)
    }catch(e){toast(e.message)}finally{open.disabled=false}
   }
  }
  if(real.length){
   const node=$('#lesson86');node.onchange=()=>show86(node.value)
   show86(node.value)
  }
 }
 async function show86(id){
  const ticket=++stamp,target=$('#path86')
  target.textContent='正在读取这一轮的记录…'
  try{
   const r=await call('trace86',{room:id})
   if(ticket!==stamp||!target.isConnected)return
   const [a,b]=r.results,v=r.paired
   const items=[
    ['发现问题',a.n?'初测 '+a.n+' 份，答错 '+(a.n-a.correct)+' 份。':'等待初测。',r.initial],
    ['AI 建议',r.offer?'有新建议待确认。':r.suggestion?'已记录原建议。':r.choice?'本轮有处理记录，原建议未留存。':'本轮暂无讲评建议。',r.offer||r.suggestion],
    ['教师调整',r.choice||'教学安排',r.choice?[r.why,r.comment].filter(Boolean).join(' · '):r.decision],
    ['学生练习',b.n?'复测 '+b.n+' 份，答对 '+b.correct+' 份。':'尚未收到复测作答。',r.again],
    ['结果反馈',v?'同设备配对 '+v.n+' 组，答对 '+v.before+' → '+v.after+' 组。':'完整配对不足 5 组，暂不比较。',v?'错转对 '+v.up+' 组，对转错 '+v.down+' 组。'+(r.advice?.next||''):'']
   ]
   target.innerHTML='<ol>'+items.map(([title,info,detail],i)=>'<li><b>'+('0'+(i+1))+'　'+title+'</b><div>'+esc(info)+(detail?'<p>'+esc(detail)+'</p>':'')+'</div></li>').join('')+'</ol>'
   if(r.basis)target.insertAdjacentHTML('beforeend','<p class="ex79">课前依据　'+esc(r.basis)+'</p>')
   if(Number.isInteger(r.topic)&&topic69[r.topic]&&names.includes(r.c)){
    target.insertAdjacentHTML('beforeend','<button class="fill79" id="again86">用本班复测结果备课 →</button>')
    $('#again86').onclick=async()=>{one=r.c;l=r.l;selected69=r.topic;remember()
     handoff78={c:one,topic:r.topic,text:('请给这节课设计一道不同情境的变式题，附答案和讲解。初测题为 '+r.initial+'。复测题为 '+r.again+'。'+items[4][1]+(r.advice?.next||'')).slice(0,700)}
     await routeFrom69('prep69')}
   }
  }catch{if(target.isConnected&&ticket===stamp)target.innerHTML='暂时未能读取这次课堂。'+b79('tab-6','重新加载')}
 }
 render86()
}

function draw79(){
 const box=$('#panel79')
 if(!box||tab!==10)return
 const items=Object.entries(db.classes).filter(([c])=>panel79!==0||!only79||c===one).map(([,t])=>t.term75).filter(Boolean)
 $('#rail79').innerHTML=labels79.map((s,i)=>b79('tab-'+i,s,panel79===i?'fill79':'').replace('>'+s,'>'+glyph(['chart','people','page','grade','review','play','book'][i])+s)).join('')
 if(panel79===6){impact86(box);return}
 if(panel79===5)return
 if(panel79!==4&&panel79!==1&&!db.termVersion){box.innerHTML=heading79('等待同步','请同步学情以载入新的统计指标。')+b79('sync','同步学情');return}
 box.innerHTML=[lessons79,compare79,teachers79,checks79,services79][panel79](items)
 if(panel79===4&&testing80){block80(true);$('#state80').textContent='正在检测，请稍候…'}
}
async function center(t){
 app.innerHTML='<div class="work79"><header><div><small>柳铁 · 公共英语 Ⅰ　/　'+esc(end125())+'</small><h1>教学成效</h1></div><div><small>'+esc(db.sync||'')+'</small>　'+b79('sync','同步学情')+'</div></header><div id="rail79"></div><section id="panel79"></section></div>'
 draw79()
 if(panel79===4){
  try{const h=await call('history80');if(t===sequence&&!testing80&&panel79===4){checks80=h;draw79()}}
  catch{if(t===sequence&&$('#state80'))$('#state80').textContent='历史记录暂未加载，可重新检测。'}
 }
}
function block80(v){for(const b of scope.querySelectorAll('[data-report^="test-"]'))b.disabled=v}
async function test80(k){
 if(testing80||panel79!==4)return
 testing80=true;block80(true)
 let failed=false
 try{
  const steps=k==='all'?['plan','write','voice']:[k]
  for(const part of steps){
   if(!$('#state80'))break
   $('#state80').textContent='正在检测'+({plan:'智能备课',write:'写作批改',voice:'三项语音'})[part]+'…'
   try{
    checks80[part]=await call('check80',{part})
    if(Object.values(checks80[part].results).some(x=>x!=='已接通'))failed=true
   }catch{failed=true;checks80[part]={results:Object.fromEntries((part==='voice'?['tts','asr','soe']:[part]).map(x=>[x,'本次未取得结果，请稍后重试']))}}
   if(panel79===4)draw79()
  }
 }finally{
  testing80=false;block80(false)
  if($('#state80'))$('#state80').textContent=failed?'部分项目未通过，请查看对应提示。':'本次检测通过。'
 }
}
scope.addEventListener('change',e=>{
 const key=e.target.dataset.choice
 if(tab!==10||key==null)return
 if(key!=='focus')return
 focus78=Number(e.target.value)
 const opened98=$('#poster98')?.open;draw79();if(opened98&&$('#poster98')){$('#poster98').open=true;$('#poster98 [data-choice="'+key+'"]')?.focus({preventScroll:true})}
})
scope.addEventListener('click',async e=>{
 const el=e.target.closest('[data-report]')
 if(!el||el.disabled||tab!==10)return
 const key=el.dataset.report
 el.disabled=true
 try{
  if(key.startsWith('tab-')){
   panel79=+key.slice(4);if(panel79===1)resetComparison98()
   if(panel79===5){
    panel79=0
    const n=++sequence
    await classRecord79(n)
    if(n===sequence){app.insertAdjacentHTML('afterbegin','<div class="work79">'+b79('tab-0','← 返回学期能力')+'</div>')}
   }else await center(++sequence)
  }else if(key==='scope'){only79=!only79;draw79()}
  else if(key==='filter'){clean79=!clean79;draw79()}
  else if(key==='sync'){const n=sequence;await syncDesk();if(n===sequence){if([0,1,2,3].includes(panel79))updateView116();else await render(10)}}
  else if(key==='peer'){if(!group69().length){l=8;selected69=6}await routeFrom69('faculty69')}
  else if(key.startsWith('plan-')){
   const c=compare78[+key.slice(5)]
   if(!allowedClasses().includes(c))return
   one=c;l=8;selected69=6;handoff78=notes78[+key.slice(5)];remember();await routeFrom69('prep69')
  }else if(key==='queue'){l=8;review='flags';filterWeak=-1;await render(4)}
  else if(key.startsWith('review-')){
   const r=db.pairs.find(q=>q.id===key.slice(7)),pair=byGap61(r)
   if(!pair)return
   const n=++sequence,d=await call('draft',{id:r.id})
   if(n===sequence){one=r.c;l=8;review='flags';setHeader();drafts(d,pair.i,pair.j)}
  }else if(key.startsWith('test-'))await test80(key.slice(5))
 }catch(err){toast(err.message)}finally{el.disabled=false;if(key==='sync')el.textContent='同步学情'}
})


async function classRecord79(t){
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
 if(window.isTrial99)$('#logout').style.display='none';$('#logout').onclick=()=>{if(leave()){window.clearCounts116?.();dirty=false;original?.click()}}
}
function syncCourse(){
 if(tab!==8)return
 window.railCourse98?.show({active:true,l:+l,c:one,classes:allowedClasses()})
}
window.addEventListener('selection98',({detail:x})=>{
 if(tab!==8||!allowedClasses().includes(x?.c)||!Number.isInteger(x.l)||x.l<1||x.l>90)return
 if(+l!==x.l){selected69=null;focus95=null}
 one=x.c;l=x.l;room=undefined;review=one;filterWeak=-1
 remember();history.replaceState(null,'',courseLink())
})
window.addEventListener('boardMap98',()=>{if(tab===8)changeView(12)})
window.addEventListener('catalog98',e=>{catalog=e.detail})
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
 if(tab===15)app.replaceChildren()
 tab=Number(n)===6?14:Number(n)
 if([1,2,3,4,5,6,7].includes(tab)&&!allowedClasses().includes(one))one=allowedClasses()[0]
 if(tab===4&&l!==8)l=8
 if(tab===4&&(!review||!['edited','flags','pendingFlags','five','all','class61'].includes(review)&&review!==one))review=one
 setHeader()
 window.scrollTo(0,0)
 if(tab===8){history.replaceState(null,'',courseLink());frozen.set('mode','course');return syncCourse()}
 if(tab===12||tab===13)return showRail(tab)
 if(tab===15)return mountTool99()
 if(tab===14)return landing69()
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
 }catch(e){if(t===sequence)app.innerHTML='<div class="card"><h2>暂时无法载入</h2><p>'+esc(e.message)+'</p>'+go(tab,'重新加载')+' '+go(14,'返回首页')+'</div>'}
}
async function show(i=tab){return render(i)}
async function changeView(n,local97=false){
 if(!leave())return
 dirty=false
 if(n===8){
   remember()
   frozen.set('mode','course')
   history.replaceState(null,'',courseLink())
 }
 if(tab===14&&[12,13].includes(n)&&!route69&&group69().some(x=>x.k===selected69))route69='pick69'
 
 if(n===12){window.yqLesson91=l;window.yqPoint95=pointAt98()}
 if(n===4){review=one;filterWeak=-1}
 if(n===1)return openCompare98()
 if(n===10){panel79=0;reportLesson97=+l;only79=local97;resetComparison98()}
 if(n===3||n===5){room=currentRooms().find(x=>x.step<3)?.id||currentRooms()[0]?.id}
 return render(n)
}
scope.addEventListener('change',async e=>{
 const field=e.target.id
 if(!['ourClass','ourCourse'].includes(field))return
 if(!leave()){e.target.value=field==='ourClass'?one:l;return}
 dirty=false
 if(field==='ourClass'){one=e.target.value;if(tab===10){only79=true;if(panel79===1){filter98.teacher='';filter98.college='';filter98.a117='';filter98.b117=''}}}
 else{l=Number(e.target.value);if(tab===10){reportLesson97=l;if(panel79===1){filter98.lesson=l;filter98.task=''}}}
 filterWeak=-1;review=one;room=undefined
 await render(tab===4&&l!==8?7:tab)
})
scope.addEventListener('click',async e=>{
 const b=e.target.closest('[data-go]');if(!b||b.disabled)return
 const target=b.dataset.go;b.disabled=true
 try{
  if(['prep69','teach69','faculty69','data69'].includes(target)){await routeFrom69(target)}else if(target==='update'){
   if(tab===14){statusCache100.clear();updatePhase100()}
    const note=$('#syncNote')||$('#sync89')
    if(note)note.setAttribute('aria-live','polite')
    const view125=sequence;try{await syncDesk();if(view125!==sequence)return;if(tab===14){paint114();if(!aggregateOk116(db.aggregate116)){lastPull100=0;loadTotals100()}updatePhase100()}if(tab===6)dashboard();if(tab===10||tab===1)await show(tab);toast('已核对云端学情。')}
    catch(e){if(note)note.textContent=(db.sync||'')+' · 同步未完成，保留上次统计。';throw e}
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
  else await changeView(+target,!!b.closest('#snapshot89'))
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
 const feed73=window.railCourse98?.feed()||rawApi('courseFeed')
 feed73.then(x=>{if(x)catalog=x}).catch(()=>{})
 owner116=staffToken()
 const cached116=await window.takeWarm116?.(owner116)
 if(cached116&&(!cached116.ok||!cached116.data?.ok))throw Error(cached116.data?.error||'请重新登录教师工作台。')
 db=validate116(cached116?cached116.data.payload:await call('home'))
 loaded116(db)
 selectStart()
 if(!rootNode.querySelector('main header'))throw Error('请在统一登录页选择教师账号。')
 speechStop=bindVoice(scope,v=>call('voice',v))
 const start116=render(lastView)
 if((tab===6||tab===0||tab===12)&&(!db.termVersion||!db.syncedMs||Date.now()-db.syncedMs>1800000||Object.values(db.classes).some(x=>!x.track56)||db.pairs?.some(x=>!x.spreads)||db.bins.some(x=>x.l>=11&&x.l<=13&&x.scored68==null))){
 const note=$('#syncNote')||$('#syncInfo');if(note)note.textContent+=' · 正在核对云端…'
 syncDesk().then(()=>{if(tab===14)landing69();if(tab===10)show(10);if(tab===12)showRail(12);if(tab===6)dashboard();if(tab===0)home()}).catch(()=>{if(note)note.textContent=db.sync+' · 同步未完成，请重试。'})
 }
 guideCourse()
 document.body.classList.add('desk-ready');window.yqAtlas?.install({
 token:staffToken,
 workshop111(n,point,run){
   const xs=topic69.map((x,i)=>x[2]===n?i:null).filter(k=>k!=null)
   if(!run||!xs.length)return !!xs.length
   l=n;focus95=point
   selected69=xs.includes(selected69)?selected69:xs[0]
   remember();return routeFrom69('workshop111')
 },
 statusCourse100,liveCall100:call,changedCourse100,
 remember92(t){
 if(!t||!Number.isInteger(t.lesson)||!Number.isInteger(t.point)||t.c!==one)return
 resumeT92={c:one,lesson:t.lesson,point:t.point,label:t.label}
  if(tab===14&&window.yqAtlas.units95()[t.lesson-1]?.options.some(v=>v.i===t.point)){l=t.lesson;focus95=t.point;remember()}
 if(tab===14)landing69()
 },
 async feedback92(x){
 if(x.c!==one||!allowedClasses().includes(one)||!Number.isInteger(x.lesson)||!Number.isInteger(x.topic))return
 l=x.lesson;selected69=x.topic;phaseT91=2;remember()
 await render(14)
 const b=$('#snapshot89 [data-growth92]');if(b)b.click()
 },
 mount:fn=>{startStation98=fn;scope.addEventListener('click',e=>{const link=e.target.closest('[data-rail88]');if(link)fn(link.dataset.rail88)})},
 history:()=>({t:selected69,l,caption:(tab===14||tab===12)&&window.yqAtlas?.units95?.()[l-1]?.title||topic69[selected69]?.[4]||'课堂任务',rows:currentRows().filter(r=>r.n>=5&&Number.isFinite(r.mean)).sort((a,b)=>a.mean-b.mean)}),home:async()=>{if(tab!==14)await render(14);$('#class69')?.focus()},
 read:()=>({c:one,l,onMap:tab===12,t:selected69,point95:launchPoint98??(tab===14?focus95:null),...([12,13].includes(tab)?railWidget?.ctx87():{}),...(tab===3?{hide:!!$('#displayQr')?.open}:{})}),
 plan:async (x,prompt)=>{selected69=x.t;l=x.lesson;remember();handoff78={c:one,topic:x.t,text:prompt};await routeFrom69('prep69')}
})

 installStation98();window.dispatchEvent(new Event('desk-loaded'));await start116
}
window.addEventListener('desk-return',()=>{if(db){document.body.classList.add('desk-ready');document.getElementById('desk-host').hidden=false;dirty=false;render(14)}else location.reload()})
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
scope.addEventListener('click',e=>{const b=e.target.closest('[data-tour]');if(b){if(guideStaff125()&&tab===14){showGuide115(step115||resume125,true);return}training(+b.dataset.tour)}})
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
 (blocks||'<article class="card noProof"><h2>本班本课暂无新版互动轮次</h2><p>原平台的历史教学数据已另行汇总。查看已有教学，请点“班级对比”或“教学成果”。此处单列新版课堂的初测、讲评与复测。</p><div class="row">'+go(2,'查看本课方案','action')+go(3,'进入上课')+'</div></article>')
}
function yqHub({holder,data,teacher=false,report,refresh},section='compare'){
 const el=document.createElement('dialog')
 el.className='yqHub'
 el.setAttribute('aria-label','公共英语教学成果与现场演练')
 holder.append(el)
 el.addEventListener('close',()=>el.remove(),{once:true})
 let view=section,i=0,j=1,selected=0,step=0,answers=[],stamp=0
 const tabs={compare:'海报写作对比',teach:'现场演练',result:'教学成果',staff:'教师使用',...(teacher?{audit:'成绩核验',growth:'复练效果'}:{})}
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
   if(!(a?.n>=5))return 0
   if(!(b?.n>=5))return a.lost[5]/a.n>=.35?1:0
   const gaps=[1,5,0].map(k=>a.lost[k]/a.n-b.lost[k]/b.n)
   return gaps.indexOf(Math.max(...gaps))
 }
 let track=0
 function compare(a,b){
   if(a.n<5)return card('<h3>'+escape(a.label)+'</h3><p>首稿未满 5 组，暂不比较分项。</p>')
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
   if(a?.n>=5&&b?.n>=5){
    const dif=[1,5,0].map(k=>(a.lost[k]/a.n-b.lost[k]/b.n)*100),f=dif.map(Math.abs).indexOf(Math.max(...dif.map(Math.abs)))
    cue='<div class="hubCue">'+['将来时被动','时间信息','内容完整性'][f]+'失分率相差 <b>'+Math.abs(dif[f]).toFixed(1)+' 个百分点</b>。'+(dif[f]?escape((dif[f]>0?a:b).label)+'可优先讲评这一项。':'两班可共用讲评。')+'</div>'
   }
   body='<h2>同一份海报，两班怎么教？</h2><small>原课程 · 校园开放日火车模型展。下图为各分项未得满分的首稿组数，可重复计入。讲评建议根据相对差异生成。</small>'+
   (a?'<div class="hubRow">'+choices(i,'one',b?j:-1)+(b?'对比 '+choices(j,'two',i)+button('swap','互换'):'')+'</div>'+cue+'<div class="hubPair">'+compare(a,b)+(b?compare(b,a):'')+'</div>'+basis:'<p>当前范围内暂无第八课海报首稿。</p>')
  }else if(view==='teach')body=c?teach():'暂无班级可选。'
  else if(view==='result')body='<h2>从课堂参与到写作变化</h2>'+metrics([[data.classes,'有记录的班级'],[data.lessons.filter(x=>x.l>0).length,'有提交的课次'],[fmt(data.sub),'全部记录（含问卷）'],[fmt(data.writing),'海报写作提交']])+'<div class="hubPair">'+card('<h3>全课次 · 提交记录</h3>'+data.lessons.map(x=>row(x.l>0?'第 '+x.l+' 课':x.l<0?'期初问卷':'待归课',fmt(x.sub))).join(''))+card(change(data.change)+basis+'<p>累计 '+data.groups+' 组海报，'+data.flags+' 组曾出现同文分差，单独交教师复核。</p>'+button('compare','查看班级案例 →','on'))+'</div><small>按同班同名统计 '+fmt(data.n)+' 组，含身份待核记录 '+fmt(data.pending)+' 条。提交次数不等于人数或成绩条数。</small>'
  else if(view==='staff')body='<h2>教师账号与班级使用情况</h2>'+card((data.team.length?table(['账号','已发布任务','有记录班级','课次','教学提交'],data.team.map((x,h)=>[teacher?x.key:'教师 '+String.fromCharCode(65+h),x.published,x.classes,x.lessons,x.sub]))+'<p>'+data.team.filter(x=>x.published).length+' 个账号有已发布任务，'+data.team.filter(x=>x.sub).length+' 个账号名下有教学提交。</p>':'<p>尚未同步发布记录，请联网刷新。</p>')+'<small>按创建账号的已发布任务数降序，同数看班级练习课次和提交量，不含已归档任务。教学提交按所带班级归集，剔除问卷。可用来查看教学覆盖情况，不推算教师本人操作时长。</small>')+button('compare','查看海报写作对比 →','on')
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
    const left=data.cases[i]?.label,right=data.cases[j]?.label,chosen=data.all?.[selectedAll],prior117=data.cases[selected]?.label
    data=await refresh();if(!el.open)return
    i=Math.max(0,data.cases.findIndex(c=>c.label===left));j=data.cases.findIndex(c=>c.label===right)
    if(j<0||i===j)j=i===0?1:0
    selectedAll=Math.max(0,data.all?.indexOf(chosen)||0)
    selected=data.cases.findIndex(c=>c.label===prior117);if(selected<0){selected=i;if(view==='teach')start(i)}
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
const outcomeLaunch='<div class="yqLaunch"><button data-yqh="compare">班级对比 →</button><button data-yqh="result">教学成果</button><button data-yqh="staff">教师使用</button><button data-yqh="audit">成绩核验</button><button data-yqh="growth">复练效果</button></div>'
function teacherEvidence(){
 const all=classes()
 const cases=all.map(k=>{
  const x=db.classes[k]
  return {label:k,n:x.ids.length,lost:x.fields.map(f=>f.lost),change:progress(x.ids)}
 }).sort((x,y)=>Number(y.label===one)-Number(x.label===one)||y.n-x.n||x.label.localeCompare(y.label,'zh-CN',{numeric:true}))
 const s=db.summary
 return {cases,team:ordered116(db.team),all,byClass:db.classes,current:one,sub:s.sub,n:s.n,groups:s.writing.n,writing:s.writing.sub,flags:s.paired,latest:s.latest,pending:s.pending,classes:s.classes,lessons:s.lessons,change:progress(all.flatMap(k=>db.classes[k].ids)),status:db.sync+' · 最近提交 '+s.latest+' · 统计截止 2026-12-31'}
}
scope.addEventListener('click',e=>{
 const which=e.target.closest('[data-yqh]')?.dataset.yqh
 if(!which)return
 e.stopPropagation()
 if(which==='compare')return openCompare98()
 yqHub({holder:scope,data:teacherEvidence(),teacher:true,report:c=>call('routeStats',{c}),refresh:async()=>{await syncDesk();return teacherEvidence()}},which)
},true)
setInterval(async()=>{
 if(document.hidden||!db||reloading||!([6,0,12].includes(tab))||Date.now()-db.syncedMs<300000||scope.querySelector('dialog[open]')||document.querySelector('dialog[open]')||scope.activeElement?.matches('input,textarea,select'))return
 try{
   await syncDesk()
   if(tab===6)dashboard()
   if(tab===12)showRail(12)
   if(tab===0)home()
 }catch{const t=$('#syncNote')||$('#syncInfo');if(t)t.textContent=db.sync+' · 云端暂未更新，保留上次数据。'}
},90000)

let railWidget=null
const railArea=document.createElement('div')
railArea.id='railRoot'
railArea.hidden=true
app.before(railArea)
const screen58=document.createElement('style')
screen58.textContent=`
#displayQr.stage58{max-width:96vw;width:1180px;padding:0;max-height:96dvh;text-align:left;background:#082e37;color:#fffaf1;border:none;border-radius:18px}
#displayQr.stage58::backdrop{background:#051e24}
.stage58 .shell58{padding:3% 4% 2%;position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 18% 97%,#185b5a,transparent 65%),linear-gradient(130deg,#062832,#10474a)}
#displayQr.stage58 .valley56{position:absolute;bottom:0;left:0;width:100%;height:auto;z-index:-1;opacity:.82}
.stage58 .hint58,.stage58 footer{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.stage58 .hint58{font-size:clamp(14px,1.5vw,21px);font-weight:600}.stage58 .hint58 strong{color:#ffcb87}
.stage58 .content58{display:grid;grid-template-columns:1.1fr 1fr;align-items:center;gap:4%;padding:2% 0}.stage58 .qr58{width:100%;background:white;padding:4%;border-radius:18px;display:block;image-rendering:pixelated}
#displayQr.stage58 .content58 h2{font:700 clamp(30px,4.6vw,70px)/1.12 Georgia,serif;color:#fff5e7;margin:14px 0 20px}
#displayQr.stage58 p{color:#dcf4ed;font-size:clamp(16px,1.7vw,25px);margin:8px 0;line-height:1.5}
#displayQr.stage58 .question58{margin:25px 0 35px;padding-bottom:2%}
#displayQr.stage58 h3{font:600 clamp(20px,3vw,43px)/1.23 Georgia,serif;color:#fff4dc;margin:0 0 22px}
.stage58 .choices58{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:10px 0}.stage58 .choices58 div{font:500 clamp(17px,1.9vw,28px)/1.37 Arial,sans-serif;padding:14px 18px;background:#164950;border:1px solid #57938c;border-radius:14px;color:#fff}
.stage58 .choices58 div.ok58{background:#d4f2d7;color:#08483c;border-color:#fff}
#displayQr.stage58 button{color:#fff;background:#103d44;border:1px solid #94bfb6;padding:10px 18px;margin:0;border-radius:10px;cursor:pointer;font-size:16px}
#displayQr.stage58 .next58{background:#ffd599;color:#153333;border-color:#ffd599;font-weight:bold;margin-left:auto}
#displayQr.stage58 footer{padding-top:16px}#displayQr.stage58 .count58{color:#fff4db;background:#103d44;padding:9px 16px;border-radius:10px;font-size:16px}#displayQr.stage58 .warn58{color:#ffe2a9;background:#11313c;display:block}
@media(max-width:680px){.stage58 .content58,.stage58 .choices58{grid-template-columns:1fr;gap:10px}.stage58 .qr58{max-width:min(78vw,44vh);margin:auto}.stage58 .shell58{padding:20px}.stage58 footer{gap:6px}#displayQr.stage58 button{font-size:14px;padding:9px}}
`
scope.append(screen58)
const train58=''
function field58(r,qr,onQuestion){
 const k=r.step,i=k>1?1:0,q=r.questions[i],done=k===3,answer=k===1||done
 const choices=q.choices.map((v,j)=>'<div class="'+(answer&&q.key===j?'ok58':'')+'">'+('ABCD'[j])+'.　'+esc(v)+'</div>').join('')
 const detail=answer||onQuestion
 return '<div class="shell58">'+train58+'<div class="hint58"><strong>LIUZHOU　/　RAIL ENGLISH</strong><span>'+esc(r.c)+' · '+esc(r.rail56?.title||lesson(r.l))+'　/　'+['01 初测','02 讲评','03 复测','复测讲评'][k]+'</span></div>'+
 (detail?'<div class="question58"><h3>'+esc(q.stem)+'</h3><div class="choices58">'+choices+'</div>'+(answer?'<p>答案 '+('ABCD'[q.key])+'　'+esc(q.reason)+'</p>':'<p>在手机上选择答案，提交后等待讲评。</p>')+'</div>':
 '<div class="content58"><div><h2>'+esc(r.rail56?.name||'Quick check')+'</h2><p>扫码参与，使用同一浏览器完成两题</p><p>初测　→　讲评　→　换题复测</p></div><img class="qr58" src="'+qr.image+'" alt="学生扫码"></div>')+
 '<span class="warn58" role="status"></span><footer>'+go('closeQr','退出投屏')+(!answer?'<button data-screen58="toggle">'+(detail?'显示二维码':'显示题目')+'</button>':'')+
 '<b class="count58">'+r.results[i].n+' 份回答</b>'+(done?'':'<button class="next58" data-screen58="advance">'+['结束初测 · 讲评 →','开始复测 →','结束并讲评 →'][k]+'</button>')+'</footer></div>'
}
function board58(r,qr){
 return '<dialog class="stage58 '+(r.rail56?'liu56':'')+'" id="displayQr" aria-label="学生投屏">'+field58(r,qr,r.step>0)+'</dialog>'
}
function setup58(r,qr){
 const box=$('#displayQr');if(!box||!box.classList.contains('stage58'))return
 let detail=r.step>0,busy=false,step=r.step
 const id=r.id
 box.addEventListener('close',()=>{if(tab===3&&room===id&&step!==r.step)render(3)})
 box.addEventListener('click',async e=>{
  const b=e.target.closest('[data-screen58]');if(!b||busy)return
  if(b.dataset.screen58==='toggle'){detail=!detail;box.innerHTML=field58(r,qr,detail);return}
  if(!confirm(['结束初测并展示正确答案？','开始复测？','结束本轮并展示复测解析？'][r.step]))return
  busy=true;b.disabled=true
  try{
   const next=await call('step',{room:id,from:r.step})
   if(tab!==3||room!==id)return
   if(!box.open||!box.isConnected){await render(3);return}
   r=next;detail=true;box.innerHTML=field58(r,qr,true);box.scrollTop=0
  }catch(e){box.querySelector('.warn58').textContent=e.message+' 请重试或退出投屏刷新。'}
  finally{busy=false;b.disabled=false}
 })
 box.update58=next=>{
  if(!box.open||busy||id!==next.id)return
  const following=next.step!==r.step||JSON.stringify(next.questions)!==JSON.stringify(r.questions)
  r=next
  if(following){detail=true;box.innerHTML=field58(r,qr,true)}
  else box.querySelector('.count58').textContent=r.results[r.step>1?1:0].n+' 份回答'
 }
}

const railHost={
 room56:async r=>{one=r.c;l=r.l;room=r.id;remember();await render(3);if(tab===3&&room===r.id){const display=$('#displayQr.liu56');if(display&&!display.open)display.showModal()}},
 to:where=>{const next=where==="map"?12:13;if(tab===next)return false;changeView(next);return true}, read:()=>db,choose:()=>one,days:schoolDays,classes:allowedClasses,
 set:(c,n)=>{if(allowedClasses().includes(c)){one=c;if(schoolDays().includes(n)||topic69.some(t=>t[2]===n))l=n;remember()}},
 ask:(op,x)=>call(op,x),
 launch:async n=>changeView(n),
 summary:async()=>{await syncDesk();return db},
 jump:v=>v==='compare'?openCompare98():yqHub({holder:scope,data:teacherEvidence(),teacher:true,report:c=>call('routeStats',{c}),refresh:async()=>{await syncDesk();return teacherEvidence()}},v)
}
function showRail(n){
 if(!railWidget)railWidget=railStudio(railArea.attachShadow({mode:'open'}),railHost)
 railWidget.open(n===12?'map':'plan');route69=''
}
function railStudio(dom,ctx){
 dom.innerHTML="<style>@media(min-width:981px) and (max-height:880px){\n body .bar{height:63px}body main{padding:14px 0 8px}body .top{margin-bottom:12px}body .top h1{font-size:24px}\n body .mapHead{padding:14px 22px 0}body .foot{padding-bottom:12px}body .atlas{min-height:0}\n body .mapdraw{height:clamp(430px,calc(100vh - 220px),650px);max-height:calc(100vh - 220px);flex:1 1 auto}\n body .detail{gap:11px;padding:17px 22px}body .detail h2{font-size:22px;margin:3px 0}\n body .lessonLabel{margin-top:3px}body .metrics{padding-top:10px}body .metrics .big{font-size:29px;margin:4px 0 7px}\n body .highlight{padding:10px 13px}body .highlight p{margin-top:3px}body .example{font-size:16px;margin-top:6px}\n body .bottom small{margin-top:6px}body .miniFoot{margin:5px 0 0}body .mini{margin-bottom:4px}\n body .deck{padding:15px 20px}body .slide{max-width:calc((100vh - 355px)*1.777);margin:auto}\n body .slides{padding:7px 0}body .notes{margin-top:9px}body .notes textarea{height:62px}\n body .bottomTools{margin-top:2px}body .lesson{padding:15px;gap:10px}body .log{max-height:112px}\n body .lesson h2{font-size:21px;margin:0}body .lesson .choices{margin:6px 0}\n}\n@media(min-width:981px) and (max-height:880px){body #screen .slide{max-width:none}}\n*{box-sizing:border-box}:host{--ink:#122f34;--green:#006557;--dim:#53696a;--muted:#65817c;--edge:#dce5df;--ivory:#f5f6f1;--gold:#ffaa51;background:var(--ivory);color:var(--ink);font:15px/1.65 \"Microsoft YaHei UI\",\"PingFang SC\",sans-serif}body,h1,h2,h3,p{margin:0}button,select,textarea,input{font:inherit;color:inherit}button,select{cursor:pointer}button{border:0;background:none;padding:0;font-weight:600;transition:color .18s,background .18s,box-shadow .18s}button:focus-visible,select:focus-visible,textarea:focus-visible,[tabindex]:focus-visible{outline:3px solid #ed942e;outline-offset:3px}button:hover{color:var(--green)}button:disabled{opacity:.45;cursor:default}\nheader{background:#fffefb;border-bottom:1px solid var(--edge)}.bar,main{width:min(1480px,94%);margin:auto}.bar,.row,.top,nav,.brand,.mark,.flex{display:flex;align-items:center;gap:12px}.bar{height:83px;gap:clamp(30px,6vw,94px)}.brand{font-size:21px;line-height:1.25;font-weight:800;letter-spacing:.05em}.brand small{display:block;font-size:11px;font-weight:500;letter-spacing:.11em;margin-top:4px;color:var(--dim)}nav{height:100%;gap:36px}nav button{height:100%;font-size:16px;color:var(--dim);border-bottom:3px solid transparent;padding:3px 3px 0}nav .active{color:var(--green);border-color:var(--green)}.mark{margin-left:auto;font-size:13px;color:var(--dim)}.mark b{background:#dfede7;border-radius:50%;display:grid;place-items:center;width:37px;height:37px;font-size:16px;color:var(--green)}\nmain{padding:26px 0 28px}.top{justify-content:space-between;margin-bottom:19px;flex-wrap:wrap}.eyebrow{font-size:12px;font-weight:700;letter-spacing:.09em;color:var(--green)}h1{font-size:clamp(23px,2.1vw,32px);font-weight:750;letter-spacing:.015em;line-height:1.4}h2{font-size:25px;line-height:1.4;margin:6px 0}h3{font-size:16px}small,.muted{font-size:13px;color:var(--dim)}select,.ghost,.tag{background:#fffefb;border:1px solid #d4dfd9;border-radius:10px;font-weight:600;padding:10px 15px}.ghost:hover,.tag:hover{background:#edf6f1;border-color:#95b6aa}.row{justify-content:space-between}.flex{flex-wrap:wrap}.ctl{display:flex;gap:9px;align-items:center;flex-wrap:wrap}select{max-width:100%;font-size:15px;padding-right:27px}button.main{background:var(--green);color:white;border-radius:11px;font-weight:bold;padding:13px 19px;display:flex;justify-content:center;gap:28px;align-items:center}button.main:hover{background:#024c44;box-shadow:0 5px 14px #00554823}.wide{width:100%}\n.split{display:grid;grid-template-columns:minmax(0,1.94fr) minmax(355px,1fr);gap:20px;align-items:stretch}.paper,.atlas{border:1px solid #dce5df;border-radius:22px;min-width:0;box-shadow:0 7px 32px #193b3405}.paper{background:#fff;padding:clamp(20px,2vw,31px)}.atlas{display:flex;flex-direction:column;color:#ecfff7;background:radial-gradient(ellipse at 30% 66%,#1a5655 0,transparent 61%),linear-gradient(130deg,#092833,#0b3b42 65%,#0c323a);overflow:hidden;position:relative;isolation:isolate;border:0;min-height:576px}.atlas:before{content:\"\";position:absolute;inset:0;background-image:radial-gradient(#d3fff925 .85px,transparent .95px);background-size:20px 20px;mask-image:linear-gradient(to bottom,transparent,black 23%,black 78%,transparent);z-index:-1}.mapHead{padding:22px 27px 0}.mapHead b{font-size:18px;font-weight:600}.mapHead small,.atlas small{color:#b8d4d2}.mapHead span{color:#d0e5de;font-size:13px}.legend{gap:15px;display:flex}.legend span:before{content:\"\";display:inline-block;height:7px;width:7px;background:#6ed2ba;border-radius:50%;margin-right:6px}.legend span:last-child:before{background:#ffc57d}.mapdraw{width:100%;display:block;flex:1;min-height:0;overflow:visible}.mapdraw [role=button]{cursor:pointer}.mapdraw [role=button] rect{transition:fill .2s,stroke .2s}.mapdraw [role=button]:hover rect,.mapdraw [role=button]:focus-visible rect{stroke:#f5d296;stroke-width:2}.mapdraw text{user-select:none;pointer-events:none}.mapdraw .leaf{animation:open .4s ease-out both;transform-box:fill-box;transform-origin:0 50%}@keyframes open{from{opacity:.2;transform:translateX(-8px)}to{opacity:1;transform:translateX(0)}}.foot{position:relative;display:flex;justify-content:space-between;gap:14px;padding:0 25px 17px;font-size:12px;color:#c7e1db}.foot>span:last-child{letter-spacing:.16em}.smallMap{display:none}.detail{display:flex;flex-direction:column;gap:17px}.badge{background:#eaf4ef;color:var(--green);border-radius:7px;font-size:13px;padding:4px 10px}.code{font-size:12px;color:var(--muted);letter-spacing:.04em}.lessonLabel{font-size:14px;line-height:1.5;color:var(--dim);margin-top:7px}.metrics{border-top:1px solid var(--edge);padding-top:15px}.metrics .big{font-size:34px;font-weight:730;letter-spacing:-1px;line-height:1.2;color:var(--green);margin:4px 0 10px}.metrics .big span{font-size:14px;color:var(--dim);font-weight:400;letter-spacing:0;margin-left:8px}.mini{margin-bottom:7px;display:grid;align-items:center;gap:9px;grid-template-columns:97px auto 53px;font-size:13px;color:var(--dim)}.mini>b:last-child{text-align:right;font-variant-numeric:tabular-nums}.mini.chosen{color:#005b52;font-weight:700}.mini i{background:#ecf1ee;border-radius:12px;height:8px}.mini i span{background:#adc8be;border-radius:12px;display:block;height:100%}.mini.chosen i span{background:#028274}.highlight{background:#f8f5eb;border-radius:13px;padding:14px 16px}.highlight b{color:#8e511a;font-size:14px}.highlight p{margin-top:5px;font-size:14px}.example{font:600 18px/1.45 Georgia,serif;margin-top:8px}.detail .bottom{margin-top:auto}.bottom small{display:block;margin-top:9px;text-align:center}.miniFoot{color:var(--dim);font-size:12px;margin:13px 0}.textlink{font-size:13px;color:var(--green);text-decoration:underline;text-underline-offset:3px}details summary{cursor:pointer}details p{max-width:880px;padding:10px 0} \n.studio{display:grid;grid-template-columns:minmax(300px,31fr) minmax(0,69fr);gap:20px}.studio .paper{padding:22px}.choices{display:flex;flex-wrap:wrap;gap:7px;margin:11px 0}.choices button{flex:1;padding:9px 5px;white-space:nowrap;border-radius:9px;background:#f2f5f3;color:#4a615d;font-size:14px}.choices button.chosen{background:#d9eee5;color:#075c53;box-shadow:inset 0 0 0 1px #9fc7b7}.lesson{display:flex;gap:14px;flex-direction:column}.ask{border-top:1px solid var(--edge);padding-top:14px}.log{overflow-y:auto;max-height:180px;display:flex;flex-direction:column;gap:8px;margin:12px 0}.log div{padding:9px 12px;font-size:14px;border-radius:13px;background:#f3f6f4}.log div.you{align-self:end;background:#d9eee5}.prompt{border-radius:12px;border:1px solid #c2d6ce;padding:10px;background:#fff}.prompt textarea{background:transparent;resize:vertical;outline:none;border:0;width:100%;height:55px;font-size:14px}.prompt .main{padding:6px 12px;font-size:13px}.tag{font-size:12px;padding:6px 10px;margin-bottom:7px}.hint{font-size:13px;color:var(--dim)}.deck{min-width:0}.deck .ghost{padding:8px 12px;font-size:14px}.slides{display:flex;gap:8px;overflow:auto;padding:12px 0}.slides button{flex:1;white-space:nowrap;padding:9px;border-radius:10px;font-size:14px;color:var(--dim);border-bottom:2px solid #dde7e2}.slides button.on{background:#ecf5ef;color:var(--green);border-color:var(--green)}.slide{position:relative;overflow:hidden;aspect-ratio:16/9;background:linear-gradient(125deg,#0a333d,#135952);color:#fff9ed;border-radius:14px;padding:5% 6%;display:flex;flex-direction:column;justify-content:center;container-type:inline-size}.slide .land{position:absolute;bottom:-1%;width:100%;left:0;opacity:.58;pointer-events:none}.slide .kicker{position:absolute;top:8%;left:6%;font:bold 1.75cqw/1.3 Arial;letter-spacing:.16em;color:#ffcc87}.slide .sTitle{font:600 5.2cqw/1.18 Georgia,serif;z-index:1;margin:0 0 2.5%;white-space:pre-line;overflow-wrap:anywhere}.slide .sText{font:400 3.25cqw/1.43 Arial,\"Microsoft YaHei\";white-space:pre-line;z-index:1;overflow-wrap:anywhere}.slide .numeral{font:600 2cqw Georgia;position:absolute;right:6%;top:8%;color:#fbce88}.slide [contenteditable]:focus{outline:1px dashed #f3eddd}.notes{margin-top:13px}.notes textarea,.edit,.full{width:100%;border:1px solid #d6e3dc;border-radius:10px;padding:10px;resize:vertical;font-size:14px}.notes textarea{margin-top:5px;min-height:60px}.bottomTools{display:flex;justify-content:space-between;gap:9px;align-items:center;flex-wrap:wrap;margin-top:14px}.status{position:fixed;bottom:7%;left:50%;transform:translateX(-50%);max-width:94%;z-index:10;background:#103e3b;color:white;border-radius:14px;padding:12px 19px}.status[hidden]{display:none}dialog{border:0;border-radius:18px;max-width:min(92vw,730px);padding:24px;color:var(--ink)}dialog::backdrop{background:#08282ccc}#screen{width:min(96vw,148vh);max-width:100%;padding:0;background:#012729;color:white;max-height:100dvh}#screen .slide{border-radius:0}#screen .row{padding:11px 22px;color:white}.slideControls{font-size:14px}#screen button{color:white;padding:5px 13px}#screen button:hover{color:#ffc173}#importer{width:670px}#importer .files{max-height:50vh;overflow:auto}#importer textarea{height:230px}#importer .opt{display:block;text-align:left;border-bottom:1px solid var(--edge);padding:14px 8px;width:100%;overflow-wrap:anywhere}.opt small{display:block;font-weight:400}.opt b{color:var(--green)}.back{color:var(--green);font-size:14px}.filechip{border:1px solid #d4dfd9;background:#f5f9f5;padding:10px;border-radius:10px;font-size:13px;overflow-wrap:anywhere}\n@media(min-width:1580px){.mapdraw{max-height:670px}.detail{gap:24px}}@media(max-width:1160px){.split{grid-template-columns:minmax(0,1fr) 340px;gap:12px}.mapHead{padding:18px 19px 3px}.mapHead b{font-size:16px}.mapdraw{margin:auto}.studio{gap:12px}.studio .paper{padding:16px}.studio .row{flex-wrap:wrap}.mapHead .legend{gap:6px}.foot{padding-inline:14px}}@media(max-width:980px){.split,.studio{grid-template-columns:1fr}.atlas{min-height:0}.mapdraw{max-height:620px}.detail{gap:15px}.paper{padding:21px}.lesson{order:2}.mark span{display:none}.studio .paper{padding:19px}.bar{gap:30px}.detail .bottom{margin-top:2px}}@media(max-width:680px){.bar{height:69px;gap:10px;justify-content:space-between}.brand{font-size:17px;gap:7px}.brand svg{width:34px}.brand small{font-size:10px;letter-spacing:0}.mark{display:none}nav{gap:10px}nav button{font-size:14px}main{padding:17px 0}.top{gap:12px}.ctl{width:100%}.ctl select{flex:1;padding:8px}.ctl .ghost{font-size:13px;padding:9px}.mapHead b{font-size:16px}.mapHead span{font-size:11px}.mapdraw{display:none}.smallMap{display:block;padding:9px 20px 12px}.smallMap .branch{display:block;border-left:2px solid #6eb7ad;padding:6px 12px 4px;width:100%;color:#fff;text-align:left}.smallMap .branch span{float:right}.smallMap .kids{display:grid;grid-template-columns:1fr 1fr;gap:6px;border-left:2px solid #6eb7ad;padding:7px 0 9px 14px}.smallMap .kids button{text-align:left;color:#e0efec;font-weight:500;line-height:1.5;background:#ffffff13;border-radius:8px;padding:7px 8px;font-size:13px}.smallMap .kids button.on{background:#ffd59b;color:#182e39;font-weight:700}.foot{font-size:11px}.foot>span:last-child{display:none}.detail h2{font-size:23px}.lessonLabel{font-size:14px}.deck .ghost{font-size:12px;padding:7px 8px}.slides{gap:3px}.slides button{font-size:12px;padding:6px}.studio .paper{padding:14px}.studio .row{gap:7px}.studio h2{font-size:20px}.slide{border-radius:9px}.notes textarea{min-height:90px}#screen button{padding:3px 5px;font-size:13px}#screen .row{padding:10px 9px}.slideControls{font-size:12px}.slide .sTitle{font-size:5cqw}.miniFoot{margin-bottom:0}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n\n:host{display:block;line-height:1.65}#stage{width:100%;padding:9px 0 0}\n*{box-sizing:border-box}button{font-family:inherit}\n.slides button{white-space:nowrap}.slide .sTitle,.slide .sText{overflow:auto;scrollbar-width:thin}\n.slide [contenteditable]:empty::before{content:'点这里输入文字';opacity:.7}\n.status{pointer-events:none}\n@media(min-width:981px){.studio .slides button{flex:1 0 132px;max-width:240px}}\n.top{margin-bottom:16px}.top h1{font-size:27px}.mapdraw .leaf{animation:none}.mapdraw{flex:1 1 auto}.mapHead b{font-size:17px}\n.atlas{min-height:540px}.paper.detail{gap:12px;padding:20px 22px}.detail .example{font-size:17px}\n.mini{grid-template-columns:minmax(95px,1fr) 1.4fr 57px}\n.footTools,.miniTools,.cont{display:flex;gap:16px;align-items:center;flex-wrap:wrap;font-size:13px}\n.footTools{margin:14px 0 7px;justify-content:center}.footTools button{color:var(--green)}\n.behind{font-size:13px;color:var(--dim)}.behind p{padding:0}.taskLine{padding:6px 0;border-bottom:1px dotted var(--edge);font-size:13px}.taskLine b{white-space:nowrap}\n.studio{grid-template-columns:minmax(325px,32fr) minmax(0,68fr)}.studio .lesson{padding:19px;gap:15px}\n.studio .row,.deck>.row .flex{flex-wrap:wrap}.choices{gap:6px}.choices button{flex:1 1 29%;font-size:13px;padding:7px 8px}\n.studio .lesson h2{font-size:22px}.lesson .log{max-height:220px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}.ask small{display:block;font-size:12px;padding-top:4px}\n.ask .fast{margin:10px 0 3px}.ask .tag{background:#f4f6ef}.ask .prompt{padding:9px}.prompt select{font-size:13px;background:#f3f6f4;border:0;padding:7px}\n.deck .main{padding:8px 11px;font-size:14px}.slides{position:relative}.slides button{max-width:210px;overflow:hidden;text-overflow:ellipsis;min-width:100px}.cont{justify-content:space-between;border-top:1px solid var(--edge);padding-top:12px;margin-top:13px;color:var(--dim)}.slide{width:100%}\n.slide [contenteditable]{overflow:auto;max-height:56%;scrollbar-width:thin}.slide .sTitle{max-height:25%}.slide .sText{max-height:55%}.slide .sText.long{font-size:2.2cqw}\n.setting{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:16px 0}.setting select{display:block;margin-top:6px}.setting label{font-weight:bold}#habitText{min-height:110px;display:block}#importer .main{margin-top:15px}.files .suggest{background:#f3f7f3;border-radius:12px;padding:12px 16px;margin:12px 0;white-space:pre-wrap;overflow-wrap:anywhere}.suggest p{padding:5px 0}.files .opt{cursor:pointer}.files .opt input{accent-color:#03685f;width:16px;height:16px}.status{z-index:80}\n@media(min-width:981px) and (max-height:850px){.atlas{min-height:0}.mapdraw{height:max(433px,calc(100vh - 255px));max-height:610px}.mapHead{padding:11px 22px 0}.top{margin-bottom:12px}.top h1{font-size:23px}.paper.detail{gap:9px;padding:14px 18px}.detail h2{font-size:22px}.metrics{padding-top:6px}.metrics .big{font-size:27px;margin:0 0 6px}.highlight{padding:9px 12px}.highlight p{font-size:13px}.detail .example{font-size:16px}.mini{margin-bottom:5px}.detail .bottom small{margin-top:4px}.deck .slide{max-width:calc((100vh - 370px)*1.777);margin:auto}.footTools{margin:9px 0}.studio .lesson{gap:8px}.lesson .log{max-height:145px}}\n@media(max-width:980px){.studio{display:flex;flex-direction:column}.lesson{order:0}.mapdraw{max-height:none}.studio .lesson{gap:10px}.log{max-height:155px}.slides button{min-width:92px}.footTools{gap:10px}.paper.detail{padding:16px}.lecture{order:1}.setting{gap:6px}}\n@media(max-width:680px){.atlas{min-height:0}.ctl{flex-wrap:wrap}.ctl select{width:100%;flex-basis:100%}.studio .lesson{padding:14px}.detail .example{font-size:15px}.deck .flex{gap:6px}.deck .main{font-size:12px}.choices button{padding:6px 4px}.mini{grid-template-columns:minmax(106px,1fr) 1fr 54px}.status{width:85%}.top h1{font-size:23px}}\n</style><main id=\"stage\"></main><div class=\"status\" role=\"status\" hidden></div>\n<dialog id=\"screen\" aria-label=\"课堂放映\"></dialog>\n<dialog id=\"importer\" aria-label=\"导入课件\"></dialog>\n<input type=\"file\" accept=\".pptx,.png,.jpg,.jpeg,.webp\" id=\"file\" hidden>\n"
 const listener=(n,fn)=>dom.addEventListener(n,fn)
 let dataset,db=[],pref,style=0,cls=0,topic=6,page='map',fold=new Set(),mobileGroup=2,activeSlide=0
 const localKey='english.map52.'+ctx.read().staff.code
 const $=s=>dom.querySelector(s),esc=v=>String(v??'').replace(/[<>&"']/g,ch=>'&#'+ch.charCodeAt(0)+';')
 const savedSelection=()=>{try{return JSON.parse(sessionStorage.getItem(localKey)||'{}')}catch{return {}}}
 function setChoice(){
  selected69=topic;ctx.set(c().c,t()[2])
  try{sessionStorage.setItem(localKey,JSON.stringify({c:c().c,topic}))}catch{}
 }
 let cfg=[],majors=[]
 function fill(){
  dataset=ctx.read()
  const names=[...new Set(ctx.classes())].filter(v=>!v.includes('测试'))
  db=names.map(name=>evidence(name,{tasksByClass:dataset.classes,bins:dataset.bins}))
  majors=names.map(profession);cfg=majors.map(x=>x.name)
  cls=Math.max(0,names.indexOf(ctx.choose()))
 }
 const t=()=>topics[topic],c=()=>db[cls],lesson=()=>t()[2]?'第 '+t()[2]+' 课':'拟备课'
 const selectClass=()=>'<select aria-label="任教班级" id="classPick">'+db.map((x,n)=>'<option value="'+n+'" '+(n===cls?'selected':'')+'>'+esc(x.c)+'</option>').join('')+'</select>'
 const stat=(index=cls,k=t()[3])=>pointStat(db[index],k)
 function measure(){return evidenceText(c(),topic)}
 function comparison(){
  const list=db.map((x,i)=>i).filter(i=>i!==cls)
  list.sort((a,b)=>(stat(b)?.n||0)-(stat(a)?.n||0)||db[a].c.localeCompare(db[b].c,'zh-CN',{numeric:true}))
  return [cls,...list]
 }
 function topicDetail(){
  const level=t()[2],all=dataset.bins.filter(x=>x.c===c().c&&x.l===level&&x.l>0)
  const safe=all.filter(x=>x.n>=5)
  const lines=safe.map(x=>'<div class="row taskLine"><span>'+esc(x.title)+'</span><b>'+x.n+' 组'+(Number.isFinite(x.mean)?' · '+x.mean+' 分':'')+'</b></div>').join('')
  const scoreField=['将来时被动','时间','内容完整'][t()[3]-8]
  return '<details class="behind"><summary>查看本课任务与数据来源</summary>'+(scoreField?'<p>本节点取自模型展海报首稿的「'+scoreField+'」分项。</p>':'')+'<div>'+(lines||'本课暂无达到展示数量的作答。')+'</div><small>同班同名归组。均分取同任务末次成绩。问卷不参与计算，少于 5 组不显示，未核身份的提交仅供分析。</small></details>'
 }
 function courseTools(){
  return '<div class="footTools"><button data-a="style">我的教学习惯</button><button data-a="compare">班级对比</button><button data-a="result">教学成果</button></div>'
 }
 let libReady
 function library(){
  if(window.yqPPT52)return Promise.resolve(window.yqPPT52)
  if(!libReady)libReady=new Promise((res,rej)=>{
   const s=document.createElement('script');s.src='/july-speaking-lab/yingqi/rail-pptx-52.js?v=52.1'
   s.onload=()=>window.yqPPT52?res(window.yqPPT52):rej(Error('课件组件未载入'))
   s.onerror=()=>{libReady=null;rej(Error('课件组件加载失败，请重试。'))}
   document.head.append(s)
  })
  return libReady
 }
 function open(where){
  const boot=!dataset
  fill()
  if(boot){
   pref=dataset.style52||{mode:0,lang:0,minutes:40,habit:''}
   if(pref.minutes===45)pref={...pref,minutes:40}
   style=pref.mode
   const selected=savedSelection()
   if(Number.isInteger(selected.topic)&&topics[selected.topic])topic=selected.topic

   mobileGroup=t()[0]
  }
  if(route69&&topics[selected69]){topic=selected69;mobileGroup=t()[0];fold.delete(mobileGroup);setChoice()}else if(where==='plan')setChoice()
  const launch=route69
  if(where==='plan'&&['faculty69','teach69'].includes(launch)){page='plan';const key=draftKey(),ticket=sequence;ensure().then(()=>{if(ticket===sequence&&page==='plan'&&key===draftKey())dom.querySelector('[data-rail='+ (launch==='teach69'?'activity':'library') +']')?.click()}).catch(e=>status(e.message));return}
  go(where)
 }
 const units=[['UNIT 01','校园生活','第 1–3 课'],['UNIT 02','时间管理','第 6 课'],['UNIT 03','校园活动','第 7–9 课'],['PRETCO','B 级综合训练','听读写与语言运用']]
const topics=[
[0,'自我介绍与跟读',1,0,'Unit 1 · Self-introduction','先练自我介绍中的停顿和重音，再用一句话介绍专业。'],
[0,'动词时态',2,1,'时态练习','让学生根据 every week、yesterday、tomorrow 选出合适的动词形式。'],
[0,'阅读定位',3,2,'Unit 1 · 阅读理解','先圈出问句中的地点或人物，再回原句寻找证据。'],
[1,'时间管理短语',6,3,'阅读 · 词组匹配','把 put off 放到小组实训计划里，让学生区分推迟和取消。'],
[1,'观点与例证',6,4,'What Is Time? · 时间主题阅读','让学生为“时间花在哪里，结果就不同”找一个专业学习中的例子。'],
[2,'邀请与回应',7,5,'与 Alex 对话 · 社团邀请','将口语练习改成两轮邀请。先说时间和活动，再练接受或礼貌拒绝。'],
[2,'一般将来时被动',8,8,'校园开放日 · 火车模型展海报','先判断谁是动作承受者，再让学生用 will be + 过去分词写两句展品介绍。'],
[2,'活动时间表达',8,9,'校园开放日 · 海报时间栏','将 15:00–17:00 写成英文时段，交换海报，核对访客是否能按时到场。'],
[2,'海报信息组织',8,10,'校园开放日 · 海报正文','请一人扮演访客，读完后说出时间、地点、报名方式，再补齐遗漏信息。'],
[2,'课外活动与成长',9,6,'Extracurricular Activities · 阅读','用“课堂知识、社团实践、承担责任”三个问题梳理课文。'],
[3,'车站服务应答',10,7,'春运志愿服务 · 站内接话','一人扮演第一次到站的旅客，另一人提供具体、礼貌的帮助。'],
[3,'词汇与结构',11,-11,'PRETCO · Vocabulary and Structure','从一个铁路情境句提取搭配，再换词完成一道同类题。'],
[3,'阅读理解',12,-12,'PRETCO · Reading','把活动通知变成限时信息检索，要求学生指出答案所依据的英文原句。'],
[3,'翻译与写作',13,-13,'PRETCO · Translation and Writing','用两句英文把实训通知中的日期、地点和联系人传递给参观者。']
]
const trades=[
 ['储能技术','储能技术','battery packs','Energy Lab','储能实训室','check','checked','energy technology','储能电池展台讲解'],
 ['新能源汽车','新能源汽车','electric cars','Vehicle Lab','新能源车实训室','display','displayed','automotive technology','校园绿色出行展'],
 ['人工智能','人工智能','smart cameras','AI Lab','人工智能实训室','demonstrate','demonstrated','computer science','智能识别体验日'],
 ['无人机','无人机应用','drones','Drone Lab','无人机实训室','display','displayed','drone technology','无人机成果展示'],
 ['测量','工程测量','survey maps','Surveying Lab','测量实训室','review','reviewed','surveying','校园路线测绘成果介绍'],
 ['铁工','铁道工程','bridge models','Engineering Lab','铁路工程实训室','display','displayed','railway engineering','铁路桥梁模型展'],
 ['机车','铁道机车','train models','Railway Workshop','机车实训室','display','displayed','locomotive engineering','机车模型开放日'],
 ['机辆制造','机车车辆制造','wheelsets','Assembly Workshop','机辆制造实训室','inspect','inspected','vehicle manufacturing','车轮样件展示与接待'],
 ['城轨车辆','城轨车辆','metro cars','Metro Workshop','城轨车辆实训室','show','shown','metro engineering','城轨车辆参观日'],
 ['车辆','铁道车辆','railway coaches','Vehicle Workshop','车辆实训室','inspect','inspected','rail vehicle engineering','客车参观与检修介绍'],
 ['城轨信号','城轨信号','signal lights','Signal Lab','信号实训室','test','tested','railway signaling','信号灯展示与参观讲解'],
 ['城轨运营','城轨运营','metro maps','Metro Service Center','城轨运营实训室','update','updated','metro operations','换乘指引与旅客服务'],
 ['运营','铁道交通运营','train timetables','Station Service Center','运营实训室','update','updated','rail operations','车站问询与时刻表'],
 ['酒店','酒店管理','guest rooms','Training Hotel','酒店实训室','prepare','prepared','hotel management','酒店前台接待'],
 ['智控','智能控制','control panels','Control Lab','智能控制实训室','test','tested','automation','智能控制设备展示'],
 ['电气','电气自动化','electric motors','Electrical Lab','电气实训室','display','displayed','electrical engineering','电机样品展示'],
 ['机电','机电一体化','robot arms','Robotics Lab','机电实训室','demonstrate','demonstrated','mechatronics','机械臂演示活动'],
 ['','公共英语','campus maps','Visitor Center','校园服务中心','provide','provided','vocational education','柳铁校园开放日']
]
function profession(c){
 const [,name,object,show,unit,verb,v3,role,scenario]=trades.find(a=>c.includes(a[0]))
 return {name,object,subject:object[0].toUpperCase()+object.slice(1),show,person:'Our team',unit,ex:scenario,contact:'Lin',verb,v3,role,scenario}
}
const modes=['精讲精练','任务驱动','情境对话','游戏闯关','启发探究']
const modeNote=['对照例句，找出关键差别，再独立换题。','以岗位任务为起点，小组交付英文作品。','师生模拟岗位对话，再交换角色。','通过三关挑战，用英语帮同伴完成任务。','先发现矛盾，让学生说出判断依据。']
const attributes=['适当中英结合','英语为主','多给中文支架']
const firstKeys=['跟读 · Unit 1 Self-introduction and Campus Adaptation (words & expressions :4 mini-talks)','时态练习','阅读理解','时间主题匹配','时间主题阅读','Alex 情境口语','课外活动与成长','站内接话']
function lateBin68(bins,c,l){
 const pattern={11:/词汇|语法|结构|vocab|structure|grammar/i,12:/阅读|reading|passage/i,13:/翻译|写作|translation|writing|translate/i}[l]
 if(!pattern)return null
 return bins.filter(x=>x.c===c&&x.l===l&&x.kind==='课堂'&&pattern.test(x.title+' '+x.a)&&Number.isFinite(x.mean)&&x.mean>=0&&x.mean<=100&&(x.scored68||0)>=5)
  .sort((a,b)=>b.scored68-a.scored68||String(b.latest).localeCompare(String(a.latest)))[0]||null
}
function evidence(className,report){
 const tc=report.tasksByClass[className], bins=report.bins.filter(x=>x.c===className)
 const tasks=firstKeys.map((title,i)=>{
  const row=bins.filter(x=>x.title===title&&x.l===[1,2,3,6,6,7,9,10][i]).sort((a,b)=>b.n-a.n)[0]
  return row?.n>=5&&Number.isFinite(row.mean)?{n:row.n,v:row.mean}:null
 })
 const first=tc?.ids?.length||0
 const later={}
 for(const l of [11,12,13]){
   const row=lateBin68(bins,className,l)
   if(row)later[l]={v:row.mean,n:row.scored68,title:row.title}
 }
 return {c:className,first,lost:[1,5,0].map(i=>tc?.fields?.[i]?.lost??null),tasks,later}
}
function pointStat(row,k){
 if(k<0)return row.later?.[-k]||null
 if(k<8)return row.tasks[k]
 const n=row.first,lost=row.lost[k-8]
 if(n<5||!Number.isFinite(lost))return null
 return {n,lost,v:+(100*lost/n).toFixed(1)}
}
function evidenceText(row,index){
 const s=pointStat(row,topics[index][3])
 return !s?'暂无充分数据，不推断学生能力。':s.lost!=null?s.n+' 组首稿中有 '+s.lost+' 组本项未得满分，失分组占 '+s.v+'%。':s.n+' 组作答，关联任务末次均分 '+s.v+' / 100，并非知识点掌握率。'
}


const land=''
function diagram(){
 const ys=[31,68,105,153,190,238,275,312,349,386,434,471,508,545],colors=['#78dbca','#a7c8ef','#f8bb70','#9bdfd2']
 const line=(x,y,w,z,col,width)=>'<path d="M'+x+' '+y+' C'+(x+(w-x)*.45)+' '+y+' '+(x+(w-x)*.48)+' '+z+' '+w+' '+z+'" stroke="'+col+'" fill="none" stroke-linecap="round" stroke-width="'+width+'"/>'
 const dot=(x,y,r,col)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>'
 const txt=(x,y,str,n,col='#e4f6ef',weight=500)=>'<text x="'+x+'" y="'+y+'" dominant-baseline="middle" font-size="'+n+'" font-weight="'+weight+'" fill="'+col+'">'+str+'</text>'
 let tree='',path='',branch=''
 const group=(a,label,x,content)=>'<g role="button" tabindex="0" aria-label="'+label+'" data-a="'+a+'" '+x+'>'+content+'</g>'
 units.forEach(([unit,name,what],u)=>{
  const y=[68,171,312,488][u],x=[223,253,270,234][u],col=colors[u],sel=u===t()[0],kids=topics.map((item,h)=>item[0]===u?h:-1).filter(h=>h>=0)
  path+=line(88,270,x,y,sel?col:'#76a9a8',sel?3:1.5)
  branch+=group('unit-'+u,name,'aria-expanded="'+!fold.has(u)+'"','<rect x="'+(x-14)+'" y="'+(y-35)+'" width="172" height="80" rx="14" fill="transparent"/>'+dot(x,y,10,'#10454c')+dot(x,y,5,col)+txt(x+17,y-16,unit,12,col,700)+txt(x+17,y+8,name,19,'#f3fff8',650)+txt(x+17,y+30,what,12,'#bcd4d3')+txt(x+136,y+6,fold.has(u)?'＋':'−',19,col))
  if(!fold.has(u))kids.forEach((k,index)=>{
    const h=ys[k],nodeX=[483,497,518,485][u]+[0,27,10,26,0][index],active=k===topic,record=has68(k)
    path+=line(x+157,y+5,nodeX,h,active?'#ffcf8c':'#619f9e',active?2.6:1.2)
    const body='<rect x="'+nodeX+'" y="'+(h-16)+'" width="281" height="32" rx="11" fill="'+(active?'#ffcf8c':'#16434a')+'" stroke="'+(active?'#ffe5b7':'#3d6667')+'"/>'+dot(nodeX+15,h,4,active?'#935019':flag68(k)?'#ffae5b':record?'#72dcc1':'#90a8ab')+txt(nodeX+30,h+1,topics[k][1],16,active?'#193a38':'#edf9f3',active?750:500)+txt(nodeX+212,h+1,topics[k][2]?'第 '+topics[k][2]+' 课':'拟备课',12.5,active?'#674013':'#b6d1cc',600)
    tree+=group('leaf-'+k,topics[k][1],'class="leaf" style="animation-delay:'+index*30+'ms" aria-pressed="'+active+'"',body)
  })
 })
 const ring=r=>'<circle cx="88" cy="270" r="'+r+'" fill="none" stroke="#88ccbb" stroke-opacity=".26"/>'
 return '<svg role="group" aria-label="学期知识树，点击单元收放分支" class="mapdraw" viewBox="0 0 870 608">'+land.replace('<svg class="land"','<svg x="0" y="471" width="870" height="137"')+ring(73)+ring(59)+path+branch+tree+dot(88,270,51,'#164748')+'<circle cx="88" cy="270" r="51" fill="none" stroke="#addaca"/>'+txt(51,263,'公共英语',18,'#fff8e5',700)+txt(59,288,'第一学期',14,'#b8e7dc')+'</svg>'
}
const style81=document.createElement("style");style81.textContent=".focus82,.scene84{display:flex;align-items:center;justify-content:space-between;gap:9px;border:1px solid #d8e5de;border-radius:12px;padding:10px 13px;font-size:13px;background:#f5faf7;color:#175648;text-align:left;line-height:1.55;overflow-wrap:anywhere}\n.focus82 small{display:block}.focus82 button,.scene84 span:last-child{flex:none}.memory81{font-size:13px;line-height:1.7;margin-top:6px;color:#315952}\n.scene84{margin-top:10px;width:100%;background:#fff9ef;border-color:#f0dec2;color:#834718}.scene84:hover{background:#fbeed6}\n.refine83{background:#f0f6f3;padding:14px 16px;margin:14px 0;border-radius:15px}.refine83 .flex{margin:8px 0;gap:7px}.refine83 .tag{padding:5px 10px;font-size:13px}\n.refine83 textarea{width:100%;display:block;min-height:75px;background:white;border:1px solid #c3d6cd;padding:10px;resize:vertical;border-radius:9px;margin:8px 0}.refine83 #error83,#msg84{font-size:13px;color:#a03d2c;display:block;margin-top:5px}\n@media(min-width:981px){body .detail{gap:11px}body .lesson{gap:10px}.detail .highlight{padding:12px 14px}.detail .example{font-size:16px}.focus82{padding:8px 13px}}\n\n#importer .refine83 textarea#refine83{height:84px;min-height:72px}#importer .files:has(.suggest){max-height:none;overflow:visible}#importer:has(.refine83){max-height:90dvh;overflow:auto}#importer .bottomTools{align-items:baseline}#importer .bottomTools button{margin-top:0} @media(max-width:520px){#importer .bottomTools{gap:7px;flex-wrap:wrap}#importer .bottomTools button{padding:10px 12px;font-size:14px}#importer:has([data-a=\"append84\"]) .bottomTools{background:white;padding:10px 0 6px;border-top:1px solid #d7e4df;margin-top:0}#importer[open]:has([data-a=\"append84\"]){max-height:94dvh;overflow:auto;padding:16px}#importer[open]:has([data-a=\"append84\"]) .files{max-height:max(220px,calc(94dvh - 318px));overflow-y:auto;scrollbar-width:thin;margin-bottom:0}}";dom.append(style81)
const scenes84={"铁道机车":["机车模拟驾驶体验","实训讲解员 × 访客","When can we try the train simulator?","The simulator will be opened to visitors at three.","Simulator Room"],"城轨信号":["信号实训室开放日","信号实训生 × 交换生","Where can I see the signal lights?","The lights will be shown in the Signal Lab at three.","Signal Lab"],"储能技术":["电池模型展接待","展台志愿者 × 参观者","Can I see a model battery pack here?","Yes. The model will be displayed in the Energy Lab at three.","Energy Lab"],"机车车辆制造":["车体模型展讲解","车间讲解员 × 新同学","Where can I see how a train body is made?","A short film will be shown in the workshop at three.","Model Workshop"],"铁道车辆":["客车模型检修展","检修实习生 × 访客","Can we see the coach model today?","Yes. It will be displayed in the Vehicle Lab at three.","Vehicle Lab"],"城轨车辆":["地铁车门模型演示","车辆实训生 × 参观团","When is the metro door demonstration?","The model doors will be tested at three in the Metro Lab.","Metro Lab"],"铁道交通运营":["春运车站问询","服务台志愿者 × 旅客","Where can I check my departure time?","The new timetable will be posted in the main hall at three.","Main Hall"],"城轨运营":["换乘服务台指引","地铁志愿者 × 外地旅客","Can I get a map of the metro lines?","Yes. Free maps will be handed out at the service desk at three.","Service Desk"],"人工智能":["智能问询演示","项目助理 × 体验者","Can I ask the robot a question in English?","Yes. The robot will be introduced at three in the AI Lab.","AI Lab"],"工程测量":["校园测绘成果展","测量小组长 × 访客","Where can I see your campus map?","It will be displayed in the Survey Lab at three.","Survey Lab"],"铁道工程":["铁路桥梁模型展","展台讲解员 × 参观者","Who made this bridge model?","Our class made it. It will be shown in the hall at three.","Exhibition Hall"],"新能源汽车":["新能源车体验预约","接待员 × 访客","Where can I sign up for the car show?","A sign-up desk will be set up at the entrance at three.","Main Entrance"],"智能控制":["自动生产线演示","实训生 × 参观者","When can we watch the model line in action?","It will be demonstrated in the Control Lab at three.","Control Lab"],"电气自动化":["电机样品展讲解","展台助理 × 访客","Can we see the new motors today?","Yes. The motors will be displayed in the Electrical Lab at three.","Electrical Lab"],"无人机应用":["航拍作品展","社团代表 × 观众","When can I see the aerial photos?","The photos will be shown at three in the gallery.","Campus Gallery"],"酒店管理":["接待参观团","前台实习生 × 团队领队","When can our group check in?","Your rooms will be ready at three. Keys will be given out at reception.","Reception"],"机电一体化":["机器人展区接待","实训讲解员 × 参观者","What can we see at the robotics show?","A robot arm will be demonstrated in the lab at three.","Robotics Lab"],"公共英语":["柳铁校园咨询","校园志愿者 × 访客","Where can I get a campus map?","Maps will be provided at the visitor center at three.","Visitor Center"]}
let handoff82=null
function scene84(){return scenes84[majors[cls].name]||scenes84['公共英语']}
function weakness82(){
 const v=dataset.classes[c().c],key=({6:1,7:5,8:0})[topic],field=v?.fields?.[key]
 if(field?.n>=5)return {title:field.name+' · 评分项',text:field.lost+' / '+field.n+' 组首稿未满分',empty:!field.lost}
 const task=['','时态练习','阅读理解','时间主题匹配','时间主题阅读','','','','','课外活动与成长','站内接话'][topic]
 const miss=task&&(v?.difficulties||[]).filter(x=>x.task===task&&x.l===t()[2]&&x.n>=5&&x.lost>0).sort((a,b)=>b.lost/b.n-a.lost/a.n||b.n-a.n)[0]
 if(miss)return {title:task+' · '+miss.prompt,text:miss.lost+' / '+miss.n+' 组首次作答失分'}
 return {title:'暂无可单列的错题',text:'先用一道同考点题了解起点。',empty:true}
}
function map82(){
 const w=weakness82()
 return '<div class="focus82"><div><b>'+esc(w.title)+'</b><small>'+esc(w.text)+'</small></div><button class="textlink" data-a="focus82">'+(w.empty?'准备诊断题':'针对备课')+' →</button></div>'
}
function personal81(){
 const h=dataset.habits68,rec=h?.byTopic?.[topic]
 if(!rec||h.paused)return ''
 return '<div class="memory81">此知识点近 '+rec.total+' 次采纳中，'+rec.n+' 次用「'+esc(modes[rec.i])+'」'+(rec.i===style?' · 本次已选':'　<button class="textlink" data-a="mode-'+rec.i+'">沿用</button>')+'</div>'
}
function professional84(){
 const [name,roles,opening,answer,venue]=scene84(),job=majors[cls]
 const workTasks=[
  'Introduce yourself as a student volunteer. Tell your partner what you do.',
  'The visit starts at three today. Say what happened yesterday and what will happen tomorrow.',
  'Find the place and time. Read the words that tell you the answer.',
  'The visit is now at four. Use “put off” to tell your partner about the change.',
  'Give one example of how planning ahead can help a visitor.',
  'Invite a classmate to join the visit. Accept or politely say no and suggest another time.',
  'Use “will be” and two past participles to announce the visit and one more activity.',
  'The visit lasts two hours. Give the start and end times in one sentence.',
  'Make a short poster. Include Friday, 3–5 p.m., the place and how to sign up with Lin.',
  'What skill can you practise as a volunteer here? Give an example.',
  'A passenger at the station is going to this event. Offer help and confirm where they need to go.',
  'Complete the notice. Visitors will be ____ (welcome) at three. Then write a second passive sentence.',
  'Read the event details. Where should the visitors meet and when should they arrive?',
  'Write a two-sentence notice in English. Mention the place, the starting time and how to sign up with Lin.'
 ]
 const note=[
  'Hi, I’m Lin. I study '+job.role+'. I’m here to help visitors.',
  'The visit started at three yesterday. It will start at three tomorrow.',
  '请学生圈出 '+venue+' 和 3 p.m.，回到信息卡核对。',
  'The visit has been put off until four. 强调活动推迟，仍将举行。',
  'A clear timetable helps visitors arrive on time. 请学生补充一个具体例子。',
  'Would you like to join us at three? — I’d love to. / Sorry, could we meet at four?',
  'The visit will be held on Friday. Visitors will be welcomed at three. 核对 be 和两个过去分词。',
  'The visit runs from 3 p.m. to 5 p.m. 对比 at 和 from … to …。',
  'Join our visit this Friday from 3 to 5 p.m. Meet at the '+venue+'. Contact Lin to sign up.',
  'I can practise giving clear directions when I help visitors find the right room.',
  'May I help you? Are you going to the '+venue+'? 先确认目的地，再提供帮助。',
  'welcomed。可追问 The visit will be held on Friday. 提醒学生根据主语判断语态。',
  'Meet at the '+venue+' at 3 p.m. on Friday. 要求指出信息出处。',
  'The visit starts at the '+venue+' at 3 p.m. on Friday. Contact Lin to sign up.'
 ][topic]
 
 const a=stat(),support=!a||(a.lost!=null?a.v>=50:a.v<70)
 const challenge=a&&(a.lost!=null?a.v<25:a.v>=85)
 const hint=['I study … / I can help you …','started / starts / will start','Look for a place name and a number.','has been put off until …','A timetable helps …','Would you like to …? / Sorry, …','The visit will be … / Visitors will be …','from … to …','Join us … / Contact …','I can practise … by …','May I help you? / Are you going to …?','will be + past participle','Look for a day, a time and a place.','The visit starts … / Contact …'][topic]
 const adjust=support?'Hint: '+hint:challenge?'Swap roles. Change one detail and check it with your partner.':'Work in pairs. Check one detail before you finish.'
 const level=support?'带提示':challenge?'换情境':'双人练习'
 const rows=[['On campus','A: '+opening+'\nB: '+answer+'\n\nFriday · 3 p.m. · '+venue,roles+'。先听同伴提问，再用一句话答复。模拟活动信息以本页为准。'],['Your turn',workTasks[topic]+'\n\n'+adjust,level+' · '+t()[1]+'。'+note]]
 return {name,roles,rows,level,task:workTasks[topic]}
}
function see84(){
 const a=professional84()
 modal('<div class="eyebrow">柳铁 · '+esc(majors[cls].name)+'　/　模拟任务</div><h2>'+esc(a.name)+'</h2><p>'+esc(a.roles)+'　·　'+esc(t()[1])+'　·　'+a.level+'</p><div class="files">'+a.rows.map((r,i)=>'<article class="suggest"><b>'+(i?'02　迁移练习':'01　岗位对话')+'</b><p style="white-space:pre-line">'+esc(r[1])+'</p><small>教师备注　'+esc(r[2])+'</small></article>').join('')+'</div><div class="bottomTools"><button class="ghost" data-a="rewrite84">交给 AI 改写</button><button class="main" data-a="append84">加入课件 · 2 页</button></div><small>直接加入不调用模型，可撤销。改写会先填好提问。</small>')
}
function start82(){
 const w=weakness82(),a=professional84()
 const prompt='请围绕「'+t()[1]+'」设计一页'+(w.empty?'起点诊断':'针对性练习')+'。'+(w.empty?'':w.title+'，'+w.text+'。')+(w.empty?lessonSignal().msg+'。':'')+hints68[topic]+'采用「'+a.name+'」模拟场景，角色为'+a.roles+'，'+a.level+'。'+(resume68()?'参考上次教学建议：'+resume68().slice(0,110)+'。':'')+'请保留原来的教学目标，给学生英文任务，把答案、易错原因与追问放入教师备注。'
 handoff82={c:c().c,topic,prompt:prompt.slice(0,700)}
 setChoice();go('plan')
}
function apply82(){
 if(work.loading||!handoff82)return
 const r=handoff82;handoff82=null
 if(r.c!==c().c||r.topic!==topic)return
 if(work.pending||work.retry73||work.offer){status('先处理当前提问或待确认的建议，再从教学图谱进入针对备课。');return}
 if(work.prompt?.trim()&&!confirm('用本班诊断替换尚未发送的提问？'))return
 work.prompt=r.prompt;work.goal='page'
 requestAnimationFrame(()=>{if(page==='plan'&&r.c===c().c&&topic===r.topic)$('#question')?.focus()})
}
const adjust83=['降低难度，保留关键句型，先给一个例子和两个可选词。','提高难度，撤去词库，换一个岗位情境，让学生说明理由。','改成三分钟双人活动。写清分工、英文任务、师生核对方法，答案只放在教师备注。']
function refine83(o){
 return '<section class="refine83"><b>继续改这版</b><small>　原课件保持不变，采用后才更新。</small><div class="flex">'+['加提示','提高难度','变成课堂活动'].map((v,i)=>'<button class="tag" data-a="tune83-'+i+'">'+v+'</button>').join('')+'</div><textarea id="refine83" aria-label="继续修改这版建议" maxlength="620" placeholder="例如，保留第一段，最后换成检票口对话。">'+esc(o.revision||'')+'</textarea><button class="textlink" data-a="again83">再改一版 →</button><span role="status" id="error83">'+esc(o.error||'')+'</span></section>'
}

function detail(){
 const item=t(),m=stat(),v=c(),kind=item[3]>=8,display=m?kind?m.v+'%':m.v+' 分':'—'
 const compared117=comparison(),bars=compared117.map(index=>{const x=db[index]
   const z=stat(index),txt=z?z.v+(kind?'%':' 分'):'—'
   return '<div class="mini '+(cls===index?'chosen':'')+'"><span>'+esc(x.c.slice(3))+'</span><i><span style="width:'+(z?.v||0)+'%"></span></i><b>'+txt+'</b></div>'
 }).join('')
 return '<div><div class="row"><span class="badge">'+units[item[0]][0]+'　'+lesson()+'</span><span class="code">'+cfg[cls]+'</span></div><h2>'+item[1]+'</h2><div class="lessonLabel">'+item[4]+'</div></div><div class="metrics"><small>'+(!m?'样本不足，暂不判断掌握情况':kind?'首稿该项未满分的组数占比':'关联任务末次作答均分')+'</small><div class="big">'+display+'<span>'+(m?kind?m.lost+' / '+m.n+' 组':m.n+' 组作答':'暂无充分记录')+'</span></div>'+(compared117.length>1?'<details class="peers117"><summary style="cursor:pointer">同项对照 · '+compared117.length+' 个班</summary><small>— 表示暂无可比数据</small><div style="max-height:260px;overflow:auto">'+bars+'</div></details>':'')+'<small>'+(kind?'按同班同名归组，分项可重叠。':'任务均分仅供参考，不等于知识点掌握率。')+'</small></div>'+
 tool('growth','知识关联 · 学习变化与复盘 →','path56')+'<div class="highlight"><b>课前诊断 · '+majors[cls].name+'</b><p>'+lessonSignal().label+' · '+hints68[topic]+'</p><div class="example">'+example()+'</div></div>'+
 map82()+topicDetail()+'<div class="bottom"><button class="main wide" data-a="prepare">用这个知识点备课 <span>→</span></button><small>可选教法、用已有 PPT 或生成新课件</small></div>'
}
function mount87(){
 const stage=$('#stage'),old=stage.querySelector('.split'),slot=document.createElement('div')
 old.before(slot)
 const choose=x=>{topic=x.t;mobileGroup=t()[0];fold.delete(mobileGroup);setChoice()}
 window.yqAtlas.attach(slot,{
  history97:()=>({name:c().c,classes:db.map(row=>row.c),assigned:dataset.assigned||[],bins:dataset.bins,sync:dataset.sync,fields:dataset.classes[c().c]?.fields||[]}),
  t:topic,choose,semester95:x=>{focus95=x.i;ctx.set(c().c,x.lesson);selected69=group69().find(y=>y.k===x.t)?.k??null},
  old:visible=>{
   if(visible){
    const prev=old.querySelector('.detail')
    if(prev)prev.innerHTML=detail()
    const chart=old.querySelector('.mapdraw')
    if(chart)chart.outerHTML=diagram()
   }
   old.style.display=visible?'':'none'
   stage.lastElementChild.style.display=visible?'':'none'
  },
  evidence:x=>{
   const k=({'一般将来时被动':1,'起止时间表达':5,'报名与联系人':8,'日期与时段':4})[x.name]
   const d=dataset.classes[c().c]?.fields?.[k]
   if(d&&d.n>=5)return '本班海报首稿 · '+d.name+'项有 '+d.lost+' / '+d.n+' 组未满分'
   const task=dataset.bins.filter(b=>b.c===c().c&&b.l===x.lesson&&b.n>=5&&Number.isFinite(b.mean)).sort((a,b)=>b.n-a.n)[0]
   return task?'关联任务「'+task.title+'」均分 '+Number(task.mean.toFixed(1))+'，仅供备课参考。':'该知识点暂无独立成绩，可先做一次课堂诊断。'
  },
  plan:(x,prompt)=>{choose(x);handoff82={c:c().c,topic,prompt};go('plan')}
 })
}

function showMap(){
 $('#stage').innerHTML='<div class="top"><div><div class="eyebrow">公共英语 Ⅰ　/　2026–2027 学年第一学期</div><h1>学期教学图谱</h1></div><div class="ctl">'+selectClass()+'<button class="ghost" data-a="import">导入 PPTX / 图片</button><button class="ghost" data-a="sync">同步学情</button></div></div>'+
 '<div class="split"><section class="atlas"><div class="row mapHead"><b>学期知识树</b><div class="legend"><span>有记录</span><span>当前选中</span></div></div>'+diagram()+'<div class="smallMap">'+units.map((x,u)=>'<button class="branch" data-a="unit-'+u+'">'+x[0]+'　'+x[1]+'<span>'+(u===mobileGroup?'−':'＋')+'</span></button>'+(mobileGroup===u?'<div class="kids">'+topics.map((v,k)=>v[0]!==u?'':'<button data-a="leaf-'+k+'" class="'+(k===topic?'on':'')+'">'+v[1]+'</button>').join('')+'</div>':'')).join('')+'</div><div class="foot"><span>点单元展开分支，点知识点看学情</span><span>LIUZHOU　/　RAIL ENGLISH</span></div></section><aside class="paper detail">'+detail()+'</aside></div>'+
 courseTools()+'<div class="miniFoot">'+esc(dataset.sync)+'　·　橙点建议复看，灰点待积累。点知识点后可展开任务来源。</div>'
 if(window.yqAtlas)mount87()
}

function material(){
 const {object:o,subject:s,show:h,person:a,unit:u,ex:x,contact:n,verb:v,v3:f,role:r}=majors[cls]
 const passive=s+' will be '+f+' next Friday.'
 const action=a+' will '+v+' the '+o+' next Friday.'
 const pairs=[
 ['Meet your guide','I study '+r+' at Liuzhou Railway Vocational Technical College.','Welcome a new student to the '+h+'.','Hello! I study '+r+'. Welcome to our workshop!','What do you study?','Introduce yourself and name one thing you study.','I study '+o+'.','介绍专业时不要只报姓名。'],
 ['When does it happen?',a+' checked the '+o+' yesterday.','The team ___ the equipment last Friday.','checked','What did your group do last Friday?','Next week, the team ___ a new model. (test)','will test','先找 last Friday，再判断时态。'],
 ['Find the right room','Visit the '+h+' at 10 a.m. Ask '+n+' for a map.','Where should the visitors go?','The '+h+'.','Could you tell me where to go?','Meet at the main gate at 9. Where should we meet?','At the main gate.','地点看 at 后的场所，人物是另一个信息。'],
 ['A change of plan','We have to put off the tour of the '+h+'.','Will we cancel the tour or have it later?','We will have it later.','Can we visit the lab today?','We put off the meeting until Monday. When is it now?','On Monday.','put off 意为推迟，活动仍然举行。'],
 ['Where does our time go?','We all have 24 hours. Our team spends ten minutes a day explaining how '+o+' work.','Which sentence gives an example of using time well?','The second sentence. It describes a daily habit.','How do you use ten minutes well?','A student reviews five words every day. What habit does that show?','Regular practice.','区分观点和支持这一观点的具体行动。'],
 ['Invite a classmate','We have a tour of the '+h+' on Friday.','Invite a classmate. Include the day and the place.','Would you like to visit the '+h+' on Friday?','I’d love to! What time shall we meet?','Your friend is busy on Friday. Suggest another day.','How about next Monday?','回应邀请后再问一个与活动有关的问题。'],
 ['Campus Open Day',action,s+' ___ next Friday. ('+v+')','will be '+f,'What will happen to the '+o+' next Friday?','Safety posters ___ at the entrance tomorrow. (put up)','will be put up','先找动作承受者，再保留 will，补 be 和过去分词 '+f+'。'],
 ['Read the visiting hours','Open Day at the '+h+'  •  Friday, 15:00–17:00','What time does the tour end?','At 5 p.m.','Can I visit at 4 p.m.?','A tour runs from 13:30 to 15:00. Say both times in English.','From 1:30 to 3 p.m.','先区分起止时间，再检查上午和下午。'],
 ['Write a clear invitation','See our '+o+' on Friday at 3 p.m. Contact '+n+' to sign up.','Which detail is missing for a first-time visitor?','The place. Add “at the '+h+'”.','Where can I see the '+o+'?','“Visit Hall B at 2 p.m. on Friday.” Add a sign-up line.','Please contact '+n+' to sign up.','从访客角度逐一核对何时、何地、如何报名。'],
 ['Learn by doing','We learn about '+o+' in class. In our club, we explain them to visitors.','How do the students use their knowledge?','They explain it to visitors.','What can you do for a school club?','A student manages club funds. Which skill can she practise?','Budgeting.','先提取课堂所学，再对应实践行为。'],
 ['At Liuzhou Railway Station','A visitor is coming to see our '+o+'.','“Excuse me, where is the taxi stand?”','Go straight and follow the taxi signs.','Could you show me the way?','“Thanks for your help.” How do you respond?','You’re welcome.','先辨别旅客意图。路线为英语练习示例。'],
 ['Choose the right phrase','Our team is responsible for the '+o+'.','The guide is responsible ___ the tour.','for','Who is responsible for the tour?','Please pay attention ___ the new signs.','to','分别记住 be responsible for 和 pay attention to。'],
 ['Read a notice',h+' tour • Visitors must book by Wednesday. The tour starts on Friday.','When is the last day to book?','Wednesday.','Can I still book on Thursday?','Book by May 5 for the May 9 tour. What is the deadline?','May 5.','by 引出截止时间，注意与活动日期区分。'],
 ['A short notice','请于周五下午三点到'+u+'集合。','Write the notice in English.','Please meet at the '+h+' at 3 p.m. on Friday.','When and where shall we meet?','请联系 '+n+' 报名。','Please contact '+n+' to sign up.','通知直接给行动要求，兼顾地点和时间。']
 ]
 const [title,lead,q,answer,dialogue,test,key,why]=pairs[topic]
 return {title,lead,q,answer,dialogue,test,key,why,passive}
}
function example(){let z=material();return topic===6?z.passive:z.q}
function draft(){
 const z=material(),co=majors[cls]
 const aim='第 '+(t()[2]||'综合')+' 课 · '+t()[1]+'。'+measure()+' '+modeNote[style]
 const start=['Spot the clue','Your team mission','At the open day','Rail challenge','Find the evidence'][style]
 const main=['Read the sentence. Which words matter?','Prepare a two-line message for visitors.','A visitor asks you a question. Work in pairs.','Round 1: Read the clue. Help your team.','What can you learn from this sentence?'][style]
 const extra=topic===6?co.subject+' → will be + '+co.v3:topic===7?'Start → finish. Check a.m. and p.m.':'Look for the key words. Try a short answer.'
 const cue=topic===6?z.passive:z.answer
 const talk=topic===6?'What will be '+co.v3+' next Friday?':z.dialogue
 const slide2=[z.q,'Write the missing line for the '+co.show+'.\n'+z.q,'Visitor: '+talk+'\nGuide: '+(topic===6||topic===7?z.q:'Give a short reply.'),'Round 2: Solve the mission in 30 seconds.\n'+z.q,z.q+'\nWhich word gives you a clue?'][style]
 let items=[
  [start,main+'\n'+z.lead,aim+' 请从'+co.unit+'或开放日情境引入。'],
  [['Try it first','Make it clear','Talk to a visitor','Win a point','Test your idea'][style],slide2+(simple?'\nHint: '+extra:''),'先给学生独立思考的时间。'+(style===2?'两人交换角色，再完成原题。':'原题为 '+z.q)+' 参考答案为 '+z.answer],
  [['Check the form','Compare your work','Compare and reply','Check your score','Compare reasons'][style],(style===2&&topic!==6?z.q+'\n':'')+cue+'\n'+(topic===6?'will + be + past participle':z.why),'讲评要点为 '+z.why+' '+(style===1?'请小组互看作品，指出一处可修改的内容。':'让学生说出判断依据。')],
  [style===3?'Round 3: A new task':'Try a new example',z.test,'换一道题，先不给提示。参考答案为 '+z.key+'。复测数据仅在正式课堂作答后统计。']
 ]
 if(source)items.unshift(['From your slides',source.text.slice(0,175),source.name+' · 第 '+source.no+' 页选文。请核对与知识点的联系。'+source.text.slice(175,500)])
 if(teacherTip)items[0][2]+=' '+teacherTip
 return adaptStarter(items)
}
function savePpt(){
 const ppt=new window.yqPPT52.PptxGenJS();ppt.layout='LAYOUT_WIDE';ppt.author='公共英语教研室';ppt.title=t()[1];ppt.subject=modes[style]
 slides.forEach((slide,i)=>{
  const s=ppt.addSlide(),shape=ppt.ShapeType
  s.background={color:'0B3740'}
  const box=(v,x,y,w,h,size,color,opts={})=>s.addText(v,{x,y,w,h,fontFace:'Microsoft YaHei',margin:0,fontSize:size,color,align:'left',valign:'middle',fit:'shrink',...opts})
  box('LIUZHOU   /   RAIL ENGLISH      •      '+units[t()[0]][0],.78,.46,10,.35,13,'F7C78A',{fontFace:'Arial',bold:true,charSpacing:2})
  box(String(i+1).padStart(2,'0'),11.4,.46,1,.4,16,'F7C78A',{bold:true,align:'right'})
  box(slide[0],.78,1.29,11.75,1.25,40,'FFFFFF',{fontFace:'Georgia',bold:true})
  box(slide[1],.78,2.66,11.72,3.25,26,'F2FAF2',{fontFace:'Arial',valign:'top',paraSpaceAfter:12})
  for(const [a,b,c] of [[0,2.6,'FFC37A'],[2.6,10.73,'428B80']])s.addShape(shape.rect,{x:a,y:6.67,w:b,h:.038,line:{transparency:100},fill:{color:c}})
  box('柳州铁道职业技术学院     /     公共英语 Ⅰ',.78,6.87,9,.32,12,'BBDBD6')
  s.addNotes(slide[2])
 })
 return ppt.writeFile({fileName:'公共英语_'+t()[1]+'_'+cfg[cls]+'_'+modes[style]+'.pptx'})
}

let drafts=Object.create(null),activeKey='',work,logs=[],slides=[],source=null,simple=false,teacherTip='',lock=0
const draftKey=()=>JSON.stringify([c().c,topic,style])
const identity=()=>({c:c().c,topic,mode:style})
function mark(){
 if(!work)return
 work.slides=slides;work.logs=logs;work.changed=true;work.version++
 planSave57(work)
}
function bind(w){
 work=w;slides=w.slides;logs=w.logs;activeSlide=Math.max(0,Math.min(w.pos||0,slides.length-1))
}
async function ensure(){
 const target=draftKey()
 if(work)work.pos=activeSlide
 if(activeKey!==target){
   activeKey=target
 }
 if(!drafts[target]){
   drafts[target]={ident:identity(),slot:target,slides:draft(),logs:[],pos:0,version:0,rev:0,loading:true,changed:false,prompt:'',goal:'ask'}
   const item=drafts[target]
   bind(item)
   showPlan()
   try{
    const result=await ctx.ask('coachRead',identity())
    if(result.slides){item.slides=result.slides;item.logs=result.logs;item.rev=result.rev;item.synced=true}
   }catch{item.readError=true}
   item.loading=false;check57(item)
   if(activeKey!==target||page!=='plan')return
 }
 bind(drafts[target])
 showPlan()
}
function stylePanel(){
 const list=(arr,x)=>arr.map((s,i)=>'<option value="'+i+'" '+(x===i?'selected':'')+'>'+s+'</option>').join('')
 modal('<div class="eyebrow">仅当前教师账号可见</div><h2>我的教学习惯</h2><p>每次备课沿用这些偏好，单节课也能临时切换教法。</p><div class="setting"><label>常用教法<select id="habitMode">'+list(modes,pref.mode)+'</select></label><label>课堂语言<select id="habitLang">'+list(attributes,pref.lang)+'</select></label><label>时长<select id="habitTime">'+[10,15,20,30,40,90].map(x=>'<option value="'+x+'" '+(x===pref.minutes?'selected':'')+'>'+x+' 分钟</option>').join('')+'</select></label></div><label>我的备课要求<textarea maxlength="180" id="habitText" class="edit" placeholder="比如，先给一段站内对话，学生先猜后练，每次结尾用 B 级题检验。">'+esc(pref.habit)+'</textarea></label><p class="hint">不要填写师生个人信息。保存后会在本账号的 AI 备课中使用。</p><button class="main" data-a="styleSave">设为我的默认教法</button>'+habitsView())
}
async function saveStyle(b){
 const value={mode:+$('#habitMode').value,lang:+$('#habitLang').value,minutes:+$('#habitTime').value,habit:$('#habitText').value}
 b.disabled=true
 try{
  const d=await ctx.ask('coachStyle',{value})
  pref=d.value;dataset.style52=d.value;style=pref.mode
  $('#importer').close();render();status('已保存到个人教师账号')
 }catch(e){b.disabled=false;b.textContent=e.message}
}
// A tab keeps just the draft awaiting acknowledgement. Cloud saves are revision checked.
function sessionKey57(x){return localKey+'.draft.'+x.slot}
function keep57(x){
 try{
   if(!x.changed||x.recovery)return
   sessionStorage.setItem(sessionKey57(x),JSON.stringify({rev:x.rev,slides:x.slides,logs:x.logs,time:Date.now()}))
   x.local=true
 }catch{x.local=false}
}
function check57(x){
 try{
 const r=JSON.parse(sessionStorage.getItem(sessionKey57(x))||'null')
 if(!r)return
 if(Date.now()-r.time>86400000||!Array.isArray(r.slides)||!r.slides.length||JSON.stringify([r.slides,r.logs])===JSON.stringify([x.slides,x.logs])){
  sessionStorage.removeItem(sessionKey57(x));return
 }
 x.recovery=r
 }catch{}
}
function text57(x){
 return x.conflict?'另一设备已有新版':x.saving?(x.version===x.sent?'正在保存…':'新修改待保存'):x.changed?(x.failed?'尚未同步':x.local?'有未保存的改动 · 此标签页已暂存':'有未保存的改动'):x.synced?'已从云端保存的版本载入 · v'+x.rev:'起始示例 · 可修改'
}
function label57(x){
 if(x!==work||page!=='plan'||x.loading)return
 if($('#saveState'))$('#saveState').textContent=text57(x)
 if($('#saveDeck'))$('#saveDeck').disabled=!!x.saving
 if($('#mobileSave57'))$('#mobileSave57').textContent=x.saving?'保存中':x.failed?'重试保存':x.changed?'保存 *':'保存'
 const z=$('#warn57')
 if(!z)return
 z.hidden=!x.recovery&&!x.failed&&!x.readError
 z.innerHTML=(x.recovery?'<div>有一份未同步的临时稿。<button data-a="history">查看与恢复</button> <button data-a="dropTemp">舍弃临时稿</button></div>':'')+
 (x.readError||x.failed?'<div>'+esc(x.readError?'未读到云端草稿，已暂停自动保存。':x.failed)+' '+(x.conflict||x.readError?'<button data-a="history">查看云端版本</button> <button data-a="reload">重新读取</button>':'<button data-a="save">重试保存</button>')+'</div>':'')
}
function planSave57(x){
 clearTimeout(x.timer)
 keep57(x);label57(x)
 if(x.readError||x.conflict||x.recovery||x.saving||!x.changed)return
 x.timer=setTimeout(()=>persist57(x,true),3100)
}
async function persist57(x,auto){
 if(!x||x.saving||x.loading)return
 clearTimeout(x.timer)
 if(x.conflict||x.readError||x.recovery){label57(x);if(!auto)history57();return}
 if(auto&&(!x.changed||x.pending))return
 if(!x.slides.every(y=>y[0].trim()&&y[1].trim())){
  x.failed='请补齐课件标题与正文，再保存。';label57(x);return
 }
 const sent=x.version
 x.saving=true;x.sent=sent;x.failed='';label57(x)
 try{
   const r=await ctx.ask('coachSave',{...x.ident,slides:x.slides.map(s=>s.slice()),logs:x.logs.slice(),rev:x.rev,auto})
   if(!auto)log68(0,x.ident);x.rev=r.rev;x.synced=true;x.updated=r.updated
   if(x.version===sent){
     x.changed=false
     try{sessionStorage.removeItem(sessionKey57(x))}catch{}
     if(!auto&&work===x&&page==='plan')status('已保存到本人账号 · v'+x.rev)
   }
 }catch(e){
   x.failed=e.message||'云端保存未完成。'
   x.conflict=/另一设备|已有新版/.test(x.failed)
   x.changed=true;keep57(x)
 }finally{
   x.saving=false
   if(x.changed&&x.version!==sent&&!x.conflict)planSave57(x)
   else label57(x)
 }
}
function saveNow(){return persist57(work,false)}
window.addEventListener('online',()=>Object.values(drafts).forEach(x=>{if(x.changed&&!x.conflict)planSave57(x)}))
let historySet57
async function history57(){
 const x=work
 if(!x||x.saving||x.pending)return status('请等待保存或备课完成。')
 const h={x,items:[]};historySet57=h
 modal('<h2>正在读取版本…</h2>')
 if(x.recovery)h.items.push({...x.recovery,label:'本标签页临时稿',updated:x.recovery.time,temp:true})
 let hint='资料仅本人可见。选中后先预览，恢复时保留撤销入口。'
 try{
  const cur=await ctx.ask('coachRead',x.ident)
  if(cur.slides)h.items.push({...cur,label:'云端当前版',current:true})
  h.rev=cur.rev
  const older=await ctx.ask('coachHistory',x.ident)
  for(const a of older.history)h.items.push({...a,label:'历史版本'})
 }catch{hint='暂时无法读取全部云端版本，可以先导出本地课件。'}
 if(x!==work||h!==historySet57||!$('#importer').open)return
 modal('<h2>恢复课件</h2><p>'+esc(x.ident.c)+' · '+esc(t()[1])+' · '+esc(modes[style])+'</p><p class="hint">'+hint+'</p><div class="history57">'+(h.items.map((a,i)=>'<div><button data-a="inspect-'+i+'">'+a.label+'　v'+a.rev+' · '+a.slides.length+' 页　›</button><small>'+esc(new Date(a.updated).toLocaleString('zh-CN'))+'　'+esc(a.slides[0][0])+'</small></div>').join('')||'暂无可恢复的版本。')+'</div><p class="hint">保留最多四份旧版，短时间内的连续自动保存会合并。</p>')
}
function inspect57(i){
 const h=historySet57,x=h?.items[i]
 if(!x||h.x!==work)return
 modal('<h2>'+x.label+' · v'+x.rev+'</h2>'+preview56(x.slides)+'<p class="hint">确认后将替换本页课件及备课记录。恢复历史稿或临时稿将保存为新版本。</p><div class="bar56"><button data-a="history" class="ghost">返回</button><button data-a="restore-'+i+'" class="main">确认恢复</button></div>')
}
function restore57(i){
 const h=historySet57,r=h?.items[i],x=work
 if(!r||h.x!==x||x.pending||x.saving)return
 if((x.changed||x.recovery)&&!confirm('恢复所选版本会替换当前未保存的内容，确定继续吗？'))return
 clearTimeout(x.timer)
 const back={arr:slides.map(y=>y.slice()),at:activeSlide,logs:logs.slice()}
 if(h.rev!=null){x.rev=h.rev;x.conflict=false;x.readError=false;x.failed=''}
 x.recovery=null;x.offer=null;x.undo=back
 try{sessionStorage.removeItem(sessionKey57(x))}catch{}
 x.logs=logs=(r.logs||[]).slice();x.slides=slides=r.slides.map(y=>y.slice());activeSlide=0
 x.version++;x.changed=!r.current;x.synced=!!r.current
 $('#importer').close();showPlan()
 if(x.changed)planSave57(x)
}
function phone57(){
 return '<div class="phone57" role="navigation" aria-label="备课快捷操作"><button data-a="prompt57">问 AI</button><button data-a="edit57">课件</button><button data-rail="activity">随堂题</button><button data-a="save" id="mobileSave57">保存</button></div>'
}

function stageHTML(){
 const s=slides[activeSlide]
 return '<div class="slides">'+slides.map((x,i)=>'<button title="'+esc(x[0])+'" data-a="slide-'+i+'" class="'+(activeSlide===i?'on':'')+'">'+(i+1)+' '+esc(x[0])+'</button>').join('')+'</div>'+slideView(activeSlide,true)+
 '<div class="notes"><label for="notes"><b>教师备注</b>　<small>放映时隐藏，随 PPTX 导出</small></label><textarea id="notes" maxlength="1600" rows="2">'+esc(s[2])+'</textarea></div><div class="bottomTools"><div class="miniTools"><button data-a="add">＋ 加页</button><button data-a="earlier" '+(!activeSlide?'disabled':'')+'>前移</button><button data-a="later" '+(activeSlide===slides.length-1?'disabled':'')+'>后移</button><button data-a="del" '+(slides.length===1?'disabled':'')+'>移除</button>'+(work.undo?'<button data-a="undo">撤销</button>':'')+'</div><button class="textlink" data-a="page64">AI 改本页</button></div>'
}
function controls(){
 return '<div><div class="row"><div class="eyebrow">'+units[t()[0]][0]+'　/　'+lesson()+'</div><button class="textlink" data-a="style">我的偏好</button></div><h2>这节课怎么教？</h2><div class="hint">'+marker71(majors[cls])+' · '+pref.minutes+' 分钟</div>'+brief68()+personal81()+'<div class="choices" aria-label="教法">'+modes.map((name,i)=>'<button data-a="mode-'+i+'" class="'+(style===i?'chosen':'')+'">'+name+'</button>').join('')+'</div><p class="hint">'+modeNote[style]+' 各教法独立存稿。</p><button class="scene84" data-a="scene84"><span>岗位任务　·　'+esc(scene84()[0])+'</span><span>预览 →</span></button></div>'
}
function chatHTML(){
 const preset=['这班先教什么？','给基础班加提示','换成专业对话','生成整套课件']
 return '<div class="ask"><div class="row"><h3>DeepSeek 备课助手</h3>'+(logs.length?'<button class="textlink" data-a="clear">清空本轮</button>':'')+'</div><div class="log" aria-live="polite">'+(logs.map(x=>'<div class="you">'+esc(x.q)+'</div><div>'+esc(x.a)+'</div>').join('')||'<div>我会参考本班学情和当前课件。先问怎么教，也可以让我改这一页。</div>')+(work.pending?'<div>'+esc(work.pending)+'</div><div class="thinking">正在准备，请稍候…</div>':'')+'</div>'+
 (work.retry73?'<div class="retry73" role="status">'+esc(work.retry73.message)+'<br>课件与提问已保留。<br><button class="ghost" data-a="retry73">重试这次请求</button></div>':'')+
 (work.offer&&!work.pending?'<button class="main wide" data-a="proposal">查看并选择是否采用 →</button>':'')+
 '<div class="fast">'+preset.map((v,i)=>'<button class="tag" data-a="ask-'+i+'">'+v+'</button>').join('')+'</div>'+
 '<form id="askForm" class="prompt"><textarea id="question" maxlength="700" placeholder="例如，把上一题改成旅客问路，再加英文追问。" aria-label="连续向备课助手提问">'+esc(work.prompt)+'</textarea><div class="row"><select id="goal" aria-label="助手操作">'+[['ask','继续讨论'],['page','修改本页'],['deck','生成整套']].map(([k,v])=>'<option value="'+k+'" '+(k===work.goal?'selected':'')+'>'+v+'</option>').join('')+'</select><button type="submit" class="main" '+(work.pending?'disabled':'')+'>发送 ↑</button></div></form><small>发送时会提交本班匿名统计、提问和课件文字给模型。请勿包含个人信息。保存云稿可续聊最近 10 轮。</small></div>'
}
function showPlan(){apply82(); if(handoff78&&!work.loading){const note=handoff78;handoff78=null;if(note.c===c().c&&topic===(note.topic??6)&&!work.prompt&&!work.pending&&!work.retry73){work.prompt=note.text;work.goal='ask'}}
 const s=$('#stage')
 s.innerHTML='<div class="top"><div><button class="back" data-a="map">← 教学图谱</button><h1>'+esc(t()[1])+'</h1></div><div class="ctl">'+selectClass()+'<button class="ghost" data-a="import">导入 PPTX / 图片</button></div></div>'+
 (work.loading?'<article class="paper">正在读取本班备课草稿…</article>':'<div class="studio"><aside class="paper lesson">'+controls()+railLinks()+chatHTML()+'</aside><section class="paper deck">'+
 '<div class="warn57" id="warn57" hidden></div>'+
'<div class="row"><h3>课堂课件　<small id="saveState" role="status">'+(work.changed?'有未保存的改动':work.synced?'已从云端保存的版本载入':'起始示例 · 可修改')+'</small></h3><div class="flex"><button class="ghost" data-a="history">版本</button><button class="ghost" data-a="play">▷ 放映</button><select id="skin89" aria-label="课件风格"><option value="0">柳江蓝</option><option value="1">青瓷绿</option><option value="2">暖陶橙</option></select><button class="ghost" data-a="ppt">导出 PPTX</button><button class="main" id="saveDeck" data-a="save" '+(work.saving?'disabled':'')+'>保存云稿</button></div></div>'+stageHTML()+
 '<div class="cont"><span>'+esc(cfg[cls])+' · '+esc(lesson())+'</span>'+(ctx.days().includes(t()[2])?'<button class="textlink" data-a="regular">本课教案与课堂互动 →</button>':'<small>此课可独立备课和放映</small>')+'</div></section></div>'+phone57())
 if(work.loading)return
 label57(work)
 const log=$('.log');log.scrollTop=log.scrollHeight
 const nav=$('.slides'),choice=nav.querySelector('.on');nav.scrollLeft=choice.offsetLeft-nav.offsetLeft-18
 $('#askForm').onsubmit=e=>{e.preventDefault();send()}
 $('#question').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();send()}}
}
function proposal(){
 const offer=work.offer;if(!offer)return
 modal('<h2>'+esc(offer.model)+' · '+(offer.goal==='page'?'修改第 '+(offer.at+1)+' 页':'更新整套课件')+'</h2><p>'+esc(offer.answer)+'</p><div class="files">'+offer.pages.map((x,i)=>'<article class="suggest"><b>'+esc(x[0])+'</b><p>'+esc(x[1])+'</p><small>备注　'+esc(x[2])+'</small></article>').join('')+'</div>'+refine83(offer)+'<div class="bottomTools"><button class="ghost" data-a="dismiss">放弃建议</button><button class="main" data-a="accept">采用这次修改</button></div>')
}
async function send(borrowed,ref,revise){
 const item=work
 if(!item||item.pending||item.loading)return
 if(item.offer&&!revise){proposal();return}
 const at=revise?revise.at:activeSlide,q=revise?'在上一版建议基础上修改，保留未要求变更的内容。'+revise.revision:$('#question').value.trim(),goal=revise?revise.goal:$('#goal').value
 if(!q){$('#question').focus();return}
 const state=revise?revise.state:JSON.stringify(slides)
 delete item.retry73;item.pending=q;item.prompt='';item.goal='ask'
 const req={...identity(),at:revise||borrowed?0:at,q,goal,slides:revise?revise.pages:(borrowed||slides),logs:borrowed?[]:logs}
 showPlan()
 try{
  const result=await ctx.ask('coachAsk',req)
  item.logs.push({q,a:result.answer});if(item.logs.length>10)item.logs.shift()
  item.changed=true;item.version++
  if(result.pages)item.offer={...result,goal,at,state,ref}
 }catch(e){if(revise){revise.error='暂未生成新版，上一版已保留。'+e.message;return}item.prompt=q;item.goal=goal;item.error=e.message;item.retry73={ref,q,goal,state,at,message:e.message}}
 finally{
  item.pending='';if(item.changed)planSave57(item)
  if(item===work&&page==='plan'){
   showPlan()
   if(item.error){status(item.error);delete item.error}
   else if(item.offer&&!$('#screen').open&&!$('#importer').open)proposal()
  }
 }
}
function undoPoint(){work.undo={arr:slides.map(x=>[...x]),at:activeSlide}}
function mutate(action){
 if(action==='undo'&&work.undo){slides=work.undo.arr;if(work.undo.logs)logs=work.undo.logs;activeSlide=work.undo.at;delete work.undo}
 else{
  if(action==='add'&&slides.length>=50)return status('每份最多 50 页。')
  undoPoint()
  if(action==='add')slides.splice(++activeSlide,0,['Your turn','Add an English task here.',''])
  if(action==='del'&&slides.length>1){slides.splice(activeSlide,1);activeSlide=Math.min(activeSlide,slides.length-1)}
  if(action==='earlier'||action==='later'){const target=activeSlide+(action==='earlier'?-1:1);slides.splice(target,0,slides.splice(activeSlide,1)[0]);activeSlide=target}
  if(action==='accept'){
   const item=work.offer
   if(item.goal==='page'&&item.state!==JSON.stringify(slides)){
    const original=JSON.parse(item.state)[item.at]
    const positions=slides.map((p,i)=>JSON.stringify(p)===JSON.stringify(original)?i:-1).filter(i=>i>=0)
    if(positions.length!==1){window.alert('原页内容或位置有变动。请放弃这条建议，选中要改的页面重新生成。');return}
    item.at=positions[0]
   }else if(item.state!==JSON.stringify(slides)&&!window.confirm('生成后你又改过课件。仍要用这次建议替换整套内容吗？'))return
   if(item.goal==='page'){slides[item.at]=item.pages[0];activeSlide=item.at}
   else{slides=item.pages;activeSlide=0}
   if(item.ref)adopted70(item.ref,'adapt');log68(1);item&&delete work.offer;$('#importer').close()
  }
 }
 mark();showPlan()
}

let statusTimer
function status(msg){
 const n=$('.status');n.textContent=msg;n.hidden=false;clearTimeout(statusTimer);statusTimer=setTimeout(()=>n.hidden=true,3300)
}
function slideView(index,editable=false){
 const s=slides[index],attr=k=>editable?' contenteditable="plaintext-only" spellcheck="false" data-field="'+k+'"':''
 return '<div class="slide"><span class="kicker">LIUZHOU　/　RAIL ENGLISH　 •　'+units[t()[0]][0]+'</span><span class="numeral">'+String(index+1).padStart(2,'0')+'</span><div class="sTitle"'+attr(0)+' style="font-size:'+(s[0].length>34?4:5.2)+'cqw">'+esc(s[0])+'</div><div class="sText"'+attr(1)+' style="font-size:'+(s[1].length>640?1.42:s[1].length>360?1.8:s[1].length>245?2.2:s[1].length>160?2.55:s[1].length>115?2.96:3.3)+'cqw">'+esc(s[1])+'</div>'+land+'</div>'
}
function modal(s){
 const d=$('#importer')
 d.innerHTML='<div class="row"><b>英启未来　/　备课室</b><button data-a="close" class="ghost">关闭</button></div>'+s
 if(!d.open)d.showModal()
}
let imported=[]
let job64=0,reader64=null
const ocrBase64=new URL('/july-speaking-lab/yingqi/ocr68/',location.href).href
function reset64(){
 job64++
 if(reader64){reader64.terminate().catch(()=>{});reader64=null}
 for(const item of imported)for(const url of item.urls||[])URL.revokeObjectURL(url)
 imported=[]
}
function wait64(p,ms){
 let t
 return Promise.race([p,new Promise((_,reject)=>{t=setTimeout(()=>reject(Error('timeout')),ms)})]).finally(()=>clearTimeout(t))
}
async function engine64(id,box){
 if(reader64)return reader64
 if(!window.Tesseract){
  await wait64(new Promise((resolve,reject)=>{
   const lib=document.createElement('script')
   lib.src=ocrBase64+'tesseract.min.js';lib.onload=resolve;lib.onerror=reject;document.head.append(lib)
  }),22000)
 }
 if(id!==job64)throw Error()
 const make=window.Tesseract.createWorker(['eng','chi_sim'],1,{
    corePath:ocrBase64+'tesseract-core-lstm.wasm.js',workerPath:ocrBase64+'classroom-worker.js?v=74.2',langPath:ocrBase64.slice(0,-1),
    workerBlobURL:false,logger:m=>{if(box.isConnected&&m.status==='loading language traineddata')box.textContent='正在加载中英文识别包，首次使用可能稍慢。';if(box.isConnected&&m.status==='recognizing text')box.textContent='识别中 '+Math.round(m.progress*100)+'%'}
 })
 let stopped=false
 make.then(x=>{if(stopped||id!==job64)x.terminate()}).catch(()=>{})
 try{
  const inst=await wait64(make,80000)
  if(id!==job64)throw Error()
  reader64=inst
  await inst.setParameters({tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'})
  return inst
 }catch(e){stopped=true;throw e}
}
async function localImage64(page,index){
 page.urls??=[]
 if(page.urls[index])return page.urls[index]
 const f=page.pics[index],id=job64
 let blob=f.file
 if(!blob){
   if(f.part._data?.uncompressedSize>12582912)throw Error()
   blob=new Blob([await f.part.async('uint8array')],{type:f.type})
 }
 if(id!==job64||blob.size>12582912)throw Error()
 const url=URL.createObjectURL(blob)
 page.urls[index]=url
 return url
}
function tips64(p){
 const words=p.text.trim().split(/\s+/g).filter(Boolean).length
 if(!p.text.trim())return '图片页可先识别中英文。纯场景图可补写地点、人物和动作，再把提问放入学生页。'
 if(p.table)return '用表格做信息定位。先遮住一列，让学生根据列标题补全，再交换核对。'
 if(words>80||p.text.length>440)return '信息较密，建议分成两页，先给问题，再逐段定位证据。'
 if(/[?？]|_{2,}/.test(p.text))return '先让学生独立作答，再请同伴指出关键词。答案和理由放在教师备注。'
 if(/will be|was |were |built|shown/i.test(p.text))return '让学生圈出动作承受者和时间词，再换成专业场景改写。'
 return '补一个与'+majors[cls].name+'有关的双人提问，再让同伴换角色复述。'
}
function present64(){
 const body=imported.map((p,i)=>'<article class="import64"><label class="opt"><input type="checkbox" value="'+i+'"><b>第 '+p.no+' 页</b><small>'+(p.table?'表格　':'')+(p.pics.length?'图片 '+p.pics.length+' 张　':'')+esc(p.text.slice(0,76)||'图片待识别')+'</small></label><details><summary>校对与逐页建议</summary>'+
 (p.pics.length?'<div class="bar56"><select aria-label="选择本页图片" data-pick64="'+i+'">'+p.pics.map((x,j)=>'<option value="'+j+'">图 '+(j+1)+'　'+esc(x.alt?.slice(0,28)||'')+'</option>').join('')+'</select><button data-read64="'+i+'" class="ghost">识别图中文字</button></div><img hidden alt="所选课件图片" class="image64"><div class="notice64" role="status"></div>':'')+
 '<textarea data-copy64="'+i+'" maxlength="1000" class="edit" aria-label="校对本页文字" placeholder="在此补充或校对中英文，最多 1000 字。">'+esc(p.text)+'</textarea><div class="tip64">'+esc(tips64(p))+'</div></details></article>').join('')
 modal('<h2>选择要加入的课件页</h2><p class="hint">在本机读取文字、表格和图片。展开单页可识别截图并校对。首次识别需加载约 9 MB 组件。图片和原文件不上传。</p><div class="files importList64">'+(body||'<p>未找到文字或支持的图片。请改用 PNG、JPG 截图。</p>')+'</div><p class="hint" id="importMsg">仅导入所选页文字，每页最多 1000 字。加入后可选择任一页，让 AI 提出修改建议。请先移除个人信息。</p><button class="main" id="takePages" data-a="source" disabled>加入选中页</button>')
 dom.querySelectorAll('.import64 details').forEach((el,i)=>{
  const row=imported[i]
  const choice=el.querySelector('select'),pic=el.querySelector('img'),msg=el.querySelector('.notice64')
  const field=el.querySelector('textarea')
  field.oninput=()=>{row.text=field.value;el.querySelector('.tip64').textContent=tips64(row)}
  if(!choice)return
  const present=async()=>{
   const j=+choice.value
   try{const url=await localImage64(row,j);if(el.isConnected&&j===+choice.value){pic.src=url;pic.hidden=false;msg.textContent=''}}catch{msg.textContent='此图过大或格式不支持，请另存截图或手动输入。'}
  }
  el.ontoggle=()=>{if(el.open)present()}
  choice.onchange=present
  const btn=el.querySelector('[data-read64]')
  btn.onclick=async()=>{
    const id=job64,j=+choice.value
    if(dom.querySelector('[data-read64]:disabled')){msg.textContent='请等上一张图识别完成。';return}
    btn.disabled=choice.disabled=true;msg.textContent='正在准备中英文识别资源，图片保留在本机…'
    try{
      const img=new Image();img.src=await localImage64(row,j);await img.decode()
      if(!img.width||img.width*img.height>36000000||id!==job64)throw Error()
      const scale=Math.min(2,2350/Math.max(img.width,img.height))
      const canvas=document.createElement('canvas');canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale)
      const brush=canvas.getContext('2d');brush.fillStyle='#fff';brush.fillRect(0,0,canvas.width,canvas.height);brush.drawImage(img,0,0,canvas.width,canvas.height)
      const agent=await engine64(id,msg)
      const out=await wait64(agent.recognize(canvas),46000)
      if(id!==job64||!el.isConnected)return
      const words=out.data.text.trim().replace(/([\u4e00-\u9fa5])\s+(?=[\u4e00-\u9fa5])/g,'$1')
      if(!words){msg.textContent='没有识别出清晰文字，请填写图片内容。';return}
      const both=field.value.includes(words)?field.value:[field.value.trim(),words].filter(Boolean).join('\n')
      field.value=both.slice(0,1000);field.oninput()
      msg.textContent=(both.length>1000?'已截取前 1000 字。':'已识别。')+'请核对字母、数字和表格列，再勾选本页。'
      field.scrollIntoView({block:'nearest'})
    }catch(err){
     if(id===job64){reader64?.terminate().catch(()=>{});reader64=null;msg.textContent=err.message==='dictionary'||err.message==='timeout'?'识别资源加载较慢，请连接网络后重试。已提取的文字仍可编辑。':'图片暂未识别。可重试、换清晰截图或在下方手动补写。'}
    }finally{btn.disabled=choice.disabled=false}
  }
 })
}
async function readSlides(f){
 if(!f)return
 reset64()
 const id=job64
 if(/\.(?:png|jpe?g|webp)$/i.test(f.name)&&f.size<=12582912){
  imported=[{no:1,text:'',pics:[{file:f}]}];present64();$('.import64 details').open=true;return
 }
 if(!/\.pptx$/i.test(f.name)||f.size>45*1024*1024){status('请选择 45 MB 以内的 PPTX 或 12 MB 以内的 PNG、JPG、WebP。');return}
 try{
  modal('<p>正在本机读取课件文字、表格和图片…</p>')
  const zip=await window.yqPPT52.JSZip.loadAsync(await f.arrayBuffer())
  let total=0
  const xml=async name=>{
    const part=zip.file(name)
    if(!part||part._data?.uncompressedSize>5000000||(total+=part._data?.uncompressedSize||0)>48000000)throw Error()
    const doc=new DOMParser().parseFromString(await part.async('string'),'application/xml')
    if(doc.querySelector('parsererror'))throw Error()
    return doc
  }
  const nodes=(doc,k)=>Array.from(doc.getElementsByTagNameNS('*',k))
  const rels=await xml('ppt/_rels/presentation.xml.rels')
  const paths=new Map(nodes(rels,'Relationship').filter(e=>e.getAttribute('Type')?.endsWith('/slide')).map(e=>[e.getAttribute('Id'),e.getAttribute('Target')]))
  const order=nodes(await xml('ppt/presentation.xml'),'sldId').map(e=>paths.get(e.getAttribute('r:id')))
  const rows=[]
  for(const [k,r] of order.slice(0,100).entries()){
    if(id!==job64)return
    if(!r||!/^([/]?ppt\/)?slides\/slide\d+\.xml$/.test(r))continue
    const leaf=r.split('/').at(-1),doc=await xml('ppt/slides/'+leaf)
    if(['0','false'].includes(doc.documentElement.getAttribute('show')))continue
    const fragments=[]
    for(const block of doc.querySelectorAll('*')){
      if(block.localName==='p'&&!block.closest('tbl,tc')&&!nodes(block,'tbl').length){
       const line=nodes(block,'t').map(x=>x.textContent).join('').trim()
       if(line)fragments.push(line)
      }else if(block.localName==='tbl'){
       fragments.push(nodes(block,'tr').map(tr=>nodes(tr,'tc').map(cell=>nodes(cell,'t').map(x=>x.textContent).join('')).join(' | ')).join('\n'))
      }
    }
    const pics=[],loc='ppt/slides/_rels/'+leaf+'.rels'
    if(zip.file(loc)){
     const media=nodes(await xml(loc),'Relationship').filter(el=>el.getAttribute('TargetMode')!=='External'&&el.getAttribute('Type')?.endsWith('/image'))
     const seen=new Set()
     for(const node of nodes(doc,'blip')){
       const link=media.find(el=>el.getAttribute('Id')===node.getAttribute('r:embed')),target=link?.getAttribute('Target')||''
       if(!/^(?:\.\.\/|\/?ppt\/)media\/[^/]+\.(png|jpe?g|webp)$/i.test(target))continue
       const file='ppt/media/'+target.split('/').at(-1),part=zip.file(file)
       if(!part||seen.has(file))continue
       seen.add(file)
       const box=node.closest('pic'),alt=box&&nodes(box,'cNvPr')[0]?.getAttribute('descr')
       pics.push({part,alt,type:'image/'+file.split('.').at(-1).toLowerCase().replace(/^jpg$/,'jpeg')})
     }
    }
    if(fragments.length||pics.length)rows.push({no:k+1,text:fragments.join(' · ').slice(0,1000),pics,table:!!nodes(doc,'tbl').length})
  }
  if(!$('#importer').open||id!==job64)return
  imported=rows;present64()
 }catch{if(id===job64)modal('<h2>无法读取课件</h2><p>请用未加密的 PPTX，或上传单页截图。</p>')}
}


function play(i){
 activeSlide=Math.max(0,Math.min(slides.length-1,i))
 const d=$('#screen')
 d.innerHTML=slideView(activeSlide)+'<div class="row"><button data-a="prev" '+(activeSlide===0?'disabled':'')+'>← 上一页</button><span class="slideControls">'+(activeSlide+1)+' / '+slides.length+'　<button data-a="stop">退出放映</button></span><button data-a="next" '+(activeSlide===slides.length-1?'disabled':'')+'>下一页 →</button></div>'
 if(!d.open)d.showModal()
}

function render(){
 if(page==='map'){showMap();return}
 ensure()
}
function go(target){
 page=target
 if((target==='map'||target==='plan')&&ctx.to(target))return
 render()
 window.scrollTo(0,0)
}
function applyNewSource(k){
 if(work.loading){$('#importMsg').textContent='正在读取当前草稿，稍后请再点一次「加入选中页」。';return}
 const picks=k<0?Array.from(dom.querySelectorAll('.files input:checked')).map(n=>imported[+n.value]):[imported[k]]
 if(!picks.length)return
 if(picks.some(p=>!p.text.trim())){$('#importMsg').textContent='请先展开图片页，识别文字或手动补写。';return}
 if(slides.length+picks.length>50){$('#importMsg').textContent='请减少勾选数量，每份最多 50 页。';return}
 undoPoint()
 const additions=picks.map(p=>{
  const split=p.text.split(' · '),title=split.length>1&&split[0].length<55?split.shift():'Slide '+p.no
  return [title,split.join('\n').slice(0,1000),'原课件第 '+p.no+' 页。请核对文字和分行。']
 })
 slides.unshift(...additions);activeSlide=0;mark()
 $('#importer').close();reset64();showPlan()
}
$('#screen').onclose=()=>{$('#screen').replaceChildren();if(page==='plan')showPlan()}
$('#file').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return
 try{
  if(page==='map'){setChoice();go('plan')}
  await library()
  if(page==='plan')await readSlides(f)
 }catch(e){status(e.message)}
}
listener('input',e=>{
 const n=e.target
 if(n.id==='question')work.prompt=n.value
 if(n.dataset.field!=null||n.id==='notes'){
  if(n.id==='notes')slides[activeSlide][2]=n.value
  else {
   slides[activeSlide][+n.dataset.field]=n.innerText
   if(n.dataset.field==='0'){
    const b=$('.slides .on');b.title=n.innerText;b.textContent=(activeSlide+1)+' '+n.innerText
   }
  }
  mark()
 }
})
listener('change',e=>{
 const n=e.target
 if(n.id==='classPick'){cls=+n.value;if(page==='map'&&Number.isInteger(focus95)){ctx.set(c().c,l);window.yqLesson91=l;window.yqPoint95=focus95;window.yqKeepTree97=true}else setChoice();render()}
 if(n.id==='goal')work.goal=n.value
 if(n.matches('.files input')){
  const count=dom.querySelectorAll('.files input:checked').length
  $('#takePages').disabled=!count;$('#takePages').textContent='加入选中页（'+count+'）'
 }
})
listener('keydown',e=>{
 if($('#screen').open){
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();play(activeSlide+(e.key==='ArrowRight'?1:-1))}
 }else if(e.target.matches('g[role="button"]')&&[' ','Enter'].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
})
listener('click',async e=>{
 const b=e.target.closest('[data-a]');if(!b)return
 const [a,v]=b.dataset.a.split('-'),k=+v
 if(a==='unit'){
  mobileGroup=mobileGroup===k?-1:k
  if(fold.has(k))fold.delete(k);else fold.add(k)
  showMap()
 }
 if(a==='leaf'){topic=k;mobileGroup=t()[0];fold.delete(mobileGroup);setChoice();showMap();if(innerWidth<=980)$('.detail').scrollIntoView({behavior:'smooth',block:'nearest'})}
 if(a==='map'||a==='plan'||a==='prepare'){setChoice();go(a==='map'?'map':'plan')}
 if(a==='mode'&&k!==style){style=k;log68(3);render()}
 if(a==='slide'){activeSlide=k;showPlan()}
 if(a==='ask'){
   $('#question').value=['根据首稿或现有课堂任务，这个班先教什么？请给出依据和一项三分钟活动。','把这一页改给基础薄弱的学生，加简短提示和例句，答案放在备注。','把本页改成符合本班专业的双人情境对话，保留知识点和原有关键事实。','按我的教法和专业生成一套可直接放映的课件，融入我选的课件文字。'][k]
   $('#goal').value=['ask','page','page','deck'][k];send()
 }
 if(a==='import')$('#file').click()
 if(a==='retry73')await tryAgain73()
 if(a==='page64'){if(work.offer){proposal();return}if(work.pending||work.loading)return status('正在处理，请稍候。');const el=$('#question');if(el.value.trim()&&!confirm('用改页提示替换输入框中的文字？'))return;el.value='只根据当前页内容与本班学情，先指出一处问题，再改写成可投屏的英文教学页。保留表格信息，答案和分层教法放在备注。';$('#goal').value='page';send()}
 if(a==='close')$('#importer').close()
 if(a==='source')applyNewSource(-1)
 if(a==='style')stylePanel()
 if(a==='styleSave')saveStyle(b)
 if(a==='focus82')start82()
 if(a==='scene84')see84()
 if(a==='append84'||a==='rewrite84'){
  try{
   requireClear()
   const r=professional84()
   if(a==='append84')append56(r.rows)
   else{
    if(work.retry73)return status('请先处理上次未完成的提问。')
    if(work.prompt?.trim()&&!confirm('用专业场景替换当前未发出的提问？'))return
    work.prompt=('请把当前页改成'+r.name+'的双人模拟任务，角色为'+r.roles+'。围绕「'+t()[1]+'」，参考以下对话和任务，保留关键事实，用简短英文呈现，中文讲解和参考答案放教师备注。'+r.rows[0][1]+' '+r.task).slice(0,700)
    work.goal='page';dlg().close();showPlan();$('#question').focus()
   }
  }catch(e){let n=$('#msg84');if(!n){n=document.createElement('p');n.id='msg84';dlg().append(n)}n.textContent=e.message}
 }
 if(a==='tune83'&&work.offer){$('#refine83').value=work.offer.revision=adjust83[k];$('#refine83').focus()}
 if(a==='again83'&&work.offer&&!work.pending){
   const r=work.offer;r.revision=$('#refine83').value.trim()
   if(!r.revision){$('#error83').textContent='请先写下要改的内容，或选一项快捷调整。';$('#refine83').focus();return}
   dlg().close();await send(null,r.ref,r)
 }

 if(a==='proposal'&&!work.pending)proposal()
 if(a==='dismiss'){delete work.offer;$('#importer').close();showPlan()}
 if(a==='clear'&&!work.pending&&window.confirm('清空当前草稿的聊天记录？课件内容会保留。')){delete work.retry73;work.logs=logs=[];delete work.offer;mark();showPlan()}
 if(['accept','add','undo','del','earlier','later'].includes(a))mutate(a)
 if(a==='save')saveNow()
 if(a==='prompt57'){$('#question').focus({preventScroll:true});$('#askForm').scrollIntoView({block:'center'})}
 if(a==='edit57')$('.deck').scrollIntoView({block:'start'})
 if(a==='history')history57()
 if(a==='inspect')inspect57(k)
 if(a==='restore')restore57(k)
 if(a==='dropTemp'&&confirm('舍弃这份未同步的临时稿？')){
   try{sessionStorage.removeItem(sessionKey57(work))}catch{}
   work.recovery=null;if(work.changed)planSave57(work);else label57(work)
 }
 if(a==='reload'&&(!work.changed||window.confirm('放弃当前未保存的内容，重新读取云端吗？'))){clearTimeout(work.timer);try{sessionStorage.removeItem(sessionKey57(work))}catch{};delete drafts[activeKey];ensure()}
 if(a==='play')play(0)
 if(a==='prev'||a==='next')play(activeSlide+(a==='next'?1:-1))
 if(a==='stop')$('#screen').close()
 if(a==='ppt'){
   try{b.disabled=true;await library();if(window.deck89)await window.deck89(slides.map(([title,body,notes])=>({title,body,notes})),Number(b.parentNode.querySelector('#skin89')?.value||0),t()[1]);else await savePpt();status('已生成可编辑课件，含教师备注。')}catch{status('课件导出失败，请确认网络后重试。')}finally{b.disabled=false}
 }
 if(a==='sync'){
  b.disabled=true;b.textContent='同步中…'
  try{await ctx.summary();fill();if(page==='map')showMap();status('已同步学情。')}catch{status('同步未完成，保留原有记录。');b.disabled=false;b.textContent='同步学情'}
 }
 if(a==='compare'||a==='result')ctx.jump(a)
 if(a==='old')ctx.launch(14)
 if(a==='regular'){setChoice();ctx.launch(2)}
})
$('#importer').onclose=()=>reset64()
window.addEventListener('beforeunload',e=>{
 if(Object.values(drafts).some(x=>x.changed||x.pending)){e.preventDefault();e.returnValue=true}
})

 const decoration=document.createElement('style')
 decoration.textContent=".railBtns,.bar56,.check56,.entry56,.steps56,.jump56{display:flex;align-items:center;gap:9px;flex-wrap:wrap}\n.railBtns{display:grid;grid-template-columns:1.3fr 1fr 1fr;margin-bottom:4px;gap:5px}\n.path56,.pill56{border:1px solid #d6e6dd;background:#f1f7f1;color:#135e53;font-weight:650;line-height:1.5;font-size:13px;padding:9px 6px;border-radius:10px}\n.path56:hover,.pill56:hover{background:#e0f1e9;border-color:#48957a}.path56:last-child{background:#103e41;color:#fff;border-color:#103e41}\n.detail .path56{border:0;background:none;color:#0c6258;padding:0;font-size:13px;text-decoration:underline;text-underline-offset:3px;margin:0 0 7px}\n.rail56{width:min(625px,78vw);line-height:1.65;font-size:15px}.rail56 h2{font-size:23px;line-height:1.4;margin:15px 0 10px}.rail56 h3{font-size:17px;margin:18px 0 6px}.rail56 p{margin:6px 0}.rail56 .hint{color:#50655f;font-size:13px}\n.rail56 .route56{position:relative;overflow:hidden;background:linear-gradient(112deg,#0d363e,#145957);color:white;padding:22px 23px 46px;border-radius:16px;margin:12px 0 18px;isolation:isolate}\n.route56 .land{position:absolute;bottom:-15%;left:0;width:100%;z-index:-1;opacity:.75}\n.route56 .eyebrow{color:#ffc380;font-size:12px}.route56 h2{margin:5px 0;color:#fffaf0;letter-spacing:.01em}.route56 p{font-size:14px;color:#e3f5ec;margin:0}\n.rail56 .bar56{margin:15px 0 8px}.rail56 .bar56 b{margin-right:auto}.rail56 button{font-size:14px}.rail56 .main{margin:0!important;padding:10px 15px}.rail56 .ghost{padding:9px 12px}.rail56 .entry56{justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--edge)}.entry56 .bar56{margin:0}.entry56 small,.pair56 small{color:#536762;display:block;margin-top:5px}\n.rail56 .preview56{max-height:41vh;overflow:auto;margin:16px 0;overscroll-behavior:contain}.preview56 article,.explain56,.qa56{padding:14px;background:#f3f7f4;border-radius:12px;margin-bottom:9px;white-space:pre-wrap;overflow-wrap:anywhere}.preview56 article p{font:16px/1.6 Arial,sans-serif}\n.label56 input{display:block;width:100%;border-radius:9px;border:1px solid #b1cac5;padding:10px;font:inherit}.check56{flex-wrap:nowrap;font-size:14px}.check56 input{width:20px;height:20px;accent-color:#135e53}\n.pair56{padding:14px 16px;border-radius:14px;background:#f1f6f2}.pair56>div{display:grid;grid-template-columns:45px 1fr 72px;gap:8px;align-items:center;margin-bottom:9px}.pair56 b{color:#0b584f}.pair56 i{border-radius:10px;background:#d8e6df;height:10px}.pair56 em{height:100%;background:#80a69f;border-radius:10px;display:block}.pair56>div+div em{background:#057768}\n.months56{display:grid;grid-template-columns:repeat(auto-fit,minmax(73px,1fr));gap:6px;align-items:end}.months56>div{display:flex;gap:3px;align-items:center;flex-direction:column;color:#315b53;font-size:13px}.months56 i{width:42%;background:linear-gradient(#318975,#12665e);border-radius:5px 5px 0 0}\n.rail56 .jump56{display:grid;grid-template-columns:1fr 1fr;gap:5px}.rail56 .pill56{text-align:left;padding:9px 12px;font-size:13px}.steps56{gap:0;background:#f0f3eb;border-radius:12px;overflow:hidden}.steps56 span{flex:1;padding:9px 0;text-align:center;color:#23534c;font-size:14px;font-weight:bold}.steps56 .here{color:#103e41;background:#ffd39a}\n.ans56{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}.ans56 button{font:17px/1.5 Arial,sans-serif;color:#16433e;text-align:left;padding:15px;border:1px solid #c9ded6;border-radius:12px;background:#f2f8f6}.ans56 .chosen{background:#d9eee8;box-shadow:inset 0 0 0 2px #006456}.qa56 summary{font-weight:650;cursor:pointer}.qa56 b,.explain56 strong{color:#006456}.explain56{margin:12px 0}\n#railMsg{font-size:14px;color:#85420e;overflow-wrap:anywhere}.rail56 button:disabled{cursor:wait;opacity:.55}\n@media(max-width:620px){.rail56{width:100%;font-size:14px}.rail56 .route56{padding:16px 14px 31px}.rail56 .route56 h2{font-size:19px}.rail56 .jump56,.ans56{grid-template-columns:1fr}.ans56 button{font-size:15px;padding:11px}.path56{font-size:12px;padding:9px 4px}.steps56 span{font-size:12px}.bar56 .main,.bar56 .ghost{font-size:13px}.route56 .land{bottom:-3%}.rail56 .bar56{gap:6px}#importer:has(.rail56){width:94vw;padding:17px}}\n"
 decoration.textContent+=".phone57{display:none}\n#saveState{font-weight:500;font-size:13px}.warn57{color:#7c4919;background:#fff1d8;border-radius:12px;margin:8px 0;padding:10px}.warn57 button{color:#005a52;text-decoration:underline;padding:2px 6px}\n.history57{max-height:48vh;overflow:auto}.history57>div{padding:10px;border-bottom:1px solid var(--edge)}\n.history57 small,.linked59 small,.pages59 small{display:block;color:var(--dim)}\n.pages59{max-height:44vh;overflow:auto}.pages59 label{display:flex;gap:9px;align-items:center;padding:10px 4px;border-bottom:1px solid var(--edge);cursor:pointer;overflow-wrap:anywhere}\n.pages59 input{width:18px;height:18px;accent-color:var(--green);flex-shrink:0}\n.linked59{display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding:14px 16px;background:#e5f2ed;color:#144f45;border-radius:13px;margin:15px 0}.linked59>div{flex:1;min-width:142px}\n@media(max-width:900px){\n .phone57{position:fixed;top:auto;height:56px;display:grid;grid-template-columns:repeat(4,1fr);left:50%;transform:translateX(-50%);width:min(94vw,440px);bottom:max(10px,env(safe-area-inset-bottom));background:#0d343a;padding:5px;border:1px solid #44706a;box-shadow:0 8px 22px #03211f30;border-radius:18px;z-index:26}\n .phone57 button{color:#fff;min-height:44px;font-size:14px;padding:0;border-radius:13px}.phone57 #mobileSave57{background:#fadcaa;color:#15383b}\n #stage:has(.phone57){padding-bottom:110px}.deck,.lesson,#question,.slide,#notes,[contenteditable]{scroll-margin-block:90px}\n .status{bottom:90px!important}.deck>.row{flex-wrap:wrap}.deck .flex{flex-wrap:wrap}\n}\n";decoration.textContent+=".brief68,.pre68,.memory68,.follow68,.tip64{border:1px solid #cfdfd9;background:#f2f8f5;color:#20483e;padding:14px 17px;border-radius:15px;margin:12px 0;line-height:1.65}\n.brief68{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;justify-content:space-between;text-align:left;width:100%;transition:background .2s;padding:9px 12px;font-size:13px}\n.brief68:hover,.chain68 button:not(:disabled):hover{background:#e2f3ec;border-color:#559885}\n.pre68 h3,.pre68 p,.memory68 p,.follow68 p{margin:5px 0 10px}\n.follow68{background:white;margin-bottom:8px}\n.memory68 .bar56,.pre68 .bar56,.import64 .bar56{margin:10px 0 3px}\n.line68{display:grid;grid-template-columns:minmax(85px,auto) minmax(40px,1fr) minmax(50px,auto);align-items:center;gap:12px;font-size:14px;margin:12px 0}\n.line68 i,.line68 em{height:10px;display:block;border-radius:10px;background:#deebe5}.line68 em{background:#1a7769}.line68+.line68 em{background:#418a9f}\n.record68{justify-content:space-between;gap:6px;padding:8px 0;border-bottom:1px solid #d9e6df}\n.chain68{display:flex;align-items:stretch;gap:19px;margin:16px 0}\n.chain68 button{flex:1;position:relative;text-align:left;display:grid;gap:5px;background:white;color:#1a463b;padding:14px;border:1px solid #cbded5;border-radius:14px;line-height:1.45;min-width:0;overflow-wrap:anywhere;white-space:normal}\n.chain68 button:disabled{opacity:1;color:#fff;background:#205747;cursor:default}.chain68 button:disabled small{color:#d6eee7}\n.chain68 button+button:before{content:'›';position:absolute;left:-14px;top:calc(50% - 16px);font-size:22px;color:#64877f}\n.importList64.files{display:block;max-height:55vh;overflow:auto;padding:3px}\n.import64{border:1px solid #c9dcd3;border-radius:15px;margin-bottom:12px;padding:12px;overflow-wrap:anywhere}\n.import64 .opt{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:4px;border:none}\n.import64 .opt input{width:19px;height:19px;accent-color:#155647}\n.import64 summary{color:#17594e;cursor:pointer;padding:7px 4px;line-height:1.6}\n.import64 select{max-width:100%}.image64{width:100%;max-height:260px;object-fit:contain;background:#f3f5f5}\n.import64 .edit,#next68{width:100%;min-height:107px;padding:10px;border-radius:10px;line-height:1.5;font:inherit;resize:vertical;box-sizing:border-box}\n.tip64,.notice64{font-size:14px}.notice64{color:#80501c;margin:8px 0}\n@media(max-width:600px){.chain68{flex-direction:column;gap:13px}.chain68 button{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:5px;width:100%;padding:9px}.chain68 button+button:before{content:'⌄';left:49%;top:-25px}.pre68,.memory68{padding:11px}.import64{padding:7px}}\n";decoration.textContent+=".grid70{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:13px 0}\n.grid70 article{background:#f2f7f4;border:1px solid #d4e4de;border-radius:16px;padding:17px;display:flex;flex-direction:column;align-items:flex-start;overflow-wrap:anywhere}\n.grid70 article:nth-child(even){background:#fcf7ed;border-color:#e8e0d3}\n.grid70 article h3{margin:5px 0 14px}.grid70 article>b{color:#135d54;font-size:14px}.grid70 article p{line-height:1.6;margin:4px 0 14px}\n.grid70 article>div{margin-top:auto;width:100%;padding-top:15px}.grid70 article details{width:100%}.grid70 article summary,.sample70 summary{cursor:pointer;color:#225b5b}.sample70{margin:15px 0}\n.share70{display:grid;gap:8px;margin:10px 0}.share70 label{font-weight:600}.share70 input,.share70 textarea{display:block;width:100%;padding:10px;border-radius:9px;font:inherit;font-weight:400;border:1px solid #becfc9;margin:5px 0}\n.retry73{padding:12px;background:#fff3de;border-radius:12px;color:#753e12;font-size:14px;overflow-wrap:anywhere}.retry73 button{margin-top:7px}\n@media(max-width:650px){.grid70{grid-template-columns:1fr}.grid70 article{padding:13px}}\n\n.marker71{display:inline-flex;align-items:center;gap:7px;color:#14584f;line-height:1.45}.marker71 svg{width:24px;height:24px;flex-shrink:0}.railBtns button{padding-inline:6px;font-size:14px}.route56{isolation:isolate}.route56 .land{pointer-events:none}";dom.append(decoration)
 // Faculty room, lesson pathway, class history and station activities.
let shelf=[],template=null,station=null,proofMode=0,roundPick=-1,visit=0
const tool=(cmd,label,look='ghost')=>'<button type="button" class="'+look+'" data-rail="'+cmd+'">'+label+'</button>'
const dlg=()=>$('#importer')
function panel(html){
 modal('<section class="rail56">'+html+'<div id="railMsg" role="status"></div></section>')
 dlg().scrollTop=0
}
const railHead=(k,h,info='')=>'<div class="route56"><div class="eyebrow">'+k+'</div><h2>'+esc(h)+'</h2>'+(info?'<p>'+esc(info)+'</p>':'')+land+'</div>'
const unitCode=()=>units[t()[0]][0]+'　·　'+lesson()
const asNote=x=>'<p class="hint">'+esc(x)+'</p>'
function decision(){
 const x=stat(),loss=x&&x.lost!=null
 const band=!x?0:loss?x.v>=50?1:x.v>=25?2:3:x.v<70?1:x.v<85?2:3
 const title=['先摸底','搭支架','抓易错点','做迁移'][band]
 const why=!x?'缺少可用的作答样本，先独立做题。':loss?
  '本项首稿未满分占 '+x.v+'%。达到 50% 先示范，25% 至不足 50% 做对比，其余尝试迁移。':
  '末次均分 '+x.v+' 分。低于 70 分先示范，70 至不足 85 分做对比，85 分起尝试迁移。'
 const clue=['Name your major. Then greet your partner.','Circle the time word before choosing the tense.','Find the place after “meet at”.','Does a delay mean the event is canceled?','Look for an action that supports the idea.','Start with “Would you like to…?”','Who receives the action? Use will + be + V-ed.','Find the finishing time. Is it a.m. or p.m.?','Check what, when, where and how to sign up.','What did they learn? How did they use it?','Listen for where, when or how.','Read the words before and after the gap.','Find the last day to book.','Check the day, time and meeting point.'][topic]
 const minutes=Math.min(pref.minutes,[4,9,6,5][band])
 const how=['独立初测 → 同伴说理由 → 换题检查','教师示范 → 带提示练习 → 撤去提示再做','同伴对比 → 说出依据 → 独立改写','独立作答 → 交换角色 → 设计新任务'][band]
 const extra=['Try it on your own. Then explain your choice.','Hint: '+clue,'Compare your answers. Which clue helped you?','Give your answer. Then write one more example for a visitor.'][band]
 return {title,band,why,clue,how,minutes,extra}
}
function adaptStarter(items){
 const a=decision()
 items[0][2]+='\n建议用 '+a.minutes+' 分钟。'+a.how+'。'
 items[1][1]+='\n'+a.extra
 if(a.band===1){
   items[0][1]+='\n'+a.clue
   items[3][2]+=' 去掉支架，先独立完成，再请同伴核对。'
 }else if(a.band===2){
   items[2][1]+='\nTell a partner why.'
   items[2][2]+=' 让两组分别说出选择的依据。'
 }else if(a.band===3){
   items[3][1]+='\nChange one detail. Ask your partner a new question.'
   items[3][2]+=' 增加场景变化，核对学生能否迁移。'
 }else items[1][2]+=' 先不展示答案，根据初测再决定讲解时间。'
 return items
}
function railLinks(){
 const a=decision()
 return '<div class="railBtns">'+tool('adapt','本班方案 · '+a.minutes+' 分','path56')+tool('library','同课异构 · 共享库','path56')+tool('activity','柳铁课堂 →','path56')+'</div>'
}
const preview56=(pages,notes=false)=>'<div class="preview56">'+pages.map((p,i)=>'<article><b>'+(i+1)+'　'+esc(p[0])+'</b><p>'+esc(p[1])+'</p>'+(notes&&p[2]?'<small>教师备注　'+esc(p[2])+'</small>':'')+'</article>').join('')+'</div>'
function showAdjust(){
 const a=decision()
 panel(railHead('LESSON PLAN　/　'+unitCode(),a.title+' · '+a.minutes+' 分钟',c().c+'　'+modes[style]+'　'+majors[cls].scenario)+
 pre68()+relation68()+
 '<div class="bar56">'+tool('rebuild','预览本班方案')+tool('adaptAI','让 DeepSeek 调整现有课件','main')+'</div>'+asNote('已保存和导入的内容会保留到你确认替换。AI 改编会提交课件文字、备注与匿名学情。'))
}
function offer56(pages,msg,model){
 work.offer={pages,answer:msg,goal:'deck',state:JSON.stringify(slides),at:activeSlide,model}
 showPlan();proposal()
}
function types70(index){
 const setting=majors[cls].scenario
 const focus=t()[1]
 return [
  '教师示范一次「'+focus+'」，学生圈出关键表达，再独立完成一道变式题。',
  '围绕「'+setting+'」，小组写两句英文说明，另一组用「'+focus+'」检查。',
  '一人当访客，一人负责「'+setting+'」接待，围绕「'+focus+'」问答后交换角色。',
  '两人一队，限时找到错误、说出依据、替换为「'+setting+'」的新例子。',
  '对照两种表达，请学生提出一个反例，解释何时适合使用「'+focus+'」。'
 ][index]
}
function stats70(x){
 if(!x.usage)return '旧版未记录采纳'
 const u=x.usage
 return u.teachers+' 位教师采纳　·　追加 '+u.copies+'　改编 '+u.adapted
}
function compare70(){
 const heads=new Set(shelf.map(x=>x.by))
 const card=(x,i)=>'<article class="option70"><small>'+esc(x.by)+'　 /　'+esc(modes[x.mode])+'</small><h3>'+esc(x.title)+'</h3><b>教学设计</b><p>'+esc(x.design||'分享时未填写')+'</p><b>课堂活动</b><p>'+esc(x.activity||'分享时未填写')+'</p><details><summary>学生页摘录</summary><p>'+esc(x.sample||'请打开预览')+'</p></details><div><small>'+esc(stats70(x))+'</small><div class="bar56">'+tool('read_'+i,'预览 →','main')+(x.own?tool('hide_'+i,'撤回','textlink'):'')+'</div></div></article>'
 const order=shelf.map((x,i)=>({x,i})).sort((a,b)=>Number(!a.x.own)-Number(!b.x.own))
 if(order.length>1){
  const other=order.findIndex(y=>y.x.by!==order[0].x.by)
  if(other>1)order.splice(1,0,order.splice(other,1)[0])
 }
 return '<section class="compare70"><h3>同课异构 · '+heads.size+' 位分享教师</h3>'+
 (order.length?'<div class="grid70">'+order.map(({x,i})=>card(x,i)).join('')+'</div>':'<p>这个知识点还没有共享课件。先在备课室完成设计，核对后再分享。</p>')+
 (heads.size<2?'<details class="sample70" open><summary>试试两种教法 · 系统示例，不计为教师分享</summary><div class="grid70">'+[style,(style+1)%modes.length].map(i=>'<article><b>'+modes[i]+'</b><p>'+esc(modeNote[i])+'</p><p>'+esc(types70(i))+'</p></article>').join('')+'</div></details>':'')+
 asNote('当前版本按其他教师账号去重。预览不计，同一人可同时追加与改编。采纳指加入草稿或确认改编，不代表已上课。旧版从首次新采纳起记录。')+'</section>'
}
function share70(prev){
 return '<div class="share70"><label>教学设计<input id="design70" maxlength="120" value="'+esc(prev?.design||modeNote[style])+'"></label><label>课堂活动<textarea rows="3" maxlength="160" id="activity70">'+esc(prev?.activity||types70(style))+'</textarea></label><small>以上是可修改的建议。请按实际教案核对，移除个人、班级和学生信息。更新版本后会重新统计采纳。</small></div>'
}
async function adopted70(ref,how){
 if(!ref||ref.own)return
 const ident=identity()
 try{
  const data=await ctx.ask('teamAdopt',{...ident,id:ref.id,version:ref.version,how,confirm:true})
  const row=shelf.find(x=>x.id===ref.id&&x.version===ref.version)
  if(row)row.usage=data.usage
 }catch{status('课件已加入本地草稿，采纳统计暂未确认。请留意云稿保存状态。')}
}
async function tryAgain73(){
 const prev=work.retry73
 if(!prev||work.loading||work.pending||work.offer)return
 if(prev.state!==JSON.stringify(slides)||prev.at!==activeSlide||$('#question').value.trim()!==prev.q||$('#goal').value!==prev.goal){
  status('页面或问题有变化。请核对后按当前内容发送。');return
 }
 if(prev.ref){
  const w=work
  try{
   const fresh=await ctx.ask('teamShow',{...identity(),id:prev.ref.id,version:prev.ref.version})
   if(w===work&&page==='plan'&&prev.state===JSON.stringify(slides)&&$('#question').value.trim()===prev.q&&$('#goal').value===prev.goal&&activeSlide===prev.at)await send(fresh.slides,fresh)
  }catch(e){status(e.message)}
 }else await send()
}


async function shelfView(){
 const id=++visit,fixed=draftKey()
 panel('<h2>教师共享库</h2><p>正在读取本知识点的共享课件…</p>')
 const x=await ctx.ask('teamList',identity())
 if(!dlg().open||id!==visit||fixed!==draftKey())return
 shelf=x.list
 const mine=shelf.find(x=>x.own&&x.mode===style)
 panel(railHead('TEACHING COMMONS　/　'+unitCode(),t()[1]+' · 教师共享库','只分享你确认的学生页。借用后独立编辑，原作者的课件保持不变。')+
 '<div class="bar56"><b>'+shelf.length+' 份共享课件</b>'+tool('share',mine?'更新我的共享版':'分享当前课件','main')+'</div>'+
 compare70()+
 asNote('每位教师在同一知识点下，每种教法保留一份当前共享版。撤回后不再提供借用，已借出的副本由对方保留。'))
}
function publishView(){
 const prev=shelf.find(x=>x.own&&x.mode===style)
 panel('<h2>核对将要共享的学生页</h2><p>仅供本平台英语教师查阅和改编。共享页署名 '+esc(dataset.staff.name)+'，不含教师备注、个人偏好、聊天或系统学情。</p><label class="label56">课件名称<input id="shareTitle" maxlength="52" value="'+esc(prev?.title||t()[1]+' · '+majors[cls].scenario)+'"></label>'+
 share70(prev)+preview56(slides)+'<label class="check56"><input type="checkbox" id="confirm56"> 我已核对正文不含个人信息，有权分享，并同意英语教师借用改编。</label>'+
 '<div class="bar56">'+tool('library','返回')+tool('publish',prev?'确认更新共享版':'确认分享','main')+'</div>')
}
async function takeTemplate(i){
 const id=++visit,x=shelf[i]
 const copy=await ctx.ask('teamShow',{...identity(),id:x.id,version:x.version})
 if(id!==visit||!dlg().open)return
 template=copy
 panel('<h2>'+esc(copy.title)+'</h2><p>'+esc(copy.by)+'　·　'+modes[copy.mode]+'　·　'+copy.pages+' 页</p>'+preview56(copy.slides)+
 asNote('借到 '+c().c+' · '+modes[style]+'。可追加到最后一页，或把共享页交给 DeepSeek 改为本班课件。AI 建议确认后才替换当前内容。')+
 '<div class="bar56">'+tool('library','返回')+tool('copy','追加副本')+tool('rewrite','按本班改编','main')+'</div>')
}
function liveTemplate(){return ctx.ask('teamShow',{...identity(),id:template.id,version:template.version})}
function progressView(k){
 const r=dataset.classes[c().c]?.track56
 const code=topics[k][3]
 if(code>=8)return r?.criteria?.[code-8]
 if(code<0)return lateBin68(dataset.bins,c().c,-code)?.pair56
 return dataset.bins.filter(b=>b.c===c().c&&b.l===topics[k][2]&&b.title===firstKeys[code]).sort((a,b)=>b.n-a.n)[0]?.pair56
}
function paired(v,mark){
 if(!v)return asNote('暂无至少 5 组可比的重复作答。单次成绩不能说明进步。')
 const delta=+(v.after-v.before).toFixed(1),unit=mark?'%':' 分'
 return '<div class="pair56">'+[['首次',v.before],['末次',v.after]].map(([label,val])=>'<div><span>'+label+'</span><i><em style="width:'+val+'%"></em></i><b>'+val+unit+'</b></div>').join('')+
 '<p><b>'+v.n+' 组　'+(delta>0?'+':'')+delta+(mark?' 个百分点':' 分')+'</b>　上升 '+v.up+'　持平 '+v.tied+'　下降 '+v.down+'</p><small>'+esc(v.start)+' 至 '+esc(v.end)+'</small></div>'
}
async function progressPanel(){
 const idx=++visit,info=dataset.classes[c().c]?.track56,months=info?.months||[],max=Math.max(1,...months.map(z=>z.n))
 const mark=t()[3]>=8
 panel(railHead('CLASS PROGRESS　/　'+unitCode(),t()[1]+' · 学习变化',c().c+'　'+dataset.sync)+
 relation68()+'<h3>'+esc(mark?'同一批海报的「'+['将来时被动','时间','内容完整'][t()[3]-8]+'」满分组占比':'同一批作答的关联任务均分')+'</h3>'+paired(progressView(topic),mark)+
 asNote('按同班同名分组，含身份待核记录。只比较同任务、不同时间的首末两次，排除跨身份和已标记的同文分差组。'+(mark?'仅取同题库、同评分方式。正文分项要求有改稿。':'均分变化不代表知识点掌握率。'))+
 '<h3>柳铁课堂 · 实课复测</h3><div id="live56">读取本人的本班记录…</div>'+
 closeList68()+'<h3>学期参与记录</h3>'+(months.length?'<div class="months56">'+months.map(z=>'<div><b>'+z.n+'</b><i style="height:'+Math.max(2,55*z.n/max)+'px"></i><span>'+esc(z.month)+'</span><small>'+z.lessons+' 课</small></div>').join('')+'</div>'+asNote('数字为各月提交次数，含重复练习，不含问卷与未归课记录。'):asNote('还没有可展示的学期数据，可返回图谱同步学情。'))+
 weak68()+'<h3>本班其他知识点</h3><div class="jump56">'+topics.map((p,k)=>{
  const v=progressView(k),u=p[3]>=8?'%':''
  return k===topic?'':tool('focus_'+k,esc(p[1])+'　'+(v?v.before+u+' → '+v.after+u:'待积累'),'pill56')
 }).join('')+'</div><div class="bar56">'+tool('plan','从这里备课 →','main')+'</div>')
 try{
  const {list}=await ctx.ask('railRecord',identity())
  if(idx!==visit||!$('#live56'))return
  $('#live56').innerHTML=(list.length?list.map(x=>'<p>'+esc(x.date)+'　'+(x.n?x.n+' 组，答对 '+x.before+' → '+x.after+' 组，错转对 '+x.up+'，对转错 '+x.down:'配对不足 5 组')+'</p>').join(''):asNote('暂无已结束的实课。'))+asNote('最近至多 5 轮。按同一浏览器的初测与复测配对，不计入个人成绩。')
 }catch{if(idx===visit&&$('#live56'))$('#live56').textContent='实课数据暂未读到，请重新打开。'}
}

 const phase56=['初测','搭档讲评','换题复测','任务完成']
let picked56=[]
function source59(){
 requireClear()
 const rows=slides.map((s,i)=>'<label><input type="checkbox" data-source59="'+i+'" '+(i===activeSlide?'checked':'')+'> <span>第 '+(i+1)+' 页　'+esc(s[0])+'<small>'+esc(s[1].slice(0,90))+'</small></span></label>').join('')
 panel('<h2>按课件出两道随堂题</h2><p>'+esc(t()[1])+' · '+esc(majors[cls].name)+' · '+esc(modes[style])+'</p>'+asNote('可选 1–5 页。仅将所选标题、正文、专业、知识点和教法发给备课模型。请先移除个人信息。')+'<div class="pages59">'+rows+'</div><div class="bar56">'+tool('activityBack','返回')+tool('generate59','生成初测和复测','main')+'</div>')
}
async function make59(b){
 const ids=Array.from(dom.querySelectorAll('[data-source59]:checked')).map(x=>Number(x.dataset.source59))
 if(ids.length<1||ids.length>5)throw Error('请选择 1 至 5 页。')
 const x=work,src=ids.map(i=>slides[i].slice(0,2))
 const stamp=JSON.stringify(src),k=++visit
 b.textContent='正在设计题组…'
 try{
  const res=await ctx.ask('railMake',{...identity(),pages:src})
  if(x!==work||!dlg().open||k!==visit||!b.isConnected)return
  if(stamp!==JSON.stringify(ids.map(i=>slides[i]?.slice(0,2))))throw Error('课件发生变化，请按新内容重试。')
  const item={...res,ids,stamp,title:'课件随堂练习',name:'Classroom practice',custom:true,roles:'搭档轮流说明选择依据，再换情境独立作答。'}
  x.quizOffer=item
  panel('<h2>核对课件题组</h2>'+asNote('第 '+ids.map(i=>i+1).join('、')+' 页 · 采用后才替换当前随堂题。')+item.questions.map((q,i)=>'<article class="qa56"><b>'+['初测','复测'][i]+'</b><p>'+esc(q.stem)+'</p>'+q.choices.map((v,j)=>'<div>'+('ABCD'[j])+'. '+esc(v)+'</div>').join('')+'<p><b>答案 '+('ABCD'[q.key])+'</b>　'+esc(q.reason)+'</p></article>').join('')+'<div class="bar56">'+tool('activityBack','保留原题')+tool('source59','重新选页')+tool('adopt59','采用题组','main')+'</div>')
 }finally{b.textContent='生成初测和复测'}
}
function fresh59(){
 const x=work.quiz
 return x&&JSON.stringify(x.ids.map(i=>slides[i]?.slice(0,2)))===x.stamp
}
function shelf59(){
 return '<div class="linked59"><div><b>'+(station.custom?'课件题组 · 第 '+station.ids.map(i=>i+1).join('、')+' 页':'专业预设题组')+'</b><small>'+(station.custom?'当前备课期间保留，可加入课件保存。':work.quiz?'原课件页已更改，请重新生成。':'可根据当前课件内容换题。')+'</small></div>'+tool('source59','按课件出题','main')+(station.custom?tool('reset59','用预设题'):'')+'</div>'
}

function activityPanel(){
 const q=station.questions,a=decision()
 panel(railHead('LIUZHOU　/　'+unitCode(),station.title+' · '+station.name,majors[cls].name+'　'+t()[1])+
 '<div class="steps56">'+phase56.slice(0,3).map((p,i)=>'<span>0'+(i+1)+'　'+p+'</span>').join('')+'</div>'+
 '<h3>双人任务 · '+a.minutes+' 分钟</h3><p>'+esc(station.roles)+'</p>'+asNote('本班建议　'+a.how)+
 shelf59()+q.map((x,i)=>'<details class="qa56"><summary>'+['初测','复测'][i]+'　'+esc(x.stem)+'</summary>'+x.choices.map((s,j)=>'<p>'+('ABCD'[j])+'　'+esc(s)+'</p>').join('')+'<b>答案 '+('ABCD'[x.key])+'　'+esc(x.reason)+'</b></details>').join('')+
 '<div class="bar56">'+tool('demo','投屏演练','main')+tool('append','加入课件')+(t()[2]?tool('setup','扫码上课 →'):'')+'</div>'+
 asNote('投屏演练只在本页进行。加入课件会追加两页题目，答案保留在教师备注里。'+(!t()[2]?'拟备课暂未分配正式课次。':'')))
}
function demoView(){
 const stage=proofMode,q=station.questions[stage===2?1:0],ix=stage===2?1:0,ans=picked56[ix]
 const show=stage===1||stage===3
 const intro=railHead('LIUZHOU RAILWAY　/　'+station.name,phase56[stage],station.roles)
 const choices='<h3>'+esc(q.stem)+'</h3><div class="ans56">'+q.choices.map((s,j)=>'<button data-rail="choose_'+j+'" class="'+(j===ans?'chosen':'')+'">'+('ABCD'[j])+'　'+esc(s)+'</button>').join('')+'</div>'
 const review=(q,i)=>'<article class="explain56"><b>'+['初测','复测'][i]+'　'+(picked56[i]===q.key?'✓ 回答正确':'你选了 '+('ABCD'[picked56[i]])+'，再试着说一次')+'</b><p>'+esc(q.stem)+'</p><strong>'+('ABCD'[q.key])+'　'+esc(q.choices[q.key])+'</strong><p>'+esc(q.reason)+'</p></article>'
 panel(intro+'<div class="steps56">'+phase56.map((p,i)=>'<span class="'+(i===stage?'here':'')+'">'+p+'</span>').join('')+'</div>'+
 (show?(stage===1?review(station.questions[0],0)+'<p>两人交换角色，用自己的话说一遍。</p>':station.questions.map(review).join('')):choices)+
 '<div class="bar56">'+tool('activityBack','返回活动')+(stage===3?tool('demo','再来一次','main'):show||ans!=null?tool('next','进入'+phase56[stage+1]+' →','main'):'')+'</div>'+asNote('演练不保存，不计入学情或学生成绩。'))
}
function roomSetup(){
 panel('<h2>核对扫码课堂</h2><p>'+esc(c().c)+'　·　'+lesson()+'　·　'+esc(t()[1])+'</p>'+station.questions.map((x,i)=>'<p>'+['初测','复测'][i]+'　'+esc(x.stem)+'</p>').join('')+
 asNote('开始后显示学生二维码。教师控制初测、讲评与复测的切换。本轮 8 小时内有效，按浏览器匿名配对，结束后进入实课记录，不写入正式成绩。')+
 '<div class="bar56">'+tool('activityBack','返回预览')+tool('openRoom','确认开启实课并显示二维码','main')+'</div>')
}
function append56(rows){
 if(slides.length+rows.length>50)throw Error('加入后将超过 50 页，请先减少页数。')
 undoPoint();activeSlide=slides.length;slides.push(...rows);mark();dlg().close();showPlan()
 status('已追加到当前草稿，可撤销。点「保存云稿」保留。')
}
function requireClear(){
 if(work?.pending||work?.offer||work?.saving)throw Error('请等待当前操作结束，并先处理待确认的建议。')
}
function requestAdapt(src){
 requireClear()
 const a=decision()
 const q=(src?'请把借用的《'+src.title+'》按本班专业和我的教法重新设计。保留原始知识目标。':'请针对本班改编当前课件，保留关键教学事实。')+'设计一段 '+a.minutes+' 分钟的活动，采用「'+a.how+'」。写出学生能直接使用的英文，最后用不同的例子复测。'
 dlg().close();$('#question').value=q;$('#goal').value='deck'
 send(src?.slides,src)
}
dlg().addEventListener('close',()=>{visit++})
listener('click',async e=>{
 const el=e.target.closest('[data-rail]');if(!el||el.disabled)return
 const [k,v]=el.dataset.rail.split('_'),j=Number(v),fixed=draftKey()
 const err=$('#railMsg');if(err)err.textContent=''
 el.disabled=true
 try{
  if(k==='growth')await progressPanel()
  if(k==='focus'){
    dlg().close();topic=j;mobileGroup=t()[0];fold.delete(mobileGroup);setChoice();showMap()
    if(innerWidth<=980)$('.detail').scrollIntoView({block:'nearest'})
  }
  if(k==='plan'){dlg().close();setChoice();go('plan')}
  if(k==='adapt')showAdjust()
  if(k==='rebuild'){
   requireClear()
   offer56(draft(),decision().how+'。采用后可撤销。','本班方案')
  }
  if(k==='adaptAI')requestAdapt(null)
  if(k==='library')await shelfView()
  if(k==='read')await takeTemplate(j)
  if(k==='share')publishView()
  if(k==='publish'){
   const title=$('#shareTitle').value.trim(),confirm=$('#confirm56').checked
   if(!confirm||!title)throw Error('请填写名称，核对后勾选分享确认。')
   const prev=shelf.find(x=>x.own&&x.mode===style)
   await ctx.ask('teamPublish',{...identity(),design:$('#design70').value.trim(),activity:$('#activity70').value.trim(),confirm,pages:slides.map(p=>p.slice(0,2)),title,version:prev?.version||''})
   if(fixed===draftKey()&&dlg().open){await shelfView();if($('#railMsg'))$('#railMsg').textContent='共享成功。其他老师可以在同一知识点下借用。'}
  }
  if(k==='hide'){
   const x=shelf[j]
   if(!window.confirm('撤回《'+x.title+'》？个人云稿与已借出的副本会保留。'))return
   await ctx.ask('teamHide',{...identity(),id:x.id,version:x.version,mode:x.mode})
   if(fixed===draftKey()&&dlg().open)await shelfView()
  }
  if(k==='copy'||k==='rewrite'){
   requireClear()
   const seq=visit,ref=template
   const fresh=await liveTemplate()
   if(!dlg().open||seq!==visit||fixed!==draftKey()||ref!==template)return
   if(k==='copy'){append56(fresh.slides.map(([h,b])=>[h,b,'借自 '+fresh.by+' 的《'+fresh.title+'》。请按本班调整。']))
   adopted70(fresh,'copy')}
   else requestAdapt(fresh)
  }
  if(k==='activity'){
   const x=++visit
   panel('<p>正在准备课堂题组…</p>')
   const res=await ctx.ask('railPreview',identity())
   if(!dlg().open||visit!==x||fixed!==draftKey())return
   work.preset=res;station=fresh59()?work.quiz:res;activityPanel()
  }
  if(k==='source59')source59()
  if(k==='generate59')await make59(el)
  if(k==='adopt59'){station=work.quiz=work.quizOffer;log68(2);delete work.quizOffer;activityPanel()}
  if(k==='reset59'){delete work.quiz;station=work.preset;activityPanel()}
  if(k==='activityBack')activityPanel()
  if(k==='setup')roomSetup()
  if(k==='openRoom'){
   const r=await ctx.ask('railLive',{...identity(),confirm:true,preview:station.preview,...(station.custom?{custom:station.questions}:{})})
   if(!dlg().open||fixed!==draftKey())return
   dlg().close();await ctx.room56(r)
  }
  if(k==='append'){
    requireClear()
    append56(station.questions.map((x,i)=>[station.name+' · '+(i?'Try again':'Your turn'),x.stem+'\n'+x.choices.map((s,j)=>'ABCD'[j]+'. '+s).join('\n'),'答案 '+('ABCD'[x.key])+'。'+x.reason+' '+station.roles]))
  }
  if(k==='demo'){picked56=[];proofMode=0;demoView()}
  if(k==='choose'){picked56[proofMode===0?0:1]=j;demoView()}
  if(k==='next'){proofMode++;demoView()}
 }catch(e){
  if(dlg().open&&$('#railMsg')){$('#railMsg').textContent=e.message;$('#railMsg').scrollIntoView({block:'nearest'})}
  else status(e.message)
 }finally{el.disabled=false}
})

// Teaching choices, connected topics and closed-class follow-up
const path68=[
 [null,5],[0,6],[0,12],[2,4],[3,9],[0,10],[1,8],[2,8],[6,13],[4,12],[5,11],[1,13],[2,13],[8,null]
]
const hints68=[
 '请同桌互相介绍专业，再换一个听众重说一遍。','圈出时间词，对比 yesterday 和 every day。','对比集合地点和目的地，找出原文依据。','把 put off 换成 cancel，讨论计划是否还会执行。','标出观点，再用 because 解释例子如何支持观点。','把邀请和回应分开练，补一句追问。','先找谁承受动作，再对照 will do 和 will be done。','区分活动开始时间、结束时间和到场时间。','让访客只看海报复述地点、时间和报名方式。','找出学生做了什么，以及谁从中受益。','先判断旅客在问地点、时间还是寻求帮助。','把动词、形容词和介词搭配放回完整句。','标出报名、领证和参观三个节点，按时间排序。','先勾选日期、时间、地点和联系人，再组织英文。'
]
const tag68=(id,text,style='tag')=>'<button type="button" class="'+style+'" data-x68="'+id+'">'+esc(text)+'</button>'
const past68=(k=topic,name=c().c)=>(dataset.rooms||[]).filter(q=>q.c===name&&q.step===3&&q.mode==='实课'&&q.railTopic===k&&q.rail56)
const latest68=k=>past68(k).find(r=>r.summary68?.n>=5)
const has68=k=>!!(stat(cls,topics[k][3])||latest68(k))
const resume68=()=>dataset.notes68?.[c().c]||''
let memSeq68=0
async function log68(kind,data=identity(),setting=''){
 if(dataset.habits68?.paused&&!setting)return
 const stamp=++memSeq68
 try{
 const h=await ctx.ask('habit68',{...data,kind,setting})
 if(stamp!==memSeq68)return
 dataset.habits68=ctx.read().habits68=h
 }catch(e){if(setting)throw e}
}
function habitsView(){
 const h=dataset.habits68||{total:0,accepted:0}
 const active=h.top!=null&&!h.paused
 return '<section class="memory68"><b>我的备课习惯</b><p>'+(h.paused?'已暂停学习。仍沿用你设置的偏好。':h.total?'近期 '+h.total+' 次选择，含 '+h.accepted+' 次采纳。'+(active?'常用「'+esc(modes[h.top])+'」，AI 将参考此教法。':'暂未形成明确倾向。'):'从本次更新开始，参考你选择的教法、主动保存和采纳记录。')+'</p>'+
 (h.stats||[]).map(s=>'<div class="line68"><span>'+esc(s.label)+'</span><i><em style="width:'+Math.round(s.n*100/Math.max(1,h.total))+'%"></em></i><small>'+s.n+' 次</small></div>').join('')+
 '<small>仅保存本人最近 64 次操作的类型、教法、知识点和时间。采纳会增加推荐权重，手动选择优先。</small><div class="bar56">'+(active?tag68('choose','填入常用教法'):'')+tag68(h.paused?'start':'pause',h.paused?'继续学习':'暂停学习')+(h.total?tag68('clear','清空习惯记录'):'')+'</div></section>'
}
function evidence68(i){
 const s=stat(cls,topics[i][3]),v=latest68(i)?.summary68
 if(s)return s.lost!=null?'首稿失分 '+s.v+'%':'任务均分 '+s.v
 return v?'复测答对 '+v.after+'/'+v.n:'待积累'
}
function flag68(k){
 const s=stat(cls,topics[k][3]),r=latest68(k)?.summary68,delta=progressView(k)
 if(s&&(s.lost!=null?s.v>=50:s.v<70)||r&&r.after/r.n<.7)return '复练'
 if(delta&&delta.after<delta.before||r&&r.after<r.before)return '留意'
 return ''
}
function relation68(){
 const around=path68[topic]
 return '<div class="chain68">'+[around[0],topic,around[1]].map((k,i)=>k==null?'':'<button data-x68="to:'+k+'" '+(i===1?'disabled':'')+'><small>'+['回看基础','当前知识点','接着练'][i]+' · 第 '+topics[k][2]+' 课</small><b>'+topics[k][1]+'</b><small>'+evidence68(k)+'</small></button>').join('')+'</div>'
}
function weak68(){
 const items=topics.map((p,k)=>[p,k,flag68(k)]).filter(x=>x[2])
 return '<h3>本班建议复看</h3>'+(items.length?'<div class="jump56">'+items.map(([p,k,f])=>tag68('to:'+k,p[1]+' · '+f+' / '+evidence68(k),'pill56')).join('')+'</div>':asNote('暂未触发复练提示。没有数据的知识点不参与判断。'))+asNote('任务均分低于 70、首稿分项失分占比达到 50% 或最近可比实课复测正确率低于 70% 时建议复练。首末对比下降时提示留意。')
}
function lessonSignal(){
 const a=decision(),s=stat(),v=latest68(topic)?.summary68
 const risk=flag68(topic)
 const msg=s?(s.lost!=null?('首稿中 '+s.lost+' / '+s.n+' 组未得满分'):('关联任务末次均分 '+s.v+' 分，共 '+s.n+' 组')):v?'最近可比实课复测答对 '+v.after+' / '+v.n+' 组':'缺少足够的同类记录'
 return {label:risk||(!s&&v?'看复测':a.title),msg,advice:risk?'先做一道同考点变式题，再决定是否讲解。':!s&&!v?'先让学生独立作答一题，再决定是否示范。':a.how}
}
function pre68(){
 const d=lessonSignal(),before=path68[topic][0],p=before==null?null:topics[before]
 const last=latest68(topic),v=last?.summary68
 const previous=resume68()
 const impact=stat()
 const my=dataset.habits68
 return '<div class="pre68"><small>课前诊断　/　'+esc(d.label)+'</small><h3>'+esc(d.msg)+'</h3>'+
 (impact?.title?'<p>'+esc(impact.title)+' · 取同课匹配且有分数的作答组最多的任务。</p>':'')+
 '<p>'+esc(d.advice)+'</p><p><b>课堂切入</b>　'+hints68[topic]+'</p>'+
 (v?'<p>另列实课 · '+esc(last.created)+'　初测 '+v.before+' → 复测 '+v.after+' / '+v.n+' 组。</p>':'')+
 (p&&flag68(before)?'<p>建议先回顾「'+p[1]+'」。'+hints68[before]+'</p>':'')+
 (my&&!my.paused&&my.top!=null?'<p>你常用「'+modes[my.top]+'」，本节采用「'+modes[style]+'」。</p>':'')+
 (previous?'<div class="follow68"><b>上次留给本班</b><p>'+esc(previous)+'</p>'+tag68('forget','移除提示')+'</div>':'')+
 '<small>建议依据班级汇总，不给个人贴标签。匿名实课与课程成绩分列。</small></div>'
}
function brief68(){
 const d=lessonSignal()
 return '<button class="brief68" data-x68="brief"><strong>课前诊断 · '+d.label+'</strong><span>'+esc(d.msg)+'　›</span></button>'
}
function closeList68(){
 const rows=past68()
 return rows.length?'<h3>本班实课复盘</h3>'+rows.slice(0,5).map(x=>'<div class="row record68"><span>'+esc(x.created)+'　'+(x.summary68?.n?x.summary68.n+' 组配对':x.summary68?.small?'配对不足 5 组':'查看记录')+'</span>'+tag68('reflect:'+x.id,'查看复盘 →')+'</div>').join(''):''
}
async function summary68(id,enrich=false){
 const r=dataset.rooms.find(x=>x.id===id)
 if(!r||!r.rail56)return status('请刷新课堂记录。')
 const request=++visit
 if(!enrich)panel('<h2>读取本轮课堂…</h2>')
 let s=r.summary68
 if(!s||enrich){
   try{
    const data=await ctx.ask('review68',{room:id,enrich})
    if(request!==visit||!dlg().open)return
    r.summary68=s=data.summary
   }catch(e){if(request===visit&&dlg().open){$('#railMsg').textContent=e.message}return}
 }
 const head=railHead('AFTER CLASS　/　'+esc(r.created),r.rail56.skill,r.c+' · 第 '+r.l+' 课')
 if(!s||s.small)return panel(head+asNote('本轮初测与复测的配对不足 5 组，暂不判断变化。建议沿用同一浏览器参加两轮，下次先做短测。'))
 const a=s.advice,q=r.questions[1],bar=(n,label)=>'<div class="line68"><span>'+label+'</span><i><em style="width:'+n*100/s.n+'%"></em></i><b>'+n+' / '+s.n+'</b></div>'
 panel(head+bar(s.before,'初测正确')+bar(s.after,'复测正确')+
 '<p>错转对 '+s.up+' 组　·　对转错 '+s.down+' 组　·　不变 '+(s.n-s.up-s.down)+' 组</p>'+
 asNote('仅比较同一浏览器完成两轮的作答，不能直接推断长期掌握情况。')+
 '<h3>复测中需要讲清的地方</h3><p>'+esc(q.stem)+'</p>'+
 (s.most.length?'<p>全部 '+s.total+' 份复测中，最常见的误选为 '+s.most.map(i=>('ABCD'[i])+' · '+esc(q.choices[i])).join('、')+'，各 '+s.count+' 份。</p>':'<p>复测未见误选。</p>')+
 '<p>答案 '+('ABCD'[q.key])+'　'+esc(q.choices[q.key])+'。'+esc(q.reason)+'</p>'+
 (a?'<div class="pre68"><b>AI 推测 · 需课堂核对</b><p>'+esc(a.why)+'</p><p>'+esc(a.example)+'</p></div>':'<div class="bar56">'+tag68('ai:'+id,'AI 分析与换题建议')+'<small>使用匿名统计及复测题。</small></div>')+
 '<h3>下次怎么教</h3><textarea class="edit" id="next68" maxlength="240">'+esc(a?.next||s.tip+' '+hints68[r.railTopic])+'</textarea>'+
 asNote('确认后替换本班上一次提示，AI 备课将参考这条建议。请勿填写个人信息。')+tag68('pin:'+id,'留给本班下次备课','main'))
}
listener('click',async e=>{
 const b=e.target.closest('[data-x68]')
 if(!b||b.disabled)return
 const [op,id]=b.dataset.x68.split(':')
 b.disabled=true
 try{
  if(op==='brief')showAdjust()
  if(op==='to'){
   topic=+id;mobileGroup=t()[0];fold.delete(mobileGroup);setChoice();dlg().close();go('map')
   if(innerWidth<=980)$('.detail')?.scrollIntoView({block:'start'})
  }
  if(op==='choose')$('#habitMode').value=dataset.habits68.top
  if(['start','pause','clear'].includes(op)){
    if(op==='clear'&&!confirm('清空个人近期教法记录？不会清除已设置的偏好和课件。'))return
    await log68(0,{},op)
    if(b.isConnected)$('.memory68').outerHTML=habitsView()
  }
  if(op==='reflect'||op==='ai'){
   if(op==='ai')b.textContent='正在生成…'
   await summary68(id,op==='ai')
  }
  if(op==='pin'||op==='forget'){
   const name=op==='pin'?dataset.rooms.find(r=>r.id===id).c:c().c
   const next=op==='pin'?$('#next68').value.trim():''
   if(op==='pin'&&!next)throw Error('请先写下教学建议。')
   const data=await ctx.ask('next68',{c:name,next})
   dataset.notes68=ctx.read().notes68={...dataset.notes68,[name]:data.next}
   if(b.isConnected){dlg().close();status(next?'已留给 '+name+'，下次 AI 备课将参考。':'本班提示已移除。')}
  }
 }catch(e){if($('#railMsg'))$('#railMsg').textContent=e.message;else status(e.message)}
 finally{b.disabled=false;if(op==='ai')b.textContent='AI 分析与换题建议'}
})


 return {open,summary68,ctx87:()=>({t:topic,method:style,hide:!!$('#screen')?.open})}
}

boot().catch(e=>{window.dispatchEvent(new Event('desk-failed93'))
 document.body.classList.remove('desk-ready','desk-course')
 document.getElementById('desk-host').hidden=true
 const a=rootNode.querySelector('[data-yq]')
 if(a){a.title=e.message;a.textContent='重试加载智联课堂';a.onclick=ev=>{ev.preventDefault();location.reload()};const b=document.createElement('a');b.textContent='备用入口';b.href=backupHref73;b.target='_blank';b.rel='noopener noreferrer';a.after(b)}
})

})()
/* course100 */
