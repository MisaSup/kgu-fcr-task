/* Exercise: allow partial user criteria; omit the discriminator field. */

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

export type Person = User | Admin;

export const persons: Person[] = [
    { type: 'user', name: 'Max Mustermann', age: 25, occupation: 'Chimney sweep' },
    { type: 'admin', name: 'Jane Doe', age: 32, role: 'Administrator' },
    { type: 'user', name: 'Kate Müller', age: 23, occupation: 'Astronaut' },
    { type: 'admin', name: 'Bruce Willis', age: 64, role: 'World saver' },
    { type: 'user', name: 'Wilson', age: 23, occupation: 'Ball' },
    { type: 'admin', name: 'Agent Smith', age: 23, role: 'Administrator' }
];

export const isAdmin = (person: Person): person is Admin => person.type === 'admin';
export const isUser = (person: Person): person is User => person.type === 'user';

export function logPerson(person: Person): void {
    let additionalInformation = '';
    if (isAdmin(person)) additionalInformation = person.role;
    if (isUser(person)) additionalInformation = person.occupation;
    console.log(` - ${person.name}, ${person.age}, ${additionalInformation}`);
}

export function filterUsers(
    people: Person[],
    criteria: Partial<Omit<User, 'type'>>
): User[] {
    return people.filter(isUser).filter((user) => {
        const keys = Object.keys(criteria) as (keyof typeof criteria)[];
        return keys.every((key) => criteria[key] === user[key]);
    });
}

console.log('Users of age 23:');
filterUsers(persons, { age: 23 }).forEach(logPerson);
