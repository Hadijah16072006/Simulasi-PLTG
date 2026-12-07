/* ==========================================
        SCADA PLTG 4.0 FINAL
        SCRIPT.JS
========================================== */


/* ==========================================
        JAM DIGITAL
========================================== */

const clock = document.getElementById("clock");


function updateClock() {

    const now = new Date();


    const jam = String(
        now.getHours()
    ).padStart(2, "0");


    const menit = String(
        now.getMinutes()
    ).padStart(2, "0");


    const detik = String(
        now.getSeconds()
    ).padStart(2, "0");


    clock.innerHTML =
        `${jam}:${menit}:${detik}`;

}


setInterval(updateClock, 1000);

updateClock();



/* ==========================================
        SENSOR MONITORING
========================================== */

const gasValue =
document.getElementById("gasValue");


const tempValue =
document.getElementById("tempValue");


const rpmValue =
document.getElementById("rpmValue");


const mwValue =
document.getElementById("mwValue");


const kvValue =
document.getElementById("kvValue");



/* ==========================================
        STATUS PROSES
========================================== */

const processText =
document.getElementById("processText");


const statusLamp =
document.getElementById("statusLamp");


const operasi =
document.getElementById("operasi");


const dayaAktif =
document.getElementById("dayaAktif");


const kondisi =
document.getElementById("kondisi");



/* ==========================================
        INPUT OPERATOR
========================================== */


const inputGas =
document.getElementById("inputGas");


const inputFlow =
document.getElementById("inputFlow");


const inputAir =
document.getElementById("inputAir");


const inputTemp =
document.getElementById("inputTemp");


const inputRPM =
document.getElementById("inputRPM");


const inputLoad =
document.getElementById("inputLoad");



/* ==========================================
        TOMBOL OPERATOR
========================================== */


const runBtn =
document.getElementById("runBtn");


const stopBtn =
document.getElementById("stopBtn");


const resetBtn =
document.getElementById("resetBtn");



/* ==========================================
        VISUAL PLTG
========================================== */


const pltgImage =
document.getElementById("pltgImage");


const scene =
document.querySelector(".pltg-scene");



// Aliran gas
const gasFlow =
document.getElementById("gasFlow");


// Aliran udara
const airFlow =
document.getElementById("airFlow");


// Api pembakaran
const fireGlow =
document.getElementById("fireGlow");


// Asap
const smokeEffect =
document.getElementById("smokeEffect");


// Panas turbin
const heatWave =
document.getElementById("heatWave");

const generatorVibration =
document.getElementById("generatorVibration");

// Listrik trafo ke menara
const towerFlow =
document.getElementById("towerFlow");


// Listrik menuju output
const electricLine =
document.getElementById("electricLine");



/* ==========================================
        OUTPUT LISTRIK
========================================== */


const rumah =
document.getElementById("rumah");


const sekolah =
document.getElementById("sekolah");


const industri =
document.getElementById("industri");



const rumahImg =
document.getElementById("rumahImg");


const sekolahImg =
document.getElementById("sekolahImg");


const industriImg =
document.getElementById("industriImg");



/* ==========================================
        GRAFIK DAN ALARM
========================================== */


const alarmTable =
document.getElementById("alarmTable");


let trendChart;


let chartLabel = [];


let chartData = [];



/* ==========================================
        VARIABEL SISTEM
========================================== */


let running = false;


// waktu operasi
let operationSecond = 0;


// timer operasi
let operationTimer = null;


// monitoring realtime
let realtimeTimer = null;



/* ==========================================
        RESET TAMPILAN AWAL
========================================== */


function resetDisplay(){


    gasValue.innerHTML =
    "0 bar";


    tempValue.innerHTML =
    "0 °C";


    rpmValue.innerHTML =
    "0 RPM";


    mwValue.innerHTML =
    "0 MW";


    kvValue.innerHTML =
    "0 kV";


    dayaAktif.innerHTML =
    "0 MW";


    operasi.innerHTML =
    "00:00:00";


    kondisi.innerHTML =
    "Standby";


    statusLamp.innerHTML =
    "🔴 OFFLINE";


    processText.innerHTML =
    "Sistem PLTG OFFLINE. Masukkan parameter kemudian tekan JALANKAN PLTG.";


}


