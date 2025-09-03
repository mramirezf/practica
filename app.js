function analizarArray(numeros){
    let mayor = numeros[0];
    let menor = numeros[0];
    let suma = 0;
    let pares=0;
    let impares=0;
    let positivos=0;
    let negativos=0;
    let i=0;
    let multiplos=[];

    while(i<numeros.length){
        if(numeros[i]>mayor){
            mayor=numeros[i];
        }
        if(numeros[i]<menor){
            menor=numeros[i];
        }
        suma+=numeros[i];
        if(numeros[i]%2===0){
            pares++;
        }
        else{impares++};

        if(numeros[i]%4===0){
            multiplos.push(numeros[i]);
        }
        if(numeros[i]>0){
            positivos+=numeros[i]
        }
        else{negativos+=numeros[i]};
        i++
    }
let promedio = suma/numeros.length
return {mayor:mayor, menor:menor,promedio:promedio,pares:pares,impares:impares,multiplos:multiplos,positivos:positivos,negativos:negativos}

  }     
let resultado=analizarArray([-3,5,-9,16,24,-4,36]);
console.log(resultado);