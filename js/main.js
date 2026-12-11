// Epic messy code Baby !! (Now with 100% more Nut Supremacy)
// Nut Simulator 2.0 - Final Upgraded Script

var nuts = 0;
var maxNuts = 0;
var totalNutsEarned = 0;
var totalClicks = 0;
var totalBuildingsOwned = 0;
var totalUpgradesPurchased = 0;
var highestNutsPerSec = 0;
var highestClickDamage = 0;
var playTimeSeconds = 0;

var clickDamage = 1;
var clickUpgrades = 0;
var clickUpgrades2 = 0;
var clickUpgrades3 = 0;
var allUpgrades = 0;
var nutBoyBonuses = 0;

var h = 0, m = 0, s = 0;
var pressed = false;
var deleted = false;
var landscape = true;

var level = 0;
var xp = 0;
var barAmount = 0;
var levelAmount = 0;
var levelMultiplier = 1;

var bgNum = 1;
var ranInvert = false;
var prestigeGain = 0;

var url = window.location.pathname;
var page = url.substring(url.lastIndexOf('/') + 1);

// New Features Globals
var buyMode = "buy1";
var luckyMode = false;
var autoClickerUnlocked = false;
var autoClickerEnabled = false;
var rpsWinStreak = 0;
var rpsHighestStreak = 0;
var clicksPerSecond = 0;

var goldenNutActive = false;
var goldenNutTimeLeft = 0;
var goldenNutMultiplier = 1;

var currentBuildingPage = 1;
const totalBuildingPages = 5;

// Audio
var buyAudio = new Audio('audio/buy.wav');
var cantBuyAudio = new Audio('audio/cantbuy.wav');
var clickAudio = new Audio('audio/click.wav');
var menuAudio = new Audio('audio/openmenu.wav');
var music = new Audio('audio/sneakysnitch.mp3');
var audioMuted = false;
var musicMuted = false;
var musicProgress = 0;

var nutBoyUpgradeShown = false;
var clickUpgradeShown = false;
var click2UpgradeShown = false;
var click3UpgradeShown = false;
var allUpgradeShown = false;

