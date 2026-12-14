function calcDataRectangle() {
    // взять данные пользователя
    let a = Number(document.getElementById('inputLenghtSide1').value);
    let b = Number(document.getElementById('inputLenghtSide2').value);
    // сделать расчеты
    let resAreaCalc = a*a;
    let resPerimeterCalc = (a+a)*2;
    // выдать результат
    document.getElementById('resultAreaCalc').textContent = `Площадь прямоугольника: ${resAreaCalc} кв.см`;
    document.getElementById('resultPerimetrCalc').textContent = `Периметер прямоугольника: ${resPerimeterCalc} см`;
}