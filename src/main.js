// 1. Import the core features
import { EditorView, basicSetup } from "codemirror";
// 2. Import the Language (Syntax Highlighting & auto-complete)
import { javascript } from "@codemirror/lang-javascript";
// 3. Import the Theme
import { oneDark } from "@codemirror/theme-one-dark";
// 4. Import Linting (Error icons)
import { lintGutter } from "@codemirror/lint";
var preview = document.querySelector("#previewResult");
const editor = document.querySelector("#editor");
let ci = document.querySelector('#colorInput')

alert(
  "Note : 'return' works but it wont log any value to the console and 'new Error()' wont log and you have to use 'Error()' instead.\n USEFULL COMMANDS\n ctrl + mouse select - select precisely\n ctrl + f - find the highlighted text throughout the document\n ctrl + z - goes back to the previous unchanged state\n ctrl + y - forwords to the next state\n ctrl + g - opens the search panel\n Ctrl + Click: Add a second cursor anywhere on the screen \n alt + drag - pastes a duplicat the highlighted text at the drop location \n ctrl + a - selects the whole code \n Ctrl + / (Slash) - Comment out the selected lines (adds //)",
);
//start color options from here 
ci.addEventListener('change',(e)=>{
document.body.style.backgroundColor = e.target.value

})


//helper funcion from here 

function blobHelper(current) {
  const htmlTemplate = `
  <!DOCTYPE html>
  <html>
  <head>
      <style>
        /* Make the iframe look like a cool terminal */
        body { 
          font-family: monospace; 
          background-color: #1e1e1e; /* Matches One Dark theme */
          color: #abb2bf; 
          padding: 10px; 
          margin: 0;
        }
        .log-entry { margin-bottom: 5px; border-bottom: 1px solid #333; padding-bottom: 5px;}
        .error-entry { color: #e06c75; } /* Red for errors */
      </style>
    </head>
    <body>

    <div id="output"></div>

      <script>
      const output = document.querySelector("#output");

// remake console.log

      console.log = function (...args) {

        const mssg = args.map((arg) =>{
          if(typeof arg === 'object'){return JSON.stringify(arg,null,2)};
          return String(arg);
          }).join(' ');

          output.innerHTML += \`<div class="log-entry"> \${mssg}</div>\`
}

//remake console.error
console.error,Error = function (...args) {

        const mssg = args.map((arg) =>{
          if(typeof arg === 'object'){return JSON.stringify(arg,null,2)};
          return String(arg);
          }).join(' ');

          output.innerHTML += \`<div class="error-entry">Error(\${mssg})</div>\`
}


// listen to errors here
      window.onerror  = function (mssg,url,line,col){
      output.innerHTML += \`<div class="error-entry">❌ Error: \${mssg}</div>\`;
                return true; };
      
      </script>
      <script>
      try{
      ${current}
            } catch(e){console.log(e.message)}
      </script>
    </body>
  </html>
`;
  const blob = new Blob([htmlTemplate], { type: "text/html" });

  console.log(blob);
  if (preview.src) {
    URL.revokeObjectURL(preview.src);
  }

  preview.src = URL.createObjectURL(blob);
}

// --- INITIALIZE THE EDITOR ---
const mainEditor = new EditorView({
  // The starting text inside the editor
  doc: "//try removing the '//' in the line below  \n //console.log('Hello World! lol :D');\n ",
  extensions: [
    // Includes Search/Replace, Input Handling, Bracket Matching, etc.
    basicSetup,
    // Applies the One Dark theme
    oneDark,
    // Adds syntax highlighting and smart JS autocomplete
    javascript(),
    // Adds the UI space for error icons (red dots on the left)
    lintGutter(),
    // Listen for typing so you can update your iframe
    EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        const currentCode = update.state.doc.toString();

        blobHelper(currentCode);
        // Call your iframe Blob URL function here!
      }
    }),
  ],

  // Tell CodeMirror WHERE to build the editor in your HTML
  parent: document.querySelector("#editor"),
});