// ==========================================
// BUILDINGS CONFIGURATION (5 Full Pages)
// ==========================================
const BUILDINGS = [
    // Page 1
    { id: 'nutKid', name: 'Nut Kid', baseCost: 15, costMult: 1.1, baseDamage: 0.1 },
    { id: 'nutBoy', name: 'Nut Boy', baseCost: 50, costMult: 1.1, baseDamage: 1 },
    { id: 'nutMan', name: 'Nut Man', baseCost: 1000, costMult: 1.1, baseDamage: 8 },
    { id: 'nutFarm', name: 'Nut Farm', baseCost: 13000, costMult: 1.1, baseDamage: 47 },
    { id: 'nutFactory', name: 'Nut Factory', baseCost: 150000, costMult: 1.1, baseDamage: 260 },
    { id: 'nutBank', name: 'Nut Bank', baseCost: 1400000, costMult: 1.1, baseDamage: 1400 },
    { id: 'nutEmpire', name: 'Nut Empire', baseCost: 20000000, costMult: 1.1, baseDamage: 7800 },
    { id: 'nutWorldControl', name: 'World Nut Control', baseCost: 330000000, costMult: 1.1, baseDamage: 44000 },
    { id: 'nutGalacticReign', name: 'Galactic Nut Reign', baseCost: 1500000000, costMult: 1.1, baseDamage: 260000 },
    { id: 'deezNutGuy', name: 'Deez Nut Guy', baseCost: 75000000000, costMult: 1.1, baseDamage: 1600000 },
    { id: 'nutTimeTravel', name: 'Time Travelling Nuts', baseCost: 1000000000000, costMult: 1.1, baseDamage: 10000000 },
    { id: 'nutUniversalDomination', name: 'Universal Nut Domination', baseCost: 40000000000000, costMult: 1.1, baseDamage: 65000000 },
    { id: 'nutGod', name: 'Nut God', baseCost: 170000000000000, costMult: 1.1, baseDamage: 430000000 },
    { id: 'nutAfterlife', name: 'Nut Afterlife', baseCost: 2000000000000000, costMult: 1.1, baseDamage: 2900000000 },
    // Page 2
    { id: 'nutMultiverse', name: 'Nut Multiverse', baseCost: 1e15, costMult: 1.15, baseDamage: 1e13 },
    { id: 'nutDimension', name: 'Nut Dimension', baseCost: 5e15, costMult: 1.15, baseDamage: 5e13 },
    { id: 'nutReality', name: 'Nut Reality', baseCost: 2e16, costMult: 1.15, baseDamage: 2e14 },
    { id: 'nutTimeline', name: 'Nut Timeline', baseCost: 1e17, costMult: 1.15, baseDamage: 1e15 },
    { id: 'nutSingularity', name: 'Nut Singularity', baseCost: 5e17, costMult: 1.15, baseDamage: 5e15 },
    { id: 'nutAscension', name: 'Nut Ascension', baseCost: 2e18, costMult: 1.15, baseDamage: 2e16 },
    { id: 'nutOmnipresence', name: 'Nut Omnipresence', baseCost: 1e19, costMult: 1.15, baseDamage: 1e17 },
    { id: 'nutCreator', name: 'Nut Creator', baseCost: 5e19, costMult: 1.15, baseDamage: 5e17 },
    { id: 'nutSimulation', name: 'Nut Simulation', baseCost: 2e20, costMult: 1.15, baseDamage: 2e18 },
    { id: 'nutDeveloper', name: 'Nut Developer', baseCost: 1e21, costMult: 1.15, baseDamage: 1e19 },
    { id: 'nutSourceCode', name: 'Nut Source Code', baseCost: 5e21, costMult: 1.15, baseDamage: 5e19 },
    { id: 'nutServer', name: 'Nut Server', baseCost: 2e22, costMult: 1.15, baseDamage: 2e20 },
    { id: 'nutInternet', name: 'Nut Internet', baseCost: 1e23, costMult: 1.15, baseDamage: 1e21 },
    { id: 'nutCivilization', name: 'Nut Civilization', baseCost: 5e23, costMult: 1.15, baseDamage: 5e21 },
    // Page 3
    { id: 'nutGalaxyCluster', name: 'Nut Galaxy Cluster', baseCost: 2e24, costMult: 1.15, baseDamage: 2e22 },
    { id: 'nutMegaverse', name: 'Nut Megaverse', baseCost: 1e25, costMult: 1.15, baseDamage: 1e23 },
    { id: 'nutHyperverse', name: 'Nut Hyperverse', baseCost: 5e25, costMult: 1.15, baseDamage: 5e23 },
    { id: 'nutInfinity', name: 'Nut Infinity', baseCost: 2e26, costMult: 1.15, baseDamage: 2e24 },
    { id: 'nutEternality', name: 'Nut Eternality', baseCost: 1e27, costMult: 1.15, baseDamage: 1e25 },
    { id: 'nutBeyond', name: 'Nut Beyond', baseCost: 5e27, costMult: 1.15, baseDamage: 5e25 },
    { id: 'cosmicNutEntity', name: 'Cosmic Nut Entity', baseCost: 2e28, costMult: 1.15, baseDamage: 2e26 },
    { id: 'nutOverlord', name: 'Nut Overlord', baseCost: 1e29, costMult: 1.15, baseDamage: 1e27 },
    { id: 'nutArchitect', name: 'Nut Architect', baseCost: 5e29, costMult: 1.15, baseDamage: 5e27 },
    { id: 'nutFabricator', name: 'Nut Fabricator', baseCost: 2e30, costMult: 1.15, baseDamage: 2e28 },
    { id: 'nutNexus', name: 'Nut Nexus', baseCost: 1e31, costMult: 1.15, baseDamage: 1e29 },
    { id: 'nutPrime', name: 'Nut Prime', baseCost: 5e31, costMult: 1.15, baseDamage: 5e29 },
    { id: 'nutOmega', name: 'Nut Omega', baseCost: 2e32, costMult: 1.15, baseDamage: 2e30 },
    { id: 'nutTranscendence', name: 'Nut Transcendence', baseCost: 1e33, costMult: 1.15, baseDamage: 1e31 },
    // Page 4
    { id: 'nutSupernova', name: 'Nut Supernova', baseCost: 5e33, costMult: 1.15, baseDamage: 5e31 },
    { id: 'nutVoid', name: 'Nut Void', baseCost: 2e34, costMult: 1.15, baseDamage: 2e32 },
    { id: 'nutAncientOne', name: 'Nut Ancient One', baseCost: 1e35, costMult: 1.15, baseDamage: 1e33 },
    { id: 'nutMatrix', name: 'Nut Matrix', baseCost: 5e35, costMult: 1.15, baseDamage: 5e33 },
    { id: 'nutCreatorPrime', name: 'Nut Creator Prime', baseCost: 2e36, costMult: 1.15, baseDamage: 2e34 },
    { id: 'nutSupremeBeing', name: 'Nut Supreme Being', baseCost: 1e37, costMult: 1.15, baseDamage: 1e35 },
    { id: 'nutQuantumCore', name: 'Nut Quantum Core', baseCost: 5e37, costMult: 1.15, baseDamage: 5e35 },
    { id: 'nutUniversalEngine', name: 'Nut Universal Engine', baseCost: 2e38, costMult: 1.15, baseDamage: 2e36 },
    { id: 'nutDimensionalRift', name: 'Nut Dimensional Rift', baseCost: 1e39, costMult: 1.15, baseDamage: 1e37 },
    { id: 'nutChaosLord', name: 'Nut Chaos Lord', baseCost: 5e39, costMult: 1.15, baseDamage: 5e37 },
    { id: 'nutTimeEmperor', name: 'Nut Time Emperor', baseCost: 2e40, costMult: 1.15, baseDamage: 2e38 },
    { id: 'nutInfiniteSource', name: 'Nut Infinite Source', baseCost: 1e41, costMult: 1.15, baseDamage: 1e39 },
    { id: 'nutEternalRealm', name: 'Nut Eternal Realm', baseCost: 5e41, costMult: 1.15, baseDamage: 5e39 },
    { id: 'nutMastermind', name: 'Nut Mastermind', baseCost: 2e42, costMult: 1.15, baseDamage: 2e40 },
    // Page 5
    { id: 'nutFinalForm', name: 'Nut Final Form', baseCost: 1e43, costMult: 1.15, baseDamage: 1e41 },
    { id: 'nutGodfather', name: 'Nut Godfather', baseCost: 5e43, costMult: 1.15, baseDamage: 5e41 },
    { id: 'nutUltraHyperMegaNut', name: 'Ultra Hyper Mega Nut', baseCost: 2e44, costMult: 1.15, baseDamage: 2e42 },
    { id: 'nutEndgame', name: 'Nut Endgame', baseCost: 1e45, costMult: 1.15, baseDamage: 1e43 },
    { id: 'nutBeyondEndgame', name: 'Nut Beyond Endgame', baseCost: 5e45, costMult: 1.15, baseDamage: 5e43 },
    { id: 'nutAscendedOne', name: 'Nut Ascended One', baseCost: 2e46, costMult: 1.15, baseDamage: 2e44 },
    { id: 'nutEldritchNut', name: 'Nut Eldritch Nut', baseCost: 1e47, costMult: 1.15, baseDamage: 1e45 },
    { id: 'nutCelestialNut', name: 'Nut Celestial Nut', baseCost: 5e47, costMult: 1.15, baseDamage: 5e45 },
    { id: 'nutUnstoppableNut', name: 'Nut Unstoppable Nut', baseCost: 2e48, costMult: 1.15, baseDamage: 2e46 },
    { id: 'nutOmegaPrime', name: 'Nut Omega Prime', baseCost: 1e49, costMult: 1.15, baseDamage: 1e47 },
    { id: 'nutEternalKing', name: 'Nut Eternal King', baseCost: 5e49, costMult: 1.15, baseDamage: 5e47 },
    { id: 'nutCreatorSupreme', name: 'Nut Creator Supreme', baseCost: 2e50, costMult: 1.15, baseDamage: 2e48 },
    { id: 'nutLegend', name: 'Nut Legend', baseCost: 1e51, costMult: 1.15, baseDamage: 1e49 },
    { id: 'thomasesNut', name: "Thomas's Nut", baseCost: 1e60, costMult: 1.5, baseDamage: 1e58 }
];

