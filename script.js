function checkPassword() {
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");
    const loginBox = document.querySelector(".login-box");

    const correctPassword = "lovebanoty";

    if (password === correctPassword) {
        error.innerText = "";
        loginBox.style.display = "none";

        startLoading();
        startMusic();
    } else {
        error.innerText = "الباسورد غلط ❤️";
    }
}


function startLoading() {
    const loader = document.querySelector(".loader");
    const loadingText = document.getElementById("loadingText");

    if (!loader || !loadingText) return;

    loader.style.display = "block";

    let progress = 0;

    const interval = setInterval(function () {
        progress++;

        loadingText.innerText = progress + "%";

        if (progress >= 100) {
            clearInterval(interval);

            setTimeout(function () {
                loader.style.display = "none";
                loadingText.style.display = "none";
            }, 500);
        }
    }, 25);
}


const music = document.getElementById("backgroundMusic");

function startMusic() {
    if (!music) return;

    music.volume = 0.6;

    music.play().catch(function () {
        console.log("الصوت لم يبدأ تلقائيا");
    });
}


const startDate = new Date("2024-08-23T00:00:00");

function updateCounter() {
    const now = new Date();

    const difference = now.getTime() - startDate.getTime();

    if (difference < 0) return;

    const totalSeconds = Math.floor(difference / 1000);

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (daysElement) {
        daysElement.innerText = days;
    }

    if (hoursElement) {
        hoursElement.innerText = hours;
    }

    if (minutesElement) {
        minutesElement.innerText = minutes;
    }

    if (secondsElement) {
        secondsElement.innerText = seconds;
    }
}

updateCounter();

setInterval(updateCounter, 1000);


const message = `
في تواريخ بننساها مع الوقت
وفي تواريخ بتفضل محفورة جوانا مهما عدت السنين

و23/8/2024 هو التاريخ اللي عمري ما هقدر أنساه

أول مرة شوفتك فيها بعد مدة كبيرة كنا بعيد عن بعض فيها

كنت فاكر إن خلاص كل واحد بقى في طريقه
ومكنتش أتخيل أبدا إن القدر هيجمعنا تاني

كنت فاكر إنك هتفضلي مجرد ذكرى
وإن الأيام خلاص قفلت الصفحة دي

لكن اللي حصل كان أكبر بكتير من أي حاجة كنت متوقعها

لما شوفتك اليوم ده حسيت إن كل الوقت اللي عدى اختفى في ثانية

وكأن الأيام رجعت بيا لورا
لكن المرة دي بشكل أحلى

مكنتش أعرف إن اللحظة دي هتكون بداية لحاجة هتغيرني

ومكنتش أعرف إننا هنرجع نتكلم تاني
ولا إن الكلام هيبقى راحة
ولا إن وجودك هيبقى جزء من يومي

ومكنتش أتخيل ولا حتى في أبعد أحلامي
إني أحبك بالشكل ده

الحب اللي جه من غير ميعاد
وكبر مع كل موقف وكل ضحكة وكل كلمة
وكل مرة كنتي فيها موجودة

يمكن متعرفيش قد إيه وجودك فرق معايا

لكن الحقيقة إنك بقيتي جزء من أي ذكرى حلوة
وجزء من أي حلم نفسي يكتمل

ولو رجع بيا الزمن ألف مرة
هتمنى إن اليوم ده يتكرر بنفس التفاصيل

لأن اليوم ده مش بس اليوم اللي شوفتك فيه بعد غياب

ده اليوم اللي ربنا رجعك فيه لطريقي

واليوم اللي بدأت فيه أحبك الحب ده كله

ويمكن عمري ما أعرف أوصف كل اللي جوايا

لكن يكفيني إني كل ما ييجي التاريخ ده بابتسم

وأقول لنفسي إن في يوم من الأيام
بعد غياب طويل
القدر كتبلي أشوف أجمل إنسانة تاني

ومن ساعتها ولا قلبي عرف يحب غيرها ❤️
`;


let typingStarted = false;

function startTyping() {
    if (typingStarted) return;

    const typing = document.getElementById("typing");

    if (!typing) return;

    typingStarted = true;

    let index = 0;

    function type() {
        if (index < message.length) {
            typing.innerHTML += message.charAt(index);
            index++;

            setTimeout(type, 25);
        }
    }

    type();
}


const typingElement = document.getElementById("typing");

if (typingElement) {
    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    startTyping();
                }
            });
        },
        {
            threshold: 0.2
        }
    );

    observer.observe(typingElement);
}


const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

if (giftBox) {
    giftBox.addEventListener("click", function () {

        giftBox.style.transform =
            "scale(0) rotate(180deg)";

        setTimeout(function () {

            giftBox.style.display = "none";

            if (giftMessage) {
                giftMessage.style.display = "block";
            }

            createHearts();

        }, 500);
    });
}


const lastBtn = document.getElementById("lastBtn");
const lastMessage = document.getElementById("lastMessage");

if (lastBtn) {
    lastBtn.addEventListener("click", function () {

        if (lastMessage) {
            lastMessage.style.display = "block";
        }

        lastBtn.style.display = "none";

        createHearts();
    });
}


function createHearts() {

    for (let i = 0; i < 15; i++) {

        setTimeout(function () {

            const heart = document.createElement("div");

            heart.className = "heart";

            heart.innerHTML = "❤️";

            heart.style.left =
                Math.random() * 100 + "vw";

            heart.style.bottom = "20px";

            heart.style.fontSize =
                (15 + Math.random() * 25) + "px";

            document.body.appendChild(heart);

            setTimeout(function () {
                heart.remove();
            }, 2000);

        }, i * 100);
    }
}


const photos =
    document.querySelectorAll(".photo-card img");

photos.forEach(function (photo) {

    photo.addEventListener("click", function () {

        const lightbox =
            document.createElement("div");

        lightbox.id = "lightbox";

        const image =
            document.createElement("img");

        image.src = photo.src;

        const close =
            document.createElement("div");

        close.id = "closeLightbox";

        close.innerHTML = "×";

        lightbox.appendChild(image);
        lightbox.appendChild(close);

        document.body.appendChild(lightbox);

        close.addEventListener("click", function () {
            lightbox.remove();
        });

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                lightbox.remove();
            }

        });

    });

});


const passwordInput =
    document.getElementById("password");

if (passwordInput) {

    passwordInput.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {
                checkPassword();
            }

        }
    );

}


window.addEventListener("load", function () {
    document.body.style.opacity = "1";
});