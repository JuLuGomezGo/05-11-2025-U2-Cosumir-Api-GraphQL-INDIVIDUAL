
const GRAPHQL_URL = 'http://localhost:5000/';

async function fetchGraphQL(query, variables = {}) {
    try {
        const response = await fetch(GRAPHQL_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                query,
                variables,
            }),
        });

        if (!response.ok) {
            throw new Error(`Error en la petición: ${response.statusText}`);
        }

        const jsonResponse = await response.json();
        return jsonResponse.data;

    } catch (error) {
        console.error("Error al contactar la API de GraphQL:", error);
        // Retorna null o un objeto de error para manejarlo en las llamadas.
        return null;
    }
}


const getAllUsersQuery = `
    query {
        getAllUsers {
            id
            name
            email
            age
        }
    }
`;

const getUserByIdQuery = `
    query GetUserById($id: ID!) {
        getUserById(id: $id) {
            id
            name
            email
        }
    }
`;

const createUserMutation = `
    mutation CreateUser($name: String!, $email: String!, $age: Int!) {
        createUser(name: $name, email: $email, age: $age) {
            id
            name
        }
    }
`;


async function main() {
    console.log('--- Obteniendo todos los usuarios ---');
    const allUsers = await fetchGraphQL(getAllUsersQuery);
    console.log(JSON.stringify(allUsers, null, 2));

    console.log('\n--- Obteniendo usuario con ID "1" ---');
    const singleUser = await fetchGraphQL(getUserByIdQuery, { id: "1" });
    console.log(JSON.stringify(singleUser, null, 2));

    console.log('\n--- Creando un nuevo usuario ---');
    const newUser = await fetchGraphQL(createUserMutation, { name: "Charlie", email: "charlie@test.com", age: 35 });
    console.log(JSON.stringify(newUser, null, 2));
}

main();