BUILDINGS.forEach(b => {
    window[b.id + 's'] = 0;
    window[b.id + 'CostNext'] = b.baseCost;
    window[b.id + 'Damage'] = b.baseDamage;
});

music.play();
music.loop = true;
CheckBackground();

// ==========================================
// CORE FUNCTIONS
// ==========================================
function checkTime(i) { return (i < 10) ? "0" + i : i; }

function kFormatter(num) {
    if (num > 999 && num < 999999) return round(num / 1000) + "k";
    if (num < 1000) return round(num);
    if (num >= 1000000 && num < 1000000000) return round(num / 1000000) + "m";
    if (num >= 1000000000 && num < 1000000000000) return round(num / 1000000000) + "b";
    if (num >= 1000000000000 && num < 1000000000000000) return round(num / 1000000000000) + "t";
    if (num >= 1000000000000000 && num < 1000000000000000000) return round(num / 1000000000000000) + " quadrillion";
    if (num >= 1000000000000000000 && num < 1000000000000000000000) return round(num / 1000000000000000000) + " quintillion";
    if (num >= 1000000000000000000000) return round(num / 1000000000000000000000) + " sextillion";
    return num.toExponential(2);
}

function round(input) { return Math.round(input * 100) / 100; }
function stopAudio(audio) { audio.pause(); audio.currentTime = 0; }

function toggleAudio() {
    audioMuted = !audioMuted;
    clickAudio.muted = buyAudio.muted = cantBuyAudio.muted = menuAudio.muted = audioMuted;
}
function toggleMusic() {
    musicMuted = !musicMuted;
    music.muted = musicMuted;
}

// ==========================================
// BUY LOGIC (Supports Buy 1 & Buy Max)
// ==========================================
function attemptBuy(building) {
    if (building === 'buyNutBoyBonus') {
        let cost = Math.floor(100 * Math.pow(5, nutBoyBonuses));
        if (nutBoyBonuses < 5 && nuts >= cost) {
            nutBoyBonuses++; nuts -= cost; xp += 0.5; UpdateLevel(); totalUpgradesPurchased++;
            nutBoyDamage = nutBoyDamage * 2 + prestigeGain; return true;
        }
    } else if (building === 'x2Click') {
        let cost = Math.floor(300 * Math.pow(2, clickUpgrades));
        if (nuts >= cost) { clickUpgrades++; nuts -= cost; xp += 0.5; UpdateLevel(); totalUpgradesPurchased++; return true; }
    } else if (building === 'clickUpgrade2') {
        let cost = Math.floor(5000 * Math.pow(2, clickUpgrades2));
        if (nuts >= cost) { clickUpgrades2++; nuts -= cost; xp += 0.5; UpdateLevel(); totalUpgradesPurchased++; return true; }
    } else if (building === 'clickUpgrade3') {
        let cost = Math.floor(500000 * Math.pow(2, clickUpgrades3));
        if (nuts >= cost) { clickUpgrades3++; nuts -= cost; xp += 0.5; UpdateLevel(); totalUpgradesPurchased++; return true; }
    } else if (building === 'allUpgrade') {
        let cost = Math.floor(100000 * Math.pow(5, allUpgrades));
        if (allUpgrades < 5 && nuts >= cost) {
            allUpgrades++; nuts -= cost; xp += 0.5; UpdateLevel(); totalUpgradesPurchased++;
            BUILDINGS.forEach(b => { if(b.id !== 'thomasesNut') window[b.id + 'Damage'] = (window[b.id + 'Damage'] || b.baseDamage) * 2 + prestigeGain; });
            return true;
        }
    } else {
        let b = BUILDINGS.find(x => x.id === building);
        if (b) {
            let count = window[b.id + 's'] || 0;
            let cost = Math.floor(b.baseCost * Math.pow(b.costMult, count));
            if (nuts >= cost) {
                window[b.id + 's'] = count + 1;
                nuts -= cost; xp += 0.5; UpdateLevel(); totalBuildingsOwned++;
                return true;
            }
        }
    }
    return false;
}

function buy(building) {
    let boughtAny = false;
    if (buyMode === 'buyMax') {
        while (attemptBuy(building)) { boughtAny = true; }
        if (!boughtAny) { stopAudio(cantBuyAudio); cantBuyAudio.play(); }
    } else {
        if (attemptBuy(building)) { boughtAny = true; }
        else { stopAudio(cantBuyAudio); cantBuyAudio.play(); }
    }
    if (boughtAny) { stopAudio(buyAudio); buyAudio.play(); }
    UpdateValues(); UpdateCosts(); UpdateDamage(); GreyOutButtons(); Save();
    
    if (page != "mobile.html") {
        let upg = document.getElementById('upgrades'); if(upg) upg.style.display = "";
        let dmg = document.getElementById('damage'); if(dmg) dmg.style.display = "";
        let cbt = document.getElementById('clickBonusText'); if(cbt) cbt.style.display = "";
        let l2 = document.getElementById('line2'); if(l2) l2.style.display = "";
        let leftpanel = document.getElementsByClassName("item2")[0];
        if (leftpanel) leftpanel.style.padding = "1vw 1.5vw";
    }
}

