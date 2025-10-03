function calculateTax() {

    var monthlySalary = document.getElementById("input-salary").value
    monthlySalary = monthlySalary.replace(/[\,\.]/g, "");
    monthlySalary = monthlySalary.replace(/\D/g, '');
    monthlySalary = parseInt(monthlySalary);

    if (monthlySalary == "") {
        monthlySalary = "0";
    }

    var yearSelect = $('#input-year').val();

    if (!yearSelect || yearSelect == "2024-2025") {
        var taxAmount = calculateTax24to25(monthlySalary * 12);
    }
    else if (yearSelect == "2023-2024") {
        var taxAmount = calculateTax23to24(monthlySalary * 12);
    }
    else if (yearSelect == "2022-2023") {
        var taxAmount = calculateTax22to23(monthlySalary * 12);
    } else if (yearSelect == "2014-2015") {
        var taxAmount = calculateTax14to15(monthlySalary * 12);
    } else if (yearSelect == "2015-2016") {
        var taxAmount = calculateTax15to16(monthlySalary * 12);
    } else if (yearSelect == "2016-2017") {
        var taxAmount = calculateTax16to17(monthlySalary * 12);
    } else if (yearSelect == "2017-2018") {
        var taxAmount = calculateTax17to18(monthlySalary * 12);
    } else if (yearSelect == "2018-2019") {
        var taxAmount = calculateTax18to19(monthlySalary * 12);
    } else if (yearSelect == "2019-2020") {
        var taxAmount = calculateTax19to20(monthlySalary * 12);
    } else if (yearSelect == "2020-2021") {
        var taxAmount = calculateTax20to21(monthlySalary * 12);
    } else if (yearSelect == "2021-2022") {
        var taxAmount = calculateTax21to22(monthlySalary * 12);
    }

    $("#monthly-salary").html(isNaN(monthlySalary) ? 0 : monthlySalary.toLocaleString());
    $("#monthly-tax").html((round(taxAmount / 12).toLocaleString()));
    $("#salary-after-tax").html(isNaN((monthlySalary - round(taxAmount / 12))) ? 0 : (monthlySalary - round(taxAmount / 12)).toLocaleString());
    $("#yearly-salary").html(isNaN(round(monthlySalary * 12)) ? 0 : round(monthlySalary * 12).toLocaleString());
    $("#yearly-tax").html(isNaN(((monthlySalary * 12) - taxAmount)) ? 0 : ((monthlySalary * 12) - taxAmount).toLocaleString());
    $("#yearly-income-after-tax").html(isNaN(taxAmount) ? 0 : taxAmount.toLocaleString());
    return isValidInput;
}

