function calcAreaTriangle() {
    // получаем данные пользователя
    let a = Number(document.getElementById('inputTriangleSize1').value);
    let b = Number(document.getElementById('inputTriangleSize2').value);
    let c = Number(document.getElementById('inputTriangleSize3').value);

    // считаем полупериметр треугольника
    let p = (a + b + c) / 2;    
    // считаем площадь треугольника - формула Герона
    let resultAreaTriangle = (Math.sqrt(p * (p - a) * (p - b) * (p - c))).toFixed(2);

    // выводим результат на страницу
    document.getElementById('resultAreaTriangle').textContent = `Площадь треугольника по 3 сторонам: ${resultAreaTriangle} кв.см`;

}