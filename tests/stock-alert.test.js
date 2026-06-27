const request = require("supertest");
const app = require("../index");

describe("POST /api/stock-alert", () => {

  test("cas OK (stock supérieur au seuil)", async () => {
    const res = await request(app)
      .post("/api/stock-alert")
      .send({
        stock: 20,
        threshold: 10,
        isPerishable: false,
        isLocal: true,
        period: "Normal"
      });

    expect(res.body.status).toBe("OK");
    expect(res.body.orderQuantity).toBe(0);
  });

  test("cas À COMMANDER (stock faible)", async () => {
    const res = await request(app)
      .post("/api/stock-alert")
      .send({
        stock: 5,
        threshold: 10,
        isPerishable: false,
        isLocal: true,
        period: "Normal"
      });

    expect(res.body.status).toBe("À COMMANDER");
    expect(res.body.orderQuantity).toBeGreaterThan(0);
  });

  test("cas CRITIQUE (stock = 0)", async () => {
    const res = await request(app)
      .post("/api/stock-alert")
      .send({
        stock: 0,
        threshold: 10,
        isPerishable: false,
        isLocal: false,
        period: "Normal"
      });

    expect(res.body.status).toBe("CRITIQUE");
    expect(res.body.orderQuantity).toBe(50);
  });

  test("bonus Noël (augmentation quantité)", async () => {
    const res = await request(app)
      .post("/api/stock-alert")
      .send({
        stock: 5,
        threshold: 10,
        isPerishable: false,
        isLocal: true,
        period: "Noel"
      });

    expect(res.body.orderQuantity).toBeGreaterThan(0);
  });

});