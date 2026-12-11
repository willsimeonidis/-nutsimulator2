// Epic messy code Baby !!  -- Nut Simulator 2.0 (corrected, original-safe)
// Original functions restored + new features added on top. DO NOT change HTML/CSS look.

var nuts = 0; var maxNuts = 0;
var nutKids = 0; var nutBoys = 0; var nutBoyBonuses = 0; var nutMen = 0; var nutFarms = 0;
var nutFactories = 0; var nutBanks = 0; var nutEmpires = 0; var nutWorldControls = 0;
var nutGalacticReigns = 0; var deezNutGuys = 0; var nutTimeTravels = 0; var nutUniversalDominations = 0;
var nutGods = 0; var nutAfterlives = 0;
var clickDamage = 1; var clickUpgrades = 0; var clickUpgrades2 = 0; var clickUpgrades3 = 0; var allUpgrades = 0;
var h = 0; var m = 0; var s = 0; s = checkTime(s); m = checkTime(m);
var pressed = false; var deleted = false; var landscape = true;
var level = 0; var xp = 0; var barAmount = 0; var levelAmount = 0; var levelMultiplier = 1;
var bgNum = 1; var ranInvert = false; var prestigeGain = 0;
var url = window.location.pathname; var page = url.substring(url.lastIndexOf('/') + 1);

// NEW feature globals
var totalNutsEarned = 0; var totalClicks = 0; var totalBuildingsOwned = 0; var totalUpgradesPurchased = 0;
var highestNutsPerSec = 0; var highestClickDamage = 0; var playTimeSeconds = 0;
var buyMode = "buy1"; var luckyMode = false;
var autoClickerUnlocked = false; var autoClickerEnabled = false;
var rpsWinStreak = 0; var rpsHighestStreak = 0; var clicksPerSecond = 0;
var goldenNutActive = false; var goldenNutTimeLeft = 0; var goldenNutMultiplier = 1;
var currentBuildingPage = 1; var totalBuildingPages = 5;

var nutKidCostNext = 0; var nutBoyCostNext = 0; var nutManCostNext = 0; var nutFarmCostNext = 0;
var nutFactoryCostNext = 0; var nutBankCostNext = 0; var nutEmpireCostNext = 0; var nutWorldControlCostNext = 0;
var nutGalacticReignCostNext = 0; var deezNutGuyCostNext = 0; var nutTimeTravelCostNext = 0;
var nutUniversalDominationCostNext = 0; var nutGodCostNext = 0; var nutAfterlifeCostNext = 0;
var nutBoyBonusCostNext = 0; var clickUpgradeCostNext = 0; var clickUpgrade2CostNext = 0;
var allUpgradeCostNext = 0; var clickUpgrade3CostNext = 0;

var nutKidDamage = 0.1; var nutBoyDamage = 1; var nutManDamage = 8; var nutFarmDamage = 47;
var nutFactoryDamage = 260; var nutBankDamage = 1400; var nutEmpireDamage = 7800;
var nutWorldControlDamage = 44000; var nutGalacticReignDamage = 260000; var deezNutGuyDamage = 1600000;
var nutTimeTravelDamage = 10000000; var nutUniversalDominationDamage = 65000000;
var nutGodDamage = 430000000; var nutAfterlifeDamage = 2900000000; var totalDamage = 0;

var buyAudio = new Audio('audio/buy.wav'); var cantBuyAudio = new Audio('audio/cantbuy.wav');
var clickAudio = new Audio('audio/click.wav'); var menuAudio = new Audio('audio/openmenu.wav');
var music = new Audio('audio/sneakysnitch.mp3'); var audioMuted = false; var musicMuted = false; var musicProgress = 0;
var nutBoyUpgradeShown = false; var clickUpgradeShown = false; var click2UpgradeShown = false;
var click3UpgradeShown = false; var allUpgradeShown = false;

