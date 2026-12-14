function calcDataCircle() {
    // получаем данные пользователя
    let CircleDiameter = Number(document.getElementById('inputCircleDiameter').value);
    // делаем расчеты длины окружности
    let resultLengthCircleCalc = (CircleDiameter * Math.PI).toFixed(2);
    // делаем расчеты площади круга    
    let resultAreaCircle = (Math.PI * (CircleDiameter / 2) ** 2).toFixed(2);

    // выводим результат на страницу
    document.getElementById('resultLengthCircleCalc').textContent = `Длина окружности: ${resultLengthCircleCalc} см.`
    document.getElementById('resultAreaCircleCalc').textContent = `Площадь круга: ${resultAreaCircle} кв.см.`

}