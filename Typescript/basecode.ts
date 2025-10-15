//変数宣言---------------------------------------------------------------------
let message:string = "Hello, TypeScript!";
const numberArray:number[] = [1, 2, 3, 4, 5];


//関数呼び出し---------------------------------------------------------------------
function greet(name:string):string{
    return `Hello, ${name}`
}
console.log(greet("宍戸"));


//クラス---------------------------------------------------------------------
/*class Person{
    private name:string;
    constructor(name:string){
        this.name = name;
    }
    greet():string{
        return `Hello, myname is${this.name}`;
    }
}*/

//let person = new Person("宍戸"); //Personクラスの宍戸インスタンスを作成
//console.log(person.greet()); //Personクラスのgreetメソッドを呼び出し


//インターフェース---------------------------------------------------------------------
interface Car{brand:string; model:string; year:number;}//Carインターフェースを定義
function displayCar(car:Car){console.log(`Car:${car.brand} ${car.model}, Year:${car.year}`);}//displayCar関数を定義
let myCar:Car = {brand:"テュヨタ", model:"カローラアルティメット", year:20200};//myCarオブジェクトを作成
displayCar(myCar);//displayCar関数にmyCarオブジェクトを渡す

//型の定義を行う---------------------------------------------------------------------
let count:number = 10; //数値型
function add(a:number, b:number):number{return a+b;} //数値を受け取り、数値を返す関数
let result:number = add(5, 15); //関数の呼び出し
console.log(`Result: ${result}`); //結果の表示

//インターフェース２---------------------------------------------------------------------
interface Person{
    name:string;
    age:number;
    greet():void;
}
let person:Person = {//personオブジェクトを作成
    name:"宍戸",
    age:300000,
    greet:function(){console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);}
};
let personA:Person = {//personAオブジェクトを作成
    name:"田中",
    age:2530,
    greet:function(){console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);}
};

person.greet(); //greetメソッドの呼び出し