// ===== NEW BUILDINGS (pages 2-5) registered as extra vars =====
var BUILDINGS_EXTRA = [
 {id:'nutMultiverse',baseCost:1e15,costMult:1.15,baseDamage:1e13},{id:'nutDimension',baseCost:5e15,costMult:1.15,baseDamage:5e13},
 {id:'nutReality',baseCost:2e16,costMult:1.15,baseDamage:2e14},{id:'nutTimeline',baseCost:1e17,costMult:1.15,baseDamage:1e15},
 {id:'nutSingularity',baseCost:5e17,costMult:1.15,baseDamage:5e15},{id:'nutAscension',baseCost:2e18,costMult:1.15,baseDamage:2e16},
 {id:'nutOmnipresence',baseCost:1e19,costMult:1.15,baseDamage:1e17},{id:'nutCreator',baseCost:5e19,costMult:1.15,baseDamage:5e17},
 {id:'nutSimulation',baseCost:2e20,costMult:1.15,baseDamage:2e18},{id:'nutDeveloper',baseCost:1e21,costMult:1.15,baseDamage:1e19},
 {id:'nutSourceCode',baseCost:5e21,costMult:1.15,baseDamage:5e19},{id:'nutServer',baseCost:2e22,costMult:1.15,baseDamage:2e20},
 {id:'nutInternet',baseCost:1e23,costMult:1.15,baseDamage:1e21},{id:'nutCivilization',baseCost:5e23,costMult:1.15,baseDamage:5e21},
 {id:'nutGalaxyCluster',baseCost:2e24,costMult:1.15,baseDamage:2e22},{id:'nutMegaverse',baseCost:1e25,costMult:1.15,baseDamage:1e23},
 {id:'nutHyperverse',baseCost:5e25,costMult:1.15,baseDamage:5e23},{id:'nutInfinity',baseCost:2e26,costMult:1.15,baseDamage:2e24},
 {id:'nutEternality',baseCost:1e27,costMult:1.15,baseDamage:1e25},{id:'nutBeyond',baseCost:5e27,costMult:1.15,baseDamage:5e25},
 {id:'cosmicNutEntity',baseCost:2e28,costMult:1.15,baseDamage:2e26},{id:'nutOverlord',baseCost:1e29,costMult:1.15,baseDamage:1e27},
 {id:'nutArchitect',baseCost:5e29,costMult:1.15,baseDamage:5e27},{id:'nutFabricator',baseCost:2e30,costMult:1.15,baseDamage:2e28},
 {id:'nutNexus',baseCost:1e31,costMult:1.15,baseDamage:1e29},{id:'nutPrime',baseCost:5e31,costMult:1.15,baseDamage:5e29},
 {id:'nutOmega',baseCost:2e32,costMult:1.15,baseDamage:2e30},{id:'nutTranscendence',baseCost:1e33,costMult:1.15,baseDamage:1e31},
 {id:'nutSupernova',baseCost:5e33,costMult:1.15,baseDamage:5e31},{id:'nutVoid',baseCost:2e34,costMult:1.15,baseDamage:2e32},
 {id:'nutAncientOne',baseCost:1e35,costMult:1.15,baseDamage:1e33},{id:'nutMatrix',baseCost:5e35,costMult:1.15,baseDamage:5e33},
 {id:'nutCreatorPrime',baseCost:2e36,costMult:1.15,baseDamage:2e34},{id:'nutSupremeBeing',baseCost:1e37,costMult:1.15,baseDamage:1e35},
 {id:'nutQuantumCore',baseCost:5e37,costMult:1.15,baseDamage:5e35},{id:'nutUniversalEngine',baseCost:2e38,costMult:1.15,baseDamage:2e36},
 {id:'nutDimensionalRift',baseCost:1e39,costMult:1.15,baseDamage:1e37},{id:'nutChaosLord',baseCost:5e39,costMult:1.15,baseDamage:5e37},
 {id:'nutTimeEmperor',baseCost:2e40,costMult:1.15,baseDamage:2e38},{id:'nutInfiniteSource',baseCost:1e41,costMult:1.15,baseDamage:1e39},
 {id:'nutEternalRealm',baseCost:5e41,costMult:1.15,baseDamage:5e39},{id:'nutMastermind',baseCost:2e42,costMult:1.15,baseDamage:2e40},
 {id:'nutFinalForm',baseCost:1e43,costMult:1.15,baseDamage:1e41},{id:'nutGodfather',baseCost:5e43,costMult:1.15,baseDamage:5e41},
 {id:'nutUltraHyperMegaNut',baseCost:2e44,costMult:1.15,baseDamage:2e42},{id:'nutEndgame',baseCost:1e45,costMult:1.15,baseDamage:1e43},
 {id:'nutBeyondEndgame',baseCost:5e45,costMult:1.15,baseDamage:5e43},{id:'nutAscendedOne',baseCost:2e46,costMult:1.15,baseDamage:2e44},
 {id:'nutEldritchNut',baseCost:1e47,costMult:1.15,baseDamage:1e45},{id:'nutCelestialNut',baseCost:5e47,costMult:1.15,baseDamage:5e45},
 {id:'nutUnstoppableNut',baseCost:2e48,costMult:1.15,baseDamage:2e46},{id:'nutOmegaPrime',baseCost:1e49,costMult:1.15,baseDamage:1e47},
 {id:'nutEternalKing',baseCost:5e49,costMult:1.15,baseDamage:5e47},{id:'nutCreatorSupreme',baseCost:2e50,costMult:1.15,baseDamage:2e48},
 {id:'nutLegend',baseCost:1e51,costMult:1.15,baseDamage:1e49},{id:'thomasesNut',baseCost:1e60,costMult:1.5,baseDamage:1e58}
];
BUILDINGS_EXTRA.forEach(b=>{ window[b.id+'s']=0; window[b.id+'CostNext']=b.baseCost; window[b.id+'Damage']=b.baseDamage; });
// page map for buttons
var BUILDING_PAGE = {}; BUILDINGS_EXTRA.forEach((b,i)=>{ BUILDING_PAGE[b.id] = 2 + Math.floor(i/14); });
// page1 ids
var PAGE1_IDS = ['nutKid','nutBoy','nutMan','nutFarm','nutFactory','nutBank','nutEmpire','nutWorldControl','nutGalacticReign','deezNutGuy','nutTimeTravel','nutUniversalDomination','nutGod','nutAfterlife'];
PAGE1_IDS.forEach(id=>BUILDING_PAGE[id]=1);
var COUNT_VAR = {nutKid:'nutKids',nutBoy:'nutBoys',nutMan:'nutMen',nutFarm:'nutFarms',nutFactory:'nutFactories',nutBank:'nutBanks',nutEmpire:'nutEmpires',nutWorldControl:'nutWorldControls',nutGalacticReign:'nutGalacticReigns',deezNutGuy:'deezNutGuys',nutTimeTravel:'nutTimeTravels',nutUniversalDomination:'nutUniversalDominations',nutGod:'nutGods',nutAfterlife:'nutAfterlives'};
var COST_VAR  = {nutKid:'nutKidCostNext',nutBoy:'nutBoyCostNext',nutMan:'nutManCostNext',nutFarm:'nutFarmCostNext',nutFactory:'nutFactoryCostNext',nutBank:'nutBankCostNext',nutEmpire:'nutEmpireCostNext',nutWorldControl:'nutWorldControlCostNext',nutGalacticReign:'nutGalacticReignCostNext',deezNutGuy:'deezNutGuyCostNext',nutTimeTravel:'nutTimeTravelCostNext',nutUniversalDomination:'nutUniversalDominationCostNext',nutGod:'nutGodCostNext',nutAfterlife:'nutAfterlifeCostNext'};
var DMG_VAR   = {nutKid:'nutKidDamage',nutBoy:'nutBoyDamage',nutMan:'nutManDamage',nutFarm:'nutFarmDamage',nutFactory:'nutFactoryDamage',nutBank:'nutBankDamage',nutEmpire:'nutEmpireDamage',nutWorldControl:'nutWorldControlDamage',nutGalacticReign:'nutGalacticReignDamage',deezNutGuy:'deezNutGuyDamage',nutTimeTravel:'nutTimeTravelDamage',nutUniversalDomination:'nutUniversalDominationDamage',nutGod:'nutGodDamage',nutAfterlife:'nutAfterlifeDamage'};
var BASE = {nutKid:15,nutBoy:50,nutMan:1000,nutFarm:13000,nutFactory:150000,nutBank:1400000,nutEmpire:20000000,nutWorldControl:330000000,nutGalacticReign:1500000000,deezNutGuy:75000000000,nutTimeTravel:1000000000000,nutUniversalDomination:40000000000000,nutGod:170000000000000,nutAfterlife:2000000000000000};
var CLASSNAME = {nutKid:'buyNutKid',nutBoy:'buyNutBoy',nutMan:'buyNutMan',nutFarm:'buyNutFarm',nutFactory:'buyNutFactory',nutBank:'buyNutBank',nutEmpire:'buyNutEmpire',nutWorldControl:'buyNutWorldControl',nutGalacticReign:'buyNutGalacticReign',deezNutGuy:'buyDeezNutGuy',nutTimeTravel:'buyNutTimeTravel',nutUniversalDomination:'buyNutUniversalDomination',nutGod:'buyNutGod',nutAfterlife:'buyNutAfterlife'};
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
BUILDINGS_EXTRA.forEach(b=>{CLASSNAME[b.id]='buy'+cap(b.id);});

music.play(); music.loop=true; CheckBackground();

