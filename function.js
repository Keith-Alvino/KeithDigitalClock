const timeElement =
    document.getElementById("time");

const dateElement =
    document.getElementById("date");

const timezoneElement =
    document.getElementById("timezone");

const dayElement =
    document.getElementById("day");

const locationElement =
    document.getElementById("location");


/* =========================================
   HARI
========================================= */

const days = [

    "MINGGU",
    "SENIN",
    "SELASA",
    "RABU",
    "KAMIS",
    "JUMAT",
    "SABTU"

];


/* =========================================
   BULAN
========================================= */

const months = [

    "JANUARI",
    "FEBRUARI",
    "MARET",
    "APRIL",
    "MEI",
    "JUNI",
    "JULI",
    "AGUSTUS",
    "SEPTEMBER",
    "OKTOBER",
    "NOVEMBER",
    "DESEMBER"

];


/* =========================================
   FORMAT ANGKA
========================================= */

function pad(number) {

    return String(number)
        .padStart(2, "0");

}


/* =========================================
   MENGHITUNG HARI KE-
========================================= */

function getDayOfYear(date) {

    const start =
        new Date(
            date.getFullYear(),
            0,
            0
        );

    return Math.floor(
        (date - start) /
        86400000
    );

}


/* =========================================
   UPDATE CLOCK
========================================= */

function updateClock() {

    const now = new Date();


    /* ==============================
       JAM
    ============================== */

    const hours =
        pad(
            now.getHours()
        );

    const minutes =
        pad(
            now.getMinutes()
        );

    const seconds =
        pad(
            now.getSeconds()
        );


    timeElement.innerHTML =

        `${hours}` +

        `<span class="colon">:</span>` +

        `${minutes}` +

        `<span class="colon">:</span>` +

        `<span class="seconds">${seconds}</span>`;


    /* ==============================
       TANGGAL
    ============================== */

    dateElement.textContent =

        `${days[now.getDay()]}` +

        ` • ` +

        `${now.getDate()}` +

        ` ` +

        `${months[now.getMonth()]}` +

        ` ` +

        `${now.getFullYear()}`;


    /* ==============================
       DAY OF YEAR
    ============================== */

    dayElement.textContent =

        `DAY ${String(
            getDayOfYear(now)
        ).padStart(3, "0")}`;


    /* ==============================
       TIMEZONE
    ============================== */

    const offset =
        -now.getTimezoneOffset();


    const sign =
        offset >= 0
            ? "+"
            : "-";


    const absolute =
        Math.abs(offset);


    const timezoneHours =
        Math.floor(
            absolute / 60
        );


    const timezoneMinutes =
        absolute % 60;


    timezoneElement.textContent =

        `UTC${sign}` +

        `${pad(timezoneHours)}` +

        `:` +

        `${pad(timezoneMinutes)}`;


    /* ==============================
       LOCATION
       
       Tetap BINJAI sesuai permintaan.
    ============================== */

    locationElement.textContent =
        "BINJAI";

}


/* =========================================
   JALANKAN SAAT PERTAMA
========================================= */

updateClock();


/* =========================================
   UPDATE CLOCK
========================================= */

setInterval(
    updateClock,
    250
);