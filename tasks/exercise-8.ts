/* Exercise: use one generic ApiResponse type for all API results. */

interface User {
    type: 'user';
    name: string;
    age: number;
    occupation: string;
}
interface Admin {
    type: 'admin';
    name: string;
    age: number;
    role: string;
}
type Person = User | Admin;

const admins: Admin[] = [
    { type: 'admin', name: 'Jane Doe', age: 32, role: 'Administrator' },
    { type: 'admin', name: 'Bruce Willis', age: 64, role: 'World saver' }
];
const users: User[] = [
    { type: 'user', name: 'Max Mustermann', age: 25, occupation: 'Chimney sweep' },
    { type: 'user', name: 'Kate Müller', age: 23, occupation: 'Astronaut' }
];

export type ApiResponse<T> =
    | { status: 'success'; data: T }
    | { status: 'error'; error: string };

export function requestAdmins(callback: (response: ApiResponse<Admin[]>) => void): void {
    callback({ status: 'success', data: admins });
}
export function requestUsers(callback: (response: ApiResponse<User[]>) => void): void {
    callback({ status: 'success', data: users });
}
export function requestCurrentServerTime(callback: (response: ApiResponse<number>) => void): void {
    callback({ status: 'success', data: Date.now() });
}
export function requestCoffeeMachineQueueLength(callback: (response: ApiResponse<number>) => void): void {
    callback({ status: 'error', error: 'Numeric value has exceeded Number.MAX_SAFE_INTEGER.' });
}

function logPerson(person: Person): void {
    console.log(` - ${person.name}, ${person.age}, ${person.type === 'admin' ? person.role : person.occupation}`);
}

function startTheApp(callback: (error: Error | null) => void): void {
    requestAdmins((adminsResponse) => {
        console.log('Admins:');
        if (adminsResponse.status === 'success') {
            adminsResponse.data.forEach(logPerson);
        } else {
            return callback(new Error(adminsResponse.error));
        }
        console.log();
        requestUsers((usersResponse) => {
            console.log('Users:');
            if (usersResponse.status === 'success') {
                usersResponse.data.forEach(logPerson);
            } else {
                return callback(new Error(usersResponse.error));
            }
            console.log();
            requestCurrentServerTime((serverTimeResponse) => {
                console.log('Server time:');
                if (serverTimeResponse.status === 'success') {
                    console.log(`   ${new Date(serverTimeResponse.data).toLocaleString()}`);
                } else {
                    return callback(new Error(serverTimeResponse.error));
                }
                console.log();
                requestCoffeeMachineQueueLength((queueResponse) => {
                    console.log('Coffee machine queue length:');
                    if (queueResponse.status === 'success') {
                        console.log(`   ${queueResponse.data}`);
                    } else {
                        return callback(new Error(queueResponse.error));
                    }
                    callback(null);
                });
            });
        });
    });
}

startTheApp((error: Error | null) => {
    console.log();
    if (error) {
        console.log(`Error: "${error.message}", but it's fine, sometimes errors are inevitable.`);
    } else {
        console.log('Success!');
    }
});
