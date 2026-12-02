// ============================================================================
// CONFIGURATION DU PORTFOLIO ROBLOX — NYRA (@le_r951g)
// Modifie facilement tes infos, projets, tarifs et extraits Luau ici !
// ============================================================================

window.PORTFOLIO_DATA = {
  profile: {
    brandName: "Nyra",
    robloxUsername: "le_r951g",
    robloxProfileUrl: "https://www.roblox.com/search/users?keyword=le_r951g",
    discordUsername: "nyra.92",
    // Statut des commissions : "open" | "limited" | "closed"
    commissionStatus: "open",
    timezone: "CET / Paris (UTC+1)",
    responseTime: "< 2h"
  },

  // Statistiques affichées sous le Hero (remplace par tes vrais chiffres)
  stats: [
    {
      value: 25,
      suffix: "+",
      label: { fr: "Projets & Systèmes livrés", en: "Projects & Systems Delivered" }
    },
    {
      value: 60,
      suffix: " FPS",
      label: { fr: "Cible d'optimisation constante", en: "Consistent Optimization Target" }
    },
    {
      value: 100,
      suffix: "%",
      label: { fr: "Code Luau modulaire & sécurisé", en: "Modular & Secure Luau Code" }
    },
    {
      value: 2,
      prefix: "< ",
      suffix: "h",
      label: { fr: "Temps de réponse Discord", en: "Discord Response Time" }
    }
  ],

  // Projets de démonstration (remplace les images et descriptions par tes créations)
  projects: [
    {
      id: "cyber-hub",
      category: "full", // "scripting" | "building" | "full"
      featured: true,
      image: "assets/project-cyber-hub.jpg",
      year: "2026",
      badge: { fr: "Full Game • Build + Luau", en: "Full Game • Build + Luau" },
      title: {
        fr: "Neo-Veridian — Hub Cyberpunk",
        en: "Neo-Veridian — Cyberpunk Hub"
      },
      summary: {
        fr: "Map centrale futuriste avec éclairage dynamique, zones de téléportation, boutiques interactives et optimisation StreamingEnabled.",
        en: "Futuristic central hub map featuring dynamic lighting, teleport zones, interactive shops, and StreamingEnabled optimization."
      },
      description: {
        fr: "Conception complète d'un hub multijoueur cyberpunk alliant level design détaillé (Future Lighting, matériaux PBR, ambiance néon) et architecture Luau complète : système de matchmaking par zone, boutiques animées côté client et gestion optimisée des effets de lumière selon la distance.",
        en: "Full design of a multiplayer cyberpunk hub combining detailed level design (Future Lighting, PBR materials, neon atmosphere) with a complete Luau architecture: zone-based matchmaking, client-animated shops, and distance-based lighting optimization."
      },
      roles: ["Map Design", "Future Lighting", "Scripting Luau", "Optimisation"],
      metrics: [
        { label: { fr: "Parts optimisées", en: "Optimized Parts" }, value: "~4 200" },
        { label: { fr: "Perf Client", en: "Client Perf" }, value: "60 FPS" },
        { label: { fr: "Architecture", en: "Architecture" }, value: "Modulaire" }
      ],
      highlights: {
        fr: [
          "Architecture modulaire serveur/client anti-exploit avec validation stricte.",
          "Lighting dynamique (cycle néon, réflexions PBR et gestion des particules LOD).",
          "Système de téléportation inter-places avec file d'attente synchronisée."
        ],
        en: [
          "Server-authoritative modular architecture with strict validation.",
          "Dynamic lighting (neon cycle, PBR reflections, and LOD particle management).",
          "Cross-place teleport system with synchronized party queues."
        ]
      }
    },
    {
      id: "combat-arena",
      category: "scripting",
      featured: true,
      image: "assets/project-combat-arena.jpg",
      year: "2026",
      badge: { fr: "Scripting Luau • Combat", en: "Luau Scripting • Combat" },
      title: {
        fr: "AetherBlade — Système de Combat",
        en: "AetherBlade — Combat System"
      },
      summary: {
        fr: "Framework de combat nerveux avec combos M1, parade parfaite, hitboxes précises côté serveur et réplication VFX fluide.",
        en: "Snappy combat framework with M1 combos, perfect parry, accurate server-side hitboxes, and smooth VFX replication."
      },
      description: {
        fr: "Système de combat orienté action développé en Luau typé (--!strict). Gère les enchaînements, les états de personnage (stun, hyper-armor, dash, i-frames), la détection de collision par Shapecast optimisé et la synchronisation des effets visuels chez tous les clients sans latence.",
        en: "Action-oriented combat system built in strictly typed Luau (--!strict). Handles combos, character states (stun, hyper-armor, dash, i-frames), optimized Shapecast hit detection, and zero-lag client VFX replication."
      },
      roles: ["Luau --!strict", "Combat Framework", "VFX Replication", "Anti-Exploit"],
      metrics: [
        { label: { fr: "Latence VFX", en: "VFX Latency" }, value: "< 15ms" },
        { label: { fr: "Typage", en: "Typing" }, value: "--!strict" },
        { label: { fr: "Sécurité", en: "Security" }, value: "Server-Auth" }
      ],
      highlights: {
        fr: [
          "Machine à états (StateMachine) propre pour éviter tout conflit d'animation.",
          "Hitboxes spatiales sécurisées côté serveur avec tolérance ping maîtrisée.",
          "Réplication des effets visuels 100% gérée par les clients pour alléger le serveur."
        ],
        en: [
          "Clean StateMachine preventing overlapping actions and animation glitches.",
          "Server-validated spatial hitboxes with controlled ping compensation.",
          "100% client-rendered VFX replication to keep server frame time minimal."
        ]
      }
    },
    {
      id: "fantasy-lobby",
      category: "building",
      featured: true,
      image: "assets/project-fantasy-lobby.jpg",
      year: "2025",
      badge: { fr: "Building • Lobby Fantasy", en: "Building • Fantasy Lobby" },
      title: {
        fr: "Citadelle Astrale — Lobby RPG",
        en: "Astral Citadel — RPG Lobby"
      },
      summary: {
        fr: "Île flottante médiévale-fantastique avec portail arcanique, cascades, zones de quêtes et direction artistique immersive.",
        en: "Floating medieval-fantasy island featuring an arcane portal, waterfalls, quest hubs, and cohesive art direction."
      },
      description: {
        fr: "Lobby conçu pour guider naturellement le regard du joueur dès le spawn vers le portail central et les PNJ clés. Travail poussé sur les silhouettes, le contraste chaud/froid (torches vs cristaux arcaniques) et le découpage en zones claires pour accueillir jusqu'à 50 joueurs.",
        en: "Lobby designed to naturally guide player sightlines from spawn toward the central portal and key NPCs. Strong focus on silhouettes, warm/cool lighting contrast (torches vs. arcane crystals), and readable zoning for up to 50 players."
      },
      roles: ["Level Design", "Environment Art", "Lighting", "Asset Assembly"],
      metrics: [
        { label: { fr: "Capacité", en: "Capacity" }, value: "50 Joueurs" },
        { label: { fr: "Style", en: "Style" }, value: "Stylisé RPG" },
        { label: { fr: "Streaming", en: "Streaming" }, value: "Optimisé" }
      ],
      highlights: {
        fr: [
          "Lignes de vue étudiées dès le spawn pour une navigation intuitive sans flèches.",
          "Collisions simplifiées (Box/Hull) pour garantir des déplacements fluides.",
          "Ambiance sonore et lumineuse évolutive selon les zones du lobby."
        ],
        en: [
          "Intentional sightlines from spawn for intuitive navigation without clutter.",
          "Simplified collision hulls for smooth player traversal everywhere.",
          "Zone-reactive lighting and ambient atmosphere across the island."
        ]
      }
    },
    {
      id: "ancient-ruins",
      category: "full",
      featured: false,
      image: "assets/project-ancient-ruins.jpg",
      year: "2025",
      badge: { fr: "Map + Systèmes • Open World", en: "Map + Systems • Open World" },
      title: {
        fr: "Monolithe d'Obsidienne — Zone Boss",
        en: "Obsidian Monolith — Boss Zone"
      },
      summary: {
        fr: "Grande zone désertique avec ruines anciennes, obélisque interactif, système de zones dynamiques et déclencheurs d'événements.",
        en: "Expansive desert ruin map with an interactive monolith, dynamic zone lighting, and scripted world events."
      },
      description: {
        fr: "Création d'un biome d'exploration complet combinant terrain sculpté, ruines modulaires et scripting d'événements mondiaux : changement d'atmosphère en temps réel à l'approche du monolithe, énigmes environnementales et sauvegarde de progression par joueur.",
        en: "Complete exploration biome combining sculpted terrain, modular ruins, and world-event scripting: real-time atmosphere shifts when approaching the monolith, environmental puzzles, and per-player progression saving."
      },
      roles: ["Terrain Design", "World Events", "DataStore", "Atmosphere"],
      metrics: [
        { label: { fr: "Surface", en: "Size" }, value: "1200 x 1200" },
        { label: { fr: "Événements", en: "Events" }, value: "Dynamiques" },
        { label: { fr: "Sauvegarde", en: "Saving" }, value: "SessionLock" }
      ],
      highlights: {
        fr: [
          "Transitions d'ambiance fluides (Atmosphere, ColorCorrection, Sky) par TweenService.",
          "Architecture de sauvegarde robuste anti-duplication avec verrouillage de session.",
          "Ruines assemblées de façon modulaire pour faciliter les futures extensions."
        ],
        en: [
          "Smooth atmosphere transitions (Atmosphere, ColorCorrection, Sky) via TweenService.",
          "Anti-duplication data architecture using session locking.",
          "Modular ruin kit built for effortless future map expansions."
        ]
      }
    }
  ],

  // Extraits de code pour le "Luau Lab"
  luauSnippets: [
    {
      id: "combat",
      filename: "CombatService.luau",
      tag: "Server • --!strict",
      description: {
        fr: "Validation sécurisée des attaques côté serveur avec cooldowns anti-spam et réplication VFX vers les clients.",
        en: "Secure server-side attack validation with anti-spam cooldowns and client VFX replication."
      },
      code: `--!strict
-- Nyra (@le_r951g) | Server-Authoritative Combat Handler
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")

local CombatRemote = ReplicatedStorage.Remotes.CombatAction
local VFXRemote = ReplicatedStorage.Remotes.ReplicateVFX

export type AttackConfig = {
    Damage: number,
    Range: number,
    Cooldown: number,
}

local ATTACKS: { [string]: AttackConfig } = {
    LightSlash = { Damage = 14, Range = 7.5, Cooldown = 0.35 },
    VoidBurst  = { Damage = 32, Range = 12.0, Cooldown = 3.20 },
}

local lastCast: { [Player]: { [string]: number } } = {}

local function canCast(player: Player, moveName: string, cd: number): boolean
    local now = os.clock()
    local playerMap = lastCast[player] or {}
    lastCast[player] = playerMap

    if (now - (playerMap[moveName] or 0)) < (cd - 0.05) then
        return false -- Anti-exploit cooldown guard
    end

    playerMap[moveName] = now
    return true
end

CombatRemote.OnServerEvent:Connect(function(player: Player, moveName: string)
    local config = ATTACKS[moveName]
    if not config or not canCast(player, moveName, config.Cooldown) then
        return
    end

    local char = player.Character
    local root = char and char:FindFirstChild("HumanoidRootPart") :: BasePart?
    if not root then return end

    -- Broadcast lightweight VFX to nearby clients
    VFXRemote:FireAllClients(moveName, root.CFrame)
end)`
    },
    {
      id: "zone",
      filename: "AtmosphereZone.luau",
      tag: "Client • Map FX",
      description: {
        fr: "Contrôleur d'ambiance pour les maps : transition fluide du Lighting et de la brume lorsque le joueur change de biome.",
        en: "Map atmosphere controller: smooth Lighting and fog transitions as players cross biomes."
      },
      code: `--!strict
-- Nyra (@le_r951g) | Smooth Biome Lighting Controller
local Lighting = game:GetService("Lighting")
local TweenService = game:GetService("TweenService")

local Atmosphere = Lighting:WaitForChild("Atmosphere") :: Atmosphere

type BiomePreset = {
    Density: number,
    Color: Color3,
    Decay: Color3,
    ClockTime: number,
}

local BIOMES: { [string]: BiomePreset } = {
    CyberHub = {
        Density = 0.32,
        Color = Color3.fromRGB(35, 220, 255),
        Decay = Color3.fromRGB(16, 18, 42),
        ClockTime = 22.5,
    },
    AstralCitadel = {
        Density = 0.24,
        Color = Color3.fromRGB(168, 120, 255),
        Decay = Color3.fromRGB(28, 20, 56),
        ClockTime = 19.2,
    },
}

local TWEEN_INFO = TweenInfo.new(1.4, Enum.EasingStyle.Sine, Enum.EasingDirection.Out)

local function applyBiome(biomeName: string)
    local preset = BIOMES[biomeName]
    if not preset then return end

    TweenService:Create(Atmosphere, TWEEN_INFO, {
        Density = preset.Density,
        Color = preset.Color,
        Decay = preset.Decay,
    }):Play()

    TweenService:Create(Lighting, TWEEN_INFO, {
        ClockTime = preset.ClockTime,
    }):Play()
end

return { ApplyBiome = applyBiome }`
    },
    {
      id: "datastore",
      filename: "DataManager.luau",
      tag: "Server • DataStore",
      description: {
        fr: "Gestionnaire de données fiable avec retries exponentiels et template par défaut pour protéger la progression des joueurs.",
        en: "Reliable player data wrapper with exponential retries and default templates to protect player progress."
      },
      code: `--!strict
-- Nyra (@le_r951g) | Safe Player Data Loader
local DataStoreService = game:GetService("DataStoreService")
local PlayerStore = DataStoreService:GetDataStore("Nyra_PlayerData_v1")

export type PlayerProfile = {
    Coins: number,
    Level: number,
    UnlockedMaps: { string },
}

local DEFAULT_PROFILE: PlayerProfile = {
    Coins = 250,
    Level = 1,
    UnlockedMaps = { "CyberHub" },
}

local function deepCopy<T>(tbl: T): T
    if type(tbl) ~= "table" then return tbl end
    local copy = {}
    for k, v in pairs(tbl :: any) do
        copy[k] = deepCopy(v)
    end
    return copy :: any
end

local function loadProfile(userId: number): (boolean, PlayerProfile)
    local key = "Player_" .. tostring(userId)
    for attempt = 1, 3 do
        local ok, result = pcall(function()
            return PlayerStore:GetAsync(key)
        end)
        if ok then
            return true, if result then result else deepCopy(DEFAULT_PROFILE)
        end
        task.wait(attempt * 1.5)
    end
    return false, deepCopy(DEFAULT_PROFILE)
end

return { LoadProfile = loadProfile }`
    }
  ],

  // Tarifs (indicatifs & personnalisables)
  pricing: [
    {
      id: "scripting",
      popular: false,
      accent: "cyan",
      title: { fr: "Scripting Luau", en: "Luau Scripting" },
      subtitle: {
        fr: "Systèmes isolés, mécaniques de jeu, UI scriptée ou optimisation.",
        en: "Standalone systems, gameplay mechanics, scripted UI, or optimization."
      },
      priceRobux: "2 500+ R$",
      priceEur: "15€+",
      unit: { fr: "par système", en: "per system" },
      features: {
        fr: [
          "Code Luau propre, commenté et typé (--!strict)",
          "Architecture sécurisée côté serveur (anti-exploit)",
          "Systèmes : Combat, Shop, DataStore, Inventaire, Quêtes...",
          "Intégration facile dans ton projet Roblox Studio",
          "Corrections de bugs incluses après livraison"
        ],
        en: [
          "Clean, commented, strictly typed Luau (--!strict)",
          "Server-authoritative anti-exploit architecture",
          "Systems: Combat, Shop, DataStore, Inventory, Quests...",
          "Drop-in integration into your Roblox Studio place",
          "Post-delivery bug fixes included"
        ]
      }
    },
    {
      id: "building",
      popular: true,
      accent: "violet",
      title: { fr: "Building & Map Design", en: "Building & Map Design" },
      subtitle: {
        fr: "Lobbies, arènes, zones RPG ou maps complètes prêtes pour la prod.",
        en: "Lobbies, arenas, RPG zones, or complete production-ready maps."
      },
      priceRobux: "4 000+ R$",
      priceEur: "25€+",
      unit: { fr: "selon taille & détail", en: "by size & detail" },
      features: {
        fr: [
          "Direction artistique sur mesure (Cyberpunk, Fantasy, Low-Poly...)",
          "Lighting & atmosphère soignés (Future Lighting)",
          "Optimisation FPS (collisions, StreamingEnabled, part count)",
          "Previews régulières sur Discord pendant la création",
          "2 séries de révisions incluses"
        ],
        en: [
          "Custom art direction (Cyberpunk, Fantasy, Low-Poly...)",
          "Polished lighting & atmosphere (Future Lighting)",
          "FPS optimization (collisions, StreamingEnabled, part count)",
          "Regular Discord progress previews during build",
          "2 revision rounds included"
        ]
      }
    },
    {
      id: "full",
      popular: false,
      accent: "magenta",
      title: { fr: "Pack Complet (Build + Script)", en: "Full Package (Build + Script)" },
      subtitle: {
        fr: "Map + systèmes gameplay intégrés de A à Z pour un rendu cohérent.",
        en: "Map + integrated gameplay systems from A to Z for seamless quality."
      },
      priceRobux: "10 000+ R$",
      priceEur: "65€+",
      unit: { fr: "sur devis", en: "custom quote" },
      features: {
        fr: [
          "Conception unifiée Level Design + Gameplay Luau",
          "Systèmes interactifs directement reliés à la map",
          "Suivi prioritaire et livraisons par étapes",
          "Tests multijoueurs & équilibrage performance",
          "Support technique étendu après mise en ligne"
        ],
        en: [
          "Unified Level Design + Luau Gameplay production",
          "Interactive systems seamlessly wired to the map",
          "Priority communication & milestone deliveries",
          "Multiplayer playtesting & performance tuning",
          "Extended technical support after launch"
        ]
      }
    }
  ]
};
