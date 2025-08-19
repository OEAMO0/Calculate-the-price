const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

http.createServer((req, res) => {
  if (req.method === "GET") {
    // لو الصفحة الرئيسية أو الملفات (index.html, main.js, style.css)
    let filePath = "." + (req.url === "/" ? "/index.html" : req.url);
    let ext = path.extname(filePath);
    let contentType = "text/html";

    if (ext === ".js") contentType = "text/javascript";
    if (ext === ".css") contentType = "text/css";
    if (ext === ".txt") contentType = "text/plain";

    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(404);
        res.end("File not found");
      } else {
        res.writeHead(200, { "Content-Type": contentType });
        res.end(content);
      }
    });
  }

  // حفظ البيانات في data.txt
  else if (req.method === "POST" && req.url === "/save") {
    let body = "";
    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      // أضف البيانات كسطر جديد في data.txt
      fs.appendFileSync("data.txt", body + "\n", "utf8");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "تم الحفظ ✅" }));
    });
  }

}).listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
