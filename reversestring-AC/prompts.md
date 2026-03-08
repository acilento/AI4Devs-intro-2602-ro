# Prompts Used

## Chatbot: ChatGPT (GPT-4)

## Prompt 1:
Create a web page with JavaScript that reverses the order of a string.
It should have a text input, a button, and display the reversed result on the page.

Use two separate files: index.html and script.js.

The index.html already has this base structure:

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reverse String</title>
</head>
<body>
<script src="script.js"></script>
</body>
</html>

Complete it so that if I input 'AI4Devs', it returns 'sveD4IA'.

## Result:
The chatbot completed the HTML adding an input, button, and output element and generated a script.js using split("") reverse().join("") to reverse the string.