/* Jalankan kondisi awal */

resetDisplay();
/* ==========================================
        MEMBUAT GRAFIK DAYA
========================================== */

const ctx =
document.getElementById("trendChart")
.getContext("2d");


trendChart = new Chart(ctx, {

    type: "line",

    data: {

        labels: chartLabel,

        datasets: [

            {

                label:
                "Daya Generator (MW)",

                data:
                chartData,


                borderColor:
                "#00ff88",


                backgroundColor:
                "rgba(0,255,136,0.2)",


                borderWidth: 3,


                fill: true,


                tension: 0.4,


                pointRadius: 2

            }

        ]

    },


    options: {

        responsive: true,


        maintainAspectRatio: false,


        plugins: {

            legend: {

                labels: {

                    color:
                    "white"

                }

            }

        },


        scales: {


            x: {

                ticks: {

                    color:
                    "white"

                }

            },


            y: {


                min: 0,


                max: 120,


                ticks: {

                    color:
                    "#00ff88"

                }

            }

        }

    }

});



/* ==========================================
        UPDATE GRAFIK
========================================== */


function updateChart(power){


    let waktu =
    new Date()
    .toLocaleTimeString();


    chartLabel.push(waktu);


    chartData.push(power);


    if(chartLabel.length > 15){


        chartLabel.shift();


        chartData.shift();

    }


    trendChart.update();

}



/* ==========================================
        UPDATE SENSOR
========================================== */


function updateSensor(
    gas,
    suhu,
    rpm,
    daya,
    tegangan
){


    gasValue.innerHTML =
    gas + " bar";


    tempValue.innerHTML =
    suhu + " °C";


    rpmValue.innerHTML =
    rpm + " RPM";


    mwValue.innerHTML =
    daya + " MW";


    kvValue.innerHTML =
    tegangan + " kV";


    dayaAktif.innerHTML =
    daya + " MW";


}



/* ==========================================
        SISTEM ALARM
========================================== */


function addAlarm(level, pesan){


    let waktu =
    new Date()
    .toLocaleTimeString();


    alarmTable.innerHTML =
    `
    <tr>

        <td>${waktu}</td>

        <td>${level}</td>

        <td>${pesan}</td>

        <td>AKTIF</td>

    </tr>
    `
    +
    alarmTable.innerHTML;


}



/* ==========================================
        STATUS SISTEM
========================================== */


function setStatus(
    text,
    color,
    glow
){


    statusLamp.innerHTML =
    text;


    statusLamp.style.background =
    color;


    statusLamp.style.boxShadow =
    glow;


}



/* ==========================================
        RESET VISUAL PLTG
========================================== */


function clearVisual(){


    /* Mesin */
    pltgImage.classList.remove(
        "running"
    );


    scene.classList.remove(
        "running"
    );


    /* Aliran gas */
    gasFlow.classList.remove(
        "active"
    );


    /* Udara */
    airFlow.classList.remove(
        "active"
    );


    /* Api */
    fireGlow.classList.remove(
        "active"
    );


    /* Asap */
    smokeEffect.classList.remove(
        "active"
    );


    /* Panas */
    heatWave.classList.remove(
        "active"
    );

    generatorVibration.classList.remove("active");


    /* Listrik trafo-menara */
    towerFlow.classList.remove(
        "active"
    );


    /* Listrik ke output */
    electricLine.classList.remove(
        "active"
    );


    /* Konsumen mati */
    rumah.classList.remove(
        "active"
    );


    sekolah.classList.remove(
        "active"
    );


    industri.classList.remove(
        "active"
    );


    rumahImg.src =
    "img/rumah_mati.png";


    sekolahImg.src =
    "img/sekolah_mati.png";


    industriImg.src =
    "img/industri_mati.png";


}



/* ==========================================
        RESET OPERASI
========================================== */


function resetOperation(){


    clearInterval(
        operationTimer
    );


    clearInterval(
        realtimeTimer
    );


    operationSecond = 0;


    chartLabel.length = 0;


    chartData.length = 0;


    trendChart.update();


}



/* ==========================================
        KONDISI AWAL APLIKASI
========================================== */


clearVisual();


