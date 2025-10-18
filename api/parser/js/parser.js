class TMLParser {
    TMLtoHTML(code) {
        return code

            .replace(/(\".*?\")/g, `$1`)
            .replace(/(\'.*?\')/g, `$1`)
            .replace(/(\`.*?\`)/gs, `$1`)
            .replace(/\#(.*?)\#/gs, `<!--$1-->`)
            
            .replace(/Start\s+(\w+)\s*\[(\w+)\]\s*\((.*?)\)/g, `<$2 id="$1" $3>`)
            .replace(/End\s+\[(\w+)\]/g, `</$1>`)
            .replace(/(\w+)\s*\((.*?)\)\s*\{(.*?)\}/g, `<$1 $2>$3</$1>`)
            .replace(/(\w+)\s*\((.*?)\)/g, `<$1 $2>`)
            .replace(/(\w+)\s*\{(.*?)\}/g, `<$1>$2</$1>`)
            .replace(/(\w+)\s*\{/g, `<$1>`)
            .replace(/\}\s*(\w+)/g, `</$1>`)

    }

    LTFGtoJS(code) {
        return code
            .replace(/\#(.*?)\#/gs, `/*$1*/`)
            
            .replace(/funct\s+(\w+)\s*\((.*?)\)/gs, "function $1($2)")
            .replace(/elif/g, "else if")

            .replace(/getId/g, "document.getElementById")
            .replace(/queSel/g, "document.querySelector")
            .replace(/queSelAll/g, "document.querySelectorAll")

            .replace(/addEL/g, "addEventListener")
            
            .replace(/clog/g, "console.log")
            .replace(/alt/g, "alert")

            .replace(/opt/g, "case")
            .replace(/dft/g, "default")
            .replace(/brk/g, "default")
    }
}