function round(num) {
    return +Math.round(num);
}
function calculateTax14to15(amount) {
    var taxAmount = 0;
    if (amount > 400000 && amount <= 750000) {
        amount -= 400000;
        taxAmount = amount * 0.05;
    } else if (amount > 750000 && amount <= 1400000) {
        amount -= 750000;
        taxAmount = 17500 + amount * 0.1;
    } else if (amount > 1400000 && amount <= 1500000) {
        amount -= 1400000;
        taxAmount = 82500 + amount * 0.125;
    } else if (amount > 1500000 && amount <= 1800000) {
        amount -= 1500000;
        taxAmount = 95000 + amount * 0.15
    } else if (amount > 1800000 && amount <= 2500000) {
        amount -= 1800000;
        taxAmount = 140000 + amount * 0.175;
    } else if (amount > 2500000 && amount < 3000000) {
        amount -= 2500000;//
        taxAmount = 262500 + amount * 0.2;
    }
    else if (amount > 3000000 && amount < 3500000) {
        amount -= 3000000;//
        taxAmount = 362500 + amount * 0.225;
    }
    else if (amount > 3500000 && amount < 4000000) {
        amount -= 3500000;//
        taxAmount = 475000 + amount * 0.25;
    }
    else if (amount > 4000000 && amount < 7000000) {
        amount -= 4000000;//
        taxAmount = 600000 + amount * 0.275;
    }
    else if (amount > 7000000) {
        amount -= 7000000;//
        taxAmount = 1425000 + amount * 0.3;
    }

    return round(taxAmount);
}
function calculateTax15to16(amount) {
    var taxAmount = 0;
    if (amount > 400000 && amount <= 500000) {
        amount -= 400000;
        taxAmount = amount * 0.02;
    } else if (amount > 500000 && amount <= 750000) {
        amount -= 500000;
        taxAmount = 2000 + amount * 0.05;
    } else if (amount > 750000 && amount <= 1400000) {
        amount -= 750000;
        taxAmount = 14500 + amount * 0.1;
    } else if (amount > 1400000 && amount <= 1500000) {
        amount -= 1400000;
        taxAmount = 79500 + amount * 0.125
    } else if (amount > 1500000 && amount <= 1800000) {
        amount -= 1500000;
        taxAmount = 92000 + amount * 0.15;
    } else if (amount > 1800000 && amount < 2500000) {
        amount -= 1800000;//
        taxAmount = 137000 + amount * 0.175;
    }
    else if (amount > 2500000 && amount < 3000000) {
        amount -= 2500000;//
        taxAmount = 259500 + amount * 0.2;
    }
    else if (amount > 3000000 && amount < 3500000) {
        amount -= 3000000;//
        taxAmount = 359500 + amount * 0.225;
    }
    else if (amount > 3500000 && amount < 4000000) {
        amount -= 3500000;//
        taxAmount = 472000 + amount * 0.25;
    }
    else if (amount > 4000000 && amount < 7000000) {
        amount -= 4000000;//
        taxAmount = 597000 + amount * 0.275;
    }
    else if (amount > 7000000) {
        amount -= 7000000;//
        taxAmount = 1422000 + amount * 0.3;
    }

    return round(taxAmount);
}
function calculateTax16to17(amount) {
    var taxAmount = 0;
    if (amount > 400000 && amount <= 500000) {
        amount -= 400000;
        taxAmount = amount * 0.02;
    } else if (amount > 500000 && amount <= 750000) {
        amount -= 500000;
        taxAmount = 2000 + amount * 0.05;
    } else if (amount > 750000 && amount <= 1400000) {
        amount -= 750000;
        taxAmount = 14500 + amount * 0.1;
    } else if (amount > 1400000 && amount <= 1500000) {
        amount -= 1400000;
        taxAmount = 79500 + amount * 0.125
    } else if (amount > 1500000 && amount <= 1800000) {
        amount -= 1500000;
        taxAmount = 92000 + amount * 0.15;
    } else if (amount > 1800000 && amount < 2500000) {
        amount -= 1800000;//
        taxAmount = 137000 + amount * 0.175;
    }
    else if (amount > 2500000 && amount < 3000000) {
        amount -= 2500000;//
        taxAmount = 259500 + amount * 0.2;
    }
    else if (amount > 3000000 && amount < 3500000) {
        amount -= 3000000;//
        taxAmount = 359500 + amount * 0.225;
    }
    else if (amount > 3500000 && amount < 4000000) {
        amount -= 3500000;//
        taxAmount = 472000 + amount * 0.25;
    }
    else if (amount > 4000000 && amount < 7000000) {
        amount -= 4000000;//
        taxAmount = 597000 + amount * 0.275;
    }
    else if (amount > 7000000) {
        amount -= 7000000;//
        taxAmount = 1422000 + amount * 0.3;
    }

    return round(taxAmount);
}
function calculateTax17to18(amount) {
    var taxAmount = 0;
    if (amount > 400000 && amount <= 500000) {
        amount -= 400000;
        taxAmount = amount * 0.02;
    } else if (amount > 500000 && amount <= 750000) {
        amount -= 500000;
        taxAmount = 2000 + amount * 0.05;
    } else if (amount > 750000 && amount <= 1400000) {
        amount -= 750000;
        taxAmount = 14500 + amount * 0.1;
    } else if (amount > 1400000 && amount <= 1500000) {
        amount -= 1400000;
        taxAmount = 79500 + amount * 0.125
    } else if (amount > 1500000 && amount <= 1800000) {
        amount -= 1500000;
        taxAmount = 92000 + amount * 0.15;
    } else if (amount > 1800000 && amount < 2500000) {
        amount -= 1800000;//
        taxAmount = 137000 + amount * 0.175;
    }
    else if (amount > 2500000 && amount < 3000000) {
        amount -= 2500000;//
        taxAmount = 259500 + amount * 0.2;
    }
    else if (amount > 3000000 && amount < 3500000) {
        amount -= 3000000;//
        taxAmount = 359500 + amount * 0.225;
    }
    else if (amount > 3500000 && amount < 4000000) {
        amount -= 3500000;//
        taxAmount = 472000 + amount * 0.25;
    }
    else if (amount > 4000000 && amount < 7000000) {
        amount -= 4000000;//
        taxAmount = 597000 + amount * 0.275;
    }
    else if (amount > 7000000) {
        amount -= 7000000;//
        taxAmount = 1422000 + amount * 0.3;
    }

    return round(taxAmount);
}
function calculateTax18to19(amount) {
    var taxAmount = 0
    if (amount > 400000 && amount <= 800000) {
        taxAmount = 1000
    } else if (amount > 800000 && amount <= 1200000) {
        taxAmount = 2000
    } else if (amount > 1200000 && amount <= 2500000) {
        amount -= 1200000
        var taxAmount1 = amount * 0.05
        var taxAmount2 = 2000
        taxAmount = taxAmount1 > taxAmount2 ? taxAmount1 : taxAmount2
    } else if (amount > 2500000 && amount <= 4000000) {
        amount -= 2500000
        taxAmount = 65000 + amount * 0.15
    } else if (amount > 4000000 && amount <= 8000000) {
        amount -= 4000000
        taxAmount = 290000 + amount * 0.2
    } else if (amount > 8000000) {
        amount -= 8000000
        taxAmount = 1090000 + amount * 0.25
    }

    return round(taxAmount)
}
function calculateTax19to20(amount) {
    var taxAmount = 0;
    if (amount > 600000 && amount <= 1200000) {
        amount -= 600000;
        taxAmount = amount * 0.05;
    } else if (amount > 1200000 && amount <= 1800000) {
        amount -= 1200000;
        taxAmount = 30000 + amount * 0.10;
    } else if (amount > 1800000 && amount <= 2500000) {
        amount -= 1800000;
        taxAmount = 90000 + amount * 0.15;
    } else if (amount > 2500000 && amount <= 3500000) {
        amount -= 2500000;
        taxAmount = 195000 + amount * 0.175;
    } else if (amount > 3500000 && amount <= 5000000) {
        amount -= 3500000;
        taxAmount = 370000 + amount * 0.2;
    } else if (amount > 5000000 && amount <= 8000000) {
        amount -= 5000000;
        taxAmount = 670000 + amount * 0.225;
    } else if (amount > 8000000 && amount <= 12000000) {
        amount -= 8000000;
        taxAmount = 1345000 + amount * 0.25;
    } else if (amount > 12000000 && amount <= 30000000) {
        amount -= 12000000;
        taxAmount = 2345000 + amount * 0.275;
    } else if (amount > 30000000 && amount <= 50000000) {
        amount -= 30000000;
        taxAmount = 7295000 + amount * 0.30;
    } else if (amount > 50000000 && amount <= 75000000) {
        amount -= 50000000;
        taxAmount = 13295000 + amount * 0.325;
    } else if (amount > 75000000) {
        amount -= 75000000;
        taxAmount = 21420000 + amount * 0.35;
    }

    return round(taxAmount);
}
function calculateTax20to21(amount) {
    var taxAmount = 0;
    if (amount > 600000 && amount <= 1200000) {
        amount -= 600000;
        taxAmount = amount * 0.05;
    } else if (amount > 1200000 && amount <= 1800000) {
        amount -= 1200000;
        taxAmount = 30000 + amount * 0.10;
    } else if (amount > 1800000 && amount <= 2500000) {
        amount -= 1800000;
        taxAmount = 90000 + amount * 0.15;
    } else if (amount > 2500000 && amount <= 3500000) {
        amount -= 2500000;
        taxAmount = 195000 + amount * 0.175;
    } else if (amount > 3500000 && amount <= 5000000) {
        amount -= 3500000;
        taxAmount = 370000 + amount * 0.2;
    } else if (amount > 5000000 && amount <= 8000000) {
        amount -= 5000000;
        taxAmount = 670000 + amount * 0.225;
    } else if (amount > 8000000 && amount <= 12000000) {
        amount -= 8000000;
        taxAmount = 1345000 + amount * 0.25;
    } else if (amount > 12000000 && amount <= 30000000) {
        amount -= 12000000;
        taxAmount = 2345000 + amount * 0.275;
    } else if (amount > 30000000 && amount <= 50000000) {
        amount -= 30000000;
        taxAmount = 7295000 + amount * 0.30;
    } else if (amount > 50000000 && amount <= 75000000) {
        amount -= 50000000;
        taxAmount = 13295000 + amount * 0.325;
    } else if (amount > 75000000) {
        amount -= 75000000;
        taxAmount = 21420000 + amount * 0.35;
    }

    return round(taxAmount);
}
function calculateTax21to22(amount) {
    var taxAmount = 0;
    if (amount > 600000 && amount <= 1200000) {
        amount -= 600000;
        taxAmount = amount * 0.05;
    } else if (amount > 1200000 && amount <= 1800000) {
        amount -= 1200000;
        taxAmount = 30000 + amount * 0.10;
    } else if (amount > 1800000 && amount <= 2500000) {
        amount -= 1800000;
        taxAmount = 90000 + amount * 0.15;
    } else if (amount > 2500000 && amount <= 3500000) {
        amount -= 2500000;
        taxAmount = 195000 + amount * 0.175;
    } else if (amount > 3500000 && amount <= 5000000) {
        amount -= 3500000;
        taxAmount = 370000 + amount * 0.2;
    } else if (amount > 5000000 && amount <= 8000000) {
        amount -= 5000000;
        taxAmount = 670000 + amount * 0.225;
    } else if (amount > 8000000 && amount <= 12000000) {
        amount -= 8000000;
        taxAmount = 1345000 + amount * 0.25;
    } else if (amount > 12000000 && amount <= 30000000) {
        amount -= 12000000;
        taxAmount = 2345000 + amount * 0.275;
    } else if (amount > 30000000 && amount <= 50000000) {
        amount -= 30000000;
        taxAmount = 7295000 + amount * 0.30;
    } else if (amount > 50000000 && amount <= 75000000) {
        amount -= 50000000;
        taxAmount = 13295000 + amount * 0.325;
    } else if (amount > 75000000) {
        amount -= 75000000;
        taxAmount = 21420000 + amount * 0.35;
    }

    return round(taxAmount);
}
function calculateTax23to24(amount) {
    var taxAmount = 0;
    if (amount > 600000 && amount <= 1200000) {
        amount -= 600000;
        taxAmount = amount * 0.025;
    } else if (amount > 1200000 && amount <= 2400000) {
        amount -= 1200000;
        taxAmount = 15000 + amount * 0.125;
    } else if (amount > 2400000 && amount <= 3600000) {
        amount -= 2400000;
        taxAmount = 165000 + amount * 0.225;
    } else if (amount > 3600000 && amount <= 6000000) {
        amount -= 3600000;
        taxAmount = 435000 + amount * 0.275;
    } else if (amount > 6000000) {
        amount -= 6000000;
        taxAmount = 1095000 + amount * 0.35;
    }
    return round(taxAmount);
}

