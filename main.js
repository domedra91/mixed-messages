//Java Inspirational Message Randomizer

//arrays that will hold the different parts of the phrase

const dateArray = ["Today, ", "Tomorrow, ", "This week, ", "This month, ", "In the next week, ", "For the next hour, ", "Right now, ", "Starting this very moment, ", "Going forward, "];
const possessiveArray = ["I am ", "I require ", "I radiate ", "I need ", "I speak into existence: ", "I support ", "I promote ", "I remind myself of my ", "I focus on ", "I provide "];
const verbArray = ["love.", "joy.", "clarity.", "self-worth.", "patience [patient].", "tranquility.", "[the] truth.", "time."];

//random number generator

const randomNumber = (length) => {
    let choice = Math.floor(Math.random()*length);
    return choice;
}

//complete the phrase
const getAffirmation = () => {
    const choice1 = dateArray[randomNumber(dateArray.length-1)];
    const choice2 = possessiveArray[randomNumber(possessiveArray.length-1)];
    const choice3 = verbArray[randomNumber(verbArray.length-1)];
    return console.log((`${choice1}${choice2}${choice3}`));
};

getAffirmation();