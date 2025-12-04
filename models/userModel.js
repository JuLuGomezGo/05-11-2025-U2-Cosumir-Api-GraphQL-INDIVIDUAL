const users = [
    {id: "1", name: "Bob", age: 30, email: "bob@dom.com"},
    {id: "2", name: "Alice", age: 27, email: "alice@dom.com"},
];

export const getAll = () => {
    return users;
}

export const getById = (id) => {
    return users.find(user => user.id === id) || null;
}

export const create = (name, email, age) => {
    const newUser = {
        id: (users.length + 1).toString(),
        name,
        email,
        age
    };

    users.push(newUser);
    return newUser;
}