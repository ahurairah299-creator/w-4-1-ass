const arrayshi = [10, 20, 30, 40, "fifty", 60,"seventy", 80, 90];
    let sum = 0;
    for(let i = 0; i < arrayshi.length; i++){
        if(isNaN(arrayshi[i])){
            continue
        }
        sum += arrayshi[i];
    }
    console.log(sum);


    