// ===== ORIGINAL CheckBackground (restored EXACTLY) =====
function CheckBackground(){
	if(maxNuts >= 0 && maxNuts <= 9){ bgNum = 1; }
	else if (maxNuts >= 9 && maxNuts <= 99){ bgNum = 2; }
	else if (maxNuts >= 99 && maxNuts <= 999){ bgNum = 3; }
	else if (maxNuts >= 999 && maxNuts <= 9999){ bgNum = 4; }
	else if (maxNuts >= 9999 && maxNuts <= 99999){ bgNum = 5; }
	else if (maxNuts >= 99999 && maxNuts <= 999999){ bgNum = 6; }
	else if (maxNuts >= 999999 && maxNuts <= 9999999){ bgNum = 7; }
	else if (maxNuts >= 9999999 && maxNuts <= 99999999){ bgNum = 8; }
	else if (maxNuts >= 99999999 && maxNuts <= 999999999){ bgNum = 9; }
	else if (maxNuts >= 999999999 && maxNuts <= 9999999999){ bgNum = 10; }
	else if (maxNuts >= 9999999999 && maxNuts <= 99999999999){ bgNum = 11; }
	else if (maxNuts >= 99999999999 && maxNuts <= 999999999999){ bgNum = 12; }
	else if (maxNuts >= 999999999999 && maxNuts <= 9999999999999){ bgNum = 13; }
	else if (maxNuts >= 9999999999999 && maxNuts <= 99999999999999){ bgNum = 14; }
	else if (maxNuts >= 99999999999999 && maxNuts <= 999999999999999){ bgNum = 15; }
	else if (maxNuts >= 999999999999999 && maxNuts <= 9999999999999999){ bgNum = 16; }
	else if (maxNuts >= 9999999999999999 && maxNuts <= 99999999999999999){ bgNum = 17; }
	else if (maxNuts >= 99999999999999999 && maxNuts <= 999999999999999999){ bgNum = 18; }
	else if (maxNuts >= 999999999999999999 && maxNuts <= 9999999999999999999){ bgNum = 19; }
	else if (maxNuts >= 9999999999999999999 && maxNuts <= 99999999999999999999){ bgNum = 20; }
	else if (maxNuts >= 99999999999999999999 && maxNuts <= 999999999999999999999){ bgNum = 21; }
	else if (maxNuts >= 999999999999999999999){
		if(ranInvert == false){ ranInvert = true;
			setTimeout(function (){ document.body.style.transition="0.3s"; document.body.style.filter="invert(1) brightness(3)"; document.body.style.backgroundImage="url()";
				setTimeout(function (){ document.body.style.transition="1s"; document.body.style.filter="invert(0) brightness(1)"; }, 1000);
			}, 200);
		} bgNum = 22;
	}
	document.body.style.backgroundImage = "url('images/nuts/"+bgNum+".jpg')";
}

function stopAudio(audio){ audio.pause(); audio.currentTime = 0; }
function toggleAudio(){ if(!audioMuted){ clickAudio.muted=true; buyAudio.muted=true; cantBuyAudio.muted=true; menuAudio.muted=true; audioMuted=true; } else { clickAudio.muted=false; buyAudio.muted=false; menuAudio.muted=false; cantBuyAudio.muted=false; audioMuted=false; } }
function toggleMusic(){ if(!musicMuted){ music.muted=true; musicMuted=true; } else { music.muted=false; musicMuted=false; } }
function kFormatter(num){ if(num>999&&num<999999){num=num/1000;return round(num)+"k";} else if(num<1000){return num;} else if(num>=1000000&&num<1000000000){num=num/1000000;return round(num)+"m";} else if(num>=1000000000&&num<1000000000000){num=num/1000000000;return round(num)+"b";} else if(num>=1000000000000&&num<1000000000000000){num=num/1000000000000;return round(num)+"t";} else if(num>=1000000000000000&&num<1000000000000000000){num=num/1000000000000000;return round(num)+" quadrillion";} else if(num>=1000000000000000000&&num<1000000000000000000000){num=num/1000000000000000000;return round(num)+" quintillion";} else if(num>=1000000000000000000000){num=num/1000000000000000000000;return round(num)+" sextillion";} else { return num.toExponential(2); } }
function round(input){ return Math.round(input*100)/100; }
function checkTime(i){ if(i<10){i="0"+i;} return i; }

function clickOnButton(){ if(!pressed){ stopAudio(clickAudio); clickAudio.play(); GreyOutButtons(); nuts=round(nuts+clickDamage); totalNutsEarned+=clickDamage; totalClicks++; xp++; UpdateLevel(); document.getElementById("nuts").innerHTML=kFormatter(round(nuts)); document.getElementById('nutsGamble').innerHTML=round(nuts); document.title=""+kFormatter(nuts)+" nuts"; CheckAmounts(); pressed=true; if(maxNuts<=nuts){maxNuts=nuts;} CheckBackground(); } }
function clickAnimation(){ document.getElementById("amountAdded").innerHTML="+"+kFormatter(clickDamage); var mn=document.getElementById("middleNut"),aa=document.getElementById("amountAdded"),mc=document.getElementById("middleNutCounter"); setTimeout(function(){ if(mn){mn.style.webkitAnimationName="growStart";mn.style.webkitAnimationDuration="0.08s";mn.style.webkitAnimationFillMode="forwards";} if(aa){aa.style.webkitAnimationName="grow2Start";aa.style.webkitAnimationDuration="0.08s";aa.style.webkitAnimationFillMode="forwards";} if(mc){mc.style.webkitAnimationName="grow3Start";mc.style.webkitAnimationDuration="0.08s";mc.style.webkitAnimationFillMode="forwards";} },0); }
function releaseAnimation(){ var mn=document.getElementById("middleNut"),aa=document.getElementById("amountAdded"),mc=document.getElementById("middleNutCounter"); setTimeout(function(){ if(mn){mn.style.webkitAnimationName="grow";mn.style.webkitAnimationDuration="0.3s";mn.style.webkitAnimationFillMode="";} if(aa){aa.style.webkitAnimationName="grow2";aa.style.webkitAnimationDuration="0.3s";aa.style.webkitAnimationFillMode="";} if(mc){mc.style.webkitAnimationName="grow3";mc.style.webkitAnimationDuration="0.3s";mc.style.webkitAnimationFillMode="";} },30); }
function nutClick(number){ nuts=round(nuts+number); totalNutsEarned+=number; document.getElementById("nuts").innerHTML=kFormatter(round(nuts)); document.getElementById('nutsGamble').innerHTML=round(nuts); document.title=kFormatter(nuts)+" nuts"; CheckAmounts(); GreyOutButtons(); if(maxNuts<=nuts){maxNuts=nuts;} CheckBackground(); }

window.setInterval(function(){ nutClick(totalDamage); if(totalDamage>=0.1){ xp+=0.5; UpdateLevel(); } document.title=kFormatter(nuts)+" nuts"; var addedNuts=document.getElementById("addedNuts"); if(totalDamage>=1){ window.setTimeout(function(){ if(addedNuts){ addedNuts.style.webkitAnimationName="fadeOut"; addedNuts.style.webkitAnimationDuration="0.5s"; addedNuts.addEventListener("animationend",function(){addedNuts.style.webkitAnimationName="";},false);} },0); } },1000);
window.setInterval(function(){ s++; playTimeSeconds++; s=checkTime(s); if(s>=60){ m++; s=0; s=checkTime(s); m=checkTime(m); } if(m>=60){ h++; m=0; m=checkTime(m); h=checkTime(h); } var t=document.getElementById('time'); if(t) t.innerHTML="played for "+h+":"+m+":"+s; },1000);

