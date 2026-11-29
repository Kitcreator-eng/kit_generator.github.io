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

    // Для кристалла часто алмаз (без элитр)
    const finalMaterial = (actualType === "crystal" && Math.random() > 0.4) ? "diamond" : 
                          (actualType === "crystal" || randomness === "op") ? "netherite" : material;
    const matName = getMaterialName(finalMaterial);

    const items = [];

    // Armor — всегда полный сет
    const pieces = [
        { name: "Шлем", piece: "helmet" },
        { name: "Нагрудник", piece: "chestplate" },
        { name: "Поножи", piece: "leggings" },
        { name: "Ботинки", piece: "boots" }
    ];

    pieces.forEach(p => {
        items.push({
            name: `${matName} ${p.name}`,
            enchants: generateEnchants("armor", p.piece, "op"),
            count: 1,
            icon: getIcon(p.name)
        });
    });

    // Weapons
    if (actualType === "sword" || actualType === "nethpot" || actualType === "crystal") {
        items.push({
            name: `${matName} Меч`,
            enchants: generateEnchants("sword", null, "op"),
            count: 1,
            icon: getIcon("Меч")
        });
        if (actualType !== "crystal" && style === "modern") {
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
            enchants: generateEnchants("axe", null, "op"),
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
            enchants: generateEnchants("bow", null, "op"),
            count: 1,
            icon: getIcon("Лук")
        });
        items.push({
            name: `${matName} Меч`,
            enchants: generateEnchants("sword", null, "op"),
            count: 1,
            icon: getIcon("Меч")
        });
        items.push({ name: "Стрелы", enchants: "", count: 64, icon: getIcon("Стрелы") });
    }

    // Кристальный кит (по советам)
    if (actualType === "crystal") {
        // Тотемы 4–8 штук
        const totemCount = 4 + Math.floor(Math.random() * 5);
        for (let i = 0; i < totemCount; i++) {
            items.push({ name: "Тотем бессмертия", enchants: "", count: 1, icon: getIcon("Тотем бессмертия") });
        }

        items.push({ name: "Эндер-кристалл", enchants: "", count: 64, icon: getIcon("Эндер-кристалл") });
        // Обсидиан по 64
        items.push({ name: "Обсидиан", enchants: "", count: 64, icon: getIcon("Обсидиан") });
        items.push({ name: "Обсидиан", enchants: "", count: 64, icon: getIcon("Обсидиан") });
        items.push({ name: "Якорь возрождения", enchants: "", count: 6, icon: getIcon("Якорь возрождения") });

        // Кирочка
        items.push({ name: `${matName} Кирка`, enchants: "Efficiency 5, Unbreaking 3, Mending", count: 1, icon: "⛏️" });

        // Пёрлы и хорусы
        items.push({ name: "Эндер-жемчуг", enchants: "", count: 16, icon: getIcon("Эндер-жемчуг") });
        items.push({ name: "Хорус", enchants: "", count: 16, icon: "🌸" });

        // Лук без бесконечности + стак стрел
        items.push({ name: "Лук", enchants: "Power 5, Punch 2, Flame", count: 1, icon: getIcon("Лук") });
        items.push({ name: "Стрелы", enchants: "", count: 64, icon: getIcon("Стрелы") });

        // Зелье моментального урона 2
        for (let i = 0; i < 4; i++) {
            items.push({ name: "Зелье мгновенного урона II", enchants: "", count: 1, icon: "💀" });
        }

        // Регенерация: 1-2 штуки
        const regenCount = 1 + Math.floor(Math.random() * 2);
        for (let i = 0; i < regenCount; i++) {
            items.push({ name: "Зелье регенерации II", enchants: "", count: 1, icon: getIcon("Зелье регенерации") });
        }

        // Остальные зелья
        for (let i = 0; i < 4; i++) {
            items.push({ name: "Зелье лечения II (взрывное)", enchants: "", count: 1, icon: getIcon("Зелье лечения") });
        }
        for (let i = 0; i < 2; i++) {
            items.push({ name: "Зелье силы II", enchants: "", count: 1, icon: getIcon("Зелье силы") });
        }

        items.push({ name: "Золотое яблоко", enchants: "", count: 32, icon: getIcon("Золотое яблоко") });
        items.push({ name: "Зачарованное золотое яблоко", enchants: "", count: 8, icon: "✨🍎" });
    } else if (randomness === "op") {
        // Обычный OP
        for (let i = 0; i < 4; i++) {
            items.push({ name: "Тотем бессмертия", enchants: "", count: 1, icon: getIcon("Тотем бессмертия") });
        }
        items.push({ name: "Золотое яблоко", enchants: "", count: 16, icon: getIcon("Золотое яблоко") });
        items.push({ name: "Эндер-жемчуг", enchants: "", count: 16, icon: getIcon("Эндер-жемчуг") });
        for (let i = 0; i < 4; i++) {
            items.push({ name: "Зелье лечения II (взрывное)", enchants: "", count: 1, icon: getIcon("Зелье лечения") });
        }
    } else {
        // Обычные киты + фейерверки
        items.push({ name: "Золотое яблоко", enchants: "", count: 8, icon: getIcon("Золотое яблоко") });
        items.push({ name: "Эндер-жемчуг", enchants: "", count: 16, icon: getIcon("Эндер-жемчуг") });

        for (let i = 0; i < 3; i++) {
            items.push({ name: "Зелье лечения II (взрывное)", enchants: "", count: 1, icon: getIcon("Зелье лечения") });
        }
        items.push({ name: "Зелье силы II", enchants: "", count: 1, icon: getIcon("Зелье силы") });
        items.push({ name: "Зелье скорости II", enchants: "", count: 1, icon: getIcon("Зелье скорости") });
        items.push({ name: "Стейк", enchants: "", count: 16, icon: getIcon("Стейк") });

        // Фейерверки с длительностью полёта 3
        items.push({ name: "Фейерверк (полёт 3)", enchants: "", count: 64, icon: "🎆" });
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