const agents = [
  {
    name: "Astra",
    role: "Controller",
    abilities: ["Gravity Well", "Nova Pulse", "Nebula", "Astral Form / Cosmic Divide"],
    image: "assets/images/agents/webp/Astra.webp",
    alt: "Astra",
    colorVar: "var(--agent-astra, var(--agent-default))"
  },
  {
    name: "Breach",
    role: "Initiator",
    abilities: ["Aftershock", "Flashpoint", "Fault Line", "Rolling Thunder"],
    image: "assets/images/agents/webp/Breach.webp",
    alt: "Breach",
    colorVar: "var(--agent-breach, var(--agent-default))"
  },
  {
    name: "Brimstone",
    role: "Controller",
    abilities: ["Incendiary", "Stim Beacon", "Sky Smoke", "Orbital Strike"],
    image: "assets/images/agents/webp/Brimstone_Artwork_Full.webp",
    alt: "Brimstone",
    colorVar: "var(--agent-brimstone, var(--agent-default))"
  },
  {
    name: "Chamber",
    role: "Sentinel",
    abilities: ["Trademark", "Headhunter", "Rendezvous", "Tour De Force"],
    image: "assets/images/agents/png/ChamberAWP.png",
    alt: "Chamber",
    colorVar: "var(--agent-chamber, var(--agent-default))"
  },
  {
    name: "Clove",
    role: "Controller",
    abilities: ["Ruse", "Meddle", "Pick-me-up", "Not Dead Yet"],
    image: "assets/images/agents/webp/Clove.webp",
    alt: "Clove",
    colorVar: "var(--agent-clove, var(--agent-default))"
  },
  {
    name: "Cypher",
    role: "Sentinel",
    abilities: ["Trapwire", "Cyber Cage", "Spycam", "Neural Theft"],
    image: "assets/images/agents/webp/Cypher.webp",
    alt: "Cypher",
    colorVar: "var(--agent-cypher, var(--agent-default))"
  },
  {
    name: "Deadlock",
    role: "Sentinel",
    abilities: ["GravNet", "Sonic Sensor", "Barrier Mesh", "Annihilation"],
    image: "assets/images/agents/webp/Deadlock.webp",
    alt: "Deadlock",
    colorVar: "var(--agent-deadlock, var(--agent-default))"
  },
  {
    name: "Fade",
    role: "Initiator",
    abilities: ["Prowler", "Seize", "Haunt", "Nightfall"],
    image: "assets/images/agents/webp/Fade_Artwork.webp",
    alt: "Fade",
    colorVar: "var(--agent-fade, var(--agent-default))"
  },
  {
    name: "Gekko",
    role: "Initiator",
    abilities: ["Dizzy", "Wingman", "Mosh Pit", "Thrash"],
    image: "assets/images/agents/webp/Gekko.webp",
    alt: "Gekko",
    colorVar: "var(--agent-gekko, var(--agent-default))"
  },
  {
    name: "Harbor",
    role: "Controller",
    abilities: ["Cove", "High Tide", "Cascade", "Reckoning"],
    image: "assets/images/agents/webp/Harbor.webp",
    alt: "Harbor",
    colorVar: "var(--agent-harbor, var(--agent-default))"
  },
  {
    name: "Iso",
    role: "Duelist",
    abilities: ["Undercut", "Double Tap", "Contingency", "Kill Contract"],
    image: "assets/images/agents/webp/Iso.webp",
    alt: "Iso",
    colorVar: "var(--agent-iso, var(--agent-default))"
  },
  {
    name: "Jett",
    role: "Duelist",
    abilities: ["Cloudburst", "Updraft", "Tailwind", "Blade Storm"],
    image: "assets/images/agents/webp/Jett.webp",
    alt: "Jett",
    colorVar: "var(--agent-jett, var(--agent-default))"
  },
  {
    name: "KAY/O",
    role: "Initiator",
    abilities: ["FRAG/ment", "FLASH/drive", "ZERO/point", "NULL/cmd"],
    image: "assets/images/agents/webp/KAYO.webp",
    alt: "KAY/O",
    colorVar: "var(--agent-kayo, var(--agent-default))"
  },
  {
    name: "Killjoy",
    role: "Sentinel",
    abilities: ["Nanoswarm", "Alarmbot", "Turret", "Lockdown"],
    image: "assets/images/agents/png/KillJoy.png",
    alt: "Killjoy",
    colorVar: "var(--agent-killjoy, var(--agent-default))"
  },
  {
    name: "Neon",
    role: "Duelist",
    abilities: ["Fast Lane", "Relay Bolt", "High Gear", "Overdrive"],
    image: "assets/images/agents/webp/Neon.webp",
    alt: "Neon",
    colorVar: "var(--agent-neon, var(--agent-default))"
  },
  {
    name: "Omen",
    role: "Controller",
    abilities: ["Shrouded Step", "Paranoia", "Dark Cover", "From the Shadows"],
    image: "assets/images/agents/webp/Omen.webp",
    alt: "Omen",
    colorVar: "var(--agent-omen, var(--agent-default))"
  },
  {
    name: "Phoenix",
    role: "Duelist",
    abilities: ["Blaze", "Curveball", "Hot Hands", "Run It Back"],
    image: "assets/images/agents/webp/Phoenix.webp",
    alt: "Phoenix",
    colorVar: "var(--agent-phoenix, var(--agent-default))"
  },
  {
    name: "Raze",
    role: "Duelist",
    abilities: ["Blast Pack", "Paint Shells", "Boom Bot", "Showstopper"],
    image: "assets/images/agents/png/Raze.png",
    alt: "Raze",
    colorVar: "var(--agent-raze, var(--agent-default))"
  },
  {
    name: "Reyna",
    role: "Duelist",
    abilities: ["Leer", "Devour", "Dismiss", "Empress"],
    image: "assets/images/agents/webp/Reyna.webp",
    alt: "Reyna",
    colorVar: "var(--agent-reyna, var(--agent-default))"
  },
  {
    name: "Sage",
    role: "Sentinel",
    abilities: ["Barrier Orb", "Slow Orb", "Healing Orb", "Resurrection"],
    image: "assets/images/agents/webp/Sage_artwork.webp",
    alt: "Sage",
    colorVar: "var(--agent-sage, var(--agent-default))"
  },
  {
    name: "Skye",
    role: "Initiator",
    abilities: ["Regrowth", "Trailblazer", "Guiding Light", "Seekers"],
    image: "assets/images/agents/png/Skye.png",
    alt: "Skye",
    colorVar: "var(--agent-skye, var(--agent-default))"
  },
  {
    name: "Sova",
    role: "Initiator",
    abilities: ["Owl Drone", "Shock Bolt", "Recon Bolt", "Hunter's Fury"],
    image: "assets/images/agents/webp/Sova.webp",
    alt: "Sova",
    colorVar: "var(--agent-sova, var(--agent-default))"
  },
  {
    name: "Tejo",
    role: "Initiator",
    abilities: [],
    image: "assets/images/agents/webp/Tejo.webp",
    alt: "Tejo",
    colorVar: "var(--agent-tejo, var(--agent-default))"
  },
  {
    name: "Veto",
    role: "Sentinel",
    abilities: [],
    image: "assets/images/agents/png/Veto.png",
    alt: "Veto",
    colorVar: "var(--agent-veto-cyan-main, var(--agent-default))"
  },
  {
    name: "Viper",
    role: "Controller",
    abilities: ["Snake Bite", "Poison Cloud", "Toxic Screen", "Viper's Pit"],
    image: "assets/images/agents/webp/Viper.webp",
    alt: "Viper",
    colorVar: "var(--agent-viper, var(--agent-default))"
  },
  {
    name: "Vyse",
    role: "Sentinel",
    abilities: [],
    image: "assets/images/agents/webp/Vyse.webp",
    alt: "Vyse",
    colorVar: "var(--agent-vyse, var(--agent-default))"
  },
  {
    name: "Waylay",
    role: "Duelist",
    abilities: [],
    image: "assets/images/agents/webp/Waylay.webp",
    alt: "Waylay",
    colorVar: "var(--agent-waylay, var(--agent-default))"
  },
  {
    name: "Yoru",
    role: "Duelist",
    abilities: ["Fakeout", "Blindside", "Gatecrash", "Dimensional Drift"],
    image: "assets/images/agents/webp/Yoru.webp",
    alt: "Yoru",
    colorVar: "var(--agent-yoru, var(--agent-default))"
  }
];

function card() {
    var container = document.getElementById("container")

    var cardItems = "";
    for (let i = 0; i < 22; i++) {
        cardItems += `
            <div class="card" style="--agent-color: ${agents[i].colorVar})">
                <h2>${agents[i].name}</h2>
                <div class="img-wrap"><img src="${agents[i].image}" alt="${agents[i].alt}"/></div>
                <p>Role: ${agents[i].role}</p>
                <p>Abilities: ${agents[i].abilities}</p>
            </div>`;
    }

    //console.log(cardItems);
    container.innerHTML = cardItems;
}

card()