setStatus(

    "🔴 OFFLINE",

    "#700000",

    "0 0 20px red"

);


addAlarm(

    "INFO",

    "SIMULATOR PLTG SIAP DIGUNAKAN"

);
/* ==========================================
        STARTUP PLTG
========================================== */


runBtn.addEventListener("click", function(){

    if(running) return;


    /* Membaca parameter operator */

    let gas =
    Number(inputGas.value);


    let udara =
    Number(inputAir.value);


    let suhu =
    Number(inputTemp.value);


    let rpm =
    Number(inputRPM.value);


    let beban =
    Number(inputLoad.value);



    /* ======================================
            CEK KONDISI AWAL
    ====================================== */


    if(gas < 20){


        addAlarm(
            "WARNING",
            "Tekanan gas terlalu rendah"
        );


        processText.innerHTML =
        "START GAGAL: Tekanan gas belum mencukupi";


        return;

    }



    if(udara < 8){


        addAlarm(
            "WARNING",
            "Tekanan udara kompresor rendah"
        );


        processText.innerHTML =
        "START GAGAL: Kompresor belum siap";


        return;

    }



    /* ======================================
            MULAI STARTUP
    ====================================== */


    running = true;


    kondisi.innerHTML =
    "Starting";


    setStatus(

        "🟡 STARTING",

        "#996600",

        "0 0 20px yellow"

    );


    processText.innerHTML =
    "Pemeriksaan seluruh sistem PLTG...";



    /* ======================================
            TAHAP 1 : GAS
    ====================================== */


    setTimeout(function(){

        gasFlow.classList.add("active");


        processText.innerHTML =
        "Gas alam mulai dialirkan menuju ruang pembakaran";


        updateSensor(
            gas,
            35,
            0,
            0,
            0
        );


    }, 2000);




    /* ======================================
            TAHAP 2 : KOMPRESOR
    ====================================== */


    setTimeout(function(){

        airFlow.classList.add("active");


        processText.innerHTML =
        "Udara bertekanan dari kompresor masuk ke ruang bakar";


        updateSensor(
            gas,
            250,
            500,
            0,
            0
        );


    }, 5000);





    /* ======================================
            TAHAP 3 : PEMBAKARAN
    ====================================== */


    setTimeout(function(){


        fireGlow.classList.add("active");


        smokeEffect.classList.add("active");


        processText.innerHTML =
        "Pembakaran gas berlangsung dan menghasilkan energi panas";


        updateSensor(
            gas,
            suhu,
            1500,
            0,
            0
        );


    }, 8000);





    /* ======================================
            TAHAP 4 : TURBIN
    ====================================== */


    setTimeout(function(){


        pltgImage.classList.add("running");


        scene.classList.add("running");


        heatWave.classList.add("active");


        processText.innerHTML =
        "Turbin gas mulai berputar dan mencapai kecepatan operasi";


        updateSensor(
            gas,
            suhu,
            rpm,
            0,
            0
        );


    }, 11000);





    /* ======================================
            TAHAP 5 : GENERATOR
    ====================================== */


    setTimeout(function(){

        generatorVibration.classList.add("active");
        processText.innerHTML =
        "Generator mulai menghasilkan energi listrik";


        updateSensor(
            gas,
            suhu,
            rpm,
            beban,
            20
        );


        updateChart(beban);


    }, 14000);





    /* ======================================
        TAHAP 6 : TRAFO KE MENARA
    ====================================== */


    setTimeout(function(){


        towerFlow.classList.add("active");


        processText.innerHTML =
        "Trafo menaikkan tegangan dan listrik mengalir menuju menara transmisi";


        updateSensor(
            gas,
            suhu,
            rpm,
            beban,
            150
        );


    }, 17000);






    /* ======================================
            TAHAP 7 : TRANSMISI
    ====================================== */


    setTimeout(function(){


        electricLine.classList.add("active");


        processText.innerHTML =
        "Listrik ditransmisikan menuju jaringan distribusi";


    }, 19000);






    /* ======================================
            TAHAP 8 : RUMAH MENYALA
    ====================================== */


    setTimeout(function(){


        rumah.classList.add("active");


        rumahImg.src =
        "img/rumah_nyala.png";


        processText.innerHTML =
        "Rumah menerima suplai listrik";


    }, 21000);






    /* ======================================
            TAHAP 9 : SEKOLAH MENYALA
    ====================================== */


    setTimeout(function(){


        sekolah.classList.add("active");


        sekolahImg.src =
        "img/sekolah_nyala.png";


        processText.innerHTML =
        "Sekolah menerima suplai listrik";


    }, 23000);







    /* ======================================
            TAHAP 10 : INDUSTRI MENYALA
    ====================================== */


    setTimeout(function(){


        industri.classList.add("active");


        industriImg.src =
        "img/industri_nyala.png";


        processText.innerHTML =
        "Industri menerima suplai listrik. PLTG beroperasi normal.";


        kondisi.innerHTML =
        "Operasi Normal";



        setStatus(

            "🟢 RUNNING",

            "#007a2a",

            "0 0 25px #00ff88"

        );



        addAlarm(

            "INFO",

            "PLTG berhasil sinkron dengan jaringan listrik"

        );



        /* Memulai operasi realtime */

        startOperationTimer();


        startRealtimeOperation();


    }, 25000);


});
/* ==========================================
        TIMER WAKTU OPERASI
========================================== */

