import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";


function getFirstNumber(arr: number[]): number {
    return arr[0];
}
function getFirstString(arr: string[]): string {
    return arr[0];
}
function getFirstElement<T>(arr: T[]): T {
    return arr[0];
}

const sum = getFirstElement([1, 2, 3]); // Inferred as number
const str = getFirstElement(["a", "b", "c"]); // Inferred as string

function pair<K, V>(key: K, value: V): [K, V] {
    return [key, value];
}
const result = pair<string, number>("age", 30); // Explicitly specifying types
console.log(result); // Output: ["age", 30]

interface HasLength {
    length: number;
}
function logLength<T extends HasLength>(value: T) {
    console.log(value.length);
}
logLength("Hello");


function getProperty<T, K extends keyof T>(obj: T, key: K) {
    return obj[key];
}
const user = { name: "Alice", age: 25 };
const userName = getProperty(user, "name"); // Inferred as string
const age = getProperty(user, "age"); // Inferred as number
//const invalid = getProperty(user, 'salary'); // Error: Argument of type '"salary"' is not assignable to parameter of type '"name" | "age"'.

class DataStore<T> {
    private items: T[] = [];

    addItem(item: T) {
        this.items.push(item);
    }
    getItems() {
        return this.items;
    }
}
const numberStore = new DataStore<number>();
numberStore.addItem(10);
numberStore.addItem(20);
const stringStore = new DataStore<string>();
stringStore.addItem("Hello");
stringStore.addItem("World");
console.log(numberStore.getItems()); // Output: [10, 20]
console.log(stringStore.getItems()); // Output: ["Hello", "World"]

interface ApiResponse<T> {
    data: T;
    status: number;
}
const response: ApiResponse<string> = {
    data: "Success",
    status: 200,
};
const response2: ApiResponse<{ id: number; name: string }> = {
    data: { id: 1, name: "Item 1" },
    status: 200,
};
async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
    const res = await fetch(url);
    const data: T = await res.json();
    return {
        data,
        status: res.status,
    };
}
interface User {
    id: number;
    name: string;
}
const usersResponse = fetchData<User[]>("https://api.example.com/users");
console.log(usersResponse);

class Stack<T> {
    private items: T[] = [];

    push(item: T) {
        this.items.push(item);
    }
    pop(): T | undefined {
        return this.items.pop();
    }
}
const stack = new Stack<number>();
stack.push(1);
stack.push(2);
console.log(stack.pop()); // Output: 2

type ListProps<T> ={
    items: T[];
    renderItem: (item: T) => string;
}