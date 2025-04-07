class Activity {
    constructor(id, title, description, imgUrl) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.imgUrl = imgUrl;
    }
}


class Repository {
    constructor() {
        this.activities = [];
    }

    getAllActivities() {
        return this.activities;
    }

    createActivity(id, title, description, imgUrl) {
        const newActivity = new Activity(id, title, description, imgUrl);
        this.activities.push(newActivity);
    };
}

const activity1 = new Activity(1, "salir a caminar", "es divertido", "http:/imgUrl")
console.log(activity1)

const activity2 = new Activity(2, "ir a cine", "es entretenido", "http:/imgUrl")
console.log(activity2)

const activity3 = new Activity(3, "ejericio", "es saludable", "http:/imgUrl")
console.log(activity3)



// deleteActivity(id) {
// this.activitiy = this.activity.filter(activity => activity.id !== id);
// }

// const activity2 = new Activity(1)
// /console.log(activity)