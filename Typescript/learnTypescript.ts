let myData = 100;    // 変数宣言はJavascriptと同じ
//myData = '百';       // 型エラーになる（もともとnumber型で変数宣言したため）

//よく使う3つの型を覚えましょう。
//string : 文字列を入れるための型 (例: 'こんにちは', "Taro Yamada")
//number : 数値を入れるための型 (例: 10, 3.14, -50)
//boolean : true (はい) か false (いいえ) の2択を入れるための型
let schoolName: string = 'Google大学';
let studentCount: number = 2000;
let isOnline: boolean = true;

// studentCount = '二千人'; // エラー！number型の変数にstringは代入不可となる

// 関数の引数と戻り値の型を指定するーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー

function add(a: number, b: number): number {  // 関数の引数と戻り値の型を指定数字型のみ認定
    return a + b;
}

const result = add(5,3);
console.log(result)


// 配列の型指定ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
// string型（文字列）のデータだけが入る配列
const classNames: string[] = ['佐藤', '鈴木', '高橋'];

// number型（数値）のデータだけが入る配列
const scores: number[] = [85, 92, 78];

//オブジェクトの型指定ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
//Userというオブジェクトをinterfaceで定義,型指定ができる
interface User{
    id: number;
    name: string;
    isPremium: boolean;
}

const userA: User = {
    id: 1,
    name: '山田太郎',
    isPremium: true
};

//条件分岐で型を絞り込むーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
const weather: string = "雨";

if(weather === "晴れ"){
    console.log("洗濯日和です");
}else if(weather === "雨"){
    console.log("雨なので外出は控えましょう");
}else{
    console.log("天気予報を確認しましょう");
}

//ループ処理で型をーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー
for(let i=0; i<5; i++){
    console.log(`こんにちは、${i}回目の挨拶です`);
}

let hp: number = 10;

while(hp>0){
    console.log(`残りHPは${hp}です`);
    hp -= 3;
    if(hp >0){
        hp=0
    }
}