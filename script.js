const output = document.getElementById("output");
const btn = document.getElementById("loadDataBtn");

// Utility function to create and display a table
function displayTable(data, title) {
  const table = document.createElement("table");
  const caption = document.createElement("caption");
  caption.textContent = title;
  caption.style.fontWeight = "bold";
  caption.style.margin = "10px 0";
  table.appendChild(caption);

  if (data.length === 0) {
    const row = table.insertRow();
    const cell = row.insertCell();
    cell.textContent = "No data available";
    output.appendChild(table);
    return;
  }

  // Table headers
  const headers = Object.keys(data[0]);
  const headerRow = table.insertRow();
  headers.forEach(h => {
    const th = document.createElement("th");
    th.textContent = h;
    headerRow.appendChild(th);
  });

  // Table rows
  data.forEach(item => {
    const row = table.insertRow();
    headers.forEach(h => {
      const cell = row.insertCell();
      cell.textContent = item[h];
    });
  });

  output.appendChild(table);
}

// PromiseAPI1 - Posts
function promiseAPI1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/posts")
        .then(res => res.json())
        .then(data => {
          displayTable(data.posts.slice(0, 5), "Posts (First 5)");
          resolve(true);
        })
        .catch(err => reject(err));
    }, 1000); // 1 sec delay
  });
}

// PromiseAPI2 - Products
function promiseAPI2(prevResolved) {
  return new Promise((resolve, reject) => {
    if (prevResolved) {
      setTimeout(() => {
        fetch("https://dummyjson.com/products")
          .then(res => res.json())
          .then(data => {
            displayTable(data.products.slice(0, 5), "Products (First 5)");
            resolve(true);
          })
          .catch(err => reject(err));
      }, 2000); // 2 sec delay
    } else {
      reject("Previous promise failed!");
    }
  });
}

// PromiseAPI3 - Todos
function promiseAPI3(prevResolved) {
  return new Promise((resolve, reject) => {
    if (prevResolved) {
      setTimeout(() => {
        fetch("https://dummyjson.com/todos")
          .then(res => res.json())
          .then(data => {
            displayTable(data.todos.slice(0, 5), "Todos (First 5)");
            resolve(true);
          })
          .catch(err => reject(err));
      }, 3000); // 3 sec delay
    } else {
      reject("Previous promise failed!");
    }
  });
}

// Event listener to start chaining
btn.addEventListener("click", () => {
  output.innerHTML = ""; // Clear old data
  promiseAPI1()
    .then(res1 => promiseAPI2(res1))
    .then(res2 => promiseAPI3(res2))
    .catch(err => {
      const errorDiv = document.createElement("div");
      errorDiv.style.color = "red";
      errorDiv.textContent = "Error: " + err;
      output.appendChild(errorDiv);
    });
});
