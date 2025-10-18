class Editor {
    constructor(selector, request) {
        this.selector   = selector;
        this.fontFamily = request.fontFamily;
        this.fontSize   = request.fontSize;
        this.lineHeight = request.lineHeight;
        this.theme      = request.theme;
        this.value      = request.value;
        this.lang       = request.lang;

        this.load();
        this.controllKey();
    };

    selectLang(lang) {
        this.lang = lang;
    }

    load() {
        this.selector.innerHTML += this.callLayouts();
        this.selector.innerHTML += this.getSyntax();
        this.selector.innerHTML += this.callStyle();

        const input = this.selector.querySelector("#editor");
        const output = this.selector.querySelector("#highlight");
        const linenumber = this.selector.querySelector("#linenumber");
        
        setInterval(async () => {
            output.innerHTML = await this.getHighlight(input.value);
        }, 50);
        
        setInterval(()=>{
            const lines = input.value.split('\n').length;
            let lineNumbersContent = '';
            for (let i = 1; i <= lines; i++) {
                lineNumbersContent += i + '\n';
            }
            linenumber.innerHTML = lineNumbersContent;
        }, 50);
        
        setInterval(()=>{
            output.scrollLeft = input.scrollLeft;
            output.scrollTop  = input.scrollTop ;
            linenumber.scrollTop  = input.scrollTop ;
        }, 50);
    };

    controllKey() {
        const input = this.selector.querySelector("#editor");
        const output = this.selector.querySelector("#highlight");
        const linenumber = this.selector.querySelector("#linenumber");

        input.addEventListener("keydown", (e)=>{
            if (e.key === "Tab") {
                try {
                    e.preventDefault();
    
                    let start = input.selectionStart;
                    let end   = input.selectionEnd;
    
                    input.value = input.value.substring(0, start) + "    " + input.value.substring(end);
                    input.selectionStart = input.selectionEnd = end + 4;
                } catch (error) {
                    alert(error)
                }
            };

            if (e.ctrlKey && e.key === "/") {
                try {
                    let start = input.selectionStart;
                    let end   = input.selectionEnd;
    
                    input.value = input.value.substring(0, start) + "# " + 
                        input.value.substring(start, end) + " #" + 
                        input.value.substring(end);
                    
                    input.selectionStart = start;
                    input.selectionEnd   = end + 4;
                } catch (error) {
                    alert(error)
                }
            };
        });
    };

    callLayouts() {
        const mainLayouts = `
        <div id="linenumber">1</div>
        <div class="codeContainer">
            <textarea id="editor" spellcheck="false">${this.value ?? ""}</textarea>
            <div id="highlight"></div>
        </div>
        `;
        return mainLayouts;
    };

    callStyle() {
        const selectorId = this.selector.id;
        const mainStyle = `<style>
        #${selectorId} {
            display: flex;
            background: #adadad;
        }
        #${selectorId} .codeContainer {
            position: relative;
            background: #252525;
            width: 100%;
            display: flex;
        }
        #${selectorId} #linenumber {
            background: #454545;
            color: #ffffff;
            width: 50px;
            padding:0 6px;
            text-align: right;
            height: 100%;
            overflow: scroll;
            white-space: pre;
            font-size: ${this.fontSize ?? "12pt"};
            font-family: ${this.fontFamily ?? "monospace"};
            line-height: ${this.lineHeight ?? "1.5"};
        }
        #${selectorId} .codeContainer #editor {
            background: none;
            resize: none;
            outline: none;
            color: transparent;
            caret-color: #adadff;
            padding: 0;
            width: 100%;
            height: 100%;
            border: none;
            overflow: scroll;
            white-space: pre;
            font-size: ${this.fontSize ?? "12pt"};
            font-family: ${this.fontFamily ?? "monospace"};
            line-height: ${this.lineHeight ?? "1.5"};
            z-index: 1000;
        }
        #${selectorId} .codeContainer #editor::-webkit-scrollbar,
        #${selectorId} .codeContainer #highlight::-webkit-scrollbar,
        #${selectorId} #linenumber::-webkit-scrollbar {
            display: block;
            width: 10px;
            height: 10px;
        }
        #${selectorId} .codeContainer #editor::-webkit-scrollbar-track,
        #${selectorId} .codeContainer #highlight::-webkit-scrollbar-track,
        #${selectorId} #linenumber::-webkit-scrollbar-track
        {
            background: #353535;
            width: 10px;
            height: 10px;
        }
        #${selectorId} .codeContainer #editor::-webkit-scrollbar-corner,
        #${selectorId} .codeContainer #highlight::-webkit-scrollbar-corner,
        #${selectorId} #linenumber::-webkit-scrollbar-corner
        {
            display: none;
            background: none;
        }
        #${selectorId} .codeContainer #highlight::-webkit-scrollbar-track,
        #${selectorId} #linenumber::-webkit-scrollbar-track {
            display: none;
        }
        #${selectorId} .codeContainer #editor::-webkit-scrollbar-thumb {
            background: #adadad;
            width: 10px;
            height: 10px;
            cursor: pointer;
        }
        #${selectorId} .codeContainer #highlight {
            position: absolute;
            background: #252525;
            resize: none;
            outline: none;
            color: #ffffff;
            padding: 0;
            width: 100%;
            height: 100%;
            border: none;
            overflow: scroll;
            white-space: pre;
            font-size: ${this.fontSize ?? "12pt"};
            font-family: ${this.fontFamily ?? "monospace"};
            line-height: ${this.lineHeight ?? "1.5"};
        }
        </style>`;
        return mainStyle;
    };

    getSyntax() {
        const style = `<style>
        .switch {
            color: #8545ff; 
        }
        .coment {
            color: #45a545;
        }
        .function {
            color: #4545ff;
        }
        .functionName {
            color: #ffad45;
        }
        .string {
            color: #ff8505;
        }
        .content {
            color: #ffadad;
        }
        .tagName {
            color: #adadff;
        }
        .link {
            color: #8545ff;
            text-decoration: underline;
        }
        .properties {
            color: #adffad;
        }
        </style>`;
        return style;
    };

    getValue() {
        return document.querySelector(`#${this.selector.id} .codeContainer #editor`).value;
    };
    
    pushValue(code) {
        document.querySelector(`#${this.selector.id} .codeContainer #editor`).value = code;
    };
    
    sysScroll() {
        try {
            alert(this.output)
        } catch (error) {
            alert(error);
        }
    };

    getHighlight(code) {
        // TML Languages
        if (this.lang === "tml") {
            return code
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
    
                .replace(/\n/g, "\n")
    
                .replace(/(\".*?\")/g, `<span class="string">$1</span>`)
                .replace(/(\'.*?\')/g, `<span class="string">$1</span>`)
                .replace(/(\`.*?\`)/gs, `<span class="string">$1</span>`)
                
                .replace(/(\#.*?\#)/gs, `<span class="coment">$1</span>`)
                
                .replace(/Start(\s+\w+)(\s*\[\w+\])(\s*\(.*?\))/g, `<span class="function">Start</span><span class="functionName">$1</span><span class="tagName">$2</span><span class="properties">$3</span>`)
                .replace(/End(\s+\[\w+\])/g, `<span class="function">End</span><span class="tagName">$1</span>`)
                .replace(/(\w+)(\s*\(.*?\))(\s*\{.*?\})/g, `<span class="tagName">$1</span><span class="properties">$2</span><span class="content">$3</span>`)
                .replace(/(\w+)(\s*\(.*?\))/g, `<span class="tagName">$1</span><span class="properties">$2</span>`)
                .replace(/(\w+)(\s*\{.*?\})/g, `<span class="tagName">$1</span><span class="content">$2</span>`)
                .replace(/(\w+\s*\{)/g, `<span class="tagName">$1</span>`)
                .replace(/(\}\s*\w+)/g, `<span class="tagName">$1</span>`)
                
        } 
        
        // CSS Languages
        else if (this.lang === "css") {
            return code
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
    
                .replace(/\n/g, "\n")
    
                .replace(/(\".*?\")/g, `<span class="string">$1</span>`)
                .replace(/(\'.*?\')/g, `<span class="string">$1</span>`)
                .replace(/(\`.*?\`)/gs, `<span class="string">$1</span>`)
                .replace(/(\/\*.*?\*\/)/gs, `<span class="coment">$1</span>`)
                
                .replace(/(\:\w+)/g, `<span class="function">$1</span>`)
                
                .replace(/(\w+\s*\{)/g, `<span class="tagName">$1</span>`)
                .replace(/(\w+\s*\:)(.*?)(\;)/g, `<span class="functionName">$1<span class="properties">$2</span>$3</span>`)
                .replace(/\#(\w+)/g, `<span style="background: #$1; color: unset;">#$1</span>`)
                
                .replace(/\{/g, `<span class="content">{</span>`)
                .replace(/\}/g, `<span class="content">}</span>`)
                .replace(/\(/g, `<span class="content">(</span>`)
                .replace(/\)/g, `<span class="content">)</span>`)
                .replace(/\[/g, `<span class="content">[</span>`)
                .replace(/\]/g, `<span class="content">]</span>`)
            }
            
        // HTML Languages
        else if (this.lang === "html") {
            return code
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
    
                .replace(/\<(\w+)\>/gs, `&lt;<span class="tagName">$1</span><span class="properties">$1</span>&gt;`)
                .replace(/<(\/\w+ .*?)>/gs, `&lt;/<span class="tagName">$1</span><span class="properties">$1</span>&gt;`)
                
                .replace(/(\".*?\")/g, `<span class="string">$1</span>`)
                .replace(/(\'.*?\')/g, `<span class="string">$1</span>`)
                .replace(/(\`.*?\`)/gs, `<span class="string">$1</span>`)
                
                .replace(/\n/g, "\n")
                
                
            }
        
        // HTML Languages
        else if (this.lang === "ltfg") {
            return code
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
    
                .replace(/(\".*?\")/g, `<span class="string">$1</span>`)
                .replace(/(\'.*?\')/g, `<span class="string">$1</span>`)
                .replace(/(\`.*?\`)/gs, `<span class="string">$1</span>`)
                .replace(/(\#.*?\#)/gs, `<span class="coment">$1</span>`)
                
                .replace(/funct(\s+\w+\s*)\((.*?)\)/gs, `<span class="function">funct</span><span class="functionName">$1</span>(<span class="tagName">$2</span>)`)
                
                .replace(/elif(\s*)\((.*?)\)/gs, `<span class="switch">elif</span>$1(<span class="tagName">$2</span>)`)
                .replace(/if(\s*)\((.*?)\)/gs, `<span class="switch">if</span>$1(<span class="tagName">$2</span>)`)
                .replace(/else/g, `<span class="switch">else</span>`)
                .replace(/opt/g, `<span class="switch">opt</span>`)
                .replace(/dft/g, `<span class="switch">dft</span>`)
                .replace(/brk/g, `<span class="switch">brk</span>`)

                .replace(/const/g, `<span class="function">const</span>`)
                .replace(/let/g, `<span class="function">let</span>`)
                .replace(/var/g, `<span class="function">var</span>`)

                .replace(/(\w+\s*)\((.*?)\)/g, `<span class="functionName">$1</span>(<span class="tagName">$2</span>)`)
                
                .replace(/\{/g, `<span class="content">{</span>`)
                .replace(/\}/g, `<span class="content">}</span>`)
                .replace(/\(/g, `<span class="content">(</span>`)
                .replace(/\)/g, `<span class="content">)</span>`)
                .replace(/\[/g, `<span class="content">[</span>`)
                .replace(/\]/g, `<span class="content">]</span>`)
            }
        
            else {
                return code
        }
    };
};