function startOperationTimer(){

    clearInterval(operationTimer);


    operationTimer = setInterval(function(){

        if(!running) return;


        operationSecond++;


        let jam = String(
            Math.floor(operationSecond / 3600)
        ).padStart(2,"0");


        let menit = String(
            Math.floor(
                (operationSecond % 3600) / 60
            )
        ).padStart(2,"0");


        let detik = String(
            operationSecond % 60
        ).padStart(2,"0");


        operasi.innerHTML =
        `${jam}:${menit}:${detik}`;


    },1000);

}



/* ==========================================
        OPERASI REAL-TIME
========================================== */


function startRealtimeOperation(){

    clearInterval(realtimeTimer);


    realtimeTimer = setInterval(function(){


        if(!running) return;



        /* Simulasi perubahan sensor */


        let gas =
        Number(inputGas.value)
        + (Math.random()*2-1);



        let suhu =
        Number(inputTemp.value)
        + (Math.random()*40-20);



        let rpm =
        Number(inputRPM.value)
        + (Math.random()*80-40);



        let daya =
        Number(inputLoad.value)
        + (Math.random()*8-4);



        let tegangan;


        /* Tegangan generator */

        if(daya > 10){

            tegangan = 150;

        }

        else{

            tegangan = 20;

        }



        /* Update ke HMI */


        updateSensor(

            gas.toFixed(1),

            suhu.toFixed(0),

            rpm.toFixed(0),

            daya.toFixed(1),

            tegangan

        );



        updateChart(
            daya.toFixed(1)
        );




        /* ==========================
             SISTEM PROTEKSI
        ========================== */


        /* Tekanan gas rendah */

        if(gas < 15){


            addAlarm(

                "WARNING",

                "Tekanan gas rendah"

            );

        }




        /* Temperatur berlebih */


        if(suhu > 1300){


            addAlarm(

                "DANGER",

                "Over Temperature Turbin"

            );


            emergencyTrip(

                "🔥 OVER TEMPERATURE - PLTG TRIP"

            );


        }




        /* RPM terlalu tinggi */


        if(rpm > 4000){


            addAlarm(

                "DANGER",

                "Overspeed Turbin"

            );


            emergencyTrip(

                "⚙️ OVERSPEED TURBIN - PLTG TRIP"

            );


        }


    },2000);

}



/* ==========================================
        EMERGENCY TRIP
========================================== */


function emergencyTrip(pesan){


    running = false;


    /* Stop seluruh timer */

    clearInterval(operationTimer);


    clearInterval(realtimeTimer);



    /* Matikan seluruh visual */

    clearVisual();



    /* Status sistem */

    kondisi.innerHTML =
    "TRIP / Gangguan";


    processText.innerHTML =
    pesan;


    setStatus(

        "🔴 EMERGENCY TRIP",

        "#7a0000",

        "0 0 25px red"

    );



    /* Alarm trip */

    addAlarm(

        "DANGER",

        "Sistem proteksi melakukan shutdown otomatis"

    );



    /* Turunkan nilai sensor */

    setTimeout(function(){

        updateSensor(

            0,

            40,

            0,

            0,

            0

        );


    },1500);


}
/* ==========================================
        SHUTDOWN NORMAL PLTG
========================================== */

