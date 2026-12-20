// // import http from "node:http";
// import http from "node:http";

// http
//   .createServer((req, res) => {
//     if (req.url === "/block") {
//       const end = Date.now() + 5000;
//       while (Date.now() < end) {}
//     }
//     res.end("ok");
//   })
//   .listen(3000);

import http from "node:http";

http
  .createServer((req, res) => {
    // Parse the URL so query strings (like /greet?name=Alex) work cleanly
    const url = new URL(req.url, "http://localhost:3000");

    // 1. Fast default route
    if (url.pathname === "/") {
      res.end("Fast route: ok");
      return;
    }

    // 2. Blocking CPU route (freezes the ENTIRE server for 5s)
    if (url.pathname === "/block") {
      const end = Date.now() + 5000;
      while (Date.now() < end) {}
      res.end("Blocked for 5s (froze everyone else)");
      return;
    }

    // 3. Non-blocking async route (waits 5s WITHOUT freezing others)
    if (url.pathname === "/async") {
      setTimeout(() => {
        res.end("Waited 5s asynchronously (did NOT freeze others)");
      }, 5000);
      return;
    }

    // 4. JSON API response
    if (url.pathname === "/json") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok", time: new Date().toISOString() }));
      return;
    }

    // 5. Query parameter route
    if (url.pathname === "/greet") {
      const name = url.searchParams.get("name") || "stranger";
      res.end(`Hello, ${name}!`);
      return;
    }

    // 6. Fallback 404 for unknown routes
    res.writeHead(404);
    res.end(`404 Not Found: ${url.pathname}`);
  })
  .listen(3000, () => {
    console.log("Server running at http://localhost:3000");
  });
