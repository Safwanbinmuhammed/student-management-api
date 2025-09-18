class Student {
    constructor(id, name, age, course, year, status = "active") {
        this.id = id;
        this.name = name;
        this.age = age;
        this.course = course;
        this.year = year;
        this.status = status;
    }
}

module.exports = Student;