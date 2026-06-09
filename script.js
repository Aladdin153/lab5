function getZodiac() {

    var date = new Date(document.getElementById("birth").value);

    var day = date.getDate();
    var month = date.getMonth() + 1;

    var zodiac = "";
    
    if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) zodiac = "Водолей";
    else if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) zodiac = "Рыбы";
    else if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) zodiac = "Овен";
    else if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) zodiac = "Телец";
    else if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) zodiac = "Близнецы";
    else if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) zodiac = "Рак";
    else if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) zodiac = "Лев";
    else if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) zodiac = "Дева";
    else if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) zodiac = "Весы";
    else if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) zodiac = "Скорпион";
    else if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) zodiac = "Стрелец";
    else if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) zodiac = "Козерог";

    document.getElementById("zodiac").value = zodiac;
}

function createEmployees() {

    var div = document.getElementById("employees");
    div.innerHTML = "";

    for (var i = 0; i < 10; i++)
    {

        div.innerHTML +=
            "Фамилия: <input type='text' id='name" + i + "'> " +
            "Дата контракта: <input type='date' id='date" + i + "'> " +
            "Срок (лет): <input type='number' id='years" + i + "'><br><br>";
    }
}


function calculateContracts() {

    var result = "";

    for (var i = 0; i < 10; i++) {

        var name = document.getElementById("name" + i).value;
        var date = new Date(document.getElementById("date" + i).value);
        var years = parseInt(document.getElementById("years" + i).value);

        if (!name || !years || isNaN(date)) continue;

        var endDate = new Date(date);
        endDate.setFullYear(endDate.getFullYear() + years);

        var month = endDate.getMonth() + 1;

        var days = ["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];
        var dayOfWeek = days[endDate.getDay()];

        result += name + ": " +
            "Дата окончания: " + endDate.toLocaleDateString() +
            ", Месяц: " + month +
            ", День: " + dayOfWeek + "<br>";
    }

    document.getElementById("result").innerHTML = result;
}

function findByYear() {

    var yearSearch = parseInt(document.getElementById("yearSearch").value);
    var result = "";

    for (var i = 0; i < 10; i++) {

        var name = document.getElementById("name" + i).value;
        var date = new Date(document.getElementById("date" + i).value);
        var years = parseInt(document.getElementById("years" + i).value);

        if (!name || !years || isNaN(date)) continue;

        var endDate = new Date(date);
        endDate.setFullYear(endDate.getFullYear() + years);

        if (endDate.getFullYear() == yearSearch) {
            result += name + "<br>";
        }
    }

    document.getElementById("result").innerHTML = result;
}