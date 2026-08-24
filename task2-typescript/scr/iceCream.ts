type IceCreamSize = "small" | "large";

type Filling = "chocolate" | "caramel" | "berries";

function calculateIceCreamPrice(
    size: IceCreamSize,
    fillings: Filling[],
    marshmallow: boolean
): number {
    let price = 0;

    // Розмір морозива
    if (size === "small") {
        price = 10;
    } else {
        price = 25;
    }

    // Начинки
    const fillingPrices: Record<Filling, number> = {
        chocolate: 5,
        caramel: 6,
        berries: 10
    };

    fillings.forEach((filling) => {
        price += fillingPrices[filling];
    });

    // Маршмелоу
    if (marshmallow) {
        price += 5;
    }

    return price;
}


// ==============================
// Введення даних через prompt
// ==============================

const sizeInput = prompt(
    "Оберіть розмір морозива:\n1 - Маленька склянка (10 грн)\n2 - Велика склянка (25 грн)"
);

let size: IceCreamSize;

if (sizeInput === "1") {
    size = "small";
} else {
    size = "large";
}


const fillings: Filling[] = [];

if (size === "large") {
    const fillingInput = prompt(
        "Оберіть начинку:\n1 - Шоколад (+5 грн)\n2 - Карамель (+6 грн)\n3 - Ягоди (+10 грн)\n\nМожна ввести декілька через кому, наприклад: 1,3"
    );

    if (fillingInput) {
        const selectedFillings = fillingInput
            .split(",")
            .map((item) => item.trim());

        selectedFillings.forEach((item) => {
            if (item === "1") {
                fillings.push("chocolate");
            }

            if (item === "2") {
                fillings.push("caramel");
            }

            if (item === "3") {
                fillings.push("berries");
            }
        });
    }

    // Для великої склянки потрібна хоча б одна начинка
    if (fillings.length === 0) {
        alert(
            "Для великої склянки потрібно обрати хоча б одну начинку."
        );
    }
}


const marshmallowInput = prompt(
    "Додати маршмелоу? (+5 грн)\n1 - Так\n2 - Ні"
);

const marshmallow = marshmallowInput === "1";


if (
    size === "large" &&
    fillings.length === 0
) {
    alert("Замовлення не може бути оформлено.");
} else {
    const totalPrice = calculateIceCreamPrice(
        size,
        fillings,
        marshmallow
    );

    alert(
        `Вартість морозива: ${totalPrice} грн`
    );

    console.log(
        `Вартість морозива: ${totalPrice} грн`
    );
}