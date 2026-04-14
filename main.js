//Створи об'єкт, що описує автомобіль (виробник, модель, рік випуску, середня швидкість, 
// обсяг паливного баку, середня витрата палива на 100 км., водії), і наступні методи для 
// роботи з цим об'єктом:
//1) Метод, який виводить на екран інформацію про автомобіль.
//2) Додавання ім’я водія у список
//3) Перевірка водія на наявність його ім’я у списку
//4) Підрахунок необхідного часу та кількості палива для подолання переданої відстані з 
// середньою швидкістю. Враховуй, що через кожні 4 години дороги водієві необхідно робити 
// перерву на 1 годину. 

const car = {
    manufacturer: "Mercedes",
    model: "W14",
    year: 2026,
    avgSpeed: 230,
    fuelTank: 110,
    fuelConsumption: 45,
    drivers: ["George Russel", "Kimi Antonelli"],

    info: function() {
            console.log(`Автомобіль: ${this.manufacturer} ${this.model} (${this.year})`);
            console.log(`Середня швидкість: ${this.avgSpeed} км/год`);
            console.log(`Об'єм баку: ${this.fuelTank} л`);
            console.log(`Середня витрата палива: ${this.fuelConsumption} л/100 км`);
            console.log(`Водії: ${this.drivers.join(", ") || "немає"}`);
        },
    addDriver: function(name){
        if(!this.drivers.includes(name)){
            this.drivers.push(name);
            console.log(`The driver ${name} has been successfully added:  ${this.drivers}`);
        }
        else{
            console.log(`Driver ${name} is already in the list: ${this.drivers}`);
        }
    },
    checkDriver: function(name){
        if(this.drivers.includes(name)){
            console.log(`The driver ${name} is in the list : ${this.drivers}`);
        }
        else{
             console.log(`The driver ${name} is NOT in the list : ${this.drivers}. Feel free to add it.`);
        }
        },
        travelInfo: function(distance){
            const SPEED = this.avgSpeed;
            const FUELPER100 = this.fuelConsumption;

            let time = distance / SPEED;
            let totalTime = time + Math.floor((time / 4));
            let fuelWaste = (distance / 100) * FUELPER100;

            console.log(`To cover the distance ${distance} KM you'll spend 
                ${totalTime.toFixed(2)} hours driving and you'll use ${fuelWaste.toFixed(2)}L of fuel`);



        }

    }

    car.info();
    car.addDriver("Lewis Hamilton");
    car.addDriver("Kimi Antonelli");
    car.checkDriver("Петро");
    car.checkDriver("George Russel");
    car.travelInfo(4500);


    //Створити об'єкт, що описує час (години, хвилини, секунди), і такі функції для роботи з 
    // цим об'єктом:
//Для виведення часу на екран.
//Зміни часу на передану кількість секунд.
//Зміни часу на передану кількість хвилин.
//Зміни часу на передану кількість годин.
//Враховуйте, що в останніх 3-х функціях, при зміні однієї частини часу, може змінитися і інша.
//  Наприклад: якщо до часу «20:59:45» додати 30 секунд, то повинно вийти «21:00:15», а не 
// «20:59:75». Також потрібно передбачити можливість того що користувач може передати 150 
// секунд, або 75 хвилин.

const time = {
    hours: 2,
    minutes: 59,
    seconds: 35,

    displayTime: function(){
        console.log(`${this.hours.toString().padStart(2, "0")}:${this.minutes.toString().padStart(2, "0")}:${this.seconds.toString().padStart(2, "0")}`);
    },
    secondsChange: function(addSeconds){
        this.seconds += addSeconds;
        this.normalizeTime();
    },
    minutesChange: function(addMinutes){
        this.minutes += addMinutes;
        this.normalizeTime();
    },
    hoursChange: function(addHours){
        this.hours += addHours;
        this.normalizeTime();
    },

    normalizeTime: function(){
        this.minutes += Math.floor(this.seconds/60);
        this.seconds = this.seconds % 60;

        this.hours += Math.floor(this.minutes / 60);
        this.minutes = this.minutes % 60;

        this.hours = this.hours % 24;
    }

}

time.secondsChange(80);
time.minutesChange(45);
time.hoursChange(25);
time.displayTime();