// ===== ORIGINAL menu / panel functions (restored) =====
function showMenu(){ var menu=document.getElementById('menu'); if(page!="mobile.html"){ if(menu.style.opacity<"1"){ menu.style.pointerEvents="auto"; menu.style.opacity="1"; menu.style.left="8vw"; document.getElementById('menuButton').style.cursor="pointer"; document.getElementById('menuButton2').style.cursor="pointer"; document.getElementById('menuButton3').style.cursor="pointer"; document.getElementById('menuButton').disabled=false; document.getElementById('menuButton2').disabled=false; document.getElementById('menuButton3').disabled=false; } else { menu.style.left="6.5vw"; menu.style.opacity="0"; menu.style.pointerEvents="none"; document.getElementById('menuButton').style.cursor="default"; document.getElementById('menuButton2').style.cursor="default"; document.getElementById('menuButton3').style.cursor="default"; document.getElementById('menuButton').disabled=true; document.getElementById('menuButton2').disabled=true; document.getElementById('menuButton3').disabled=true; } } else { if(menu.style.opacity<"1"){ menu.style.opacity="1"; menu.style.height="30px"; menu.style.left="25vw"; document.getElementById('menuButton').disabled=false; document.getElementById('menuButton2').disabled=false; document.getElementById('menuButton3').disabled=false; } else { menu.style.opacity="0"; menu.style.height="0px"; menu.style.left="17vw"; document.getElementById('menuButton').disabled=true; document.getElementById('menuButton2').disabled=true; document.getElementById('menuButton3').disabled=true; } } }
function collapsePanels(except){ ['gambling','prestige','leveldivmobile'].forEach(id=>{ var e=document.getElementById(id); if(e && id!==except){ e.style.height="0px"; e.style.width="0px"; e.style.padding="0px 0px 0px 0px"; } }); }
function expand(id){ var e=document.getElementById(id); if(e){ e.style.height="73%"; e.style.width="80%"; e.style.padding="15px 15px"; setTimeout(function(){ e.style.overflow="auto"; },500); } }
function showAllBuildings(){ var bm=document.getElementsByClassName("item1")[0]; var um=document.getElementsByClassName("item2")[0]; collapsePanels(''); if(bm.style.width<"100px"){ bm.style.height="73%"; bm.style.width="80%"; bm.style.padding="15px 15px"; um.style.height="0px"; um.style.width="0px"; um.style.padding="0px 0px 0px 0px"; setTimeout(function(){ bm.style.overflow="auto"; },500); } else { bm.style.height="0px"; bm.style.width="0px"; bm.style.padding="0px 0px 0px 0px"; bm.style.overflow="hidden"; } }
function showAllUpgrades(){ var bm=document.getElementsByClassName("item1")[0]; var um=document.getElementsByClassName("item2")[0]; collapsePanels(''); if(um.style.width<"100px"){ um.style.height="73%"; um.style.width="80%"; um.style.padding="15px 15px"; bm.style.height="0px"; bm.style.width="0px"; bm.style.padding="0px 0px 0px 0px"; setTimeout(function(){ um.style.overflow="auto"; },500); } else { um.style.height="0px"; um.style.width="0px"; um.style.padding="0px 0px 0px 0px"; um.style.overflow="hidden"; } }
function ShowGambling(){ var g=document.getElementById('gambling'); collapsePanels('gambling'); if(g.style.width<"100px"){ expand('gambling'); } else { g.style.height="0px"; g.style.width="0px"; g.style.padding="0px 0px 0px 0px"; } }
function ShowPrestige(){ var p=document.getElementById('prestige'); collapsePanels('prestige'); if(p.style.width<"100px"){ expand('prestige'); } else { p.style.height="0px"; p.style.width="0px"; p.style.padding="0px 0px 0px 0px"; } }
function ShowLevel(){ var l=document.getElementById('leveldivmobile'); collapsePanels('leveldivmobile'); if(l.style.width<"100px"){ expand('leveldivmobile'); } else { l.style.height="0px"; l.style.width="0px"; l.style.padding="0px 0px 0px 0px"; } }
function NewUpgrade(){ var n=document.getElementById('newUpgrade'); if(n){ n.style.opacity="1"; setTimeout(function(){ n.style.opacity="0"; },1500); } }
function uploadHover(){ var i=document.getElementById('uploadIcon'); if(i){ i.style.transform="scale(1.2)"; } }
function uploadLeave(){ var i=document.getElementById('uploadIcon'); if(i){ i.style.transform="scale(1)"; } }
function DeleteSave(){ if(confirm("delete your save?")){ deleted=true; localStorage.removeItem("nutSimSave"); localStorage.removeItem("prestigeSave"); location.reload(); } }
function Prestige(){ var gain=Math.floor(Math.cbrt(nuts/1e9)); if(gain<1){ alert("not enough nuts to prestige"); return; } if(confirm("prestige to gain "+gain+"x permanent bonus? This resets nuts and buildings.")){ prestigeGain+=gain; nuts=0; totalBuildingsOwned=0; clickUpgrades=0; clickUpgrades2=0; clickUpgrades3=0; allUpgrades=0; nutBoyBonuses=0; PAGE1_IDS.forEach(id=>window[COUNT_VAR[id]]=0); BUILDINGS_EXTRA.forEach(b=>window[b.id+'s']=0); document.getElementById('prestigeGainText').innerHTML=kFormatter(round(prestigeGain)); Save(); UpdateValues(); UpdateDamage(); UpdateCosts(); CheckAmounts(); } }

