const API_URL = "http://127.0.0.1:8000/todos";


export async function getTodos() {
  const res = await fetch(API_URL);
  return res.json();
}


export async function createTodo(itemText) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item: itemText })
  });
  return res.json();
}


export async function editTodo(id, itemText) {
  const res = await fetch(`${API_URL}/item/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item: itemText })
  });
  return res.json();
}


export async function deleteTodo(id) {
  const res = await fetch(`${API_URL}/item/${id}`, {
    method: "DELETE"
  });
  return res.json();
}


export async function checkTodo(id, checkValue) {
  const res = await fetch(`${API_URL}/item/${id}/check`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ check: checkValue })
  });
  return res.json();
}

