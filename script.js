// Генератор китов Minecraft PvP / KitPvP с интерфейсом шалкера

const enchants = {
    armor: [
        { name: "Protection", max: 4 },
        { name: "Unbreaking", max: 3 },
        { name: "Mending", max: 1 },
        { name: "Thorns", max: 3 },
        { name: "Feather Falling", max: 4, piece: "boots" },
        { name: "Depth Strider", max: 3, piece: "boots" },
        { name: "Respiration", max: 3, piece: "helmet" },
        { name: "Aqua Affinity", max: 1, piece: "helmet" }
    ],
    sword: [
        { name: "Sharpness", max: 5 },
        { name: "Unbreaking", max: 3 },
        { name: "Mending", max: 1 },
        { name: "Fire Aspect", max: 2 },
        { name: "Sweeping Edge", max: 3 },
        { name: "Knockback", max: 2 }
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
        { name: "Punch", max: 2 }
    ]
};

// Иконки (emoji) для предметов
const itemIcons = {
    "Шлем": "🪖",
    "Нагрудник": "🛡️",
    "Поножи": "👖",
    "Ботинки": "👢",
    "Меч": "⚔️",
    "Топор": "🪓",
    "Лук": "🏹",
    "Щит": "🛡️",
    "Золотое яблоко": "🍎",
    "Эндер-жемчуг": "🔮",
    "Зелье лечения": "🧪",
    "Зелье силы": "💪",
    "Зелье скорости": "💨",
    "Зелье регенерации": "💚",
    "Зелье огненной стойкости": "🔥",
    "Стейк": "🥩",
    "Эндер-кристалл": "💠",
    "Обсидиан": "⬛",
    "Тотем бессмертия": "🕊️",
    "Якорь возрождения": "⚓",
    "Стрелы": "➡️",
    "Кобвеб": "🕸️",
    "Водяное ведро": "🪣",
    "Лавовое ведро": "🌋",
    "Блоки": "🧱",
    "Рыба": "🐟"
};

function getIcon(name) {
    for (const key in itemIcons) {
        if (name.includes(key)) return itemIcons[key];
    }
    return "📦";
}

function getMaterialName(mat) {
    return mat === "netherite" ? "Незеритовый" : "Алмазный";
}

function generateEnchants(type, piece = null, randomness = "op") {
    const pool = enchants[type] || [];
    let selected = [];

    // Всегда стараемся давать максимум (особенно для OP и кристалла)
    if (randomness === "op" || randomness === "balanced") {
        pool.forEach(e => {
            if (!e.piece || e.piece === piece) {
                // Для брони всегда Protection IV + Unbreaking III + Mending
                if (type === "armor") {
                    if (e.name === "Protection" || e.name === "Unbreaking" || e.name === "Mending") {
                        selected.push(`${e.name} ${e.max}`);
                    } else if (piece === "boots" && (e.name === "Feather Falling" || e.name === "Depth Strider")) {
                        selected.push(`${e.name} ${e.max}`);
                    } else if (piece === "helmet" && (e.name === "Respiration" || e.name === "Aqua Affinity")) {
                        selected.push(`${e.name} ${Math.min(e.max, 3)}`);
                    } else if (Math.random() > 0.4) {
                        selected.push(`${e.name} ${e.max}`);
                    }
                } else {
                    selected.push(`${e.name} ${e.max}`);
                }
            }
        });
    } else {
        // random — всё равно выше среднего
        const count = Math.floor(Math.random() * 3) + 3;
        const shuffled = [...pool].sort(() => 0.5 - Math.random());
        for (let i = 0; i < Math.min(count, shuffled.length); i++) {
            const e = shuffled[i];
            if (!e.piece || e.piece === piece) {
                const level = Math.max(2, Math.floor(Math.random() * e.max) + 1);
                selected.push(`${e.name} ${level}`);
            }
        }
    }

    // Убираем дубли и чистим
    selected = [...new Set(selected)];
    return selected.length ? selected.join(", ") : "Protection 4, Unbreaking 3";
}