stopBtn.addEventListener("click", function(){

    if(!running) return;


    running = false;


    clearInterval(operationTimer);
    clearInterval(realtimeTimer);



    kondisi.innerHTML =
    "Proses Shutdown";


    setStatus(

        "🟠 SHUTDOWN",

        "#996600",

        "0 0 20px orange"

    );


    processText.innerHTML =
    "Menurunkan beban generator secara bertahap...";



    /* ===============================
            1. Industri OFF
    =============================== */

    setTimeout(function(){

        industri.classList.remove("active");


        industriImg.src =
        "img/industri_mati.png";


        processText.innerHTML =
        "Suplai listrik ke industri dihentikan";


    }, 2000);



    /* ===============================
            2. Sekolah OFF
    =============================== */

    setTimeout(function(){

        sekolah.classList.remove("active");


        sekolahImg.src =
        "img/sekolah_mati.png";


        processText.innerHTML =
        "Suplai listrik ke sekolah dihentikan";


    }, 4000);




    /* ===============================
            3. Rumah OFF
    =============================== */

    setTimeout(function(){

        rumah.classList.remove("active");


        rumahImg.src =
        "img/rumah_mati.png";


        processText.innerHTML =
        "Jaringan distribusi listrik dihentikan";


    }, 6000);





    /* ===============================
            4. Transmisi OFF
    =============================== */

    setTimeout(function(){

        electricLine.classList.remove("active");


        towerFlow.classList.remove("active");


        processText.innerHTML =
        "Trafo menghentikan pengiriman daya ke jaringan";


        updateSensor(
            20,
            800,
            2000,
            0,
            20
        );


    }, 8000);






    /* ===============================
            5. Turbin Cooling
    =============================== */

    setTimeout(function(){

        pltgImage.classList.remove("running");


        scene.classList.remove("running");


        heatWave.classList.remove("active");


        processText.innerHTML =
        "Turbin memasuki proses pendinginan";


    }, 10000);






    /* ===============================
            6. Pembakaran OFF
    =============================== */

    setTimeout(function(){

        fireGlow.classList.remove("active");


        smokeEffect.classList.remove("active");


        processText.innerHTML =
        "Ruang pembakaran dimatikan";


    }, 12000);







    /* ===============================
            7. Kompresor OFF
    =============================== */

    setTimeout(function(){

        airFlow.classList.remove("active");


        processText.innerHTML =
        "Kompresor berhenti beroperasi";


    }, 14000);






    /* ===============================
            8. Katup Gas Ditutup
    =============================== */

    setTimeout(function(){

        gasFlow.classList.remove("active");


        updateSensor(
            0,
            40,
            0,
            0,
            0
        );


        processText.innerHTML =
        "Katup gas ditutup. PLTG berhenti total";


    }, 16000);







    /* ===============================
            9. Sistem Standby
    =============================== */

    setTimeout(function(){

        kondisi.innerHTML =
        "Standby";


        setStatus(

            "🔴 OFFLINE",

            "#700000",

            "0 0 20px red"

        );


        processText.innerHTML =
        "Shutdown selesai. Sistem siap dioperasikan kembali";


        addAlarm(

            "INFO",

            "PLTG berhasil dimatikan oleh operator"

        );


    }, 18000);


});






/* ==========================================
        RESET TOTAL SISTEM
========================================== */

resetBtn.addEventListener("click", function(){


    running = false;


    resetOperation();


    clearVisual();


    resetDisplay();



    alarmTable.innerHTML =
    `
    <tr>

        <td>-</td>

        <td>INFO</td>

        <td>
        Sistem standby. Menunggu perintah operator.
        </td>

        <td>
        STANDBY
        </td>

    </tr>
    `;


    addAlarm(

        "INFO",

        "Simulator PLTG berhasil di-reset"

    );


});


/* ==========================================
        KONDISI AWAL SISTEM
========================================== */

clearVisual();


setStatus(

    "🔴 OFFLINE",

    "#700000",

    "0 0 20px red"

);