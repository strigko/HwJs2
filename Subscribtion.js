'use strict'

function createNotifier() {
    const subscribers = [];

    return {
        subscribe(name) {
            subscribers.push(name);
        },

        unsubscribe(name) {
            const index = subscribers.indexOf(name);

            if (index !== -1) {
                subscribers.splice(index, 1);
            }
        },

        notify(message) {
            subscribers.forEach(user => {
                console.log(`${user}: ${message}`);
            });
        }
    };
}

const news = createNotifier();

news.subscribe("Ivan");
news.subscribe("Oleg");

news.notify("New event!");

news.unsubscribe("Oleg");

news.notify("New event again!");