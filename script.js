function firstChar(text) {
            return text.trim().charAt(0);
        }

        function showResult() {
            let text = document.getElementById("text").value;

            document.getElementById("result").textContent =
                "Result: " + firstChar(text);
        }

// Do not change the code below
//Uncomment the following line to show the prompt popup
//const text = prompt("Enter text:");
alert(firstChar(text));
