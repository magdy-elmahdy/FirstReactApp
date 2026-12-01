// courses.js
const courses = [
    {
        id: 1,
        title: 'HTML Basics',
        lessons: 25, // تم تصحيح lessions
        duration: 45,
        price: 0,
        description: "Learn the fundamentals of HTML5 and semantic markup.",
        category: "Frontend",
        isSpecial: true
    },
    {
        id: 2,
        title: 'CSS Mastery',
        lessons: 55, // تم تصحيح lessions
        price: 1900,
        duration: 30,
        description: "Master CSS3, Flexbox, Grid, and responsive design.",
        category: "Frontend",
        isSpecial: true
    },
    {
        id: 3,
        title: 'React Masterclass',
        lessons: 90, // تم تصحيح lessions
        price: 2600,
        duration: 70,
        description: "",
        category: "Frontend",
        isSpecial: false
    },
    {
        id: 4,
        title: 'Node.js Fundamentals',
        lessons: 80, // تم تصحيح lessions
        price: 500,
        duration: 70,
        description: "Learn the basics of Node.js, Express, and building RESTful APIs.",
        category: "BackEnd",
        isSpecial: false
    }
];

export default courses;