function calculateTax22to23(amount) {
    var taxAmount = 0;
    if (amount > 600000 && amount <= 1200000) {
        amount -= 600000;
        taxAmount = amount * 0.025;
    } else if (amount > 1200000 && amount <= 2400000) {
        amount -= 1200000;
        taxAmount = 15000 + amount * 0.125;
    } else if (amount > 2400000 && amount <= 3600000) {
        amount -= 2400000;
        taxAmount = 165000 + amount * 0.2;
    } else if (amount > 3600000 && amount <= 6000000) {
        amount -= 3600000;
        taxAmount = 405000 + amount * 0.25;
    } else if (amount > 6000000 && amount <= 12000000) {
        amount -= 6000000;
        taxAmount = 1005000 + amount * 0.325;
    } else if (amount > 12000000) {
        amount -= 12000000;
        taxAmount = 2955000 + amount * 0.35;
    }

    return round(taxAmount);
}

function calculateTax24to25(amount) {
    var taxAmount = 0;
    if (amount > 600000 && amount <= 1200000) {
        amount -= 600000;
        taxAmount = amount * 0.05;
    } else if (amount > 1200000 && amount <= 2200000) {
        amount -= 1200000;
        taxAmount = 30000 + amount * 0.15;
    } else if (amount > 2200000 && amount <= 3200000) {
        amount -= 2200000;
        taxAmount = 180000 + amount * 0.25;
    } else if (amount > 3200000 && amount <= 4100000) {
        amount -= 3200000;
        taxAmount = 430000 + amount * 0.3;
    } else if (amount > 4100000) {
        amount -= 4100000;
        taxAmount = 700000 + amount * 0.35;
    }
    return round(taxAmount);
}