function generateKit() {
    const kitType = document.getElementById("kitType").value;
    const material = document.getElementById("material").value;
    const style = document.getElementById("style").value;
    const randomness = document.getElementById("randomness").value;

    let actualType = kitType === "random" ? ["sword", "axe", "archer", "crystal", "nethpot"][Math.floor(Math.random() * 5)] : kitType;

    const matName = getMaterialName(material);

    const items = [];

    // Armor
    const pieces = [
        { name: "Шлем", piece: "helmet" },
        { name: "Нагрудник", piece: "chestplate" },
        { name: "Поножи", piece: "leggings" },
        { name: "Ботинки", piece: "boots" }
    ];

    pieces.forEach(p => {
        items.push({
            name: `${matName} ${p.name}`,
            enchants: generateEnchants("armor", p.piece, randomness),
            count: 1,
            icon: getIcon(p.name)
        });
    });

    // Weapons
    if (actualType === "sword" || actualType === "nethpot") {
        items.push({
            name: `${matName} Меч`,
            enchants: generateEnchants("sword", null, randomness),
            count: 1,
            icon: getIcon("Меч")
        });
        if (style === "modern" && Math.random() > 0.4) {
            items.push({
                name: "Щит",
                enchants: "Unbreaking III",
                count: 1,
                icon: getIcon("Щит")
            });
        }
    } else if (actualType === "axe") {
        items.push({
            name: `${matName} Топор`,
            enchants: generateEnchants("axe", null, randomness),
            count: 1,
            icon: getIcon("Топор")
        });
        items.push({
            name: "Щит",
            enchants: "Unbreaking III",
            count: 1,
            icon: getIcon("Щит")
        });
    } else if (actualType === "archer") {
        items.push({
            name: "Лук",
            enchants: generateEnchants("bow", null, randomness),
            count: 1,
            icon: getIcon("Лук")
        });
        items.push({
            name: `${matName} Меч`,
            enchants: generateEnchants("sword", null, "balanced"),
            count: 1,
            icon: getIcon("Меч")
        });
        items.push({ name: "Стрелы", enchants: "", count: 64, icon: getIcon("Стрелы") });
    } else if (actualType === "crystal") {
        items.push({
            name: `${matName} Меч`,
            enchants: generateEnchants("sword", null, "op"),
            count: 1,
            icon: getIcon("Меч")
        });
        // Основные кристальные предметы добавляются ниже в большем количестве
    }

    // Common consumables — больше для выживаемости (особенно кристалл)
    const consumables = [
        { name: "Золотое яблоко", count: actualType === "crystal" ? 16 : (randomness === "op" ? 8 : 6) },
        { name: "Эндер-жемчуг", count: 16 },
        { name: "Зелье лечения II (взрывное)", count: actualType === "crystal" ? 6 : 4 },
        { name: "Зелье силы II", count: 3 },
        { name: "Зелье скорости II", count: 3 },
        { name: "Стейк", count: 16 }
    ];

    if (actualType === "nethpot" || actualType === "crystal") {
        consumables.push({ name: "Зелье регенерации II", count: 3 });
        consumables.push({ name: "Зелье огненной стойкости", count: 2 });
    }

    // Для кристалла — больше тотемов и кристаллов
    if (actualType === "crystal") {
        items.push({ name: "Тотем бессмертия", enchants: "", count: 4, icon: getIcon("Тотем бессмертия") });
        items.push({ name: "Эндер-кристалл", enchants: "", count: 32, icon: getIcon("Эндер-кристалл") });
        items.push({ name: "Обсидиан", enchants: "", count: 48, icon: getIcon("Обсидиан") });
        items.push({ name: "Якорь возрождения", enchants: "", count: 6, icon: getIcon("Якорь возрождения") });
        items.push({ name: "Золотое яблоко", enchants: "", count: 16, icon: getIcon("Золотое яблоко") });
    }

    consumables.forEach(c => {
        if (Math.random() > 0.15 || randomness === "op" || actualType === "crystal") {
            // Не дублируем если уже добавили для кристалла
            if (actualType === "crystal" && (c.name.includes("Золотое") || c.name.includes("Тотем"))) return;
            items.push({
                name: c.name,
                enchants: "",
                count: c.count,
                icon: getIcon(c.name)
            });
        }
    });

    // Extra random for randomness mode
    if (randomness === "random") {
        const extras = ["Кобвеб", "Водяное ведро", "Лавовое ведро", "Блоки"];
        for (let i = 0; i < 2; i++) {
            const name = extras[Math.floor(Math.random() * extras.length)];
            items.push({
                name: name,
                enchants: "",
                count: Math.floor(Math.random() * 16) + 4,
                icon: getIcon(name)
            });
        }
    }

    const typeNames = {
        sword: "Меч",
        axe: "Топор",
        archer: "Лучник",
        crystal: "Кристалл",
        nethpot: "Незерит + Зелья"
    };

    return {
        title: `${typeNames[actualType] || "Кит"} (${matName})`,
        items: items
    };
}

