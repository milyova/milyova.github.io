function calcDataSquare() {
    // взять данные пользователя
    let a = Number(document.getElementById('inputLenghtSide').value);
    // сделать расчеты
    let resArea = a * a;
    let resPerimeter = (a + a)*2;
    // выдать результат
    document.getElementById('resultAreaCalc').textContent = "Площадь квадрата: " + resArea + " кв.см";
    document.getElementById('resultPerimeterCalc').textContent = "Периметр квадрата: " + resPerimeter + " см";
}