// ==========================================
// UPDATE & UI FUNCTIONS
// ==========================================
function UpdateDamage() {
    let thomasMult = (window['thomasesNuts'] > 0) ? 100 : 1;
    let baseTotal = 0;
    BUILDINGS.forEach(b => { baseTotal += (window[b.id + 'Damage'] || b.baseDamage) * (window[b.id + 's'] || 0); });
    totalDamage = round((prestigeGain + levelMultiplier) * baseTotal * thomasMult * goldenNutMultiplier);
    if (totalDamage > highestNutsPerSec) highestNutsPerSec = totalDamage;
}

function UpdateCosts() {
    BUILDINGS.forEach(b => {
        let count = window[b.id + 's'] || 0;
        window[b.id + 'CostNext'] = Math.floor(b.baseCost * Math.pow(b.costMult, count));
        let el = document.getElementById(b.id + 'Cost');
        if (el) el.innerHTML = kFormatter(window[b.id + 'CostNext']);
    });
    let elNBB = document.getElementById('nutBoyBonusCost'); if(elNBB) elNBB.innerHTML = kFormatter(Math.floor(100 * Math.pow(5, nutBoyBonuses)));
    let elCU = document.getElementById('clickCost'); if(elCU) elCU.innerHTML = kFormatter(Math.floor(300 * Math.pow(2, clickUpgrades)));
    let elCU2 = document.getElementById('clickCost2'); if(elCU2) elCU2.innerHTML = kFormatter(Math.floor(5000 * Math.pow(2, clickUpgrades2)));
    let elCU3 = document.getElementById('clickCost3'); if(elCU3) elCU3.innerHTML = kFormatter(Math.floor(500000 * Math.pow(2, clickUpgrades3)));
    let elAU = document.getElementById('allUpgradeCost'); if(elAU) elAU.innerHTML = kFormatter(Math.floor(100000 * Math.pow(5, allUpgrades)));
}

function UpdateValues() {
    CheckBackground();
    levelMultiplier = 1 + level * 0.05;
    let thomasMult = (window['thomasesNuts'] > 0) ? 100 : 1;
    let clickUpgradesTemp = 15 * clickUpgrades;
    let clickUpgrades2Temp = 50 * clickUpgrades2;
    
    clickDamage = (clickUpgrades3 > 0) ? (clickUpgrades3 * (3 * (1 + clickUpgradesTemp + clickUpgrades2Temp))) : (1 + clickUpgradesTemp + clickUpgrades2Temp);
    clickDamage = round(clickDamage * thomasMult * goldenNutMultiplier);
    if (clickDamage > highestClickDamage) highestClickDamage = clickDamage;

    document.getElementById('nuts').innerHTML = kFormatter(round(nuts));
    let ng = document.getElementById('nutsGamble'); if(ng) ng.innerHTML = round(nuts);
    document.getElementById('clickDamage').innerHTML = kFormatter(round(clickDamage));
    document.getElementById('totalDamage').innerHTML = kFormatter(round(totalDamage));
    document.getElementById('damageAdded').innerHTML = "+ " + kFormatter(round(totalDamage)) + "/sec";
    document.getElementById('addedNuts').innerHTML = "+ " + kFormatter(round(totalDamage));
    
    BUILDINGS.forEach(b => {
        let count = window[b.id + 's'] || 0;
        let elCount = document.getElementById(b.id + 's'); if (elCount) elCount.innerHTML = count;
        let elDmg = document.getElementById(b.id + 'Damage'); if (elDmg) elDmg.innerHTML = kFormatter(round(window[b.id + 'Damage'] || b.baseDamage));
        let elTotalDmg = document.getElementById(b.id + 'TotalDmg');
        if (elTotalDmg) {
            let dmg = (window[b.id + 'Damage'] || b.baseDamage);
            elTotalDmg.innerHTML = kFormatter(round(count * (prestigeGain + levelMultiplier) * dmg * thomasMult * goldenNutMultiplier));
        }
    });

    document.getElementById('nutBoyBonuses').innerHTML = nutBoyBonuses;
    document.getElementById('clickUpgrades').innerHTML = clickUpgrades;
    document.getElementById('clickUpgrades2').innerHTML = clickUpgrades2;
    document.getElementById('clickUpgrades3').innerHTML = clickUpgrades3;
    document.getElementById('allUpgrades').innerHTML = allUpgrades;
}

function UpdateLevel() {
    let bar = document.getElementById("bar");
    let totalWidth = 30;
    levelAmount = 20 + level * 2;
    let barMultiplier = totalWidth / levelAmount;
    barAmount = barMultiplier * xp;
    if (bar) bar.style.width = barAmount + "%";
    if (barAmount >= totalWidth) {
        if (bar) bar.style.width = "0px";
        barAmount = 0; level++; xp = 0; UpdateValues(); UpdateDamage();
    }
    let elXp = document.getElementById('xp'); if(elXp) elXp.innerHTML = xp;
    let elXpNext = document.getElementById('xptonextlevelnumber'); if(elXpNext) elXpNext.innerHTML = levelAmount - xp;
    let elLvl = document.getElementById('levelnumber'); if(elLvl) elLvl.innerHTML = level;
    let elMult = document.getElementById('multipliernumber'); if(elMult) elMult.innerHTML = round(levelMultiplier) + "x";
}