// ===== BUY (supports buy1 + buyMax + new buildings) =====
function attemptBuy(building){
	if(building==='buyNutBoyBonus'){ var c=Math.floor(100*Math.pow(5,nutBoyBonuses)); if(nutBoyBonuses<5&&nuts>=c){ nutBoyBonuses++; nuts-=c; xp+=0.5; totalUpgradesPurchased++; nutBoyDamage=nutBoyDamage*2+prestigeGain; return true; } }
	else if(building==='x2Click'){ var c=Math.floor(300*Math.pow(2,clickUpgrades)); if(nuts>=c){ clickUpgrades++; nuts-=c; xp+=0.5; totalUpgradesPurchased++; return true; } }
	else if(building==='clickUpgrade2'){ var c=Math.floor(5000*Math.pow(2,clickUpgrades2)); if(nuts>=c){ clickUpgrades2++; nuts-=c; xp+=0.5; totalUpgradesPurchased++; return true; } }
	else if(building==='clickUpgrade3'){ var c=Math.floor(500000*Math.pow(2,clickUpgrades3)); if(nuts>=c){ clickUpgrades3++; nuts-=c; xp+=0.5; totalUpgradesPurchased++; return true; } }
	else if(building==='allUpgrade'){ var c=Math.floor(100000*Math.pow(5,allUpgrades)); if(allUpgrades<5&&nuts>=c){ allUpgrades++; nuts-=c; xp+=0.5; totalUpgradesPurchased++; PAGE1_IDS.forEach(id=>window[DMG_VAR[id]]=window[DMG_VAR[id]]*2+prestigeGain); BUILDINGS_EXTRA.forEach(b=>window[b.id+'Damage']=window[b.id+'Damage']*2+prestigeGain); return true; } }
	else { let b=BUILDINGS_EXTRA.find(x=>x.id===building); let cv=COUNT_VAR[building]; if(b||cv){ let count=cv?window[cv]:window[building+'s']; let base=b?b.baseCost:BASE[building]; let mult=b?b.costMult:1.1; let cost=Math.floor(base*Math.pow(mult,count)); if(nuts>=cost){ if(cv)window[cv]=count+1; else window[building+'s']=count+1; nuts-=cost; xp+=0.5; totalBuildingsOwned++; return true; } } }
	return false;
}
function buy(building){
	let bought=false;
	if(buyMode==='buyMax'){ while(attemptBuy(building)){bought=true;} if(!bought){stopAudio(cantBuyAudio);cantBuyAudio.play();} }
	else { if(attemptBuy(building)){bought=true;} else {stopAudio(cantBuyAudio);cantBuyAudio.play();} }
	if(bought){ stopAudio(buyAudio); buyAudio.play(); }
	UpdateLevel(); UpdateValues(); UpdateDamage(); UpdateCosts(); GreyOutButtons(); Save();
	if(page!="mobile.html"){ var u=document.getElementById('upgrades');if(u)u.style.display=""; var d=document.getElementById('damage');if(d)d.style.display=""; var cb=document.getElementById('clickBonusText');if(cb)cb.style.display=""; var l2=document.getElementById('line2');if(l2)l2.style.display=""; var lp=document.getElementsByClassName("item2")[0]; if(lp)lp.style.padding="1vw 1.5vw"; }
}

function UpdateDamage(){ let tm=(window['thomasesNuts']>0)?100:1; let t=0; PAGE1_IDS.forEach(id=>t+=window[DMG_VAR[id]]*window[COUNT_VAR[id]]); BUILDINGS_EXTRA.forEach(b=>t+=window[b.id+'Damage']*window[b.id+'s']); totalDamage=round((prestigeGain+levelMultiplier)*t*tm*goldenNutMultiplier); if(totalDamage>highestNutsPerSec)highestNutsPerSec=totalDamage; }
function UpdateCosts(){ PAGE1_IDS.forEach(id=>{ window[COST_VAR[id]]=Math.floor(BASE[id]*Math.pow(1.1,window[COUNT_VAR[id]])); var e=document.getElementById(id+'Cost'); if(e)e.innerHTML=kFormatter(window[COST_VAR[id]]); }); BUILDINGS_EXTRA.forEach(b=>{ window[b.id+'CostNext']=Math.floor(b.baseCost*Math.pow(b.costMult,window[b.id+'s'])); var e=document.getElementById(b.id+'Cost'); if(e)e.innerHTML=kFormatter(window[b.id+'CostNext']); }); nutBoyBonusCostNext=Math.floor(100*Math.pow(5,nutBoyBonuses)); clickUpgradeCostNext=Math.floor(300*Math.pow(2,clickUpgrades)); clickUpgrade2CostNext=Math.floor(5000*Math.pow(2,clickUpgrades2)); clickUpgrade3CostNext=Math.floor(500000*Math.pow(2,clickUpgrades3)); allUpgradeCostNext=Math.floor(100000*Math.pow(5,allUpgrades)); var e; if((e=document.getElementById('nutBoyBonusCost')))e.innerHTML=kFormatter(nutBoyBonusCostNext); if((e=document.getElementById('clickCost')))e.innerHTML=kFormatter(clickUpgradeCostNext); if((e=document.getElementById('clickCost2')))e.innerHTML=kFormatter(clickUpgrade2CostNext); if((e=document.getElementById('clickCost3')))e.innerHTML=kFormatter(clickUpgrade3CostNext); if((e=document.getElementById('allUpgradeCost')))e.innerHTML=kFormatter(allUpgradeCostNext); }
function UpdateValues(){ CheckBackground(); levelMultiplier=1+level*0.05; let tm=(window['thomasesNuts']>0)?100:1; let cu=15*clickUpgrades, cu2=50*clickUpgrades2; clickDamage=(clickUpgrades3>0)?(clickUpgrades3*(3*(1+cu+cu2))):(1+cu+cu2); clickDamage=round(clickDamage*tm*goldenNutMultiplier); if(clickDamage>highestClickDamage)highestClickDamage=clickDamage; var set=(id,v)=>{var e=document.getElementById(id);if(e)e.innerHTML=v;}; set('nuts',kFormatter(round(nuts))); set('nutsGamble',round(nuts)); set('clickDamage',kFormatter(round(clickDamage))); set('totalDamage',kFormatter(round(totalDamage))); set('damageAdded',"+ "+kFormatter(round(totalDamage))+"/sec"); set('addedNuts',"+ "+kFormatter(round(totalDamage))); set('clickUpgrades',clickUpgrades); set('clickUpgrades2',clickUpgrades2); set('clickUpgrades3',clickUpgrades3); set('allUpgrades',allUpgrades); set('nutBoyBonuses',nutBoyBonuses); set('clickUpgradeDamage',kFormatter(round(cu))); set('clickUpgrade2Damage',kFormatter(round(cu2))); set('clickUpgrade3Damage',kFormatter(round(clickUpgrades3*(3*(1+cu+cu2))))); PAGE1_IDS.forEach(id=>{ let c=window[COUNT_VAR[id]]; set(id+'s',c); set(id+'Damage',kFormatter(round(window[DMG_VAR[id]]))); set(id+'TotalDmg',kFormatter(round(c*(prestigeGain+levelMultiplier)*window[DMG_VAR[id]]*tm*goldenNutMultiplier))); }); BUILDINGS_EXTRA.forEach(b=>{ let c=window[b.id+'s']; set(b.id+'s',c); set(b.id+'Damage',kFormatter(round(window[b.id+'Damage']))); set(b.id+'TotalDmg',kFormatter(round(c*(prestigeGain+levelMultiplier)*window[b.id+'Damage']*tm*goldenNutMultiplier))); }); }
function UpdateLevel(){ var bar=document.getElementById("bar"); var tw=30; levelAmount=20+level*2; var bm=tw/levelAmount; barAmount=bm*xp; if(bar)bar.style.width=barAmount+"%"; if(barAmount>=tw){ if(bar)bar.style.width="0px"; barAmount=0; level++; xp=0; UpdateValues(); UpdateDamage(); } var set=(id,v)=>{var e=document.getElementById(id);if(e)e.innerHTML=v;}; set('xp',xp); set('xptonextlevelnumber',round(levelAmount-xp)); set('levelnumber',level); set('multipliernumber',round(levelMultiplier)+"x"); }

