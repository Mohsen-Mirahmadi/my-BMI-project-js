let $ = document;
let rangeWeight = $.getElementById('weight') 
let rangeheight = $.getElementById('height')
let valueWeight = $.getElementById('weight-val')
let valueHeight = $.getElementById('height-val')
let result = $.getElementById('result')
let category = $.getElementById('category')
function calculate(){
    let weight = rangeWeight.value;
    let height = (rangeheight.value / 100);
    let bmi = (weight / (height ** 2)).toFixed(1);
    valueWeight.innerHTML = weight + ' kg';
    valueHeight.innerHTML = rangeheight.value + ' cm';
    result.innerHTML = bmi;
    if(bmi < 18.5 ){
        result.style.color = '#00d5ffd4'
        category.innerHTML = 'Under weight'
    }else if(bmi >= 18.5 && bmi <= 24.9){
        result.style.color = '#0be881'
        category.innerHTML = 'Normal weight'
    }else if(bmi >= 25 && bmi <= 29.9){
        result.style.color = '#ffdd00d4'
        category.innerHTML = 'Class 1 obesity'        
    }else if(bmi >=30 && bmi <=39.9){
        result.style.color = '#ff9900d4'
        category.innerHTML = 'Class 2 obesity'         
    }else{
        result.style.color = '#ca9886d4'
        category.innerHTML = 'Class 3 obesity'        
    }
}
rangeWeight.addEventListener('input' , calculate)
rangeheight.addEventListener('input' , calculate)