function displayKit(kit) {
    document.getElementById("kitTitle").textContent = kit.title;

    const grid = document.getElementById("shulkerGrid");
    grid.innerHTML = "";

    // 27 слотов
    const slots = Array(27).fill(null);

    // Заполняем предметы по порядку (броня + оружие + расходники)
    kit.items.forEach((item, i) => {
        if (i < 27) slots[i] = item;
    });

    slots.forEach((item, index) => {
        const slot = document.createElement("div");
        slot.className = "slot" + (item ? " has-item" : "");
        slot.dataset.index = index;

        if (item) {
            slot.innerHTML = `
                <div class="slot-icon">${item.icon}</div>
                ${item.count > 1 ? `<div class="slot-count">${item.count}</div>` : ""}
                <div class="slot-name">${item.name.split(" ").pop()}</div>
            `;

            slot.addEventListener("mouseenter", () => showDetails(item));
            slot.addEventListener("click", () => showDetails(item));
        } else {
            slot.innerHTML = `<div class="slot-icon" style="opacity:0.2">·</div>`;
        }

        grid.appendChild(slot);
    });

    document.getElementById("kitResult").classList.remove("hidden");
    document.getElementById("itemDetails").innerHTML = "<p>Наведи на слот, чтобы увидеть детали предмета</p>";
}

function showDetails(item) {
    const details = document.getElementById("itemDetails");
    details.innerHTML = `
        <h4>${item.name} ${item.count > 1 ? "x" + item.count : ""}</h4>
        ${item.enchants ? `<div class="enchants">${item.enchants}</div>` : "<div class=\"enchants\">Без энчантов</div>"}
    `;
}

function copyKit() {
    const title = document.getElementById("kitTitle").textContent;
    let text = `=== ${title} ===\n\n`;

    const slots = document.querySelectorAll(".slot.has-item");
    slots.forEach(slot => {
        const icon = slot.querySelector(".slot-icon")?.textContent || "";
        const nameEl = slot.querySelector(".slot-name");
        const countEl = slot.querySelector(".slot-count");
        const name = nameEl ? nameEl.textContent : "Предмет";
        const count = countEl ? countEl.textContent : "1";
        text += `- ${name} x${count}\n`;
    });

    navigator.clipboard.writeText(text).then(() => {
        const notif = document.getElementById("copyNotification");
        notif.classList.remove("hidden");
        setTimeout(() => notif.classList.add("hidden"), 2000);
    });
}

// Events
document.getElementById("generateBtn").addEventListener("click", () => {
    const kit = generateKit();
    displayKit(kit);
});

document.getElementById("regenerateBtn").addEventListener("click", () => {
    const kit = generateKit();
    displayKit(kit);
});

document.getElementById("copyBtn").addEventListener("click", copyKit);