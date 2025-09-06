# Events and Debugging Assessment

Time to assess how well you have learned to use the debugging tools in Chrome Dev Tools, and writing click event listeners. This application is to show kids with illnesses and the memories the would like to make. Celebrities sign up to help kids make memories.

> 🧨 Make sure you answer the vocabulary and understanding questions at the end of this document before notifying your coaches that you are done with the project

## Event Listeners to Create

1. When the kid name is clicked, it should display their wish.
1. When the celebrity name is clicked, it should display their sport.
1. The pairings list should should contain the pairing in the following format.
    ```html
    {child name} will be making memories with {celebrity name}, a {celebrity sport} star, by {child wish}
    ```

Below is an animation showing how the application should look when complete and how the event listeners should work.

<img src="./images/debugging-events-assessment.gif" width="700px">

## Setup

Your instruction team will provide a link for you to create your assessment repository. Once your repo is created, clone it to your machine.

1. Make sure you are in your `workspace` directory.
1. `git clone {github repo SSH string}`.
1. `cd` into the directory it creates.
1. `code .` to open the project code.
1. Use the `serve` command to start the web server.
1. Open the URL provided in Chrome.

Make sure your Developer Tools are open at all times while working on this project. Use the messages provided in the Console to determine what code needs to be fixed or implemented, and use breakpoints in the Sources tab to step through your code as you debug.

## Vocabulary and Understanding

Before you click the "Complete Assessment" button on the Learning Platform, add your answers below each question and make a commit.

1. When a child is clicked on in the browser, which module contains the code that will execute on that event happening? Can you explain the algorithm of that logic?
The code is contained in the Kids module. On lines 16-17 I am creating an event listener that will display a message when one of the child list items is clicked. Line 19 defines a variable that captures the click target’s html element. this will let us access the dataset within each html element list item. Line 20 defines another variable that I will later access to display the child’s name by assigning it to the name key in the dataset that is hidden in the list item tag in line 9. Line 21 defines a variable that will do that same thing but with the dataset of the list item that shows the wish of the child(the click target). Line 23 specifies that this click event will only occur if the dataset type of the click target is listed as child. Line 25 creates a window alert that displays those two variables we defined in their string interpolations in a sentence that will display on the browser depending on the click target that is clicked on.
2. In the **Pairings** module, why must the `findCelebrityMatch()` function be invoked inside the `for..of` loop that iterates the kids array?
It needs to be invoked inside so that the celebrity match that is made by pairing the id of a celebrity to each kid’s celebrityId does so as it iterates through the for loop. It needs to invoke that function for each individual child and find the celebrity that matches that child’s celebrityId and cannot do so for each iteration anywhere but inside that for loop. 
3. In the **CelebrityList** module, can you describe how the name of the sport that the celebrity plays can be displayed in the window alert text?
It can be displayed because the database of celebrities is imported through the getCelebrities function and then we define a variable that invokes that function giving us the array of all of the celebrities and their keys. Then, we loop through each of those celebrities and generate html for each which includes its dataset including the sport of each celebrity. In the event listener we assign that dataset to a newly defined variable named celebritySport and when we create the window alert we interpolate the string of that variable to display based on the click target that was clicked on. 
4. Can you describe, in detail, the algorithm that is in the `main` module?
Lines 1-3 import the functions from each of the three modules that are used to define all of the html. Line 5 creates a container that will make it possible for this HTML to be transmitted to the DOM by using the query selector and selecting the container that we can find on line 10 of the index.html file. This helps to show where this information will be displayed on the webpage. Lines 7-23 contain the html formatting that will display on the webpage. Lines 12, 16, and 22 all invoke the functions imported from the other modules so when this HTML is injected into the main container of the DOM it will display each section of html in its proper place. Line 26 takes that main container that we created on line 5 and accesses its inner HTML and then injects the HTML we created using the application HTML variable so that that application HTML is what is displayed on the webpage.