function GreyOutButtons() {
    BUILDINGS.forEach(b => {
        let cost = window[b.id + 'CostNext'];
        let className = 'buy' + b.id.charAt(0).toUpperCase() + b.id.slice(1);
        let els = document.getElementsByClassName(className);
        if (els.length > 1) els[1].style.webkitFilter = (nuts < cost) ? "brightness(70%)" : "";
    });
    let elsNBB = document.getElementsByClassName('buyNutBoyBonus');
    if(elsNBB.length > 1) elsNBB[1].style.webkitFilter = (nutBoyBonuses >= 5) ? "brightness(60%)" : ((nuts < Math.floor(100 * Math.pow(5, nutBoyBonuses))) ? "brightness(70%)" : "");
    let elsAU = document.getElementsByClassName('buyAllUpgrade');
    if(elsAU.length > 1) elsAU[1].style.webkitFilter = (allUpgrades >= 5) ? "brightness(60%)" : ((nuts < Math.floor(100000 * Math.pow(5, allUpgrades))) ? "brightness(70%)" : "");
}

function CheckAmounts() {
    GreyOutButtons();
    BUILDINGS.forEach(b => {
        let count = window[b.id + 's'] || 0;
        let threshold = b.baseCost * 0.8;
        if (nuts >= threshold || count >= 1) {
            let className = 'buy' + b.id.charAt(0).toUpperCase() + b.id.slice(1);
            let els = document.getElementsByClassName(className);
            for (let i = 0; i < els.length; i++) {
                if (!els[i].classList.contains('hidden-by-page')) els[i].style.display = '';
            }
        }
    });
    if (nuts >= 15 || nutKids >= 1) { if(page != "mobile.html") document.getElementById('things').style.display = ""; }
    if (nuts >= 80 || nutBoyBonuses >= 1) {
        if(page != "mobile.html") { document.getElementById('upgrades').style.display = ""; document.getElementById('damage').style.display = ""; }
        if(page == "mobile.html" && !nutBoyUpgradeShown) { NewUpgrade(); nutBoyUpgradeShown = true; setTimeout(NewUpgrade, 2000); }
    }
    if (nuts >= 30 || prestigeGain > 0) { let el = document.getElementById('gamblingButton'); if(el) el.style.display = ""; }
    if (nuts >= 100 || prestigeGain > 0) { let el = document.getElementById('prestigeButton'); if(el) el.style.display = ""; let el2 = document.getElementById('prestigeGainDiv'); if(el2) el2.style.display = ""; }
}

function CheckBackground() {
    if (maxNuts >= 999999999999999999999) {
        if (!ranInvert) {
            ranInvert = true;
            setTimeout(function () {
                document.body.style.transition = "0.3s"; document.body.style.filter = "invert(1) brightness(3)"; document.body.style.backgroundImage = "url()";
                setTimeout(function () { document.body.style.transition = "1s"; document.body.style.filter = "invert(0) brightness(1)"; }, 1000);
            }, 200);
        }
        bgNum = 22;
    } else {
        bgNum = Math.min(21, Math.floor(Math.log10(Math.max(1, maxNuts))) + 1);
    }
    document.body.style.backgroundImage = "url('images/nuts/" + bgNum + ".jpg')";
}

// ==========================================
// CLICK & TIME LOOPS
// ==========================================
function clickOnButton() {
    if (!pressed) {
        stopAudio(clickAudio); clickAudio.play(); GreyOutButtons();
        nuts = round(nuts + clickDamage); totalNutsEarned += clickDamage; totalClicks++; xp++; UpdateLevel();
        document.getElementById("nuts").innerHTML = kFormatter(round(nuts));
        let ng = document.getElementById('nutsGamble'); if(ng) ng.innerHTML = round(nuts);
        document.title = kFormatter(nuts) + " nuts"; CheckAmounts(); pressed = true;
        if (maxNuts <= nuts) maxNuts = nuts; CheckBackground();
    }
}
function clickAnimation() {
    let m = document.getElementById("middleNut"), a = document.getElementById("amountAdded"), c = document.getElementById("middleNutCounter");
    if(m) { m.style.webkitAnimationName = "growStart"; m.style.webkitAnimationDuration = "0.08s"; m.style.webkitAnimationFillMode = "forwards"; }
    if(a) { a.style.webkitAnimationName = "grow2Start"; a.style.webkitAnimationDuration = "0.08s"; a.style.webkitAnimationFillMode = "forwards"; }
    if(c) { c.style.webkitAnimationName = "grow3Start"; c.style.webkitAnimationDuration = "0.08s"; c.style.webkitAnimationFillMode = "forwards"; }
}
function releaseAnimation() {
    let m = document.getElementById("middleNut"), a = document.getElementById("amountAdded"), c = document.getElementById("middleNutCounter");
    if(m) { m.style.webkitAnimationName = "grow"; m.style.webkitAnimationDuration = "0.3s"; m.style.webkitAnimationFillMode = ""; }
    if(a) { a.style.webkitAnimationName = "grow2"; a.style.webkitAnimationDuration = "0.3s"; a.style.webkitAnimationFillMode = ""; }
    if(c) { c.style.webkitAnimationName = "grow3"; c.style.webkitAnimationDuration = "0.3s"; c.style.webkitAnimationFillMode = ""; }
}

window.setInterval(function () {
    if (totalDamage >= 0.1) {
        nuts = round(nuts + totalDamage); totalNutsEarned += totalDamage; xp += 0.5; UpdateLevel();
        document.title = kFormatter(nuts) + " nuts";
        let addedNuts = document.getElementById("addedNuts");
        if (addedNuts && totalDamage >= 1) {
            setTimeout(function () {
                addedNuts.style.webkitAnimationName = "fadeOut"; addedNuts.style.webkitAnimationDuration = "0.5s";
                addedNuts.addEventListener("animationend", function () { addedNuts.style.webkitAnimationName = ""; }, false);
            }, 0);
        }
    }
    UpdateValues();
}, 1000);

