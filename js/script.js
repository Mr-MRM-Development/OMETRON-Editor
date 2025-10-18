const container = document.getElementById("box");

const docCode = tmlMain;

const API = new Editor(container, {
    theme: "Dark",
    fontSize: "14pt",
    fontFamily: "monospace",
    lineHeight: "1.2",
    value: docCode,
    lang: "tml"
});

function openType(type) {
    if (type === "layout") {
        API.selectLang("tml");
        API.pushValue(tmlMain);
    }
    else if (type === "properties") {
        API.selectLang("html");
        API.pushValue(properties);
    }
    else if (type === "style") {
        API.selectLang("css");
        API.pushValue(cssMain);
    }
    else if (type === "script") {
        API.selectLang("ltfg");
        API.pushValue(ltfgMain);
    }

    inputTo = type;
}


function getValue() {
    alert(mainProgram);
}

const display = document.getElementById("display");
function runProgram() {
    const runWin = window.open("", "_blank");
    runWin.document.open();
    runWin.document.write(mainProgram);
}

function updateData() {
    const parser  = new TMLParser();
    htmlMain = parser.TMLtoHTML(tmlMain);
    jsMain   = parser.LTFGtoJS(ltfgMain);
}

function autoSaveData() {
    code = API.getValue();
    
    if (inputTo === "layout") {
        tmlMain = code;
    }
    else if (inputTo === "properties") {
        properties = code;
    }
    else if (inputTo === "style") {
        cssMain = code;
    }
    else if (inputTo === "script") {
        ltfgMain = code;
    }
}

setInterval(()=>{
    updateData();
    autoSaveData();
}, 50);