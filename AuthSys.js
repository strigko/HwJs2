'use strict'

function createAuthSystem(maxAttempts){
    const users = {}

    return{
        register(login, password){
            users[login] = {
                password,
                attempts: 0,
                blocked: false
            };
        },

        login(login, password){
            const users = users[login];

            if(!user) {
                console.log("There is no such user")
                return;
            }

            if(user.blocked){
                console.log("This user is blocked")
                return;
            }

            if(user.password === password) {
                user.attempts = 0;
                console.log("Successfully entered!")
            }
            else{
                user.attempts++;

                if(user.attempts>=maxAttempts){
                    user.blocked = true;
                    console.log("Ur account is blocked rn")
                }
                else{
                    console.log("Incorrect pass")
                }
            }

        }
    };
}

const auth = createAuthSystem(3);

auth.register("Ivan", "123")
auth.login("Ivan", "123")
auth.login("Ivan", "123")
auth.login("Ivan", "123")
