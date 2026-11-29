// Генератор китов Minecraft PvP / KitPvP

const enchants = {
    armor: [
        { name: "Protection", max: 4 },
        { name: "Unbreaking", max: 3 },
        { name: "Mending", max: 1 },
        { name: "Thorns", max: 3 },
        { name: "Feather Falling", max: 4, piece: "boots" },
        { name: "Depth Strider", max: 3, piece: "boots" },
        { name: "Respiration", max: 3, piece: "helmet" },
        { name: "Aqua Affinity", max: 1, piece: "helmet" },
        { name: "Blast Protection", max: 4 },
        { name: "Projectile Protection", max: 4 }
    ],
    sword: [
        { name: "Sharpness", max: 5 },
        { name: "Unbreaking", max: 3 },
        { name: "Mending", max: 1 },
        { name: "Fire Aspect", max: 2 },
        { name: "Sweeping Edge", max: 3 },
        { name: "Knockback", max: 2 },
        { name: "Looting", max: 3 }
    ],
    axe: [
        { name: "Sharpness", max: 5 },
        { name: "Unbreaking", max: 3 },
        { name: "Mending", max: 1 },
        { name: "Efficiency", max: 5 },
        { name: "Fire Aspect", max: 2 }
    ],
    bow: [
        { name: "Power", max: 5 },
        { name: "Unbreaking", max: 3 },
        { name: "Infinity", max: 1 },
        { name: "Flame", max: 1 },
        { name: "Punch", max: 2 },
        { name: "Mending", max: 1 }
    ]
};

function getMaterialName(mat) {
    return mat === "netherite" ? "Незеритовый" : "Алмазный";
}

function generateEnchants(type, piece = null, randomness = "op") {
    const pool = enchants[type] || [];
    let selected = [];

    if (randomness === "op") {
        pool.forEach(e => {
            if (!e.piece || e.piece === piece) {
                selected.push(`${e.name} ${e.max}`);
            }
        });
        // Remove conflicting or extras for OP
        if (type === "armor") {
            selected = selected.filter(s => !s.includes("Blast") && !s.includes("Projectile"));
            if (piece !== "boots") selected = selected.filter(s => !s.includes("Feather") && !s.includes("Depth"));
            if (piece !== "helmet") selected = selected.filter(s => !s.includes("Respiration") && !s.includes("Aqua"));
        }
    } else if (randomness === "balanced") {
        const count = Math.floor(Math.random() * 3) + 2;
        const shuffled = [...pool].sort(() => 0.5 - Math.random());
        for (let i = 0; i < Math.min(count, shuffled.length); i++) {
            const e = shuffled[i];
            if (!e.piece || e.piece === piece) {
                const level = Math.floor(Math.random() * e.max) + 1;
                selected.push(`${e.name} ${level}`);
            }
        }
    } else {
        // random
        const count = Math.floor(Math.random() * 4) + 1;
        const shuffled = [...pool].sort(() => 0.5 - Math.random());
        for (let i = 0; i < Math.min(count, shuffled.length); i++) {
            const e = shuffled[i];
            if (!e.piece || e.piece === piece) {
                const level = Math.floor(Math.random() * e.max) + 1;
                selected.push(`${e.name} ${level}`);
            }
        }
    }

    return selected.length ? selected.join(", ") : "Без энчантов";
}