window.setInterval(function () {
    s++; playTimeSeconds++; s = checkTime(s);
    if (s >= 60) { m++; s = 0; s = checkTime(s); m = checkTime(m); }
    if (m >= 60) { h++; m = 0; m = checkTime(m); h = checkTime(h); }
    let timeEl = document.getElementById('time'); if(timeEl) timeEl.innerHTML = "played for " + h + ":" + m + ":" + s;
}, 1000);

// ==========================================
// GAMBLING & RPS
// ==========================================
function Gamble(level) {
    let multiplyAmount = [0, 3, 6, 12, 24, 50][level] || 3;
    let x = prompt("enter an amount of nuts, total nuts: " + round(nuts), round(nuts));
    if (x >= 1 && x <= nuts) {
        if (confirm("you selected " + x + " nuts, are you sure you want to gamble them for a chance to get " + (x * multiplyAmount) + " back?")) {
            nuts -= x; UpdateValues();
            let randomNumber = luckyMode ? 2 : Math.floor(Math.random() * (level * 4)) + 1;
            if (randomNumber === 2 || luckyMode) {
                alert("you win " + (x * multiplyAmount) + " nuts!");
                nuts += x * multiplyAmount; totalNutsEarned += x * multiplyAmount;
            } else { alert("bad luck, the random number was " + randomNumber); }
            UpdateValues();
        }
    } else if (x > nuts) { alert("enter an amount under your current nuts"); }
}

function ScissorsPaperRock(pick) {
    let x = prompt("enter an amount of nuts, total nuts: " + round(nuts), round(nuts));
    if (x >= 1 && x <= nuts) {
        if (confirm("you selected " + x + " nuts, are you sure you want to gamble them for a chance to get " + (x * 2.5) + " back?")) {
            nuts -= x; UpdateValues();
            let botPickNum = luckyMode ? (pick === 'rock' ? 3 : (pick === 'paper' ? 1 : 2)) : Math.floor(Math.random() * 3) + 1;
            let botPick = botPickNum === 1 ? "paper" : (botPickNum === 2 ? "rock" : "scissors");
            let win = (pick === "scissors" && botPick === "paper") || (pick === "paper" && botPick === "rock") || (pick === "rock" && botPick === "scissors");
            let tie = (pick === botPick);
            if (win) {
                rpsWinStreak++; if (rpsWinStreak > rpsHighestStreak) rpsHighestStreak = rpsWinStreak;
                x = x * 2.5; alert("you win, the enemy player chose " + botPick + " and you chose " + pick + "!\n" + x + " nuts gained.\nWin Streak: " + rpsWinStreak);
                nuts += x; totalNutsEarned += x;
                if (rpsWinStreak >= 3 && !autoClickerUnlocked) {
                    autoClickerUnlocked = true; autoClickerEnabled = true;
                    alert("🎉 AUTO CLICKER UNLOCKED! 🎉\nIt will now click 3-5 times per second automatically.");
                }
            } else if (tie) {
                alert("tie, the enemy player chose " + botPick + " and you chose " + pick + "\nStreak remains: " + rpsWinStreak);
                nuts += x;
            } else {
                rpsWinStreak = 0; alert("you lose, the enemy player chose " + botPick + " and you chose " + pick + "\n" + x + " nuts lost.\nStreak reset to 0.");
            }
            UpdateValues();
        }
    } else if (x > nuts) { alert("enter an amount under your current nuts"); }
}

// ==========================================
// AUTO CLICKER & GOLDEN NUT
// ==========================================
window.setInterval(function () {
    if (autoClickerUnlocked && autoClickerEnabled) {
        let clicks = Math.floor(Math.random() * 3) + 3;
        clicksPerSecond = clicks;
        let el = document.getElementById('clicksPerSecDisplay'); if (el) el.innerHTML = "Clicks/sec: " + clicks;
        for (let i = 0; i < clicks; i++) { nuts = round(nuts + clickDamage); totalNutsEarned += clickDamage; totalClicks++; xp++; }
        UpdateLevel(); UpdateValues();
    }
}, 1000);

window.setInterval(function () {
    if (goldenNutActive) {
        goldenNutTimeLeft--;
        let el = document.getElementById('goldenNutTimer'); if (el) el.innerHTML = "Golden Nut: " + goldenNutTimeLeft + "s";
        if (goldenNutTimeLeft <= 0) {
            goldenNutActive = false; goldenNutMultiplier = 1;
            let nutEl = document.getElementById('goldenNutEl'); if (nutEl) nutEl.remove();
            if (el) el.innerHTML = "Golden Nut: None";
            UpdateDamage();
        }
    }
}, 1000);

window.setInterval(function () {
    if (!goldenNutActive && Math.random() < 0.05) {
        let el = document.createElement('div'); el.id = 'goldenNutEl'; el.innerHTML = '🥜';
        el.style.cssText = 'position:fixed; top:' + (Math.random() * 70 + 15) + '%; left:' + (Math.random() * 70 + 15) + '%; font-size:50px; cursor:pointer; z-index:9998; filter: drop-shadow(0 0 10px gold); animation: pulse 1s infinite;';
        el.onclick = function () {
            this.remove(); goldenNutActive = true; goldenNutTimeLeft = 60; goldenNutMultiplier = 10;
            let timerEl = document.getElementById('goldenNutTimer'); if (timerEl) timerEl.innerHTML = "Golden Nut: 60s";
            UpdateDamage(); alert("Golden Nut Activated! 10x Production for 60 seconds!");
        };
        document.body.appendChild(el);
    }
}, 15000);

