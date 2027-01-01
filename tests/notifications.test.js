const test = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { io: connect } = require("socket.io-client");
const { createServer } = require("../server");

test("validation, broadcast to two clients and late join", { timeout: 8000 }, async t => {
  const { server, io } = createServer();
  const clients = [];
  t.after(() => {
    clients.forEach(client => client.disconnect());
    io.close();
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const url = "http://127.0.0.1:" + server.address().port;
  const join = async () => {
    const client = connect(url);
    clients.push(client);
    return (await once(client, "history"))[0];
  };
  const post = body => fetch(url + "/api/notifications", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
  });
  assert.deepEqual(await join(), []);
  await join();
  for (const message of [" ", 42, "x".repeat(501)]) {
    assert.equal((await post({ name: "Stamp", message })).status, 400);
  }
  const events = clients.map(client => once(client, "notification"));
  const response = await post({ name: " Stamp ", message: " สวัสดี " });
  assert.equal(response.status, 201);
  const { notification } = await response.json();
  assert.equal(notification.message, "สวัสดี");
  assert.equal(notification.name, "Stamp");
  for (const event of events) assert.deepEqual(await event, [notification]);
  assert.deepEqual(await join(), [notification]);
});