function generateKit() {
    const kitType = document.getElementById("kitType").value;
    const material = document.getElementById("material").value;
    const style = document.getElementById("style").value;
    const randomness = document.getElementById("randomness").value;

    let actualType = kitType === "random" ? ["sword", "axe", "archer", "crystal", "nethpot"][Math.floor(Math.random() * 5)] : kitType;

    const matName = getMaterialName(material);
    const isNetherite = material === "netherite";

    const kit = {
        title: "",
        armor: [],
        weapons: [],
        inventory: []
    };

    // Armor
    const pieces = [
        { name: "Шлем", piece: "helmet" },
        { name: "Нагрудник", piece: "chestplate" },
        { name: "Поножи", piece: "leggings" },
        { name: "Ботинки", piece: "boots" }
    ];

    pieces.forEach(p => {
        const en = generateEnchants("armor", p.piece, randomness);
        kit.armor.push({
            name: `${matName} ${p.name}`,
            enchants: en,
            count: 1
        });
    });

    // Weapons based on type
    if (actualType === "sword" || actualType === "nethpot") {
        kit.weapons.push({
            name: `${matName} Меч`,
            enchants: generateEnchants("sword", null, randomness),
            count: 1
        });
        if (style === "modern" && Math.random() > 0.5) {
            kit.weapons.push({
                name: "Щит",
                enchants: "Unbreaking III",
                count: 1
            });
        }
    } else if (actualType === "axe") {
        kit.weapons.push({
            name: `${matName} Топор`,
            enchants: generateEnchants("axe", null, randomness),
            count: 1
        });
        kit.weapons.push({
            name: "Щит",
            enchants: "Unbreaking III",
            count: 1
        });
    } else if (actualType === "archer") {
        kit.weapons.push({
            name: "Лук",
            enchants: generateEnchants("bow", null, randomness),
            count: 1
        });
        kit.weapons.push({
            name: `${matName} Меч`,
            enchants: generateEnchants("sword", null, "balanced"),
            count: 1
        });
        kit.inventory.push({ name: "Стрелы", enchants: "", count: 64 });
    } else if (actualType === "crystal") {
        kit.weapons.push({
            name: `${matName} Меч`,
            enchants: generateEnchants("sword", null, randomness),
            count: 1
        });
        kit.inventory.push({ name: "Эндер-кристалл", enchants: "", count: 16 });
        kit.inventory.push({ name: "Обсидиан", enchants: "", count: 32 });
        kit.inventory.push({ name: "Тотем бессмертия", enchants: "", count: 2 });
        kit.inventory.push({ name: "Якорь возрождения", enchants: "", count: 4 });
    }

    // Common inventory items
    const commonItems = [
        { name: "Золотое яблоко", count: randomness === "op" ? 8 : 4 },
        { name: "Эндер-жемчуг", count: 16 },
        { name: "Зелье лечения II (взрывное)", count: 3 },
        { name: "Зелье силы II", count: 2 },
        { name: "Зелье скорости II", count: 2 },
        { name: "Стейк / Еда", count: 16 }
    ];

    if (actualType === "nethpot") {
        commonItems.push({ name: "Зелье регенерации II", count: 2 });
        commonItems.push({ name: "Зелье огненной стойкости", count: 1 });
    }

    if (style === "classic") {
        // Remove modern items if any
        kit.inventory = kit.inventory.filter(i => !i.name.includes("Якорь"));
    }

    commonItems.forEach(item => {
        if (Math.random() > 0.3 || randomness === "op") {
            kit.inventory.push({
                name: item.name,
                enchants: "",
                count: item.count
            });
        }
    });

    // Extra random items
    if (randomness === "random") {
        const extras = ["Кобвеб", "Водяное ведро", "Лавовое ведро", "Блоки", "Стрелы", "Рыба"];
        for (let i = 0; i < 2; i++) {
            const extra = extras[Math.floor(Math.random() * extras.length)];
            kit.inventory.push({ name: extra, enchants: "", count: Math.floor(Math.random() * 32) + 1 });
        }
    }

    // Title
    const typeNames = {
        sword: "Меч",
        axe: "Топор",
        archer: "Лучник",
        crystal: "Кристалл",
        nethpot: "Незерит + Зелья"
    };
    kit.title = `${typeNames[actualType] || "Кит"} (${matName})`;

    return kit;
}

function displayKit(kit) {
    document.getElementById("kitTitle").textContent = kit.title;
    
    const armorDiv = document.getElementById("armorList");
    const weaponDiv = document.getElementById("weaponList");
    const invDiv = document.getElementById("inventoryList");

    armorDiv.innerHTML = "";
    weaponDiv.innerHTML = "";
    invDiv.innerHTML = "";

    kit.armor.forEach(item => {
        armorDiv.innerHTML += createItemHTML(item);
    });

    kit.weapons.forEach(item => {
        weaponDiv.innerHTML += createItemHTML(item);
    });

    kit.inventory.forEach(item => {
        invDiv.innerHTML += createItemHTML(item);
    });

    document.getElementById("kitResult").classList.remove("hidden");
}

function createItemHTML(item) {
    const countBadge = item.count > 1 ? `<span class="item-count">x${item.count}</span>` : "";
    const enchants = item.enchants ? `<span class="item-enchants">${item.enchants}</span>` : "";
    return `
        <div class="item">
            <div>
                <span class="item-name">${item.name}</span>
                ${countBadge}
            </div>
            ${enchants}
        </div>
    `;
}

function copyKit() {
    const title = document.getElementById("kitTitle").textContent;
    let text = `=== ${title} ===\n\n`;

    text += "Броня:\n";
    document.querySelectorAll("#armorList .item").forEach(el => {
        text += `- ${el.querySelector(".item-name").textContent} ${el.querySelector(".item-enchants")?.textContent || ""}\n`;
    });

    text += "\nОружие:\n";
    document.querySelectorAll("#weaponList .item").forEach(el => {
        text += `- ${el.querySelector(".item-name").textContent} ${el.querySelector(".item-enchants")?.textContent || ""}\n`;
    });

    text += "\nИнвентарь:\n";
    document.querySelectorAll("#inventoryList .item").forEach(el => {
        text += `- ${el.querySelector(".item-name").textContent}\n`;
    });

    navigator.clipboard.writeText(text).then(() => {
        const notif = document.getElementById("copyNotification");
        notif.classList.remove("hidden");
        setTimeout(() => notif.classList.add("hidden"), 2000);
    });
}

// Event listeners
document.getElementById("generateBtn").addEventListener("click", () => {
    const kit = generateKit();
    displayKit(kit);
});

document.getElementById("regenerateBtn").addEventListener("click", () => {
    const kit = generateKit();
    displayKit(kit);
});

document.getElementById("copyBtn").addEventListener("click", copyKit);

// Generate one on load for demo
window.addEventListener("load", () => {
    // optional auto generate
});