// ==========================================
// SAVE / LOAD SYSTEM
// ==========================================
function Save() {
    let savegame = {
        nuts, maxNuts, totalNutsEarned, totalClicks, totalBuildingsOwned, totalUpgradesPurchased,
        highestNutsPerSec, highestClickDamage, playTimeSeconds,
        clickUpgrades, clickUpgrades2, clickUpgrades3, allUpgrades, nutBoyBonuses,
        h, m, s, level, xp, bgNum, ranInvert, prestigeGain,
        audioMuted, musicMuted, musicProgress: music.currentTime,
        nutBoyUpgradeShown, clickUpgradeShown, click2UpgradeShown, click3UpgradeShown, allUpgradeShown,
        luckyMode, autoClickerUnlocked, autoClickerEnabled, rpsWinStreak, rpsHighestStreak
    };
    BUILDINGS.forEach(b => { savegame[b.id + 's'] = window[b.id + 's'] || 0; });
    localStorage.setItem("nutSimSave", JSON.stringify(savegame));
}

function Load() {
    let saveStr = localStorage.getItem("nutSimSave");
    if (saveStr) {
        let savegame = JSON.parse(saveStr);
        nuts = savegame.nuts || 0; maxNuts = savegame.maxNuts || 0;
        totalNutsEarned = savegame.totalNutsEarned || 0; totalClicks = savegame.totalClicks || 0;
        totalBuildingsOwned = savegame.totalBuildingsOwned || 0; totalUpgradesPurchased = savegame.totalUpgradesPurchased || 0;
        highestNutsPerSec = savegame.highestNutsPerSec || 0; highestClickDamage = savegame.highestClickDamage || 0;
        playTimeSeconds = savegame.playTimeSeconds || 0;
        clickUpgrades = savegame.clickUpgrades || 0; clickUpgrades2 = savegame.clickUpgrades2 || 0;
        clickUpgrades3 = savegame.clickUpgrades3 || 0; allUpgrades = savegame.allUpgrades || 0;
        nutBoyBonuses = savegame.nutBoyBonuses || 0; level = savegame.level || 0; xp = savegame.xp || 0;
        h = savegame.h || 0; m = savegame.m || 0; s = savegame.s || 0;
        audioMuted = savegame.audioMuted || false; musicMuted = savegame.musicMuted || false;
        music.currentTime = savegame.musicProgress || 0;
        luckyMode = savegame.luckyMode || false; autoClickerUnlocked = savegame.autoClickerUnlocked || false;
        autoClickerEnabled = savegame.autoClickerEnabled || false;
        rpsWinStreak = savegame.rpsWinStreak || 0; rpsHighestStreak = savegame.rpsHighestStreak || 0;
        BUILDINGS.forEach(b => { if (typeof savegame[b.id + 's'] !== "undefined") window[b.id + 's'] = savegame[b.id + 's']; });
    }
    UpdateValues(); UpdateCosts(); UpdateDamage(); CheckAmounts();
}
window.setInterval(Save, 5000);
window.onbeforeunload = function () { if (!deleted) Save(); };

// ==========================================
// KEYBOARD & UTILS
// ==========================================
document.body.onkeydown = function (e) {
    if (e.keyCode == 32) { e.preventDefault(); clickAnimation(); if (!pressed) { clickOnButton(); pressed = true; } }
}
document.body.onkeyup = function (e) {
    if (e.keyCode == 32) { releaseAnimation(); pressed = false; }
}
function CheckMobile() {
    var ratio = window.innerWidth / window.innerHeight;
    if (ratio < 0.745 && (page == "index.html" || page == "")) window.location.href = "mobile.html";
    else if (ratio >= 0.745 && page == "mobile.html") window.location.href = "index.html";
}
window.addEventListener('resize', CheckMobile);
CheckMobile();

