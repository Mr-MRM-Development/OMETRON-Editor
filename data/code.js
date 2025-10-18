let tmlMain = `# Start Pages #
Start container[section] ()
    # Layouts #
    h1 {Hello. World!}
End [section]`;

let cssMain = `* {
    margin: 0;
    }
    
body {
    background: #fff;
}`;

let ltfgMain = "";

let jsMain;    
let mainProgram;
let htmlMain;
let inputTo = "layout";
let properties = `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>OMETRON Editor</title>`;

setInterval(()=>{
    mainProgram = `<!DOCTYPE html>
<html lang="en">
<head>
${properties}

<style>
${cssMain}
</style>
</head>
<body>
${htmlMain}

<script>
${jsMain}
</script>
</body>
</html>`
}, 50)
