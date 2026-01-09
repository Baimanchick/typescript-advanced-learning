//! unknown

// function getStorage(data: unknown){
//     if(typeof data === 'string'){
//         // actions
//     }

//     if(Array.isArray(data)){
//         // actions
//     }
// }

// type Color = 'green' | 'red'

// const value = {
//     color: 'green'
// } as const

// function logColor(color: Color){
//     console.log(color)
// }

// logColor(value.color)

//! Generic

interface User {
    username: string,
    password: number,
}

interface User2 {
    username: string,
    password: number,
    id: number, 
    createdAt: string,
}

interface Admin {
    codeWord: string
}

interface ApiResponse<T>{
    status: 'ok' | 'error';
    statusCode: number
    duration: number
    user: T
}

const responseData: ApiResponse<User> = {
    duration: 10,
    status: 'ok',
    statusCode: 200,
    user: {password: 123, username: "baika"}
}

const responseData2: ApiResponse<Admin> = {
    duration: 10,
    status: 'ok',
    statusCode: 200,
    user: {codeWord: 'Baika'}
}

function createEntity<T extends {id: number, createdAt: string}>(arg: T){
    return arg
}

createEntity<User2>({password: 123, username: '123', createdAt: `red`, id: 12})

class Order<T>{
    private data: T;

    constructor(arg: T){
        this.data = arg
    }
}

type isArray<T> = T extends any[] ? true : false

const variable1: isArray<string[]> =  true
const variable2: isArray<string> =  false