// ==========================================
// UI INJECTION & PAGINATION
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    // Dev Trigger
    if (!document.getElementById('devTrigger')) {
        let trigger = document.createElement('div'); trigger.id = 'devTrigger';
        trigger.style.cssText = 'position:fixed;top:0;left:0;width:10px;height:10px;z-index:99999;cursor:default;';
        trigger.onclick = toggleDevMenu; document.body.appendChild(trigger);
    }
    // Dev Menu
    if (!document.getElementById('devMenu')) {
        let menu = document.createElement('div'); menu.id = 'devMenu';
        menu.style.cssText = 'display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#222;color:#fff;padding:20px;border:2px solid #0f0;z-index:100000;font-family:monospace;';
        menu.innerHTML = `<h3>🛠️ Developer Tools</h3>
            <button onclick="devMultiply(2)">x2 Nuts</button> <button onclick="devMultiply(0.5)">÷2 Nuts</button><br><br>
            <button onclick="toggleLuckyMode()">Lucky Mode: <span id="luckyStatus">OFF</span></button><br><br>
            <button onclick="toggleAutoClickerDev()">Auto Clicker: <span id="acStatus">OFF</span></button><br><br>
            <button onclick="spawnGoldenNut()">Spawn Golden Nut</button><br><br>
            <button onclick="toggleDevMenu()" style="background:red;color:white;">Close</button>`;
        document.body.appendChild(menu);
    }
    // Stats Button & Modal
    if (!document.getElementById('statsButton')) {
        let btn = document.createElement('button'); btn.id = 'statsButton'; btn.innerText = '📊 Stats';
        btn.style.cssText = 'position:fixed;bottom:10px;left:10px;z-index:9998;padding:10px;cursor:pointer;';
        btn.onclick = toggleStats; document.body.appendChild(btn);
    }
    if (!document.getElementById('statsModal')) {
        let modal = document.createElement('div'); modal.id = 'statsModal';
        modal.style.cssText = 'display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#111;color:#fff;padding:20px;border:2px solid gold;z-index:100000;font-family:sans-serif;min-width:250px;';
        modal.innerHTML = `<h3 style="color:gold;margin-top:0;">📊 Nut Statistics</h3><div id="statsContent" style="line-height:1.6;"></div><br><button onclick="toggleStats()" style="padding:5px 10px;cursor:pointer;">Close</button>`;
        document.body.appendChild(modal);
    }
    // Clicks/sec & Golden Nut Timer
    if (!document.getElementById('clicksPerSecDisplay')) {
        let display = document.createElement('div'); display.id = 'clicksPerSecDisplay';
        display.style.cssText = 'position:fixed;bottom:10px;left:80px;z-index:9998;color:#fff;font-weight:bold;text-shadow:1px 1px 2px black;';
        display.innerText = 'Clicks/sec: 0'; document.body.appendChild(display);
    }
    if (!document.getElementById('goldenNutTimer')) {
        let timer = document.createElement('div'); timer.id = 'goldenNutTimer';
        timer.style.cssText = 'position:fixed;top:10px;right:10px;z-index:9998;color:gold;font-weight:bold;font-size:18px;text-shadow:1px 1px 2px black;';
        timer.innerText = 'Golden Nut: None'; document.body.appendChild(timer);
    }
    // Buy Mode Toggle
    if (!document.getElementById('buyModeToggle')) {
        let toggle = document.createElement('button'); toggle.id = 'buyModeToggle';
        toggle.style.cssText = 'position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:9998;padding:8px 16px;cursor:pointer;font-weight:bold;';
        toggle.onclick = function() {
            buyMode = (buyMode === 'buy1') ? 'buyMax' : 'buy1';
            this.innerText = (buyMode === 'buy1') ? '☉ Buy 1' : '☑ Buy Max';
        };
        toggle.innerText = '☉ Buy 1'; document.body.appendChild(toggle);
    }
    
    // Initialize Pagination
    changeBuildingPage(0);
    UpdateValues();
});

function changeBuildingPage(direction) {
    currentBuildingPage += direction;
    if (currentBuildingPage < 1) currentBuildingPage = 1;
    if (currentBuildingPage > totalBuildingPages) currentBuildingPage = totalBuildingPages;
    let indicator = document.getElementById('buildingPageIndicator');
    if (indicator) indicator.innerText = `Page ${currentBuildingPage} / ${totalBuildingPages}`;
    
    document.querySelectorAll('.building-btn').forEach(btn => {
        if (parseInt(btn.getAttribute('data-page')) === currentBuildingPage) {
            btn.classList.remove('hidden-by-page');
        } else {
            btn.classList.add('hidden-by-page');
            btn.style.display = 'none';
        }
    });
    CheckAmounts();
}

function toggleDevMenu() {
    let menu = document.getElementById('devMenu');
    menu.style.display = (menu.style.display === 'none') ? 'block' : 'none';
    document.getElementById('luckyStatus').innerText = luckyMode ? 'ON' : 'OFF';
    document.getElementById('acStatus').innerText = autoClickerEnabled ? 'ON' : 'OFF';
}
function devMultiply(factor) { nuts = round(nuts * factor); UpdateValues(); Save(); }
function toggleLuckyMode() { luckyMode = !luckyMode; document.getElementById('luckyStatus').innerText = luckyMode ? 'ON' : 'OFF'; }
function toggleAutoClickerDev() {
    if (!autoClickerUnlocked) { alert("Win 3 games of Rock Paper Scissors in a row to unlock this legitimately!"); return; }
    autoClickerEnabled = !autoClickerEnabled; document.getElementById('acStatus').innerText = autoClickerEnabled ? 'ON' : 'OFF';
}
function spawnGoldenNut() {
    if (goldenNutActive) return;
    let el = document.createElement('div'); el.id = 'goldenNutEl'; el.innerHTML = '🥜';
    el.style.cssText = 'position:fixed; top:50%; left:50%; font-size:50px; cursor:pointer; z-index:9998; filter: drop-shadow(0 0 10px gold);';
    el.onclick = function () {
        this.remove(); goldenNutActive = true; goldenNutTimeLeft = 60; goldenNutMultiplier = 10;
        document.getElementById('goldenNutTimer').innerText = "Golden Nut: 60s"; UpdateDamage();
    };
    document.body.appendChild(el);
}
function toggleStats() {
    let modal = document.getElementById('statsModal');
    if (modal.style.display === 'none' || modal.style.display === '') {
        document.getElementById('statsContent').innerHTML = `
            <b>Total Nuts Earned:</b> ${kFormatter(totalNutsEarned)}<br>
            <b>Current Nuts:</b> ${kFormatter(nuts)}<br>
            <b>Total Clicks:</b> ${totalClicks.toLocaleString()}<br>
            <b>Buildings Owned:</b> ${totalBuildingsOwned}<br>
            <b>Upgrades Purchased:</b> ${totalUpgradesPurchased}<br>
            <b>Current Level:</b> ${level}<br>
            <b>Current XP:</b> ${xp} / ${levelAmount}<br>
            <b>Highest Nuts/sec:</b> ${kFormatter(highestNutsPerSec)}<br>
            <b>Highest Click Damage:</b> ${kFormatter(highestClickDamage)}<br>
            <b>Play Time:</b> ${h}h ${m}m ${s}s<br>
            <b>RPS Highest Streak:</b> ${rpsHighestStreak}`;
        modal.style.display = 'block';
    } else { modal.style.display = 'none'; }
}

Load();
toggleMusic(); toggleMusic(); toggleAudio(); toggleAudio();
CheckAmounts(); releaseAnimation();