function GreyOutButtons(){ PAGE1_IDS.forEach(id=>{ let els=document.getElementsByClassName(CLASSNAME[id]); if(els.length>1) els[1].style.webkitFilter=(nuts<window[COST_VAR[id]])?"brightness(70%)":""; }); BUILDINGS_EXTRA.forEach(b=>{ let els=document.getElementsByClassName(CLASSNAME[b.id]); if(els.length>1) els[1].style.webkitFilter=(nuts<window[b.id+'CostNext'])?"brightness(70%)":""; }); let nbb=document.getElementsByClassName('buyNutBoyBonus'); if(nbb.length>1){ nbb[1].style.webkitFilter=(nutBoyBonuses>=5)?"brightness(60%)":((nuts<nutBoyBonusCostNext)?"brightness(70%)":""); } let au=document.getElementsByClassName('buyAllUpgrade'); if(au.length>1){ au[1].style.webkitFilter=(allUpgrades>=5)?"brightness(60%)":((nuts<allUpgradeCostNext)?"brightness(70%)":""); } }

function CheckAmounts(){ GreyOutButtons();
	// page1 buildings + sidebar
	PAGE1_IDS.forEach(id=>{ if(nuts>=BASE[id]||window[COUNT_VAR[id]]>=1){ var els=document.getElementsByClassName(CLASSNAME[id]); for(let i=0;i<els.length;i++){ if(!els[i].classList.contains('hidden-by-page')) els[i].style.display=''; } } });
	// new buildings
	BUILDINGS_EXTRA.forEach(b=>{ if(nuts>=b.baseCost||window[b.id+'s']>=1){ var els=document.getElementsByClassName(CLASSNAME[b.id]); for(let i=0;i<els.length;i++){ if(!els[i].classList.contains('hidden-by-page')) els[i].style.display=''; } } });
	// legacy upgrade reveals (RESTORED)
	if(nuts>=15||nutKids>=1){ var e=document.getElementById('things'); if(e&&page!="mobile.html")e.style.display=""; }
	if(nuts>=40||nutBoys>=1){ var els=document.getElementsByClassName('buyNutBoy'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=80||nutBoyBonuses>=1){ var els=document.getElementsByClassName('buyNutBoyBonus'); for(let i=0;i<els.length;i++)els[i].style.display=''; if(page!="mobile.html"){ var u=document.getElementById('upgrades');if(u)u.style.display=""; var d=document.getElementById('damage');if(d)d.style.display=""; var cb=document.getElementById('clickBonusText');if(cb)cb.style.display=""; var l2=document.getElementById('line2');if(l2)l2.style.display=""; var lp=document.getElementsByClassName("item2")[0]; if(lp)lp.style.padding="1vw 1.5vw"; } if(page=="mobile.html"&&!nutBoyUpgradeShown){ NewUpgrade(); nutBoyUpgradeShown=true; setTimeout(NewUpgrade,2000); } }
	if(nuts>=200||clickUpgrades>=1){ var els=document.getElementsByClassName('buyClick'); for(let i=0;i<els.length;i++)els[i].style.display=''; if(page=="mobile.html"&&!clickUpgradeShown){ NewUpgrade(); clickUpgradeShown=true; setTimeout(NewUpgrade,2000); } }
	if(nuts>=3000||clickUpgrades2>=1){ var els=document.getElementsByClassName('buyClick2'); for(let i=0;i<els.length;i++)els[i].style.display=''; if(page=="mobile.html"&&!click2UpgradeShown){ NewUpgrade(); click2UpgradeShown=true; setTimeout(NewUpgrade,2000); } }
	if(nuts>=300000||clickUpgrades3>=1){ var els=document.getElementsByClassName('buyClick3'); for(let i=0;i<els.length;i++)els[i].style.display=''; if(page=="mobile.html"&&!click3UpgradeShown){ NewUpgrade(); click3UpgradeShown=true; setTimeout(NewUpgrade,2000); } }
	if(nuts>=800||nutMen>=1){ var els=document.getElementsByClassName('buyNutMan'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=11000||nutFarms>=1){ var els=document.getElementsByClassName('buyNutFarm'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=80000||allUpgrades>=1){ var els=document.getElementsByClassName('buyAllUpgrade'); for(let i=0;i<els.length;i++)els[i].style.display=''; if(page=="mobile.html"&&!allUpgradeShown){ NewUpgrade(); allUpgradeShown=true; setTimeout(NewUpgrade,2000); } }
	if(nuts>=150000||nutFactories>=1){ var els=document.getElementsByClassName('buyNutFactory'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=1100000||nutBanks>=1){ var els=document.getElementsByClassName('buyNutBank'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=17000000||nutEmpires>=1){ var els=document.getElementsByClassName('buyNutEmpire'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=300000000||nutWorldControls>=1){ var els=document.getElementsByClassName('buyNutWorldControl'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=1000000000||nutGalacticReigns>=1){ var els=document.getElementsByClassName('buyNutGalacticReign'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=50000000000||deezNutGuys>=1){ var els=document.getElementsByClassName('buyDeezNutGuy'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=700000000000||nutTimeTravels>=1){ var els=document.getElementsByClassName('buyNutTimeTravel'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=30000000000000||nutUniversalDominations>=1){ var els=document.getElementsByClassName('buyNutUniversalDomination'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=140000000000000||nutGods>=1){ var els=document.getElementsByClassName('buyNutGod'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=1800000000000000||nutAfterlives>=1){ var els=document.getElementsByClassName('buyNutAfterlife'); for(let i=0;i<els.length;i++)els[i].style.display=''; }
	if(nuts>=30||prestigeGain>0){ var e=document.getElementById('gamblingButton'); if(e)e.style.display=""; }
	if(nuts>=100||prestigeGain>0){ var e=document.getElementById('prestigeButton'); if(e)e.style.display=""; var e2=document.getElementById('prestigeGainDiv'); if(e2)e2.style.display=""; }
}

function CheckMobile(){ var r=window.innerWidth/window.innerHeight; if(r<0.745&&page=="index.html"){window.location.href="mobile.html";} else if(r>=0.745&&page=="mobile.html"){window.location.href="index.html";} else if(r<0.745&&page==""){window.location.href="mobile.html";} }
window.addEventListener('resize',CheckMobile); CheckMobile();

// ===== GAMBLING / RPS (with lucky mode + streak) =====
function Gamble(level){ var ma=[0,3,6,12,24,50][level]||3; var x=prompt("enter an amount of nuts, total nuts: "+round(nuts),round(nuts)); if(x>=1&&x<=nuts){ if(confirm("you selected "+x+" nuts, are you sure you want to gamble them for a chance to get "+(x*ma)+" back?")){ nuts=nuts-x; UpdateValues(); var r=luckyMode?2:Math.floor(Math.random()*(level*4))+1; if(r==2||luckyMode){ alert("you win "+(x*ma)+" nuts!"); nuts=nuts+x*ma; totalNutsEarned+=x*ma; } else { alert("bad luck, the random number was "+r+" and you were aiming for 2"); } UpdateValues(); } } else if(x>nuts){ alert("enter an amount under your current nuts"); } }
function ScissorsPaperRock(pick){ var x=prompt("enter an amount of nuts, total nuts: "+round(nuts),round(nuts)); if(x>=1&&x<=nuts){ if(confirm("you selected "+x+" nuts, are you sure you want to gamble them for a chance to get "+(x*2.5)+" back?")){ nuts=nuts-x; UpdateValues(); var bn=luckyMode?(pick==='rock'?3:(pick==='paper'?1:2)):Math.floor(Math.random()*3)+1; var bot=bn===1?"paper":(bn===2?"rock":"scissors"); var win=(pick==="scissors"&&bot==="paper")||(pick==="paper"&&bot==="rock")||(pick==="rock"&&bot==="scissors"); var tie=(pick===bot); if(win){ rpsWinStreak++; if(rpsWinStreak>rpsHighestStreak)rpsHighestStreak=rpsWinStreak; x=x*2.5; alert("you win, the enemy chose "+bot+" and you chose "+pick+"!\n"+x+" nuts gained.\nWin Streak: "+rpsWinStreak+"/3"); nuts+=x; totalNutsEarned+=x; if(rpsWinStreak>=3&&!autoClickerUnlocked){ autoClickerUnlocked=true; autoClickerEnabled=true; alert("AUTO CLICKER UNLOCKED! Clicking 3-5x/sec."); } } else if(tie){ alert("tie, the enemy chose "+bot); nuts+=x; } else { rpsWinStreak=0; alert("you lose, the enemy chose "+bot+"\n"+x+" nuts lost. Streak reset."); } UpdateValues(); } } else if(x>nuts){ alert("enter an amount under your current nuts"); } }

// ===== AUTO CLICKER + GOLDEN NUT =====
window.setInterval(function(){ if(autoClickerUnlocked&&autoClickerEnabled){ let c=Math.floor(Math.random()*3)+3; clicksPerSecond=c; let el=document.getElementById('clicksPerSecDisplay'); if(el)el.innerHTML="Clicks/sec: "+c; for(let i=0;i<c;i++){ nuts=round(nuts+clickDamage); totalNutsEarned+=clickDamage; totalClicks++; xp++; } UpdateLevel(); UpdateValues(); } },1000);
window.setInterval(function(){ if(goldenNutActive){ goldenNutTimeLeft--; let el=document.getElementById('goldenNutTimer'); if(el)el.innerHTML="Golden Nut: "+goldenNutTimeLeft+"s"; if(goldenNutTimeLeft<=0){ goldenNutActive=false; goldenNutMultiplier=1; let n=document.getElementById('goldenNutEl'); if(n)n.remove(); if(el)el.innerHTML="Golden Nut: None"; UpdateDamage(); } } },1000);
window.setInterval(function(){ if(!goldenNutActive&&Math.random()<0.06){ spawnGoldenNut(); } },15000);
function spawnGoldenNut(){ if(goldenNutActive)return; let el=document.createElement('div'); el.id='goldenNutEl'; el.innerHTML='🥜'; el.style.cssText='position:fixed;top:'+(Math.random()*60+20)+'%;left:'+(Math.random()*60+20)+'%;font-size:48px;cursor:pointer;z-index:9998;filter:drop-shadow(0 0 10px gold);'; el.onclick=function(){ this.remove(); goldenNutActive=true; goldenNutTimeLeft=60; goldenNutMultiplier=10; let t=document.getElementById('goldenNutTimer'); if(t)t.innerHTML="Golden Nut: 60s"; UpdateDamage(); alert("Golden Nut Activated! 10x production for 60s!"); }; document.body.appendChild(el); }

// ===== SAVE / LOAD =====
function Save(){ let sg={nuts,maxNuts,totalNutsEarned,totalClicks,totalBuildingsOwned,totalUpgradesPurchased,highestNutsPerSec,highestClickDamage,playTimeSeconds,clickUpgrades,clickUpgrades2,clickUpgrades3,allUpgrades,nutBoyBonuses,h,m,s,level,xp,bgNum,ranInvert,prestigeGain,audioMuted,musicMuted,musicProgress:music.currentTime,nutBoyUpgradeShown,clickUpgradeShown,click2UpgradeShown,click3UpgradeShown,allUpgradeShown,luckyMode,autoClickerUnlocked,autoClickerEnabled,rpsWinStreak,rpsHighestStreak,buyMode}; PAGE1_IDS.forEach(id=>sg[COUNT_VAR[id]]=window[COUNT_VAR[id]]); PAGE1_IDS.forEach(id=>sg[DMG_VAR[id]]=window[DMG_VAR[id]]); BUILDINGS_EXTRA.forEach(b=>{sg[b.id+'s']=window[b.id+'s'];sg[b.id+'Damage']=window[b.id+'Damage'];}); localStorage.setItem("nutSimSave",JSON.stringify(sg)); }
function Load(){ let str=localStorage.getItem("nutSimSave"); if(str){ let sg=JSON.parse(str); ['nuts','maxNuts','totalNutsEarned','totalClicks','totalBuildingsOwned','totalUpgradesPurchased','highestNutsPerSec','highestClickDamage','playTimeSeconds','clickUpgrades','clickUpgrades2','clickUpgrades3','allUpgrades','nutBoyBonuses','h','m','s','level','xp','bgNum','ranInvert','prestigeGain','audioMuted','musicMuted','musicProgress','nutBoyUpgradeShown','clickUpgradeShown','click2UpgradeShown','click3UpgradeShown','allUpgradeShown','luckyMode','autoClickerUnlocked','autoClickerEnabled','rpsWinStreak','rpsHighestStreak','buyMode'].forEach(k=>{ if(sg[k]!==undefined)window[k]=sg[k]; }); PAGE1_IDS.forEach(id=>{ if(sg[COUNT_VAR[id]]!==undefined)window[COUNT_VAR[id]]=sg[COUNT_VAR[id]]; if(sg[DMG_VAR[id]]!==undefined)window[DMG_VAR[id]]=sg[DMG_VAR[id]]; }); BUILDINGS_EXTRA.forEach(b=>{ if(sg[b.id+'s']!==undefined)window[b.id+'s']=sg[b.id+'s']; if(sg[b.id+'Damage']!==undefined)window[b.id+'Damage']=sg[b.id+'Damage']; }); } if(localStorage.getItem("prestigeSave")){ let p=JSON.parse(localStorage.getItem("prestigeSave")); if(p.prestigeGain!==undefined)prestigeGain=p.prestigeGain; } let pg=document.getElementById('prestigeGainText'); if(pg)pg.innerHTML=kFormatter(round(prestigeGain)); UpdateValues(); UpdateCosts(); UpdateDamage(); UpdateLevel(); CheckAmounts(); }
window.setInterval(Save,5000); window.onbeforeunload=function(){ if(!deleted)Save(); };

// ===== KEYBOARD =====
document.body.onkeydown=function(e){ if(e.keyCode==32){ e.preventDefault(); clickAnimation(); if(!pressed){ clickOnButton(); pressed=true; } } };
document.body.onkeyup=function(e){ if(e.keyCode==32){ releaseAnimation(); pressed=false; } };

// ===== NEW UI INJECTION (dev tools, stats, buy toggle, timers) =====
window.addEventListener('DOMContentLoaded',()=>{
	if(!document.getElementById('devTrigger')){ let t=document.createElement('div'); t.id='devTrigger'; t.style.cssText='position:fixed;top:0;left:0;width:14px;height:14px;z-index:99999;'; t.onclick=toggleDevMenu; document.body.appendChild(t); }
	if(!document.getElementById('devMenu')){ let m=document.createElement('div'); m.id='devMenu'; m.style.cssText='display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#111;color:#0f0;padding:18px;border:2px solid #0f0;z-index:100000;font-family:monospace;min-width:220px;'; m.innerHTML='<h3 style="margin-top:0;color:#0f0">DEV TOOLS</h3><button onclick="devMultiply(2)">x2 Nuts</button> <button onclick="devMultiply(0.5)">/2 Nuts</button><br><br><button onclick="toggleLuckyMode()">Lucky Mode: <span id="luckyStatus">OFF</span></button><br><br><button onclick="toggleAutoClickerDev()">Auto Clicker: <span id="acStatus">OFF</span></button><br><br><button onclick="spawnGoldenNut()">Spawn Golden Nut</button><br><br><button onclick="toggleDevMenu()" style="background:#900;color:#fff">Close</button>'; document.body.appendChild(m); }
	if(!document.getElementById('buyModeToggle')){ let b=document.createElement('button'); b.id='buyModeToggle'; b.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:9998;padding:6px 14px;cursor:pointer;font-weight:bold;border-radius:6px;'; b.onclick=function(){ buyMode=(buyMode==='buy1')?'buyMax':'buy1'; this.innerText=(buyMode==='buy1')?'Buy 1':'Buy MAX'; }; b.innerText=(buyMode==='buy1')?'Buy 1':'Buy MAX'; document.body.appendChild(b); }
	if(!document.getElementById('statsButton')){ let b=document.createElement('button'); b.id='statsButton'; b.innerText='Stats'; b.style.cssText='position:fixed;bottom:8px;right:8px;z-index:9998;padding:6px 12px;cursor:pointer;'; b.onclick=toggleStats; document.body.appendChild(b); }
	if(!document.getElementById('clicksPerSecDisplay')){ let d=document.createElement('div'); d.id='clicksPerSecDisplay'; d.style.cssText='position:fixed;bottom:40px;right:8px;z-index:9998;color:#fff;font-weight:bold;text-shadow:1px 1px 2px #000;font-size:14px;'; d.innerText='Clicks/sec: 0'; document.body.appendChild(d); }
	if(!document.getElementById('goldenNutTimer')){ let t=document.createElement('div'); t.id='goldenNutTimer'; t.style.cssText='position:fixed;top:8px;right:8px;z-index:9998;color:gold;font-weight:bold;font-size:16px;text-shadow:1px 1px 2px #000;'; t.innerText='Golden Nut: None'; document.body.appendChild(t); }
	if(!document.getElementById('statsModal')){ let m=document.createElement('div'); m.id='statsModal'; m.style.cssText='display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#111;color:#fff;padding:20px;border:2px solid gold;z-index:100000;font-family:sans-serif;min-width:260px;'; m.innerHTML='<h3 style="color:gold;margin-top:0">STATS</h3><div id="statsContent" style="line-height:1.7"></div><br><button onclick="toggleStats()" style="padding:5px 10px;cursor:pointer">Close</button>'; document.body.appendChild(m); }
	changeBuildingPage(0);
});
function changeBuildingPage(dir){ currentBuildingPage+=dir; if(currentBuildingPage<1)currentBuildingPage=1; if(currentBuildingPage>totalBuildingPages)currentBuildingPage=totalBuildingPages; let ind=document.getElementById('buildingPageIndicator'); if(ind)ind.innerText="Page "+currentBuildingPage+" / "+totalBuildingPages; document.querySelectorAll('.building-btn').forEach(btn=>{ let p=parseInt(btn.getAttribute('data-page')); if(p===currentBuildingPage){ btn.classList.remove('hidden-by-page'); } else { btn.classList.add('hidden-by-page'); btn.style.display='none'; } }); CheckAmounts(); }
function toggleDevMenu(){ let m=document.getElementById('devMenu'); m.style.display=(m.style.display==='none')?'block':'none'; let ls=document.getElementById('luckyStatus'); if(ls)ls.innerText=luckyMode?'ON':'OFF'; let ac=document.getElementById('acStatus'); if(ac)ac.innerText=autoClickerEnabled?'ON':'OFF'; }
function devMultiply(f){ nuts=round(nuts*f); UpdateValues(); Save(); }
function toggleLuckyMode(){ luckyMode=!luckyMode; let ls=document.getElementById('luckyStatus'); if(ls)ls.innerText=luckyMode?'ON':'OFF'; }
function toggleAutoClickerDev(){ if(!autoClickerUnlocked){ alert("Win 3 RPS in a row to unlock."); return; } autoClickerEnabled=!autoClickerEnabled; let ac=document.getElementById('acStatus'); if(ac)ac.innerText=autoClickerEnabled?'ON':'OFF'; }
function toggleStats(){ let m=document.getElementById('statsModal'); if(m.style.display==='none'||m.style.display===''){ let c=document.getElementById('statsContent'); c.innerHTML='<b>Total Nuts Earned:</b> '+kFormatter(totalNutsEarned)+'<br><b>Current Nuts:</b> '+kFormatter(nuts)+'<br><b>Total Clicks:</b> '+totalClicks.toLocaleString()+'<br><b>Buildings Owned:</b> '+totalBuildingsOwned+'<br><b>Upgrades Purchased:</b> '+totalUpgradesPurchased+'<br><b>Level:</b> '+level+'<br><b>XP:</b> '+round(xp)+' / '+levelAmount+'<br><b>Highest Nuts/sec:</b> '+kFormatter(highestNutsPerSec)+'<br><b>Highest Click Dmg:</b> '+kFormatter(highestClickDamage)+'<br><b>Play Time:</b> '+h+'h '+m+'m '+s+'s<br><b>RPS Best Streak:</b> '+rpsHighestStreak; m.style.display='block'; } else { m.style.display='none'; } }

// ===== INIT (same as original) =====
if(page!="mobile.html"){ var ci=document.getElementById('customImage'); if(ci)ci.onchange=function(){ var f=this.files[0]; if(f){ document.getElementById("middleNut").src=window.URL.createObjectURL(f); } }; }
var mb=document.getElementById('menuButton'); if(mb)mb.style.cursor="default"; var mb2=document.getElementById('menuButton2'); if(mb2)mb2.style.cursor="default"; var mb3=document.getElementById('menuButton3'); if(mb3)mb3.style.cursor="default";
Load(); music.currentTime=musicProgress; CheckAmounts(); releaseAnimation(); toggleMusic(); toggleMusic(); toggleAudio(); toggleAudio();
var mb=document.getElementById('menuButton'); if(mb)mb.disabled=true; var mb2=document.getElementById('menuButton2'); if(mb2)mb2.disabled=true; var mb3=document.getElementById('menuButton3'); if(mb3)mb3.disabled=true;
