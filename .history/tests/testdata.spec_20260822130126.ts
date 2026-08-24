interface TestUser{
    username: string;
    password: string;
    role: string;
    age?: number;
}

export function randomUsername(): string{
    const suffix = Math.random().toString(36).substring(2,8);
    return 'user_${suffix}';
}

export function createUser(role: string): TestUser{
    return{
        username: randomUsername(),
        password: "125546",
        role: 'Admin',
    };
}